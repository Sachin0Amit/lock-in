import type { Block } from '../../../src/data/library/types'

// ==================== seat 81 — part-dld81-a.ts ====================
// ---------------------------------------------------------------------------
// Seat 8.1 'Designing Without the Clock' — part A (lesson sections 1-3): the
// opening (every machine so far wore a clock; the async question; Mano's
// combinational-with-feedback framing; the instability warning); the
// excitation-variable view (Y and y, the loop law, stability Y = y, the
// total-state census 2^n x 2^m with the 16-cell example); fundamental mode
// (the two assumptions, why both are needed, pulse mode as the contrast
// family). CS RUN 31 swarm. Carries the two part-A SVG builders:
//   dld81AsyncBlockSvg — the async block panel (combinational circuit + the
//     delay boxes in the feedback loops, inputs, secondaries y/Y labelled);
//   dld81SrlatchFlowSvg — the SR-latch flow table (4x2, stable cells
//     circled, the (0,0) memory column highlighted).
// Parts b/c import nothing from here; they only CALL these builders.
// ---------------------------------------------------------------------------

export function dld81AsyncBlockSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const tipR = (x: number, y: number, c: string): string =>
    `<polygon points="${x},${y} ${x - 10},${y - 4.5} ${x - 10},${y + 4.5}" fill="${c}"></polygon>`
  let s = ''
  s += `<svg viewBox="0 0 780 460" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="Block diagram of an asynchronous sequential circuit. Input variables x1, x2 through xn enter a combinational circuit from the left as levels; output variables z1 through zm leave on the right; and two feedback loops leave the logic as excitation variables Y1 and Y2, pass through delay boxes labelled delta t, and return as secondary variables y1 and y2 into the logic's inputs. The delay boxes are the memory — in practice the gates' own propagation delays — and a loop rests only when its excitation equals its secondary, Y equals y.">`
  s += `<text x="390" y="26" text-anchor="middle" font-size="13" font-weight="600" fill="${ink}" ${halo}>The asynchronous sequential circuit — a combinational circuit with feedback</text>`
  // the combinational block
  s += `<rect x="270" y="110" width="240" height="200" rx="10" fill="${accent}" fill-opacity="0.06" stroke="${accent}" stroke-width="1.8"></rect>`
  s += `<text x="390" y="200" text-anchor="middle" font-size="13" font-weight="600" fill="${ink}" ${halo}>combinational circuit</text>`
  s += `<text x="390" y="222" text-anchor="middle" font-size="10.5" font-style="italic" fill="${muted}" ${halo}>gates only — no flip-flops inside</text>`
  // input variables (levels from the world)
  s += `<text x="95" y="122" font-size="10.5" font-style="italic" fill="${muted}" ${halo}>input variables</text>`
  s += `<line x1="95" y1="144" x2="260" y2="144" stroke="${ink}" stroke-width="1.8"></line>` + tipR(270, 144, ink)
  s += `<text x="88" y="148" text-anchor="end" font-size="12" font-weight="600" fill="${ink}" ${halo}>x<tspan dy="3" font-size="9">1</tspan></text>`
  s += `<line x1="95" y1="172" x2="260" y2="172" stroke="${ink}" stroke-width="1.8"></line>` + tipR(270, 172, ink)
  s += `<text x="88" y="176" text-anchor="end" font-size="12" font-weight="600" fill="${ink}" ${halo}>x<tspan dy="3" font-size="9">2</tspan></text>`
  s += `<circle cx="90" cy="192" r="1.7" fill="${muted}"></circle>`
  s += `<circle cx="90" cy="202" r="1.7" fill="${muted}"></circle>`
  s += `<circle cx="90" cy="212" r="1.7" fill="${muted}"></circle>`
  s += `<line x1="95" y1="232" x2="260" y2="232" stroke="${ink}" stroke-width="1.8"></line>` + tipR(270, 232, ink)
  s += `<text x="88" y="236" text-anchor="end" font-size="12" font-weight="600" fill="${ink}" ${halo}>x<tspan dy="3" font-size="9">n</tspan></text>`
  // output variables
  s += `<text x="700" y="122" text-anchor="end" font-size="10.5" font-style="italic" fill="${muted}" ${halo}>output variables</text>`
  s += `<line x1="510" y1="144" x2="676" y2="144" stroke="${ink}" stroke-width="1.8"></line>` + tipR(686, 144, ink)
  s += `<text x="695" y="148" font-size="12" font-weight="600" fill="${ink}" ${halo}>z<tspan dy="3" font-size="9">1</tspan></text>`
  s += `<circle cx="700" cy="166" r="1.7" fill="${muted}"></circle>`
  s += `<circle cx="700" cy="176" r="1.7" fill="${muted}"></circle>`
  s += `<circle cx="700" cy="186" r="1.7" fill="${muted}"></circle>`
  s += `<line x1="510" y1="210" x2="676" y2="210" stroke="${ink}" stroke-width="1.8"></line>` + tipR(686, 210, ink)
  s += `<text x="695" y="214" font-size="12" font-weight="600" fill="${ink}" ${halo}>z<tspan dy="3" font-size="9">m</tspan></text>`
  // excitations leave, pass through the delay boxes, return as secondaries
  s += `<text x="600" y="230" text-anchor="middle" font-size="10" font-style="italic" fill="${accent2}" ${halo}>excitations — computed now</text>`
  s += `<line x1="510" y1="258" x2="557" y2="258" stroke="${accent2}" stroke-width="1.8"></line>`
  s += `<text x="533" y="250" text-anchor="middle" font-size="12" font-weight="600" fill="${accent2}" ${halo}>Y<tspan dy="3" font-size="9">1</tspan></text>`
  s += `<rect x="565" y="244" width="64" height="28" rx="4" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1.5"></rect>`
  s += `<text x="597" y="263" text-anchor="middle" font-size="12" font-weight="600" fill="${accent2}" ${halo}>Δt</text>`
  s += `<line x1="510" y1="292" x2="557" y2="292" stroke="${accent2}" stroke-width="1.8"></line>`
  s += `<text x="533" y="304" text-anchor="middle" font-size="12" font-weight="600" fill="${accent2}" ${halo}>Y<tspan dy="3" font-size="9">2</tspan></text>`
  s += `<rect x="565" y="278" width="64" height="28" rx="4" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1.5"></rect>`
  s += `<text x="597" y="297" text-anchor="middle" font-size="12" font-weight="600" fill="${accent2}" ${halo}>Δt</text>`
  // loop 1: Y1 out, through Δt, around and home as y1 (white gap where loop 2 crosses)
  s += `<path d="M 629 258 H 712 V 288" fill="none" stroke="${accent2}" stroke-width="1.8"></path>`
  s += `<path d="M 712 296 V 352 H 200 V 258 H 262" fill="none" stroke="${accent2}" stroke-width="1.8"></path>` + tipR(270, 258, accent2)
  // loop 2: Y2 out, through Δt, around and home as y2 (white gap where loop 1 crosses)
  s += `<path d="M 629 292 H 740 V 400 H 160 V 292 H 196" fill="none" stroke="${accent2}" stroke-width="1.8"></path>`
  s += `<path d="M 204 292 H 262" fill="none" stroke="${accent2}" stroke-width="1.8"></path>` + tipR(270, 292, accent2)
  s += `<text x="233" y="250" text-anchor="middle" font-size="12" font-weight="600" fill="${accent2}" ${halo}>y<tspan dy="3" font-size="9">1</tspan></text>`
  s += `<text x="233" y="284" text-anchor="middle" font-size="12" font-weight="600" fill="${accent2}" ${halo}>y<tspan dy="3" font-size="9">2</tspan></text>`
  s += `<text x="390" y="376" text-anchor="middle" font-size="10" font-style="italic" fill="${accent2}" ${halo}>secondaries — what the loops hold after Δt</text>`
  // the two honesty notes
  s += `<text x="390" y="428" text-anchor="middle" font-size="11" fill="${ink}" ${halo}>the Δt boxes are the memory — in practice, the gates' own propagation delays</text>`
  s += `<text x="390" y="446" text-anchor="middle" font-size="11" font-style="italic" fill="${success}" ${halo}>a loop rests only when its excitation equals its secondary: Y = y</text>`
  s += `</svg>`
  return s
}

export function dld81SrlatchFlowSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const success = '#059669'
  const warn = '#d97706'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  // a resting cell: the entry circled because Y = y
  const stable = (cx: number, row: number, d: string): string => {
    const cy = row === 0 ? 111 : 157
    const by = row === 0 ? 116 : 162
    return (
      `<ellipse cx="${cx}" cy="${cy}" rx="13" ry="11" fill="none" stroke="${success}" stroke-width="1.8"></ellipse>` +
      `<text x="${cx}" y="${by}" text-anchor="middle" font-size="15" font-weight="700" fill="${ink}" ${halo}>${d}</text>`
    )
  }
  // a moving cell: the entry Y ≠ y, with a small arrow to the row it moves to
  const moveDown = (ax: number): string =>
    `<line x1="${ax}" y1="100" x2="${ax}" y2="110" stroke="${warn}" stroke-width="1.8"></line>` +
    `<polygon points="${ax},120 ${ax - 4},110 ${ax + 4},110" fill="${warn}"></polygon>`
  const moveUp = (ax: number): string =>
    `<line x1="${ax}" y1="168" x2="${ax}" y2="158" stroke="${warn}" stroke-width="1.8"></line>` +
    `<polygon points="${ax},148 ${ax - 4},158 ${ax + 4},158" fill="${warn}"></polygon>`
  let s = ''
  s += `<svg viewBox="0 0 700 296" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="Flow table for the SR latch with excitation Y = S + R prime y. Columns are the four input pairs S R in Gray order — 0 0, 0 1, 1 1, 1 0; rows are the secondary y = 0 and y = 1. Circled cells are stable: the amber-tinted 0 0 column is the memory column with both rows stable; 0 1 rests at y = 0, clear; 1 1 settles at y = 1; 1 0 settles at y = 1, set. Arrowed cells are unstable and move to the row their arrow names. Four input pairs times two secondaries give 8 total states, 5 stable and 3 in motion.">`
  s += `<text x="350" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="${ink}" ${halo}>SR-latch flow table — the excitation Y = S + R′y, stable cells circled</text>`
  s += `<text x="350" y="44" text-anchor="middle" font-size="10" font-style="italic" fill="${muted}" ${halo}>each column header is the input pair (S, R) — adjacent columns differ in exactly one input</text>`
  // the memory column tint, then the grid, then the tint outline
  s += `<rect x="170" y="56" width="96" height="124" fill="${warn}" fill-opacity="0.12"></rect>`
  s += `<rect x="100" y="56" width="454" height="124" fill="none" stroke="${ink}" stroke-width="1.6"></rect>`
  s += `<line x1="100" y1="88" x2="554" y2="88" stroke="${ink}" stroke-width="1.2"></line>`
  s += `<line x1="100" y1="134" x2="554" y2="134" stroke="${ink}" stroke-width="1.2"></line>`
  s += `<line x1="170" y1="56" x2="170" y2="180" stroke="${ink}" stroke-width="1.2"></line>`
  s += `<line x1="266" y1="56" x2="266" y2="180" stroke="${ink}" stroke-width="1.2"></line>`
  s += `<line x1="362" y1="56" x2="362" y2="180" stroke="${ink}" stroke-width="1.2"></line>`
  s += `<line x1="458" y1="56" x2="458" y2="180" stroke="${ink}" stroke-width="1.2"></line>`
  s += `<rect x="170" y="56" width="96" height="124" fill="none" stroke="${warn}" stroke-width="1.4" stroke-dasharray="4 3"></rect>`
  // corner, headers, row labels
  s += `<text x="135" y="78" text-anchor="middle" font-size="11" font-weight="600" fill="${ink}" ${halo}>y \\ SR</text>`
  s += `<text x="218" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="${ink}" ${halo}>0 0</text>`
  s += `<text x="314" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="${ink}" ${halo}>0 1</text>`
  s += `<text x="410" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="${ink}" ${halo}>1 1</text>`
  s += `<text x="506" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="${ink}" ${halo}>1 0</text>`
  s += `<text x="92" y="115" text-anchor="end" font-size="12.5" font-weight="700" fill="${ink}" ${halo}>y = 0</text>`
  s += `<text x="92" y="161" text-anchor="end" font-size="12.5" font-weight="700" fill="${ink}" ${halo}>y = 1</text>`
  // the eight cells: circled where Y = y, arrowed where the loop is moving
  s += stable(218, 0, '0')
  s += stable(218, 1, '1')
  s += stable(314, 0, '0')
  s += `<text x="306" y="162" text-anchor="middle" font-size="15" font-weight="700" fill="${warn}" ${halo}>0</text>` + moveUp(326)
  s += `<text x="402" y="116" text-anchor="middle" font-size="15" font-weight="700" fill="${warn}" ${halo}>1</text>` + moveDown(422)
  s += stable(410, 1, '1')
  s += `<text x="498" y="116" text-anchor="middle" font-size="15" font-weight="700" fill="${warn}" ${halo}>1</text>` + moveDown(518)
  s += stable(506, 1, '1')
  // per-column verdicts
  s += `<text x="218" y="202" text-anchor="middle" font-size="10.5" font-weight="700" fill="${warn}" ${halo}>memory column</text>`
  s += `<text x="218" y="216" text-anchor="middle" font-size="9.5" fill="${muted}" ${halo}>both rows stable</text>`
  s += `<text x="314" y="202" text-anchor="middle" font-size="10.5" font-weight="700" fill="${accent}" ${halo}>clear</text>`
  s += `<text x="314" y="216" text-anchor="middle" font-size="9.5" fill="${muted}" ${halo}>settles at y = 0</text>`
  s += `<text x="410" y="202" text-anchor="middle" font-size="10.5" font-weight="700" fill="${muted}" ${halo}>single-output ideal</text>`
  s += `<text x="410" y="216" text-anchor="middle" font-size="9.5" fill="${muted}" ${halo}>settles at y = 1</text>`
  s += `<text x="506" y="202" text-anchor="middle" font-size="10.5" font-weight="700" fill="${success}" ${halo}>set</text>`
  s += `<text x="506" y="216" text-anchor="middle" font-size="9.5" fill="${muted}" ${halo}>settles at y = 1</text>`
  // reading legend and the census line
  s += `<text x="350" y="242" text-anchor="middle" font-size="10" font-style="italic" fill="${muted}" ${halo}>circled entry: Y = y — the cell rests · arrowed entry: the loop moves to the row the arrow names</text>`
  s += `<text x="350" y="264" text-anchor="middle" font-size="10.5" font-weight="600" fill="${ink}" ${halo}>4 input pairs × 2 secondaries = 8 total states — 5 stable, 3 in motion</text>`
  s += `</svg>`
  return s
}

export const blocks81a: Block[] = [
  { kind: 'heading', text: '8.1 Designing Without the Clock' },
  { kind: 'para', text: "Every machine in this book so far has worn a clock. The flip-flops of chapter 6 sample their inputs only at a clock transition — that was the whole point of 6.1's triggering census, which took the race-around condition of the level-sensitive cell and tamed it three ways: pulse-width discipline, the master–slave pair, and the edge trigger. The registers of 7.1, the ripple and synchronous counters of 7.2 and the memory unit of 7.3 all inherit the discipline: one master pulse CP runs to every state-holding cell, raw and undelayed, and between its sanctioned instants the machine is frozen. The freezing is what made analysis tractable — inside a clock period every wire settles, every loop closes or holds, and the next edge takes one clean sample of a world that has momentarily stopped moving. Looked at this way, the clock was never really a component at all: it was a contract about time, an agreement that changes are batched, that between batches nothing happens, and that the batches are kept short enough for the slowest family in 1.7's survey — the budget that lesson 7.5 made explicit. This chapter tears the contract up and asks what remains." },
  { kind: 'para', text: "Take the clock away and the honest question is: what is left? The answer is startlingly little, and startlingly general — **a combinational circuit with feedback**. That is Mano's own framing of the asynchronous sequential circuit: combinational logic whose outputs fold back into its inputs through memory that lives in the feedback paths as time-delay devices. Nothing else. No flip-flops, no trigger, no pulse — just the gates of chapters 2 through 4, wired so that some of their outputs come back around to join their own inputs. In the clocked machines, memory was a manufactured component: the flip-flop of 6.1 was built precisely to hold a bit against the passage of time. Here nobody manufactures anything. The memory is parasitic: a signal takes real time to travel the loop — through real gates with real propagation delays, the same physics that separates the logic families of section 1.7 — and while a signal is in flight, the loop remembers. The delay is the memory. The panel below draws the arrangement once and for all, and it deserves a long stare, because every circuit in this chapter — latch, gated latch, oscillator, and the races and hazards of 8.2 — is that same panel with the middle box filled in differently." },
  { kind: 'figure', caption: "The asynchronous block diagram: input variables $x_1, x_2, \\ldots, x_n$ enter a combinational circuit (gates only, no flip-flops inside) from the left; output variables $z_1, \\ldots, z_m$ leave on the right; and the excitation variables $Y_1, Y_2$ never leave at all — each folds back through a delay $\\Delta t$ and returns as a secondary variable $y_1, y_2$, a fresh input the logic must compute with. The $\\Delta t$ boxes are the memory — in practice, the gates' own propagation delays — and a loop rests only when its excitation equals its secondary, $Y = y$.", svg: dld81AsyncBlockSvg() },
  { kind: 'para', text: "Read the panel from the world inward. The **input variables** $x_1, x_2, \\ldots, x_n$ arrive as levels, unbidden: nothing gates them, nothing qualifies them, and the circuit must live with whatever the world does to them, whenever it does it. The combinational circuit — gates only, nothing sequential inside — computes two kinds of things from those inputs. The **output variables** $z$ face the world. The **excitation variables** $Y_1, Y_2$ never leave the machine: each one folds back through a delay $\\Delta t$ and returns as a **secondary variable** $y$, a fresh input the logic must now compute with. Two honest admissions complete the picture. First, nobody solders those delay boxes — in a physical asynchronous circuit the memory is the gates' own propagation delay along the loop, drawn as a box only so the analysis can point at it. Second — and this is the warning the whole chapter stands on — feedback without a clock can become unstable. A clocked loop is safe between edges whatever it is doing, because nothing commits until the pulse arrives. An asynchronous loop has no such rail: every change, of an input or of a secondary arriving home, launches a fresh computation through the gates, and if the freshly computed excitation never agrees with the secondary that produced it, the loop never rests." },
  { kind: 'callout', tone: 'warn', title: 'The honest warning — feedback without a clock can become unstable', text: "Chapter 6 met this disease in miniature as the race-around condition — the JK loop answering its own output while the enabling level stayed high — and cured it three ways, each of them a way of reinstalling a clock's authority inside the cell. The asynchronous circuit walks in without the cure, on purpose: its loops are not a defect to be timed away, they are the machine itself. Instability is therefore not an embarrassment this chapter apologises for — it is the chapter's whole subject. Later in this lesson a one-loop circuit will refuse to rest anywhere in its census; lesson 8.2 will watch two loops race each other through a transition; and chapter 9's synthesis flow will turn out to exist partly because keeping this ledger by hand is so hard. The design question of asynchronous logic is exactly this: which feedback arrangements rest, which wander, and which never stop." },
  { kind: 'heading', text: 'The excitation-variable view' },
  { kind: 'para', text: "Fix one feedback loop and give its two ends names, because the whole chapter runs on this pair. The excitation variable $Y$ is what the combinational logic computes right now — a function of the external inputs and of whatever the loops are feeding back, $Y = f(x, y)$. It is the asynchronous counterpart of the next-state logic that chapter 6 built in front of every flip-flop: there the logic drove a D input and waited for a pulse; here it drives a wire that turns around and comes home. The secondary variable $y$ is what the loop presently holds — the excitation as it was one trip around the feedback path ago, arriving back as an input. The law binding them is almost too plain to write down: after the loop delay $\\Delta t$, the secondary takes the excitation's value, $y(t + \\Delta t) = Y(t)$. Where the clocked machine said 'at the next pulse, Q takes the value D had,' the asynchronous machine says 'after $\\Delta t$, $y$ takes the value $Y$ had' — and it says it continuously, on every wire, every time anything changes, not once per pulse. That difference is the entire budget of trouble, and the chapter spends on nothing else." },
  { kind: 'equation', latex: 'y(t + \\Delta t) = Y(t)', note: "The loop law: one trip around the feedback path, of duration $\\Delta t$, turns the present excitation into the future secondary. Nobody buys the delay — it is the gates' own propagation delay along the loop, the same physics that separates the logic families of section 1.7." },
  { kind: 'para', text: "Both variables named, stability becomes a one-line definition, and everything in the chapter is built on it: a loop — more precisely, a total state of the circuit — is stable exactly when the excitation equals the secondary, $Y = y$. If the two agree, the loop is arguing with itself in agreement: the logic recomputes the very value already on its way home, so after $\\Delta t$ nothing changes, and after that nothing changes either. The machine rests. If they differ, the loop is in motion: the value on the wire is about to change, because one $\\Delta t$ from now the secondary will take the excitation's present value, the instant it does the logic is computing with a new $y$, and it produces a new $Y$ which travels home in its turn. And notice carefully what stability is not: it is not a property of the circuit alone. The same wiring rests at one input value and races at another — the SR latch ahead rests somewhere in each of its four input columns, while the oscillation witness later in this lesson has no resting cell anywhere. Stability belongs to the cell, and a cell is input and secondary together." },
  { kind: 'formula', name: 'The stability condition', latex: 'Y = y', note: "The one-line test every cell of every flow table in this chapter must face: rest if the excitation the logic computes equals the secondary the loop holds; motion otherwise." },
  { kind: 'para', text: "Now count, because the chapter's central bookkeeping device is a census and the census needs its size stated exactly. The **total state** of an asynchronous circuit is the pair (input vector, secondary vector) — what the world is doing and what the loops are holding, jointly and simultaneously. A circuit with $n$ input variables and $m$ secondary variables therefore has $2^n \\times 2^m$ total states: $2^n$ input columns crossed with $2^m$ secondary rows. Our running example — two inputs, two secondaries — counts $2^2 \\times 2^2 = 4 \\times 4 = 16$ total states, and every one of the 16 must be examined for stability before the circuit can be trusted. The habit is an old friend by now: it is the same exhausting honesty as 2.4's gate census and 7.1's 32-row mux-law census — never assert a property of a machine you have not counted, cell by cell. The census also has a canonical drawing, the flow table: input vectors label the columns, secondary vectors label the rows, and each cell holds the excitation the logic computes for that total state. Circling the cells where $Y = y$ turns the table into a map of every place the machine can rest — and finding a column with no circle at all is the census's way of screaming." },
  { kind: 'equation', latex: '2^n \\times 2^m', note: "The total-state census: $n$ inputs give $2^n$ columns, $m$ secondaries give $2^m$ rows — the 2-input, 2-secondary running example counts $4 \\times 4 = 16$ total states; the SR latch, with one secondary, counts $4 \\times 2 = 8$." },
  { kind: 'terms', items: [
    { term: 'Excitation variable', def: "the value $Y$ a feedback loop's combinational logic computes right now, from the external inputs and the secondaries — the loop's next-state proposal, the asynchronous counterpart of the D input a clocked next-state logic drives." },
    { term: 'Secondary variable', def: "the value $y$ a loop presently holds — the excitation as it was one trip around the feedback path ago, returned to the logic as an input. The set of secondaries is the circuit's state, and each obeys the loop law $y(t + \\Delta t) = Y(t)$." },
    { term: 'Total state', def: "the pair (input vector, secondary vector) — one cell of the $2^n \\times 2^m$ census. Stability is a property of a total state: the same circuit rests at one input value and moves at another." },
    { term: 'Fundamental mode', def: "the two-assumption contract in which asynchronous circuits are analysed: only one input changes at a time, and the circuit is stable when it changes. Every legal transition is then a single-input walk between neighbouring columns of the flow table." },
    { term: 'Pulse mode', def: "the contrast family: inputs arrive as pulses, never two at once; the state changes only on a pulse; and the circuit is stable between pulses." },
  ] },
  { kind: 'heading', text: 'Fundamental mode: the two-assumption contract' },
  { kind: 'para', text: "The census says where the machine can rest, but nothing yet says when anything is allowed to happen — and with the clock gone, something must supply the missing discipline. The supply is **fundamental mode**, and it is stated as two assumptions about the circuit's environment. First, only one input variable changes at a time. Second, the change is made only when the circuit is stable — never while a loop is still in motion. Both halves earn their place. Why one at a time? Because 'simultaneous' input changes are physically meaningless in a machine whose wires have different lengths: two signals launched together from two different switches travel two different paths and reach the gates in an order nobody chose and nobody can predict. Analysis cannot follow a move it cannot put in order, so fundamental mode forbids the move outright. Why only from stability? Because a change launched mid-transient interleaves two motions: the loops have not finished answering the last change, there is no well-defined cell the machine is 'in', and the census walk has no origin to walk from. Together the two assumptions buy the analyst exactly one clean move at a time — from a resting cell, across one column of the table, then all the time needed to settle before the next move. Lesson 8.2 shows what breaks when even this is not enough: races between secondaries, and the essential hazard, where one input change reaches different parts of the circuit at different times." },
  { kind: 'callout', tone: 'definition', title: 'Fundamental mode — the two assumptions', text: "An asynchronous circuit operates in fundamental mode when (1) only one input variable changes at a time, and (2) the circuit is stable before that change arrives. The pair is a contract with physics, not a property of the wiring: the designer promises the environment will obey both laws, and in exchange every transition is a single-input walk between neighbouring columns of the flow table. Break assumption (1) and the analysis has no order to follow; break assumption (2) and it has no origin to start from." },
  { kind: 'para', text: "Fundamental mode is not the only way to discipline a clockless machine, and the chapter's title names the second: **pulse mode**. Here the inputs are not levels but pulses — brief excursions that return to rest — and the census reads: inputs arrive as pulses, never two at once; the state changes only on a pulse; and the circuit is stable between pulses. The contrast is worth a table, because the two modes quiet the same anxiety at different places. Fundamental mode polices the inputs' behaviour while letting them be levels held as long as the world pleases. Pulse mode polices their very shape — and gains something fundamental mode cannot offer: since a pulse is assumed over before a new state can circulate around the loops, a pulse-mode circuit never has to watch an input level and an answering output fight for the same wire at the same time. Chapter 6 smuggled the idea past us once already — the pulse-width cure for the race-around condition was a pulse-mode discipline wearing a clocked badge. Computer Organization will meet the family again in bus handshaking, where a request and its acknowledgement are exactly two signals agreeing never to be simultaneous. Both families are genuinely asynchronous — neither contains a clock anywhere — and both inherit the chapter's central worry: state held in loops of wire and gate delay, with no edge to tidy up afterwards." },
  { kind: 'table', caption: 'Fundamental mode versus pulse mode — the level/pulse contrast pair', head: ['', 'Fundamental mode', 'Pulse mode'], rows: [
    ['Nature of the inputs', 'Levels, held as long as the world pleases', 'Pulses — brief excursions that return to rest'],
    ['Simultaneous changes', 'Forbidden by law: exactly one input changes at a time', 'Never two pulses at once, by construction'],
    ['When state may change', 'On a single-input change made from a stable cell', 'Only on a pulse — never between pulses'],
    ['Between events', 'The loops must settle and rest before the next change', 'The circuit is stable between pulses'],
  ] },
  { kind: 'para', text: "The contract stated and the census counted, we can at last read a real table, and the specimen is the oldest memory device in the book: the SR latch, which 6.1 built as cross-coupled gates and then locked behind clocked discipline for two chapters. Read at asynchronous level it is one feedback loop — a single secondary $y$, two inputs $S$ and $R$, and the excitation $Y = S + R'y$, a formula the next section derives gate by gate but which we take on loan here because it makes the census walk concrete. The table has four input columns — the pairs $(S,R) = (0,0), (0,1), (1,1), (1,0)$ in Gray order, so that neighbouring columns differ in exactly one input, which is precisely the fundamental-mode move — crossed with two secondary rows, $y = 0$ and $y = 1$: four pairs times two secondaries, $4 \\times 2 = 8$ total states. Reading discipline is one rule: a cell rests if $Y = y$ and moves if not. Walk it column by column below — and note, before you do, that this exact exercise, spotting the circled cells of a flow table, is a repeat mark in the GATE examination's Digital Logic section." },
  { kind: 'figure', caption: "The SR-latch flow table for the excitation $Y = S + R'y$: four input columns in Gray order — adjacent columns differ in exactly one input, the fundamental-mode move — crossed with two secondary rows. Circled entries are stable ($Y = y$); arrowed entries move to the row the arrow names. The tinted $(0,0)$ column is the memory column: both rows stable, so the latch holds its bit. Settlements: $(1,0)$ at $y = 1$ (set), $(0,1)$ at $y = 0$ (clear), $(1,1)$ at $y = 1$ — the single-output idealization. Four input pairs × two secondaries = 8 total states, 5 stable and 3 in motion.", svg: dld81SrlatchFlowSvg() },
  { kind: 'example', title: 'Illustration 1. The SR-latch census walked column by column', steps: [
    "Take the excitation on loan — $Y = S + R'y$, derived gate by gate in the next section — and read every cell against the one-line test: a cell rests exactly when $Y = y$. The four columns are the input pairs $(S,R) = (0,0), (0,1), (1,1), (1,0)$, and a fundamental-mode move is always one column left or right.",
    "Now the memory column, $(S,R) = (0,0)$: at $y = 0$ the excitation is $Y = 0 + 1 \\cdot 0 = 0$, and $Y = y$ — stable. At $y = 1$ it is $Y = 0 + 1 \\cdot 1 = 1$, again $Y = y$ — stable. One column, two resting cells: the latch holds whichever bit it already had, with no clock in sight.",
    "So, the set column, $(S,R) = (1,0)$: at $y = 0$, $Y = 1 + 1 \\cdot 0 = 1 \\ne 0$ — in motion; the loop rises to $y = 1$, where $Y = 1 = y$ — and rests. The column settles at $y = 1$: set.",
    "Check the clear column, $(S,R) = (0,1)$: at $y = 0$, $Y = 0 + 0 \\cdot 0 = 0 = y$ — stable. At $y = 1$, $Y = 0 \\ne 1$ — in motion; the loop falls to $y = 0$ and rests there. The column settles at $y = 0$: clear.",
    "Hence the fourth column, $(S,R) = (1,1)$: $Y = 1 + 0 \\cdot y = 1$ on both rows, so the $y = 1$ cell rests while the $y = 0$ cell rises — the column settles at $y = 1$. That is the single-output idealization; the forbidden pair $S = R = 1$ tells its real story in the two-output cross-coupled census of 6.1, and it returns in the next section.",
  ], answer: "Column by column: $(0,0)$ holds two stable states — the memory column; $(1,0)$ settles at $y = 1$ — set; $(0,1)$ settles at $y = 0$ — clear; $(1,1)$ settles at $y = 1$ in the single-output idealization. The census: $4 \\times 2 = 8$ total states, of which 5 are stable and 3 are in motion." },
]

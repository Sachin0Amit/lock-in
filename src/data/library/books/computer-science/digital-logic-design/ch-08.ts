import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Digital Logic Design - chapter 8 "Asynchronous and Pulse-Mode Circuits"
 * (whole-chapter 4-of-4: CS RUN 31, 2026-12-08 — opened at lesson 1 and
 * closed in one run by the single-part swarm: twelve part files landed in
 * two waves, all green on first launch). The pins engine ALL GREEN first
 * (scripts/pins_dld8.py -> pins-dld8.txt): the SR-latch fundamental-mode
 * census (Y = S + R'y, the (0,0) double-stable memory column), the gated-D
 * census (Y = DE + yE'), the oscillation witness (Y = xy' with x=1, no
 * stable state), the 16-total-state census, the non-critical race witness
 * (both orders reach 11) and the critical witness (00 -> 10 vs 00 -> 01,
 * different stable states), the race-free coding a=00,b=01,d=11,c=10
 * versus the racing a-b at distance 2, the essential-hazard witness
 * (0 -> 1 -> 0 from one input change) with the 3-vs-1 delay-order cure,
 * the static-1 census [1,0,1] with the consensus cure yz redundant on all
 * 8 rows, the static-0 dual, the six-step analysis procedure, the
 * Y = S + Ey flagship census and the five-leg walk. Chapter 8 COMPLETE:
 * 8.1, 8.2, 8.3, 8.R = 44 lessons in the book. Chapter 9 "Programmable
 * and Modern Logic" is next per the CS pointer.
 *
 * PROVENANCE: ground = cs-dld-mano-ch6 (Mano, Digital Logic and Computer
 * Design, §6.1's asynchronous passages — the delay-as-memory block
 * diagram, the combinational-with-feedback framing, the instability
 * warning; the banked extract docs/research/dld-ch06-wip/mano-ch6-ref.txt)
 * and cs-dld-async-census (the canonical university Unit-IV arc on
 * asynchronous sequential circuits — fundamental mode, pulse mode, races,
 * race-free assignment, essential hazards, static/dynamic hazards; web
 * census, URLs logged in SOURCE_LOG.md). STUDY-NEVER-REPRODUCE absolute:
 * every roster, figure, quiz item and exercise below is OUR OWN,
 * engine-pinned in scripts/pins_dld8.py and closed per-lesson by the Z
 * census (verify-cs-dld-ch08.ts).
 */
// ==================== seat 81 — part-dld81-a.ts ====================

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
  { kind: 'para', text: "Every machine in this book so far has worn a clock. A clock is a referee: it says when play happens and when everyone must freeze. The flip-flops of chapter 6 sample their inputs only at a clock transition. That was the whole point of 6.1's triggering census. It took the race-around condition — the level-sensitive cell that answered itself too fast — and tamed it three ways: pulse-width discipline, the master–slave pair, and the edge trigger. The registers of 7.1, the ripple and synchronous counters of 7.2 and the memory unit of 7.3 all inherit the discipline. One master pulse CP runs to every state-holding cell, raw and undelayed. Between its sanctioned instants the machine is frozen. Freeze means freeze, like the statues game: nothing moves until the signal says so. The freezing is what made analysis tractable. Inside a clock period every wire settles, every loop closes or holds, and the next edge takes one clean sample of a world that has momentarily stopped moving. Looked at this way, the clock was never really a component at all. It was a contract about time. Changes come in batches. Between batches, nothing happens. And the batches stay short enough for the slowest family in 1.7's survey — the budget that lesson 7.5 made explicit. This chapter tears the contract up and asks what remains." },
  { kind: 'para', text: "Take the clock away and the honest question is: what is left? The answer is startlingly little, and startlingly general — **a combinational circuit with feedback**. That is Mano's own framing of the asynchronous sequential circuit. In plain words: just some logic gates. Wire a few of their outputs back around to their own inputs. That is all. No flip-flops, no trigger, no pulse — only the gates of chapters 2 through 4, wired so that some outputs come home to join their own inputs. In the clocked machines, memory was a manufactured part. The flip-flop of 6.1 was built precisely to hold a bit against the passage of time. Here nobody manufactures anything. The memory is parasitic — it arrives free with the wiring. Why? A signal takes real time to travel the loop. The gates are real, and their propagation delays are real — the same physics that separates the logic families of section 1.7. While a signal is in flight, the loop remembers. The delay is the memory. The panel below draws the arrangement once and for all, and it deserves a long stare. Every circuit in this chapter — latch, gated latch, oscillator, and the races and hazards of 8.2 — is that same panel with the middle box filled in differently." },
  { kind: 'figure', caption: "Read this picture like a mail loop. The input variables $x_1, x_2, \\ldots, x_n$ enter a combinational circuit (gates only, no flip-flops inside) from the left. The output variables $z_1, \\ldots, z_m$ leave on the right. But the excitation variables $Y_1, Y_2$ never leave at all. Each folds back through a delay $\\Delta t$ and returns as a secondary variable $y_1, y_2$ — a fresh input the logic must compute with. The $\\Delta t$ boxes are the memory. In practice they are the gates' own propagation delays. And a loop rests only when its excitation equals its secondary, $Y = y$.", svg: dld81AsyncBlockSvg() },
  { kind: 'para', text: "Read the panel from the world inward. The **input variables** $x_1, x_2, \\ldots, x_n$ arrive as levels, unbidden. Nothing gates them. Nothing qualifies them. The circuit must live with whatever the world does, whenever it does it. The combinational circuit — gates only, nothing sequential inside — computes two kinds of things from those inputs. The **output variables** $z$ face the world: they are the answers handed out the door. The **excitation variables** $Y_1, Y_2$ never leave the machine. Each one folds back through a delay $\\Delta t$ and returns as a **secondary variable** $y$, a fresh input the logic must now compute with. Two honest admissions complete the picture. First, nobody solders those delay boxes. In a physical asynchronous circuit the memory is the gates' own propagation delay along the loop, drawn as a box only so the analysis can point at it. Second — and this is the warning the whole chapter stands on — feedback without a clock can become unstable. A clocked loop is safe between edges whatever it is doing, because nothing commits until the pulse arrives. An asynchronous loop has no such rail. Every change — of an input, or of a secondary arriving home — launches a fresh computation through the gates. If the freshly computed excitation never agrees with the secondary that produced it, the loop never rests." },
  { kind: 'callout', tone: 'warn', title: 'The honest warning — feedback without a clock can become unstable', text: "Chapter 6 met this disease in miniature as the race-around condition. The JK loop answered its own output while the enabling level stayed high. It was cured three ways, and each cure was a way of reinstalling a clock's authority inside the cell. The asynchronous circuit walks in without the cure, on purpose. Its loops are not a defect to be timed away. They are the machine itself. So instability is not an embarrassment this chapter apologises for. It is the chapter's whole subject. Later in this lesson, a one-loop circuit will refuse to rest anywhere in its census. Lesson 8.2 will watch two loops race each other through a transition. And chapter 9's synthesis flow will turn out to exist partly because keeping this ledger by hand is so hard. The design question of asynchronous logic is exactly this: which feedback arrangements rest, which wander, and which never stop." },
  { kind: 'heading', text: 'The excitation-variable view' },
  { kind: 'para', text: "Fix one feedback loop and give its two ends names. The whole chapter runs on this pair. The excitation variable $Y$ is what the combinational logic computes right now — a function of the external inputs and of whatever the loops are feeding back, $Y = f(x, y)$. It is the asynchronous counterpart of the next-state logic that chapter 6 built in front of every flip-flop. There, the logic drove a D input and waited for a pulse. Here, it drives a wire that turns around and comes home. The secondary variable $y$ is what the loop presently holds — the excitation as it was one trip around the feedback path ago, arriving back as an input. The law binding them is almost too plain to write down. After the loop delay $\\Delta t$, the secondary takes the excitation's value, $y(t + \\Delta t) = Y(t)$. The clocked machine said: 'at the next pulse, Q takes the value D had.' The asynchronous machine says: 'after $\\Delta t$, $y$ takes the value $Y$ had'. And it says it continuously — on every wire, every time anything changes, not once per pulse. That difference is the entire budget of trouble. The chapter spends on nothing else." },
  { kind: 'equation', latex: 'y(t + \\Delta t) = Y(t)', note: "The loop law: one trip around the feedback path takes $\\Delta t$ to turn the present excitation into the future secondary. Nobody buys the delay. It is the gates' own propagation delay along the loop — the same physics that separates the logic families of section 1.7." },
  { kind: 'para', text: "Both variables named, stability becomes a one-line definition, and everything in the chapter is built on it. A loop — more precisely, a total state of the circuit — is stable exactly when the excitation equals the secondary: $Y = y$. What does that mean? If the two agree, the loop is arguing with itself in agreement. The logic recomputes the very value already on its way home. So after $\\Delta t$ nothing changes. And after that, nothing changes either. The machine rests. It is like a see-saw with two children of exactly the same weight: nothing tips, nothing moves. If they differ, the loop is in motion. The value on the wire is about to change, because one $\\Delta t$ from now, the secondary takes the excitation's present value. The instant it does, the logic is computing with a new $y$, and it produces a new $Y$, which travels home in its turn. And notice carefully what stability is not. It is not a property of the circuit alone. The same wiring can rest at one input value and race at another. The SR latch ahead rests somewhere in each of its four input columns. The oscillation witness later in this lesson has no resting cell anywhere. Stability belongs to the cell, and a cell is input and secondary together." },
  { kind: 'formula', name: 'The stability condition', latex: 'Y = y', note: "The one-line test every cell of every flow table in this chapter must face. If the excitation the logic computes equals the secondary the loop holds, the cell rests. If not, the cell moves." },
  { kind: 'para', text: "Now count. The chapter's central bookkeeping device is a census, and the census needs its size stated exactly. The **total state** of an asynchronous circuit is the pair (input vector, secondary vector): what the world is doing and what the loops are holding, jointly and simultaneously. A circuit with $n$ input variables and $m$ secondary variables therefore has $2^n \\times 2^m$ total states: $2^n$ input columns crossed with $2^m$ secondary rows. Our running example — two inputs, two secondaries — counts $2^2 \\times 2^2 = 4 \\times 4 = 16$ total states. Every one of the 16 must be examined for stability before the circuit can be trusted. Think of a teacher checking every seat before the class photo: no chair may be left unchecked. That sounds like a lot of counting. It is — the same exhausting honesty as 2.4's gate census and 7.1's 32-row mux-law census. Never assert a property of a machine you have not counted, cell by cell. The census also has a canonical drawing: the flow table. Input vectors label the columns. Secondary vectors label the rows. Each cell holds the excitation the logic computes for that total state. Circling the cells where $Y = y$ turns the table into a map of every place the machine can rest. And finding a column with no circle at all is the census's way of screaming." },
  { kind: 'equation', latex: '2^n \\times 2^m', note: "Count the census this way: $n$ inputs give $2^n$ columns, and $m$ secondaries give $2^m$ rows. The 2-input, 2-secondary running example counts $4 \\times 4 = 16$ total states. The SR latch, with one secondary, counts $4 \\times 2 = 8$." },
  { kind: 'terms', items: [
    { term: 'Excitation variable', def: "the value $Y$ a feedback loop's combinational logic computes right now, from the external inputs and the secondaries. It is the loop's next-state proposal — the asynchronous counterpart of the D input a clocked next-state logic drives." },
    { term: 'Secondary variable', def: "the value $y$ a loop presently holds — the excitation as it was one trip around the feedback path ago, returned to the logic as an input. The set of secondaries is the circuit's state. Each one obeys the loop law $y(t + \\Delta t) = Y(t)$." },
    { term: 'Total state', def: "the pair (input vector, secondary vector) — one cell of the $2^n \\times 2^m$ census. Stability is a property of a total state. The same circuit rests at one input value and moves at another." },
    { term: 'Fundamental mode', def: "the two-promise contract for asynchronous circuits. Promise one: only one input changes at a time. Promise two: the circuit is stable when it changes. Every legal transition is then a single-input walk between neighbouring columns of the flow table." },
    { term: 'Pulse mode', def: "the contrast family. Inputs arrive as pulses, never two at once. The state changes only on a pulse. And the circuit is stable between pulses." },
  ] },
  { kind: 'heading', text: 'Fundamental mode: the two-assumption contract' },
  { kind: 'para', text: "The census says where the machine can rest. Nothing yet says when anything is allowed to happen — and with the clock gone, something must supply the missing discipline. The supply is **fundamental mode**, and it is stated as two assumptions about the circuit's environment. First, only one input variable changes at a time. Second, the change is made only when the circuit is stable — never while a loop is still in motion. Only step off a swing when it has stopped. Both halves earn their place. Why one at a time? Because 'simultaneous' input changes are physically meaningless in a machine whose wires have different lengths. Two signals launched together from two different switches travel two different paths. They reach the gates in an order nobody chose and nobody can predict. Analysis cannot follow a move it cannot put in order, so fundamental mode forbids the move outright. Why only from stability? Because a change launched mid-transient interleaves two motions. The loops have not finished answering the last change. There is no well-defined cell the machine is 'in'. The census walk has no origin to walk from. Together the two assumptions buy the analyst exactly one clean move at a time — from a resting cell, across one column of the table, then all the time needed to settle before the next move. Lesson 8.2 shows what breaks when even this is not enough: races between secondaries, and the essential hazard, where one input change reaches different parts of the circuit at different times." },
  { kind: 'callout', tone: 'definition', title: 'Fundamental mode — the two assumptions', text: "An asynchronous circuit operates in fundamental mode when (1) only one input variable changes at a time, and (2) the circuit is stable before that change arrives. The pair is a contract with physics, not a property of the wiring: the designer promises the environment will obey both laws, and in exchange every transition is a single-input walk between neighbouring columns of the flow table. Break assumption (1) and the analysis has no order to follow; break assumption (2) and it has no origin to start from. In five-year-old words: think of a child crossing a stream on stepping stones. One foot moves at a time. And it only moves while the child is standing still on a stone. Move a foot while hopping, and nobody — not even the child — can say where the next step lands." },
  { kind: 'para', text: "Fundamental mode is not the only way to discipline a clockless machine. The chapter's title names the second: **pulse mode**. Here the inputs are not levels but pulses — brief excursions that return to rest — and the census reads: inputs arrive as pulses, never two at once; the state changes only on a pulse; and the circuit is stable between pulses. The contrast is worth a table, because the two modes quiet the same anxiety at different places. Fundamental mode polices the inputs' behaviour while letting them be levels held as long as the world pleases. Pulse mode polices their very shape — and gains something fundamental mode cannot offer. Since a pulse is assumed over before a new state can circulate around the loops, a pulse-mode circuit never has to watch an input level and an answering output fight for the same wire at the same time. Chapter 6 smuggled the idea past us once already. The pulse-width cure for the race-around condition was a pulse-mode discipline wearing a clocked badge. Computer Organization will meet the family again in bus handshaking, where a request and its acknowledgement are exactly two signals agreeing never to be simultaneous. Both families are genuinely asynchronous — neither contains a clock anywhere. And both inherit the chapter's central worry: state held in loops of wire and gate delay, with no edge to tidy up afterwards." },
  { kind: 'table', caption: 'Fundamental mode versus pulse mode — the level/pulse contrast pair', head: ['', 'Fundamental mode', 'Pulse mode'], rows: [
    ['What the inputs are like', 'Levels — held as long as the world pleases', 'Pulses — brief excursions that return to rest'],
    ['Changing at the same time', 'Forbidden by law: exactly one input changes at a time', 'Never two pulses at once, by construction'],
    ['When the state may change', 'On a single-input change made from a stable cell', 'Only on a pulse — never between pulses'],
    ['Between events', 'The loops must settle and rest before the next change', 'The circuit is stable between pulses'],
  ] },
  { kind: 'para', text: "The contract is stated and the census is counted, so we can at last read a real table. The specimen is the oldest memory device in the book: the SR latch. 6.1 built it as cross-coupled gates and then locked it behind clocked discipline for two chapters. Read at asynchronous level, it is one feedback loop — a single secondary $y$, two inputs $S$ and $R$, and the excitation $Y = S + R'y$. The next section derives that formula gate by gate. We take it on loan here, because it makes the census walk concrete. The table has four input columns — the pairs $(S,R) = (0,0), (0,1), (1,1), (1,0)$ in Gray order, so that neighbouring columns differ in exactly one input. That is precisely the fundamental-mode move. The columns cross two secondary rows, $y = 0$ and $y = 1$: four pairs times two secondaries, $4 \\times 2 = 8$ total states. The reading discipline is one rule: a cell rests if $Y = y$ and moves if not. Walk it column by column below. And note, before you do: this exact exercise — spotting the circled cells of a flow table — is a repeat mark in the GATE examination's Digital Logic section." },
  { kind: 'figure', caption: "The SR-latch flow table for the excitation $Y = S + R'y$. Four input columns in Gray order — each adjacent pair differs in exactly one input, the fundamental-mode move — crossed with two secondary rows. A circled entry is stable ($Y = y$); an arrowed entry moves to the row the arrow names. The tinted $(0,0)$ column is the memory column: both rows stable, so the latch holds its bit. Settlements: $(1,0)$ at $y = 1$ (set), $(0,1)$ at $y = 0$ (clear), $(1,1)$ at $y = 1$ — the single-output idealization. Four input pairs × two secondaries = 8 total states, 5 stable and 3 in motion.", svg: dld81SrlatchFlowSvg() },
  { kind: 'example', title: 'Illustration 1. The SR-latch census walked column by column', steps: [
    "Take the excitation on loan: $Y = S + R'y$, derived gate by gate in the next section. Read every cell against the one-line test: a cell rests exactly when $Y = y$. The four columns are the input pairs $(S,R) = (0,0), (0,1), (1,1), (1,0)$. A fundamental-mode move is always one column left or right.",
    "Now the memory column, $(S,R) = (0,0)$. At $y = 0$ the excitation is $Y = 0 + 1 \\cdot 0 = 0$, and $Y = y$ — stable. At $y = 1$ it is $Y = 0 + 1 \\cdot 1 = 1$, again $Y = y$ — stable. One column, two resting cells. The latch holds whichever bit it already had, with no clock in sight.",
    "So, the set column, $(S,R) = (1,0)$. At $y = 0$, $Y = 1 + 1 \\cdot 0 = 1 \\ne 0$ — in motion. The loop rises to $y = 1$, where $Y = 1 = y$ — and rests. The column settles at $y = 1$: set.",
    "Check the clear column, $(S,R) = (0,1)$. At $y = 0$, $Y = 0 + 0 \\cdot 0 = 0 = y$ — stable. At $y = 1$, $Y = 0 \\ne 1$ — in motion. The loop falls to $y = 0$ and rests there. The column settles at $y = 0$: clear.",
    "Hence the fourth column, $(S,R) = (1,1)$. Here $Y = 1 + 0 \\cdot y = 1$ on both rows, so the $y = 1$ cell rests while the $y = 0$ cell rises. The column settles at $y = 1$. That is the single-output idealization. The forbidden pair $S = R = 1$ tells its real story in the two-output cross-coupled census of 6.1, and it returns in the next section.",
  ], answer: "Column by column: $(0,0)$ holds two stable states — the memory column; $(1,0)$ settles at $y = 1$ — set; $(0,1)$ settles at $y = 0$ — clear; $(1,1)$ settles at $y = 1$ in the single-output idealization. The census: $4 \\times 2 = 8$ total states, of which 5 are stable and 3 are in motion." },
]

// ==================== seat 81 — part-dld81-b.ts ====================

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
  { kind: 'para', text: "The machinery is now on the bench: excitation, secondary, total state, and the fundamental-mode contract. It deserves a worthy first customer — the oldest circuit in this book. Take the SR latch of 6.1. Refuse to remember that chapters 6 and 7 ever clocked it. Ask the async question plainly: what does the loop compute? Section 1’s block diagram says how to find out. Open the feedback path and name the two signals the opening creates. The excitation $Y$ is what the combinational residue computes from the inputs and the loop’s present value. The secondary $y$ is what the loop presently holds. Then write one equation. For the latch that equation has been on file since 6.1: the characteristic equation $Q(t+1) = S + R'Q$, derived on the six legal rows of the cross-coupled pair. The async reading simply retimes it. The clocked promise “the state after the next pulse” becomes the feedback promise “the value the loop computes now, delivered to $y$ after the loop delay $\\Delta t$”:" },
  { kind: 'equation', latex: "Y = S + R'y", note: "The SR-latch excitation in the single-output idealization: one feedback loop, one excitation variable, one secondary. The right side is 6.1’s characteristic equation wearing async clothes. It no longer promises the state after the next clock pulse. It promises the value the feedback logic is computing right now — and the secondary receives it after the loop delay $\\Delta t$." },
  { kind: 'para', text: "The name single-output idealization must be paid for honestly before the census earns anything. The physical latch of 6.1 was a *cross-coupled pair* — two gates, two outputs, $Q$ and $Q'$, each feeding the other. Our model tracks only one of the two loops. It promotes $Q$ to the secondary $y$ and declines to see the second output at all. On every legal input, where $SR = 0$, the idealization and the wired pair agree cell for cell. That is exactly why 6.1 could use the one-line law in the first place. On the forbidden input $S = R = 1$ they will disagree — the silicon does something the one-loop model cannot even express. When the census reaches that column, we will flag the disagreement rather than hide it. This is the honest shape of modelling: a smaller machine that agrees where it is used and confesses where it is not." },
  { kind: 'para', text: "Now take the census. The input vector $(S, R)$ prices four columns. The single secondary prices two rows. Section 2’s law totals the census at $2^2 \\times 2^1 = 8$ total states — the same bill the gated D latch will pay in the next section, because steering gates spend inputs, not loops. Each cell holds one number: the excitation $Y$ evaluated at that column and row. The reading rule is Section 2’s definition of stability. The cell is stable iff $Y = y$. Walk it column by column. In $(S,R) = (0,0)$ the equation collapses to $Y = y$ on both rows, so both cells are stable — the memory column. In $(1,0)$ the excitation reads $Y = 1 + y = 1$ on both rows. The $y = 0$ cell rises, the $y = 1$ cell rests, and the whole column settles at $y = 1$ — set. In $(0,1)$ the excitation reads $Y = 0 + 0 \\cdot y = 0$ on both rows, and the column settles at $y = 0$ — clear." },
  { kind: 'table', caption: "The SR-latch fundamental-mode census — the excitation $Y = S + R'y$ evaluated over four input columns against two secondary rows. Bold cells are stable ($Y = y$): they are the cells a flow table circles. Column $(S,R) = (0,0)$ is the only one holding two stable cells — that is why it is the memory column. The $(1,1)$ column’s verdict belongs to the idealization alone, as the next paragraph confesses.", head: ['Secondary', '$(S,R) = (0,0)$', '$(S,R) = (0,1)$', '$(S,R) = (1,0)$', '$(S,R) = (1,1)$'], rows: [
    ['$y = 0$', '**$Y = 0$ — stable**', '$Y = 0$ — stable', '$Y = 1$ — rises', '$Y = 1$ — rises'],
    ['$y = 1$', '**$Y = 1$ — stable**', '$Y = 0$ — falls', '**$Y = 1$ — stable**', '**$Y = 1$ — stable**'],
    ['column verdict', 'two stable cells — memory', 'settles at $y = 0$ — clear', 'settles at $y = 1$ — set', 'settles at $y = 1$ — the forbidden pair lives in the two-output model'],
  ] },
  { kind: 'para', text: "The fourth column is where the idealization pays its debt. Evaluated as written, the excitation at $(1,1)$ reads $Y = 1 + 0 \\cdot y = 1$, so the census settles at $y = 1$. That is the number the engine verified, and it is the number the table prints. But the wired pair does no such thing. With both inputs asserted, the cross-coupled NOR pair drives *both* outputs to 0. Complementarity — the very thing $Q$ and $Q'$ were named for — is broken. That is 6.1’s forbidden pair returning in async dress. And the danger is not the column itself but the exit. When both inputs drop together toward $(0,0)$, which gate releases first decides which memory the latch recovers into. Propagation delays settle that, not logic — a race, and 8.2’s whole subject. This is why 6.1 banned the input outright. The single-output census can print a verdict, but the two-output silicon cannot keep the promise. Flow-table stability questions are repeat marks in the GATE examination’s Digital Logic section, and the examiner’s favourite cell is this one — the column that is stable only in the model." },
  { kind: 'para', text: "Set the forbidden column aside and read what remains. The honest headline of this census is the first column. In $(S,R) = (0,0)$ the excitation degenerates to $Y = y$: the loop’s next value is its present value. That is the definition of stillness. Now pulse the set input — walk the column to $(1,0)$ for a moment. The excitation reads $Y = 1$, and the loop rises within one $\\Delta t$. Return the input to $(0,0)$ and the excitation becomes $Y = y$ again, with $y = 1$ now. The loop settles into the *other* stable cell of the same column and stays there. No clock was consulted at any point of that walk. The realization deserves to be said slowly. Chapters 6 and 7 never used the clock to hold bits. The hold path of every register in 7.1 was a wire from $Q$ back around the mux — this very loop, one level down. The clock’s job was never storage. It was scheduling: deciding *when* the loop was allowed to listen. Illustration 2 walks the pulse and watches the bit survive." },
  { kind: 'example', title: 'Illustration 2. The memory law pulse walk — set, release, and the bit survives', steps: [
    "Take the latch resting in the hold column at $(S,R) = (0,0)$ with $y = 0$. The census cell reads $Y = 0 + 1 \\cdot 0 = 0$, so $Y = y$ and the loop is still. That is a stable total state.",
    "Now pulse the set input. The column moves to $(S,R) = (1,0)$, and the excitation jumps to $Y = 1 + 1 \\cdot y = 1$ on both rows. The whole column pulls toward 1, exactly as the engine’s census records.",
    "So, after one loop delay $\\Delta t$, the secondary catches up: $y \\leftarrow Y = 1$. The cell now occupied — column $(1,0)$, row $y = 1$ — reads $Y = 1 = y$: stable. The set has landed, one $\\Delta t$ after the input moved. No clock pulse was needed.",
    "Now release the input. The environment walks the column back to $(S,R) = (0,0)$, and the excitation becomes $Y = 0 + 1 \\cdot 1 = 1$. The cell — hold column, row $y = 1$ — reads $Y = y$: stable again. The bit survived the input’s departure.",
    "Check the timing ledger: one $\\Delta t$ was spent on the write, none on the hold. The only quantity that mattered was the loop delay — a property of the gate family (1.7’s census of families), not of any schedule.",
    "Hence the memory law at async level. Pulse through $(1,0)$, return to $(0,0)$, and the loop holds $y = 1$ until someone pulses the clear column $(0,1)$. The engine pinned both halves — the pulse drives $Y = 1$, the return keeps $Y = y$.",
  ], answer: "One pulse, one return, and the excitation reads $Y = 1$ then $Y = y$: the written bit is held by feedback alone — no clock anywhere in the story." },
  { kind: 'callout', tone: 'theorem', title: 'The memory law at async level', text: "In the hold column $(S,R) = (0,0)$ the SR excitation collapses to $Y = y$ — stillness, by definition. The census’s two stable cells in that column are two different memories. Both $y = 0$ and $y = 1$ satisfy $Y = y$, so one column stores one bit with no clock and no schedule. What chapters 6 and 7 called flip-flop storage was always this column. The clocked circuits wrapped a scheduler around it, and the wrapper was so successful that the storage underneath was nearly forgotten. Fundamental mode removes the wrapper, and the storage stands alone. Hold is not something a clocked circuit does for a latch. It is what the latch is. In five-year-old words: the loop is a hallway, and a little message keeps walking around it. As long as the message comes home looking the way it left, the hallway remembers it. That remembering is storage." },

  // ============ SECTION 5 — the gated D latch at async level ============
  { kind: 'heading', text: 'The gated D latch at async level' },
  { kind: 'para', text: "6.1 met the forbidden column and cured it with steering. The gated D latch never lets the SR pair see both inputs at once. Two gates stand in front of the pair: $S = DE$ and $R = D'E$. The enable $E$ opens exactly one door, and the input $D$ decides which. So the product $S \\cdot R = DE \\cdot D'E = 0$ structurally, on every input, without a promise from anyone. Two guards stand at two doors, and their schedules never overlap. Run the steered circuit through the async machinery now. The input vector $(D, E)$ prices four columns, and the single secondary prices two rows. Section 2’s census law totals $2^2 \\times 2^1 = 8$ total states — the same bill as the bare latch, because the steering gates spent two input pins and no new loop. What the machinery wants is the excitation. It comes cheap: substitute the steering into the SR law and simplify." },
  { kind: 'derivation', title: 'From the steering gates to the gated-D excitation', statement: "Feed the steering $S = DE$, $R = D'E$ into the SR excitation $Y = S + R'y$ and simplify. The gated D latch’s fundamental-mode excitation falls out in three moves. The latch’s two regimes are visible in the algebra before any table is drawn.", steps: [
    { label: 'Substitute the steering', formula: "Y = DE + (D'E)'\\,y", explanation: "The enable gates both doors. With $E = 0$ neither door opens. With $E = 1$ exactly one of $D$ and $D'$ is presented, so the pair can never see $S = R = 1$. The forbidden column is unreachable by wiring, not by promise." },
    { label: 'Open the complement', formula: "Y = DE + (D + E')\\,y = DE + Dy + E'y", explanation: "De Morgan on $(D'E)' = D + E'$. The held bit now enters through two separate terms — one carrying the input’s level, one carrying the loop’s." },
    { label: 'Absorb the covered term', formula: "Y = DE + E'y", explanation: "The middle term $Dy$ is covered by its neighbours. Whenever $D = y = 1$, either $E = 1$ makes $DE = 1$, or $E = 0$ makes $E'y = 1$. It is the same covering argument 3.1’s map readings traded on, done here in one line." },
  ], result: "$Y = DE + yE'$ — the gated-D excitation. One term per regime: the enable selects between writing the input and holding the loop." },
  { kind: 'formula', name: 'The gated-D excitation law', latex: "Y = DE + yE'", note: "Two regimes, two terms. When $E = 1$ the law forces $Y = D$ — the write. When $E = 0$ it forces $Y = y$ — the hold. The engine verified all eight total states of this excitation. The census below prints every one, and the figure draws the split." },
  { kind: 'para', text: "Read the census the way the engine did, regime by regime. The enabled columns write. At $(D,E) = (0,1)$ the excitation reads $Y = 0$ on both rows, so the column settles at $y = 0$. At $(1,1)$ it reads $Y = 1$ on both rows and settles at $y = 1$. In both cases the loop takes the input — that is the whole meaning of “writes $D$”. The disabled columns hold. At $(D,E) = (0,0)$ and $(1,0)$ alike the excitation is $Y = y$: four stable cells in a row-pair, and the $D$ column is a don’t-care. Rows 1 and 5 of the figure read identically, and rows 2 and 6 read identically, because while $E = 0$ the input is simply not wired to anything the loop can see. Six of the eight total states are stable. The two unsettled cells are exactly the writes against the held bit — row 4, writing 0 over a held 1, and row 7, writing 1 over a held 0 — and each pulls toward the value being written. And where the SR census needed a confession, this one needs none. The steering gates spent themselves making the dangerous column unreachable, so no cell of this census is forbidden. A door left open lets the world walk in; a door shut tight lets the room keep what it had." },
  { kind: 'figure', caption: "The gated-D latch census — all eight total states of the excitation $Y = DE + yE'$. Green rows hold ($E = 0$: $Y = y$, four stable cells). Blue rows write ($E = 1$: $Y = D$ — the cell either lands on $D$ or pulls toward it). Stable $Y$ values are circled. The two unsettled rows are the writes against the held bit, each pulling toward the written value. While $E = 0$ the $D$ column is a don’t-care — rows 1 and 5 agree, rows 2 and 6 agree.", svg: dld81GatedDLatchSvg() },
  { kind: 'para', text: "Now read the excitation as a multiplexer: $Y = E \\cdot D + E' \\cdot y$. A mux is a railway switch: it picks which track the train takes. Chapter 7 opened with this exact equation. 7.1’s parallel-load law, $d = L \\cdot I + L' \\cdot Q$, wired a 2-to-1 mux ahead of every flip-flop in the register. The select line chose between the input bus and the held bit, verified row by row in the 32-row census. The clock decided when the mux’s answer would be sampled into the register. The gated-D excitation is the same mux with the sampler deleted. $E$ takes the select role, $D$ is the input bus, $y$ is the held bit, and the answer acts the moment it is computed. The law survives because the job survives — select between new data and held data — and it survives unchanged, term for term. What changed is the timing. The register bit trusted its mux only at an edge. The latch trusts its mux continuously. Everything this chapter has to say about hazards, races and oscillation lives inside that difference." },
  { kind: 'callout', tone: 'insight', title: 'The mux law, clock-free', text: "7.1 needed $d = L \\cdot I + L' \\cdot Q$ because the register’s storage was an edge-triggered flip-flop — a device that ignores its input except at one instant. So the choosing had to be finished before the instant arrived. The gated-D excitation $Y = DE + yE'$ is the same choosing. But the storage is the loop itself, and the loop never stops listening. Same equation, two levels of the timing hierarchy. Sampled at an edge, it is a register bit. Acting continuously, it is a latch bit — and acting continuously, as the next section will show, is not always survivable. In five-year-old words: a latch listens all the time; a flip-flop only listens when the bell rings." },
  { kind: 'para', text: "Level-sensitivity is the property that makes the latch two circuits in one. The census shows both faces in a single flow table. While $E = 1$ the excitation is $Y = D$ regardless of $y$. The held bit is a don’t-care, the feedback is irrelevant, and for the entire enabled interval the circuit is a combinational circuit — an input driving an output through gates. While $E = 0$ the excitation is $Y = y$. The input is a don’t-care, the loop closes on itself, and the circuit is pure memory. One async circuit, wearing a combinational hat — and the hat changes on a level, not on an edge. The consequence is honest: writing is an interval, not an event. It is less like a snapshot and more like a video: everything the data does while the gate is open gets recorded. There is no instant at which “the bit was taken” can be named. So everything $D$ does while $E = 1$ is written — including the transient glitches a combinational path can emit, the disease 8.2 will name precisely as the static hazard. That is why 6.1’s first race-around cure was pulse-width discipline. Hold $E$ open only as long as you want the door open, and drop it only after the loop has settled. The ripple counter of 7.2 was already living this way — each stage clocked off its neighbour’s output, no master tick anywhere — and its timing law was the price of that freedom, paid down the chain." },
  { kind: 'terms', items: [
    { term: 'memory column', def: "The input column of a fundamental-mode census in which every secondary row is stable. For the SR latch it is the column $(S,R) = (0,0)$: $Y = y$ holds on both rows, and the loop stores one bit with no clock. The column’s stable cells are the stored values." },
    { term: 'single-output idealization', def: "The model that collapses a cross-coupled pair to one excitation $Y$ and one secondary $y$, deliberately blind to the second output. It agrees with the wired pair wherever $SR = 0$. It parts company on the forbidden pair, where the two-output circuit breaks complementarity." },
    { term: 'transparent regime', def: "The enabled interval of a gated latch. With $E = 1$ the excitation is $Y = D$, independent of the held bit, so the output follows the input combinationally — the loop behaves as a wire for as long as the enable lasts." },
    { term: 'level-sensitive', def: "Acting for as long as an input level persists, rather than at an instant: writing is an interval, not an event. The gated D latch is level-sensitive. The edge-triggered flip-flop of 6.1 is the clocked cure for exactly this property." },
  ] },

  // ============ the bridge into section 6 — the oscillation witness ============
  { kind: 'para', text: "Every census drawn in this lesson so far has had somewhere to rest. Every column held at least one stable cell, so the loop could always stop moving. The chapter’s honest cost is the circuit that cannot. Take a single loop whose excitation is $Y = xy'$, and hold the input at $x = 1$. The excitation becomes $Y = y'$. On the row $y = 0$ it reads 1. On the row $y = 1$ it reads 0. Both rows fail the stability test $Y = y$. The engine’s census returns no circled cell anywhere in that column: no stable state exists. With nothing to rest on, the loop complements itself once per delay — $y^+ = \\lnot y$, a square wave at the gate-delay period. The figure traces it: eight loop delays, eight toggles, one full period every $2\\Delta t$. 6.1’s race-around — the level-triggered JK with $J = K = 1$ complementing once every propagation delay — was this disease with a clock wrapped around it. Section 6 strips the wrapper away and names what is left." },
  { kind: 'figure', caption: "The oscillation witness — a single loop with excitation $Y = xy'$ held at $x = 1$. No stable cell exists, so the secondary complements itself once every loop delay $\\Delta t$. The $y$ trace is a square wave of period $2\\Delta t$ — the red dots mark the eight toggle instants. The excitation $Y = y'$ is its exact complement at every instant, and after each delay the loop copies $Y$ into $y$. This is 6.1’s race-around, with the clock stripped away.", svg: dld81OscillatorSvg() },
]

// ==================== seat 81 — part-dld81-c.ts ====================

// ---------------------------------------------------------------------------
// Seat 8.1 part c — 'Designing Without the Clock', the LAST third.
// Owns section 6 (the oscillation witness), section 7 (the close), the quiz
// (V-DLD81 key [3, 0, 1, 4, 2]) and the exercises.
// Orchestrator registry for this part: the builders dld81PulseModeSvg and
// dld81TotalStateSvg are defined HERE and called only by this file's exercise
// solutions (the pulse-vs-level contrast strip and the 4 × 4 = 16 total-state
// grid). Parts a and b own their own builders; nothing is imported across
// part files.
// ---------------------------------------------------------------------------

export function dld81PulseModeSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 600 254" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="The level and pulse input contrast drawn as three aligned timing traces on one shared time axis. The top trace x is a level input: it rises once and stays high across many gate-delay periods before falling, a held sea the circuit may keep responding to, with a dimension line marking the hold. The middle trace p is a pulse-mode input: two short non-overlapping pulses, never two at once, with small dots marking the counted rising edges. The bottom trace q is the state: it steps only at the two pulse edges, up at the first pulse and down at the second, and rests unchanged between pulses and everywhere else.">`
  s += `<text x="300" y="20" text-anchor="middle" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>the level/pulse contrast — two input families</text>`
  // trace 1: the level input, held across many gate-delay periods
  s += `<text x="86" y="55" text-anchor="end" font-size="12" fill="${ink}" ${halo}>x (level)</text>`
  s += `<path d="M 100 62 H 160 V 40 H 470 V 62 H 560" fill="none" stroke="${ink}" stroke-width="2"></path>`
  s += `<line x1="160" y1="72" x2="470" y2="72" stroke="${muted}" stroke-width="1"></line>`
  s += `<line x1="160" y1="68" x2="160" y2="76" stroke="${muted}" stroke-width="1"></line>`
  s += `<line x1="470" y1="68" x2="470" y2="76" stroke="${muted}" stroke-width="1"></line>`
  s += `<text x="315" y="89" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>the level is held — many gate-delay periods of it</text>`
  // trace 2: the pulse-mode input, two short non-overlapping pulses
  s += `<text x="86" y="125" text-anchor="end" font-size="12" fill="${ink}" ${halo}>p (pulse)</text>`
  s += `<path d="M 100 132 H 200 V 110 H 230 V 132 H 340 V 110 H 370 V 132 H 560" fill="none" stroke="${accent}" stroke-width="2"></path>`
  s += `<circle cx="200" cy="132" r="3.5" fill="${accent}"></circle>`
  s += `<circle cx="340" cy="132" r="3.5" fill="${accent}"></circle>`
  s += `<text x="215" y="150" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>pulse 1</text>`
  s += `<text x="355" y="150" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>pulse 2</text>`
  s += `<text x="465" y="150" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>stable between pulses</text>`
  // trace 3: the state, stepping only at pulse edges
  s += `<text x="86" y="215" text-anchor="end" font-size="12" fill="${ink}" ${halo}>q (state)</text>`
  s += `<path d="M 100 222 H 200 V 200 H 340 V 222 H 560" fill="none" stroke="${accent2}" stroke-width="2"></path>`
  s += `<circle cx="200" cy="222" r="3.5" fill="${accent2}"></circle>`
  s += `<circle cx="340" cy="200" r="3.5" fill="${accent2}"></circle>`
  s += `<text x="330" y="240" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>the state steps only at pulse edges — it rests between them</text>`
  s += `</svg>`
  return s
}

export function dld81TotalStateSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const cols = [126.5, 211.5, 296.5, 381.5]
  const rows = [98, 158, 218, 278]
  const codes = ['00', '01', '10', '11']
  // the excitation Y1Y0 each cell computes, indexed [row y1y0][column x1x0],
  // for Y1 = x1 + y1 and Y0 = x1'x0 + x1y0
  const cell = [
    ['00', '01', '10', '10'],
    ['00', '01', '11', '11'],
    ['10', '11', '10', '10'],
    ['10', '11', '11', '11'],
  ]
  // stable exactly where the printed excitation equals its row code
  const stable = [
    [true, false, false, false],
    [false, true, false, false],
    [true, false, true, true],
    [false, true, true, true],
  ]
  let s = ''
  s += `<svg viewBox="0 0 440 344" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="The total-state grid of the two-loop machine: four input columns x1x0 equal to 00, 01, 10 and 11 across four secondary rows y1y0 equal to 00, 01, 10 and 11 — sixteen cells, each printing the excitation Y1Y0 it computes. Eight cells are circled in green where the excitation equals the secondary: column 00 at rows 00 and 10, column 01 at rows 01 and 11, and columns 10 and 11 each at rows 10 and 11 — two stable cells per column, so no column is without a stable cell.">`
  // corner labels: rows run down, columns run across
  s += `<text x="50" y="27" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>y1y0 ↓</text>`
  s += `<text x="50" y="44" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>x1x0 →</text>`
  // column headers
  for (let i = 0; i < 4; i++) {
    s += `<text x="${cols[i]}" y="58" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${codes[i]}</text>`
  }
  // the 4 x 4 grid itself
  s += `<rect x="84" y="68" width="340" height="240" fill="none" stroke="${ink}" stroke-width="1.6"></rect>`
  for (let i = 1; i < 4; i++) {
    s += `<line x1="${84 + i * 85}" y1="68" x2="${84 + i * 85}" y2="308" stroke="${ink}" stroke-width="1"></line>`
  }
  for (let i = 1; i < 4; i++) {
    s += `<line x1="84" y1="${68 + i * 60}" x2="424" y2="${68 + i * 60}" stroke="${ink}" stroke-width="1"></line>`
  }
  // row headers
  for (let i = 0; i < 4; i++) {
    s += `<text x="50" y="${rows[i] + 4}" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${codes[i]}</text>`
  }
  // cells: stable ones circled and weighted, unstable ones muted
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (stable[r][c]) {
        s += `<ellipse cx="${cols[c]}" cy="${rows[r]}" rx="26" ry="15" fill="${success}" fill-opacity="0.12" stroke="${success}" stroke-width="1.5"></ellipse>`
        s += `<text x="${cols[c]}" y="${rows[r] + 4}" text-anchor="middle" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>${cell[r][c]}</text>`
      } else {
        s += `<text x="${cols[c]}" y="${rows[r] + 4}" text-anchor="middle" font-size="12.5" fill="${muted}" ${halo}>${cell[r][c]}</text>`
      }
    }
  }
  s += `<text x="254" y="332" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>16 total states — 8 stable cells circled (Y = y)</text>`
  s += `</svg>`
  return s
}

// ---------------------------------------------------------------------------
// SECTION 6 — THE OSCILLATION WITNESS
// ---------------------------------------------------------------------------

export const blocks81c: Block[] = [
  { kind: 'heading', text: 'The oscillation witness — the honest cost' },

  { kind: 'para', text: 'The stability census has been kind to us so far. Every column of the SR latch held at least one cell where the excitation agreed with the secondary — the memory column held two. And the gated D latch settled wherever its enable sent it. But the definition we have been using makes no promise that such a cell exists. A cell of the total state is stable exactly when $Y = y$. Nothing forces a combinational circuit with feedback to compute an excitation that ever agrees with the secondary it is fed. The opening section of this lesson carried Mano’s warning in its plainest form — feedback without a clock can become unstable. A debt recorded in an opening section is always called in later on. Here is the collection notice: the smallest circuit in the chapter that refuses to settle. One input, one secondary, and the excitation $Y = xy′$.' },

  { kind: 'para', text: 'Hold the input at $x = 1$ and read the excitation. It collapses to $Y = y′$: pure inversion. The combinational half of the circuit is an inverter, and the inverter’s output is fed straight back into its own input through the loop delay. Now walk the column. On the row $y = 0$ the excitation reads $Y = 1$: the loop is commanded to rise, so one delay later the secondary is 1. On the row $y = 1$ the excitation reads $Y = 0$: the loop is commanded to fall. The two total states $(1, 0)$ and $(1, 1)$ point at each other. Each one’s excitation names the other, and neither satisfies $Y = y$. The $x = 1$ column of the census has **zero stable cells**. The machine walks $(1,0) \\to (1,1) \\to (1,0) \\to (1,1)$ for as long as power holds. One flip per gate-delay period — so a full up-and-down cycle costs two. Picture a ball bouncing: down, up, down, up, never stopping. The loop’s own delay line is the drumbeat. The output is a square wave tuned by physics alone, with no designer anywhere in the tuning.' },

  { kind: 'derivation', title: 'Why the x = 1 column has no stable cell', statement: 'The circuit $Y = xy′$ is held at $x = 1$. Show that no row of that column can satisfy the stability condition $Y = y$. Conclude that the column has no stable state at all.', steps: [
    { label: 'Substitute the held input', formula: "Y = 1 \\cdot y′ = y′", explanation: 'With $x = 1$ the product collapses: the excitation is the complement of the secondary, whatever the secondary happens to be. The loop is an inverter feeding itself.' },
    { label: 'Test the low row', formula: "y = 0 \\;\\Rightarrow\\; Y = 1", explanation: 'The total state $(1, 0)$ commands the secondary to rise after the loop delay, so the cell is unstable.' },
    { label: 'Test the high row', formula: "y = 1 \\;\\Rightarrow\\; Y = 0", explanation: 'The total state $(1, 1)$ commands the secondary to fall, so this cell is unstable too — the column fails the test on both of its rows.' },
    { label: 'Apply the stability test', formula: "Y \\ne y \\text{ on both rows}", explanation: 'The definition asks for $Y = y$. The column offers $Y = y′$ instead. No delay value repairs a contradiction — a slower loop only rings slower.' },
  ], result: 'The $x = 1$ column has zero stable cells. The total states $(1,0)$ and $(1,1)$ form a closed two-cell cycle, and the circuit oscillates at the gate-delay period. This is the instability the opening section warned about, now met in person.' },

  { kind: 'para', text: 'Notice what the oscillation does to the *analysis*, not just to the voltage. The flow-table method of this chapter works by circling the stable cells and naming them. A circled cell is a state the machine can be said to **hold**. The table’s arrows are promises about how one held state yields to the next. A column with no circled cell gives the method nothing to name. The circuit is not broken in the sense of computing a wrong output. It is broken in the sense of not being a memory at all. What it *is*, incidentally, is a timing source. The ring oscillator of engineering practice is exactly this loop — an inverter closed on itself, run in earnest to measure a fabrication line’s gate delay. The disease and the instrument are the same circuit. Only the intention differs.' },

  { kind: 'para', text: 'You have met this disease before, wearing a clock. Section 6.1 diagnosed the **race-around condition**. A level-triggered JK flip-flop with $J = K = 1$, driven by a pulse held longer than the loop’s propagation delay, toggles not once inside the pulse but repeatedly. The output races around, flip after flip, for exactly as long as the level stays up. Read that condition structurally, and it is the sentence we just proved: a feedback loop allowed to see its own consequences and act on them again, and again, because the input level is still asserted to enable it. The pure asynchronous oscillator is the race-around condition with the clock deleted. There, the toggling was an episode. It lasted as long as one over-wide pulse and died when the pulse did. Here, with the input simply held at 1, the episode never meets an edge to end it. The sea has no shore.' },

  { kind: 'example', title: 'Illustration 3. The oscillator read as the race-around’s pure form', steps: [
    'Take the two machines side by side. One is the 6.1 level-triggered JK cell with $J = K = 1$, sitting on a wide pulse. The other is the loop $Y = xy′$ with its input held at $x = 1$.',
    'So, read the JK cell’s toggle row as an excitation. The feedback returns the cell’s own state to its input gates. While the pulse is up, the gates keep computing flip — the same law $y^+ = \\lnot y$ we proved for the loop, merely wearing a clock pin.',
    'Now, time the two. The JK cell toggles only while its pulse is held: shorten that pulse below the loop’s propagation delay and the race-around dies, because the level that enables the feedback is gone before the second flip can be seen. The loop at $x = 1$ has no pulse to shorten — the level *is* the pulse, held forever.',
    'Check both censuses. The JK cell’s race-around lives inside one over-wide pulse: repeated transitions until the pulse drops, and then the cell rests. The loop’s $x = 1$ column has zero stable cells on both rows. The transitions are not an episode the column recovers from — they are the column.',
    'Hence the three cures of 6.1, reread as one sentence each. Pulse-width discipline shortens the window so the feedback never sees its own echo. The master–slave pair blinds the loop to its own output while the gates are open. Edge triggering shrinks the window to an instant, so held stops being a word the input can say. Every cure is the same move — bound the feedback window — and the clocked discipline won because it makes that bounding automatic: the clock quantizes time into slices, and between slices the loop is deaf.',
  ], answer: 'The loop $Y = xy′$ at $x = 1$ is the race-around condition with the clock deleted: $y^+ = \\lnot y$ on both rows, no stable cell in the column, a square wave at the gate-delay rhythm — curable, as 6.1 showed, only by bounding the feedback window.' },

  { kind: 'callout', tone: 'warn', title: 'A column with no stable cell is a diagnosis, not a delay problem', text: 'When a stability census finds an input column where no row satisfies $Y = y$, the honest reading is that the circuit holds no state in that column — it rings at the gate-delay period. The tempting repair is to wait longer or slow the loop down. Both are category errors. A slower loop is still an inverter chasing its tail. It oscillates at a slower period, which changes the pitch of the failure, not the fact of it. No delay value can reconcile an excitation with a secondary it is built to contradict. The repair is structural: change the excitation so that agreement becomes possible. The SR latch’s law $Y = S + R′y$ keeps the $y$ term alive precisely so the quiet column can agree with itself. The memory law and the oscillation witness are the two faces of one choice. Keep the feedback term, and the loop can hold. Feed it the complement instead, and the loop can only sing. In five-year-old words: a recording plays back what you said into it. An echo only repeats the fact that you spoke. The loop with a feedback term is a recording; the loop with a contradicted term is an echo that never stops.' },

  { kind: 'para', text: 'This is the honest cost the chapter’s title advertised, and it explains in one stroke why the digital world clocked itself. The clock is not a convenience. It is a **containment field** for exactly this failure. A synchronous designer never asks whether a level might still be asserted when the loop comes around. The edge decides when the loop is allowed to look, and between edges the loop is deaf. An asynchronous designer has no such field. The designer must instead keep the two fundamental-mode promises by discipline — and the sections ahead will show how much machinery that discipline costs: race-free state assignments, controlled path delays, hazard-free covers. What the clock hides is not nothing. It is this square wave, waiting in any loop whose excitation contradicts its secondary.' },

  // -------------------------------------------------------------------
  // SECTION 7 — CLOSE
  // -------------------------------------------------------------------

  { kind: 'heading', text: 'Close — fundamental mode is a contract' },

  { kind: 'para', text: 'Here is the right way to carry this lesson out. It is the phrase we have been leaning on all along: **fundamental mode is a contract between the designer and physics**. The designer promises two things. Only one input changes at a time. And every change is made while the circuit is stable. Physics pays back with something remarkable: the flow table *predicts* the machine. Neither promise is arbitrary. Two inputs changed simultaneously is a fiction at gate scale. The wires have different lengths and loads. So what the circuit actually receives is one change, then the other, in an order the designer never chose. 8.2’s races are that hidden order made visible, and a critical race makes the machine’s destination depend on it. And a change launched while the circuit is still settling departs from a state that has no name yet. The flow table’s arrows all begin at circled cells, so an unsettled starting point leaves the analysis with nothing to say.' },

  { kind: 'para', text: 'What did this lesson build? Here is the inventory. The asynchronous block view: a combinational circuit with memory in the feedback paths, the memory being the gates’ own propagation delays. The excitation–secondary pair — $Y$ is what the logic computes, $y$ is what the loop holds — and the one-line stability law $Y = y$ that decides every cell. The total-state census: $n$ inputs and $m$ secondaries give $2^n \\times 2^m$ cells, and our two-input, two-secondary example ran $4 \\times 4 = 16$. The SR latch as a fundamental-mode circuit, $Y = S + R′y$, with its double-stable memory column at $(S, R) = (0, 0)$, its set column settling $y = 1$, its clear column settling $y = 0$, and its $(1, 1)$ column settling $y = 1$ in the single-output idealization — the forbidden pair living on in the two-output cross-coupled model, exactly as 6.1’s census left it. The gated D latch, $Y = DE + yE′$: writing when $E = 1$, holding when $E = 0$ — the 7.1 mux law rebuilt with no clock anywhere. It is the strongest hint yet that a latch is an asynchronous circuit wearing a combinational hat. And the oscillation witness: the one census that came back empty.' },

  { kind: 'para', text: 'Three doors open from here. The chapter takes them in order.' },

  { kind: 'list', items: [
    '**8.2 — Races and the essential hazards**: what happens when the contract is broken from either side. The user breaks it by changing two inputs at once, and the two secondaries race. From $y = 00$ with both excitations reading 11, the y1-first order settles $00 \\to 10$ while the y0-first order settles $00 \\to 01$ — when the destination depends on the order, the race is critical. Physics breaks it by delivering one intended change twice: an input reaching one part of the circuit on a short path and another part on a long one, so a single intended $0 \\to 1$ comes out $0 \\to 1 \\to 0$. The cures are structural — race-free assignments that put every required transition at Hamming distance 1, and delay ordering that makes the affected path the longest.',
    '**8.3 — The analysis procedure**: the census you have been running by hand, formalized into six steps. Label every feedback loop. Write the excitation equations. Plot the transition table. Circle the stable cells. Name the states. Write the outputs. Everything in this seat was those six steps in narrative dress.',
    '**COA and beyond — asynchronous handshaking**: real subsystems talk without a shared clock. The request/acknowledge handshake is fundamental mode scaled up to protocol. The arbiter problem — two requests at once — is the contract’s simultaneity ban confronting physics at system scale. Ch.9’s synthesis flow then hands much of the hazard bookkeeping to tools, but the flow table stays yours to read.',
  ] },

  { kind: 'para', text: 'The carry-out for your own study: the flow table is this unit’s signature artifact, and its stability cells are where the marks live. Every question in this family reduces to the one-line test you now own. Circle each cell where $Y = y$. Read what its column does to every other cell in it. The machine’s story falls out of the circles. Run that cold twice this week and once next, and 8.2’s races will arrive as an old acquaintance rather than a new disease.' },

  { kind: 'callout', tone: 'exam', title: 'The GATE lens — stability cells are quick marks', text: 'A recurring pattern in the GATE exam’s Digital Logic section: a transition table is handed over, and the ask is to circle the stable cells, name the states, or count the total states — minutes of marks for one line of law. The test is always $Y = y$. Three traps recur with it. The SR latch’s $(S, R) = (0, 0)$ column circles TWO cells, $y = 0$ and $y = 1$ — a candidate who circles only one has lost the memory row. The gated D’s $E = 0$ columns circle both rows — the hold is symmetric. And a column like the oscillator’s $x = 1$ circles nothing — any option that claims a settling there is lying. Before circling anything, write the census. $n$ inputs and $m$ secondaries mean $2^n \\times 2^m$ cells — our example’s 16. So a flow table with the wrong cell count was mistranscribed before you read a single entry.' },

  // ======================================================================
  // THE QUIZ — V-DLD81, key [3, 0, 1, 4, 2]
  // ======================================================================
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'A fundamental-mode circuit has excitation $Y$ and secondary $y$. When is a total-state cell stable? And why does that one condition carry the whole analysis?',
      options: [
        'The cell is stable when the input vector equals the secondary vector — matching codes are what the flow table circles.',
        'The cell is stable when the excitation is 0 — a quiet gate cannot push the loop anywhere.',
        'The cell is stable when the output $z$ tracks the input $x$ — stability is an input-to-output property.',
        'The cell is stable exactly when $Y = y$: the logic’s own computation agrees with what the loop already holds, so the next secondary equals the present one.',
        'The cell is stable when the feedback path is cut — an open loop cannot push itself anywhere.',
      ],
      answer: 3,
      explain: 'Correct — stability is a property of the loop, not of the input–output pair. The cell (input vector, secondary vector) is stable exactly when $Y = y$, because then the value the logic computes is the value the loop already holds, the delay $\\Delta t$ delivers the secondary back unchanged, and the machine has nowhere to move. Option 0 confuses the two halves of the total state: inputs and secondaries live in different worlds and need not match. In the SR memory column $(S, R) = (0, 0)$ the circuit is stable at BOTH $y = 0$ and $y = 1$ while the inputs sit at 00 — which would be impossible if stability required them to agree. Option 1 confuses calm with stability: $Y = 0$ is just an excitation value, and on the row $y = 1$ it is a command to fall — the opposite of stability. Option 2 drags the output $z$ into a question it cannot answer: outputs are read off the state, they do not define it, and a stable cell can carry either output value. Option 4 describes a combinational circuit — cutting the loop removes the memory, but the closed loop is the whole point. Stability is about what the closed loop does, not about escaping it.',
    },
    {
      q: 'The SR latch runs as a fundamental-mode circuit with $Y = S + R′y$. What does the input column $(S, R) = (0, 0)$ contain?',
      options: [
        'Two stable states — $y = 0$ and $y = 1$ both satisfy $Y = y$: the memory column, holding its bit with no clock in sight.',
        'One stable state, $y = 1$ — the set command lingers on after the inputs fall back to zero.',
        'One stable state, $y = 0$ — with both inputs low, the loop drains to zero and stays there.',
        'No stable state — the all-quiet input column is precisely where the circuit rings.',
        'Three stable states — the pair $y = 0$ and $y = 1$, plus the transitional cell between them.',
      ],
      answer: 0,
      explain: 'Correct — with $S = R = 0$ the law gives $Y = 0 + 1 \\cdot y = y$, so the excitation agrees with the secondary on BOTH rows. Both $y = 0$ and $y = 1$ are each stable, the column holds its bit by feedback alone, and no clock ever visits it. Option 1 mistakes the memory column for the set column: $(1, 0)$ is where the latch settles to the single stable $y = 1$, but that is a command column — its inputs are not quiet, which is the entire difference. Option 2 makes the symmetric error — the clear column $(0, 1)$ settles to $y = 0$; neither command column remembers, which is exactly why the quiet one is precious. Option 3 hands the quiet column the oscillator’s disease: ringing needs an excitation that contradicts the secondary, like $Y = y′$. The memory column is the one place the SR law cannot ring, because its $y$ term survives both inputs at zero. Option 4 offers three stable states in a column with only two rows — a census error before it is a logic error, since two rows can hold at most two stable cells.',
    },
    {
      q: 'The gated D latch runs at async level with $Y = DE + yE′$. With the enable high, $E = 1$, and the data at $D = 1$, what does the census say?',
      options: [
        'The loop holds whatever $y$ already carried — an enable only arms the memory, it does not write it.',
        'The excitation reduces to $Y = D = 1$, so the column settles at $y = 1$: the enable writes the data — the 7.1 mux law with the clock deleted.',
        'The column has no stable state — an asserted enable is the oscillator’s habitat.',
        'The loop clears to $y = 0$ — the enable selects the reset path of the internal SR pair.',
        'The loop sets $y = 1$ regardless of $D$ — the enable turns the latch into a pure set-dominant cell.',
      ],
      answer: 1,
      explain: 'Correct — with $E = 1$ the law collapses: $Y = D \\cdot 1 + y \\cdot 0 = D$, so with $D = 1$ the only stable cell of the column sits at $y = 1$. The enable writes the data, and the shape is 7.1’s mux law $d = L \\cdot I + L′ \\cdot Q$ rebuilt with no clock anywhere. Option 0 describes the other half of the census: $E = 0$ gives $Y = y$ with both rows stable — the hold. The enable does not merely arm the latch; it selects the write path outright. Option 2 needs an excitation that complements the secondary, the oscillator’s $Y = xy′$ at $x = 1$. The gated D law contains no $y′$ term anywhere, so it cannot ring. Option 3 describes the SR latch’s clear column $(S, R) = (0, 1)$ settling $y = 0$ — and with $D = 0, E = 1$ the D latch does clear too, but here $D = 1$, and the latch respects its data. Option 4 describes the SR latch’s $(1, 1)$ column, where the single-output idealization settles $y = 1$ no matter what — set-dominance. The D latch’s whole contract is that the data decides, not the enable.',
    },
    {
      q: 'The loop $Y = xy′$ is held at $x = 1$. What is the honest census of the $x = 1$ column?',
      options: [
        'It settles at $y = 0$ — the loop drains away, like the SR latch’s clear column.',
        'It settles at $y = 1$ — the loop fills up, like the SR latch’s set column.',
        'It holds its entry value — with the input steady, the loop is a memory column.',
        'It settles at $y = 0$ or $y = 1$ depending on the loop’s gate delay — a slow loop parks, a fast loop flips.',
        'No stable state exists: $y^+ = \\lnot y$ on both rows, so the loop oscillates at the gate-delay period — the race-around condition with the clock deleted.',
      ],
      answer: 4,
      explain: 'Correct — at $x = 1$ the excitation collapses to $Y = y′$, so the next value obeys $y^+ = \\lnot y$. The row $y = 0$ computes $Y = 1$, and the row $y = 1$ computes $Y = 0$. Neither row satisfies $Y = y$, the column has zero stable cells, and the loop cycles $(1,0) \\to (1,1) \\to (1,0)$, one flip per gate-delay period. Options 0 and 1 ask for a settling the algebra forbids. Settling requires a row where excitation and secondary agree, and this column offers pure disagreement by construction. The SR set column settles only because its law keeps a $y$ term, so $Y = 1$ can agree with the row $y = 1$. Option 2 asks for a hold, which is the same condition again: the memory column of $Y = S + R′y$ holds precisely because its excitation reduces to $Y = y$; complementing the feedback term burns the memory down. Option 3 invokes delay, the classic category error — a slower loop rings at a slower period, it never parks. No delay value reconciles a contradiction, which is why the repair is structural (keep the feedback term) rather than temporal.',
    },
    {
      q: 'Which pair of promises defines fundamental-mode operation — and which sibling discipline replaces level inputs with a narrower promise?',
      options: [
        'Inputs may change any number at a time, provided the circuit was stable beforehand; the sibling narrows the other promise instead.',
        'Inputs may change while the circuit is still settling, provided only one changes at a time; the sibling demands settling before every change.',
        'Only one input changes at a time, and only when the circuit is stable; the sibling — pulse mode — forbids simultaneous pulses and asks for stability between them.',
        'Inputs are levels held across many gate-delay periods, and the circuit responds throughout the hold; the sibling gates every input into a single edge.',
        'Every feedback loop is opened before an input change and re-closed after the secondary settles; the sibling times the re-closing to a clock.',
      ],
      answer: 2,
      explain: 'Correct — fundamental mode is exactly those two promises: only one input changes at a time, and the change is made only when the circuit is stable. The sibling is pulse mode, which keeps the same spirit with pulses — inputs arrive as pulses, never two at once, the state changes only on a pulse, and the circuit is stable between pulses. Option 0 breaks the first promise outright: simultaneous changes are a fiction at gate scale. Wires differ in length, so the circuit receives one change then the other in an order nobody chose — that is 8.2’s race territory. Option 1 breaks the second: a change from an unsettled cell departs from a state with no name, and the flow table’s arrows all begin at stable cells. Option 3 is half true and wholly beside the point — fundamental-mode inputs are indeed levels, but the two named assumptions appear nowhere in it. The clause about responding throughout the hold is the hazard (the race-around sea), not a promise; its sibling description, gating inputs to an edge, is edge triggering, a 6.1 cure, not pulse mode. Option 4 describes opening loops — a thought experiment from the block diagram, not an operating rule. The loops stay closed the whole time, because the closed loop is what makes the circuit sequential at all.',
    },
  ] },

  // ======================================================================
  // THE EXERCISES — L1/L2/L3 with worked chains and solution figures
  // ======================================================================
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      {
        q: 'Run the SR latch as a fundamental-mode circuit: $Y = S + R′y$. Walk all four input columns and report each settlement, with the stable-cell count per column.',
        solution: [
          'Take the memory law and read it structurally. With $R = 0$ the term $R′y = y$ survives, so the loop keeps its feedback term unless the reset asserts. That surviving $y$ is what makes holding possible at all.',
          'So, the quiet column $(S, R) = (0, 0)$: $Y = 0 + y = y$. The excitation agrees with the secondary on BOTH rows — $y = 0$ and $y = 1$ are each stable. Two stable cells; the bit is held by feedback alone with no clock anywhere.',
          'Now, the command columns. $(1, 0)$ gives $Y = 1 + y = 1$, so from $y = 0$ the secondary rises to the single stable $y = 1$ — set, one stable cell. $(0, 1)$ gives $Y = 0 + 0 = 0$, so from $y = 1$ the secondary falls to the stable $y = 0$ — clear, one stable cell.',
          'Check the forbidden-looking column $(1, 1)$: $Y = 1 + 0 = 1$. The single-output idealization settles $y = 1$, one stable cell. The honest fight between the two outputs lives in the two-output cross-coupled model, exactly where 6.1’s census left it.',
          'Hence the census card. Four columns over two rows — $4 \\times 2 = 8$ total states — with two stable cells in $(0,0)$ and one in each of $(1,0)$, $(0,1)$ and $(1,1)$. Five stable cells; and the only column that remembers is the one carrying no command.',
        ],
        answer: 'The $(0,0)$ column holds two stable states ($y = 0$ and $y = 1$ — the memory column); $(1,0)$ settles $y = 1$; $(0,1)$ settles $y = 0$; $(1,1)$ settles $y = 1$ in the single-output idealization — 8 total states, 5 stable cells.',
      },
      {
        q: 'The gated D latch runs at async level with $Y = DE + yE′$. Census all 8 total states: which cells are stable, and what does each input pair do to the loop?',
        solution: [
          'Take the census arithmetic first: 2 inputs ($D, E$) and 1 secondary ($y$) give $2^2 \\times 2^1 = 4 \\times 2 = 8$ total states — the pinned 8-row census.',
          'So, the hold half, $E = 0$: $Y = 0 + y = y$. Both rows are stable in column $(D, E) = (0, 0)$, and both in $(1, 0)$. The data bit is ignored — four stable cells in all, the loop keeping its bit.',
          'Now, the write half, $E = 1$: $Y = D + 0 = D$. Column $(0, 1)$ has its single stable cell at $y = 0$, and column $(1, 1)$ at $y = 1$. The data is copied in — 7.1’s mux law $d = L \\cdot I + L′ \\cdot Q$ with the clock deleted.',
          'Check the stable tally. 4 from the hold columns plus 1 plus 1 from the write columns = 6 stable cells of 8. Every column owns at least one, so no column can ring.',
          'Hence the card. $E = 0$ holds (both rows stable), $E = 1$ writes $D$ (the column settles at $y = D$). A level-sensitive latch is an async circuit wearing a combinational hat, and its census never comes back empty.',
        ],
        answer: '8 total states; stable cells: $(0,0)$ and $(1,0)$ hold on both rows (4 cells), $(0,1)$ settles $y = 0$, $(1,1)$ settles $y = 1$ — 6 stable cells of 8, no oscillation column.',
      },
    ] },
    { level: 'L2', questions: [
      {
        q: 'One designer drives a fundamental-mode circuit from a debounced push-button. Once pressed, the button stays closed for a long time — many gate-delay periods. Another designer drives the circuit from a pulse source emitting short pulses, never two overlapping. Classify each input family. State what the circuit does between the source’s events. Name the discipline each design must obey.',
        figures: [{ caption: 'The level/pulse contrast strip. Above: one level input held across many gate-delay periods — a sea the circuit may keep responding to. Below: two short non-overlapping pulses, with the state stepping exactly at the pulse edges and resting between them.', svg: dld81PulseModeSvg() }],
        solution: [
          'Take the push-button first. Pressed for many gate-delay periods, it presents a LEVEL. The input value is asserted and held, and a level-sensitive circuit may respond throughout the hold, not just at its start.',
          'So, the button circuit must live under the fundamental-mode contract. One input change at a time — press, later release — each made only when the circuit has settled. And the held level must never reach a loop like $Y = xy′$, which rings for exactly as long as the level stays up.',
          'Now, the pulse source. It presents PULSES. Inputs arrive as pulses, never two simultaneous. The state changes only on a pulse. The circuit is stable between pulses — the pulse-mode census, item by item.',
          'Check the strip. The top trace holds its level across the whole span: one rising edge and one long plateau. The lower traces show two short non-overlapping pulses, with the state stepping exactly at the two pulse edges and resting everywhere else.',
          'Hence the classification. The button is a level input under fundamental mode’s two promises. The pulse source is a pulse-mode input under its narrower one. The level/pulse pair — two contracts for two input families.',
        ],
        answer: 'The button is a level input — fundamental mode applies (one change at a time, changes only from stability); the source is a pulse-mode input — never two pulses at once, state changes only on a pulse, stable between pulses.',
      },
      {
        q: 'A 2-input, 2-secondary machine has loop excitations $Y_1 = x_1 + y_1$ (an SR latch with $S = x_1$, $R = 0$ driving loop 1) and $Y_0 = x_1′x_0 + x_1y_0$ (a gated D latch with $E = x_1′$, $D = x_0$ driving loop 0). Build the total-state census. Mark every stable cell. Say whether any column can ring.',
        figures: [{ caption: 'The total-state grid: 4 input columns ($x_1x_0 = 00, 01, 10, 11$) against 4 secondary rows ($y_1y_0$) — 16 cells, each printing the excitation $Y_1Y_0$ it computes. The 8 cells where $Y = y$ are circled, two per column, so no column is without a stable cell.', svg: dld81TotalStateSvg() }],
        solution: [
          'Take the census arithmetic first: $n = 2$ inputs and $m = 2$ secondaries give $2^2 \\times 2^2 = 4 \\times 4 = 16$ total states — the pinned example’s grid.',
          'So, loop 1: $Y_1 = x_1 + y_1$. With $x_1 = 0$ it reads $Y_1 = y_1$, so both values of $y_1$ can be stable (hold). With $x_1 = 1$ it forces $Y_1 = 1$, so only $y_1 = 1$ can be stable (set-dominant).',
          'Now, loop 0: $Y_0 = x_1′x_0 + x_1y_0$. With $x_1 = 0$ the enable $E = x_1′$ is high, so it reads $Y_0 = x_0$ (write the data). With $x_1 = 1$ the enable is low, and it reads $Y_0 = y_0$ (hold, the data gated out).',
          'Check the grid column by column. $(x_1x_0) = 00$ is stable at $y = 00$ and $10$; $01$ is stable at $y = 01$ and $11$; $10$ and $11$ are each stable at $y = 10$ and $11$. The two data columns differ, the two hold columns agree — exactly as the gated latch demands.',
          'Hence the census: 16 cells with 8 stable — exactly two per column. Every column owns a stable cell, so no column can ring. The machine is a set-hold pair and a gated memory sharing two wires.',
        ],
        answer: '16 total states, 8 stable cells: column 00 at rows 00 and 10; column 01 at rows 01 and 11; columns 10 and 11 each at rows 10 and 11 — two stable cells per column, so there is no oscillation anywhere in the machine.',
      },
    ] },
    { level: 'L3', questions: [
      {
        q: 'Prove that the loop $Y = xy′$ admits no stable state when $x = 1$, state the rhythm of the resulting motion, and explain why each of 6.1’s three cures would have prevented it.',
        solution: [
          'Take the held input $x = 1$: the excitation collapses to $Y = y′$, so the next secondary value obeys $y^+ = \\lnot y$ — the loop is an inverter chasing its own tail.',
          'So, test both rows of the column. At $y = 0$, $Y = 1$ — unstable; the secondary must rise. At $y = 1$, $Y = 0$ — unstable; it must fall. The stability test $Y = y$ fails on every row the column has.',
          'Now, the motion. The total states $(1, 0)$ and $(1, 1)$ form a closed two-cell cycle. The machine walks $(1,0) \\to (1,1) \\to (1,0)$ forever, one flip per gate-delay period. A full up-and-down cycle costs two flips.',
          'Check the contrast that makes the disease structural. The memory column of the SR latch keeps a $y$ term — $Y = S + R′y$ with $S = R = 0$ gives $Y = y$ — so agreement is possible. The oscillator’s excitation contradicts the secondary by construction, so no delay, however long, can park it. A slower loop only rings slower.',
          'Hence the 6.1 reading: this is the race-around condition in pure form. The JK cell with $J = K = 1$ on a pulse held wider than the loop delay toggles repeatedly inside one pulse. Delete the clock and hold the level, and the episode becomes the machine. Pulse-width discipline shortens the window. The master–slave pair blinds the loop to its own echo. Edge triggering shrinks the window to an instant. Every cure bounds the feedback — which is exactly what the pure async setting refuses to do for you.',
        ],
        answer: 'No row of the $x = 1$ column satisfies $Y = y$; the loop cycles $(1,0) \\to (1,1) \\to (1,0)$, one flip per gate-delay period — the race-around condition with the clock deleted, curable only by bounding the feedback window, as 6.1’s three cures each do.',
      },
      {
        q: 'A machine with 2 inputs and 2 secondaries — 16 total states — is operated by a user who changes both inputs at once, on a cell that has not settled. Which fundamental-mode promises are broken? What can the flow table no longer promise? What do 8.2’s witnesses say physics does instead? And what does the pulse-mode alternative promise?',
        figures: [{ caption: 'The pulse-mode promise, drawn: two short non-overlapping pulses — never two at once — with the state stepping only at the pulse edges and stable in between. This is the shape the broken contract would need to adopt.', svg: dld81PulseModeSvg() }],
        solution: [
          'Take the two promises one by one. Fundamental mode assumes (1) only one input changes at a time and (2) the change is made only when the circuit is stable. The user broke both at once: two simultaneous changes, launched from an unsettled cell.',
          'So, name the void. The flow table’s predictions are all walks from stable cells through single-input changes. With neither assumption, there is no departure state with a name, and no single next column to read. The analysis is not merely wrong — it is undefined.',
          'Now, what physics does instead — 8.2’s race witness. From $y = 00$ with both excitations reading 11, the y1-first order settles $00 \\to 10$ while the y0-first order settles $00 \\to 01$ — when the destination depends on the order (the critical race), the machine’s final state is a wire-length accident, not a design decision.',
          'Check the second witness — the essential hazard. Even ONE input change can be read twice when the paths differ in length. The intended single move $0 \\to 1$ comes out $0 \\to 1 \\to 0$, because the old input view arrives late on the long path. The cure there is delay ordering, making the affected path the longest — not more logic.',
          'Hence the repair menu. Keep fundamental mode and honor the contract — one input at a time, from stability — enforced with 8.2’s race-free assignments (every required transition at Hamming distance 1) and 8.3’s procedure. Or move the inputs to pulse mode — never two pulses at once, state changes only on a pulse, stable between pulses, the strip below. And at system scale, COA’s request/acknowledge handshakes are this same contract worn as a protocol.',
        ],
        answer: 'Both promises are broken — simultaneous changes from an unsettled cell void the flow table; physics answers with races (order-dependent destinations: $00 \\to 10$ versus $00 \\to 01$) and essential hazards (one change read twice: $0 \\to 1 \\to 0$). The repairs: the fundamental-mode contract, race-free assignments, delay ordering — or the pulse-mode promise: never two pulses at once, stable between pulses.',
      },
    ] },
  ] },
]

// ---------------------------------------------------------------------------
// Lesson 8.1 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson81: Lesson = {
  id: 'dld-designing-without-the-clock',
  number: '8.1',
  title: 'Designing Without the Clock',
  concepts: ['the async block diagram: memory as time-delay devices in the feedback paths', 'the excitation-variable view: Y the excitation, y the secondary, stability iff Y = y', 'the total-state census: 2^n inputs x 2^m secondaries', 'the fundamental-mode contract: one input change at a time, only on a stable circuit', 'the SR latch as a fundamental-mode circuit: the memory column', 'the gated D latch at async level: Y = DE + yE′', 'the oscillation witness: a column with no stable state'],
  objectives: ['state the async block diagram in plain words: a combinational circuit with feedback', 'label the feedback paths and test stability cell by cell', 'count total states with the 2^n x 2^m census', 'recite the two fundamental-mode promises and the pulse-mode contrast', 'walk the SR-latch census column by column and name the memory column', 'prove the oscillation witness and connect it to 6.1’s race-around'],
  prerequisites: ['dld-flip-flops-triggering', 'dld-binary-codes-and-storage-registers', 'dld-boolean-algebra-axioms'],
  sources: ['cs-dld-mano-ch6', 'cs-dld-async-census'],
  blocks: [...blocks81a, ...blocks81b, ...blocks81c],
}

// ==================== seat 82 — part-dld82-a.ts ====================

// ---------------------------------------------------------------------------
// Seat 8.2 — part A (sections 1-2): the race defined — one input change can
// command two secondaries at once; unequal gate-and-wire delays make the
// order physical; the two witnesses (non-critical convergence 00→10→11 /
// 00→01→11 versus the critical diversion 00→10 / 00→01) and the honest
// taxonomy. CS RUN 31 swarm.
// ---------------------------------------------------------------------------

// The race-paths panel: the two variable orders drawn as two paths through
// the state plane of the secondary pair. Left — the non-critical witness:
// from y = 00 with both excitations commanded Y = 11, the y1-first order
// walks 00 → 10 → 11 and the y0-first order walks 00 → 01 → 11 — both rest
// at the stable 11. Right — the critical diversion: the same start and the
// same command, but the middle states are stable traps; the y1-first order
// settles 10 (basin A) while the y0-first order settles 01 (basin B) — the
// final state depends on the race order.
export function dld82RacePathsSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const good = '#059669'
  const bad = '#dc2626'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const f = (n: number) => (Math.round(n * 10) / 10).toString()
  // arrow: a line whose triangular head lands with its tip at (x2, y2)
  const arrow = (x1: number, y1: number, x2: number, y2: number, color: string, dash = ''): string => {
    const dx = x2 - x1, dy = y2 - y1
    const len = Math.sqrt(dx * dx + dy * dy)
    const ux = dx / len, uy = dy / len
    const bx = x2 - 10 * ux, by = y2 - 10 * uy
    const px = -uy, py = ux
    const h = 4.4
    const dashAttr = dash ? `stroke-dasharray="${dash}"` : ''
    return `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(bx)}" y2="${f(by)}" stroke="${color}" stroke-width="2" ${dashAttr}></line>` +
      `<polygon points="${f(x2)},${f(y2)} ${f(bx + h * px)},${f(by + h * py)} ${f(bx - h * px)},${f(by - h * py)}" fill="${color}"></polygon>`
  }
  // state circle with the code and a role tag inside
  const node = (cx: number, cy: number, code: string, tag: string, stroke: string, fill: string, op: number, codeFill: string, dashed = false): string => {
    const dashAttr = dashed ? 'stroke-dasharray="4 4"' : ''
    return `<circle cx="${cx}" cy="${cy}" r="32" fill="${fill}" fill-opacity="${op}" stroke="${stroke}" stroke-width="1.8" ${dashAttr}></circle>` +
      `<text x="${cx}" y="${f(cy + 2)}" text-anchor="middle" ${font} font-size="15" font-weight="600" fill="${codeFill}" ${halo}>${code}</text>` +
      `<text x="${cx}" y="${f(cy + 18)}" text-anchor="middle" ${font} font-size="9" font-style="italic" fill="${muted}" ${halo}>${tag}</text>`
  }
  let s = ''
  s += `<svg viewBox="0 0 880 460" role="img" aria-label="Two state planes of the secondary pair side by side. Left, the non-critical race: from the state 00 with both excitations commanded 11, the y1-first order walks 00 to 10 to 11 and the y0-first order walks 00 to 01 to 11; the middle states are unstable and both orders rest at the stable 11. Right, the critical race: from the same start and the same command, the middle states are stable traps; the y1-first order settles at 10 in basin A while the y0-first order settles at 01 in basin B — the final state depends on the race order.">`
  s += `<text x="440" y="26" text-anchor="middle" ${font} font-size="13.5" font-weight="600" fill="${ink}" ${halo}>One input change, two secondaries commanded: the two race witnesses</text>`
  s += `<text x="440" y="46" text-anchor="middle" ${font} font-size="11" font-style="italic" fill="${muted}" ${halo}>the state plane of the secondary pair — from y = 00 both excitations are commanded to 11; up flips y1, right flips y0</text>`
  s += `<line x1="440" y1="62" x2="440" y2="404" stroke="${muted}" stroke-width="1" stroke-dasharray="3 5"></line>`
  // ---------------- left panel: the non-critical witness ----------------
  s += `<text x="230" y="80" text-anchor="middle" ${font} font-size="12.5" font-weight="600" fill="${good}" ${halo}>NON-CRITICAL — both orders reach 11</text>`
  s += `<text x="230" y="97" text-anchor="middle" ${font} font-size="10" font-style="italic" fill="${muted}" ${halo}>the middle states are unstable — each is pushed onward to 11</text>`
  s += node(140, 345, '00', 'start', ink, 'none', 0, ink)
  s += node(140, 195, '10', 'unstable', accent, accent, 0.08, ink)
  s += node(330, 345, '01', 'unstable', accent2, accent2, 0.08, ink)
  s += node(330, 195, '11', 'stable', good, good, 0.15, ink)
  s += arrow(140, 313, 140, 229, accent)
  s += arrow(178, 195, 298, 195, accent)
  s += arrow(178, 345, 298, 345, accent2)
  s += arrow(330, 313, 330, 229, accent2)
  s += `<text x="94" y="277" text-anchor="middle" ${font} font-size="10.5" font-weight="600" fill="${accent}" ${halo}>y1 first</text>`
  s += `<text x="238" y="177" text-anchor="middle" ${font} font-size="10.5" font-weight="600" fill="${accent}" ${halo}>then y0</text>`
  s += `<text x="238" y="369" text-anchor="middle" ${font} font-size="10.5" font-weight="600" fill="${accent2}" ${halo}>y0 first</text>`
  s += `<text x="346" y="277" text-anchor="start" ${font} font-size="10.5" font-weight="600" fill="${accent2}" ${halo}>then y1</text>`
  s += `<text x="230" y="405" text-anchor="middle" ${font} font-size="10.5" fill="${ink}" ${halo}>different itineraries, one destination — the order does not matter</text>`
  s += `<rect x="52" y="414" width="356" height="30" rx="4" fill="${good}" fill-opacity="0.10" stroke="${good}" stroke-width="1.2"></rect>`
  s += `<text x="230" y="433" text-anchor="middle" ${font} font-size="11" font-weight="600" fill="${ink}" ${halo}>both orders rest at the same state 11 — NON-CRITICAL</text>`
  // ---------------- right panel: the critical diversion ----------------
  s += `<text x="675" y="80" text-anchor="middle" ${font} font-size="12.5" font-weight="600" fill="${bad}" ${halo}>CRITICAL — the order picks the final state</text>`
  s += `<text x="675" y="97" text-anchor="middle" ${font} font-size="10" font-style="italic" fill="${muted}" ${halo}>the middle states are traps — each order is captured where it lands</text>`
  s += node(580, 345, '00', 'start', ink, 'none', 0, ink)
  s += node(580, 195, '10', 'stable', accent, accent, 0.12, ink)
  s += node(770, 345, '01', 'stable', accent2, accent2, 0.12, ink)
  s += node(770, 195, '11', 'not reached', muted, 'none', 0, muted, true)
  s += arrow(580, 313, 580, 229, accent)
  s += arrow(612, 345, 738, 345, accent2)
  s += `<text x="534" y="277" text-anchor="middle" ${font} font-size="10.5" font-weight="600" fill="${accent}" ${halo}>y1 first</text>`
  s += `<text x="675" y="369" text-anchor="middle" ${font} font-size="10.5" font-weight="600" fill="${accent2}" ${halo}>y0 first</text>`
  s += `<text x="540" y="199" text-anchor="end" ${font} font-size="10.5" font-weight="600" fill="${accent}" ${halo}>basin A</text>`
  s += `<text x="810" y="349" text-anchor="start" ${font} font-size="10.5" font-weight="600" fill="${accent2}" ${halo}>basin B</text>`
  s += `<text x="700" y="262" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${ink}" ${halo}>the two orders settle in different states —</text>`
  s += `<text x="700" y="281" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${ink}" ${halo}>the final state depends on which wire won</text>`
  s += `<text x="675" y="405" text-anchor="middle" ${font} font-size="10.5" fill="${ink}" ${halo}>same start 00, same command Y = 11 — only the middle cells differ</text>`
  s += `<rect x="492" y="414" width="356" height="30" rx="4" fill="${bad}" fill-opacity="0.10" stroke="${bad}" stroke-width="1.2"></rect>`
  s += `<text x="670" y="433" text-anchor="middle" ${font} font-size="11" font-weight="600" fill="${ink}" ${halo}>different resting states — the order decides: CRITICAL</text>`
  s += `</svg>`
  return s
}

// The assignment pair: the same four-state cycle a → b → d → c → a coded two
// ways on the state square of the secondary pair. Left — the race-free
// coding a = 00, b = 01, d = 11, c = 10: every required transition sits on
// an edge at Hamming distance 1 — one secondary flips per step. Right — the
// racing coding a = 00, b = 11: the required a → b transition spans the
// diagonal at Hamming distance 2, commanding both secondaries at once.
export function dld82AssignmentSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const good = '#059669'
  const bad = '#dc2626'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const f = (n: number) => (Math.round(n * 10) / 10).toString()
  const arrow = (x1: number, y1: number, x2: number, y2: number, color: string, dash = ''): string => {
    const dx = x2 - x1, dy = y2 - y1
    const len = Math.sqrt(dx * dx + dy * dy)
    const ux = dx / len, uy = dy / len
    const bx = x2 - 10 * ux, by = y2 - 10 * uy
    const px = -uy, py = ux
    const h = 4.4
    const dashAttr = dash ? `stroke-dasharray="${dash}"` : ''
    return `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(bx)}" y2="${f(by)}" stroke="${color}" stroke-width="1.8" ${dashAttr}></line>` +
      `<polygon points="${f(x2)},${f(y2)} ${f(bx + h * px)},${f(by + h * py)} ${f(bx - h * px)},${f(by - h * py)}" fill="${color}"></polygon>`
  }
  // a state node: the flow-table letter with its secondary code beneath
  const node = (cx: number, cy: number, letter: string, code: string, stroke: string, fill: string, op: number): string =>
    `<circle cx="${cx}" cy="${cy}" r="30" fill="${fill}" fill-opacity="${op}" stroke="${stroke}" stroke-width="1.8"></circle>` +
    `<text x="${cx}" y="${f(cy - 2)}" text-anchor="middle" ${font} font-size="15" font-weight="600" fill="${ink}" ${halo}>${letter}</text>` +
    `<text x="${cx}" y="${f(cy + 16)}" text-anchor="middle" ${font} font-size="10" fill="${muted}" ${halo}>${code}</text>`
  let s = ''
  s += `<svg viewBox="0 0 880 460" role="img" aria-label="Two code squares of the secondary pair side by side. Left, the race-free coding: a = 00, b = 01, d = 11 and c = 10 place every required transition of the four-state cycle a to b to d to c to a on an edge of the square at Hamming distance 1 — one secondary flips per transition, no race possible. Right, the racing coding: a = 00 and b = 11 sit on a diagonal, so the required a to b transition spans Hamming distance 2 — both secondaries must change simultaneously, the race the race-free coding eliminates.">`
  s += `<text x="440" y="26" text-anchor="middle" ${font} font-size="13.5" font-weight="600" fill="${ink}" ${halo}>The state coding decides whether a race exists</text>`
  s += `<text x="440" y="46" text-anchor="middle" ${font} font-size="11" font-style="italic" fill="${muted}" ${halo}>the four-state cycle a → b → d → c → a on the code square of the secondary pair — y1 up, y0 right</text>`
  s += `<line x1="440" y1="62" x2="440" y2="404" stroke="${muted}" stroke-width="1" stroke-dasharray="3 5"></line>`
  // ---------------- left panel: the race-free coding ----------------
  s += `<text x="230" y="80" text-anchor="middle" ${font} font-size="12.5" font-weight="600" fill="${good}" ${halo}>RACE-FREE — the cycle walks the edges</text>`
  s += `<text x="230" y="97" text-anchor="middle" ${font} font-size="10" font-style="italic" fill="${muted}" ${halo}>codes a = 00, b = 01, d = 11, c = 10</text>`
  s += node(140, 350, 'a', '00', ink, accent, 0.10)
  s += node(330, 350, 'b', '01', ink, accent, 0.10)
  s += node(330, 200, 'd', '11', ink, accent, 0.10)
  s += node(140, 200, 'c', '10', ink, accent, 0.10)
  s += arrow(172, 350, 298, 350, ink)
  s += arrow(330, 318, 330, 232, ink)
  s += arrow(298, 200, 172, 200, ink)
  s += arrow(140, 232, 140, 318, ink)
  s += `<text x="235" y="371" text-anchor="middle" ${font} font-size="10.5" font-weight="600" fill="${ink}" ${halo}>flips y0</text>`
  s += `<text x="368" y="275" text-anchor="start" ${font} font-size="10.5" font-weight="600" fill="${ink}" ${halo}>flips y1</text>`
  s += `<text x="235" y="187" text-anchor="middle" ${font} font-size="10.5" font-weight="600" fill="${ink}" ${halo}>flips y0</text>`
  s += `<text x="102" y="275" text-anchor="end" ${font} font-size="10.5" font-weight="600" fill="${ink}" ${halo}>flips y1</text>`
  s += `<text x="235" y="266" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${ink}" ${halo}>every required transition</text>`
  s += `<text x="235" y="284" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${ink}" ${halo}>flips exactly ONE secondary</text>`
  s += `<text x="230" y="405" text-anchor="middle" ${font} font-size="10.5" fill="${ink}" ${halo}>all four required pairs sit at Hamming distance 1</text>`
  s += `<rect x="52" y="414" width="356" height="30" rx="4" fill="${good}" fill-opacity="0.10" stroke="${good}" stroke-width="1.2"></rect>`
  s += `<text x="230" y="433" text-anchor="middle" ${font} font-size="11" font-weight="600" fill="${ink}" ${halo}>one flip per transition — no race: RACE-FREE</text>`
  // ---------------- right panel: the racing coding ----------------
  s += `<text x="675" y="80" text-anchor="middle" ${font} font-size="12.5" font-weight="600" fill="${bad}" ${halo}>RACING — a required pair sits on the diagonal</text>`
  s += `<text x="675" y="97" text-anchor="middle" ${font} font-size="10" font-style="italic" fill="${muted}" ${halo}>codes a = 00, b = 11 — the required transition a→b spans the diagonal</text>`
  s += `<rect x="580" y="200" width="190" height="150" fill="none" stroke="${muted}" stroke-width="1.2"></rect>`
  s += `<circle cx="770" cy="350" r="24" fill="none" stroke="${muted}" stroke-width="1.4" stroke-dasharray="4 4"></circle>`
  s += `<text x="770" y="354" text-anchor="middle" ${font} font-size="11" fill="${muted}" ${halo}>01</text>`
  s += `<text x="770" y="388" text-anchor="middle" ${font} font-size="9.5" font-style="italic" fill="${muted}" ${halo}>c or d</text>`
  s += `<circle cx="580" cy="200" r="24" fill="none" stroke="${muted}" stroke-width="1.4" stroke-dasharray="4 4"></circle>`
  s += `<text x="580" y="204" text-anchor="middle" ${font} font-size="11" fill="${muted}" ${halo}>10</text>`
  s += `<text x="580" y="168" text-anchor="middle" ${font} font-size="9.5" font-style="italic" fill="${muted}" ${halo}>c or d</text>`
  s += node(580, 350, 'a', '00', accent, accent, 0.12)
  s += node(770, 200, 'b', '11', accent2, accent2, 0.12)
  s += arrow(607, 329, 739, 225, bad, '6 5')
  s += `<text x="690" y="262" text-anchor="middle" ${font} font-size="11" font-weight="600" fill="${bad}" ${halo}>a → b: Hamming distance 2</text>`
  s += `<text x="675" y="281" text-anchor="middle" ${font} font-size="10.5" fill="${bad}" ${halo}>both secondaries commanded at once</text>`
  s += `<text x="675" y="405" text-anchor="middle" ${font} font-size="10.5" fill="${ink}" ${halo}>c and d must take 01 and 10 in some order — a→b already races</text>`
  s += `<rect x="492" y="414" width="356" height="30" rx="4" fill="${bad}" fill-opacity="0.10" stroke="${bad}" stroke-width="1.2"></rect>`
  s += `<text x="670" y="433" text-anchor="middle" ${font} font-size="11" font-weight="600" fill="${ink}" ${halo}>two flips demanded at once — the RACE</text>`
  s += `</svg>`
  return s
}

export const blocks82a: Block[] = [
  { kind: 'heading', text: '8.2 Races and the Essential Hazards' },
  { kind: 'para', text: 'Lesson 8.1 closed with a promise. The promise was about *inputs*. Here is the game those rules play. You may move only one piece at a time, and you may move it only while the board is calm. Fundamental mode, the grown-up name, gives a circuit the same two disciplines of the circuit and its operator: only one input changes at a time, and it changes only while the circuit stands stable in its current total state. Both laws were pinned in 8.1’s census. Together they shrink the world we must study to one total state per step — the $4 \\times 4 = 16$-cell table of our two-input, two-secondary running example. But the promise never addressed the *response*. Watch closely. A single input change — perfectly legal, perfectly timed, on a perfectly stable machine — can deposit the circuit in a total state whose excitation differs from the present secondary state in **two** positions at once. Both secondary variables are then commanded to change *simultaneously*. What does the metal do with that word? Nothing in the fundamental-mode contract says. This whole lesson is the answer.' },
  { kind: 'para', text: 'The mechanism takes one sentence in 8.1’s vocabulary, so let me build it slowly. The transition table is drawn over input columns and secondary rows. Each cell holds the excitation vector $Y$. A total state is stable exactly where $Y = y$ — excitation equal to secondary, the machine at rest, like a see-saw that has finally stopped moving. Now start the machine in such a stable cell. Change one input. And suppose the new column’s cell at $y = 00$ commands $Y = 11$: both secondaries are due to rise at once. In the synchronous world this was unremarkable. The clock edge of chapter 6 commanded every flip-flop at the same instant, and the next edge sampled the settled result. Between the edges, nobody cared in what order the flip-flops had moved. That is why 6.3’s assignment-orbit census could judge a state coding purely by its price in gates and literals — *whether* the secondaries moved together was settled by the edge, never by the coding. Chapter 8 removes the clock, and with it that settlement. Each secondary is now its own feedback latch, refreshed through its own excitation path, at whatever instant its own path happens to deliver the command.' },
  { kind: 'para', text: 'Here is the physical confession: those paths are never equal, and no amount of engineering care makes them equal. $Y_1$ and $Y_0$ are computed by different gates. And 2.4’s gate census is the standing reminder that different gate counts mean different accumulated delays. Then different wires carry the two commands to their latches. Why do wire lengths differ? Because routes differ. One signal detours around an occupied region of the die or a crowded trace on the board, while its neighbour runs straight — and the two commands arrive separated by whatever that detour cost. Layer on the ordinary scatter of manufacture. No two transistors on the same die are truly identical, and the same die does not sit at the same temperature at both ends. So “simultaneously” becomes a word the metal has never once honoured. The machine, for its part, does not average the arrivals and does not wait for stragglers. At every instant it obeys whatever commands have already landed, and only those.' },
  { kind: 'para', text: 'So the secondaries race, and the race leaves a visible trail. The machine does not jump from $00$ to $11$ in one ideal hop. It occupies, briefly but genuinely, whichever total states the delay ordering hands it. Those intermediate states are real conduct — the output pins really do hold them. Exactly as the ripple counter of 7.2 really displayed $0110$, $0100$ and $0000$ on its way from $0111$ to $1000$. There the interim codes were the architecture made visible; here the interim states are the *delays* made visible. And the word “race” itself we have already met, in a smaller room. 6.1’s race-around condition set a level input against the gate’s own delay, and its three cures were three ways of refusing the contest. The secondary race of this section is that same contest promoted to the state level. Its cures, when they arrive, will rhyme with 6.1’s: do not let the contest be run at all.' },
  { kind: 'list', items: [
    '**Pulse-width discipline** (6.1) kept the input high for less than the loop delay, so the level could never chase itself. 8.1’s pulse mode is the same refusal at system scale — deliver changes as pulses, never as lingering levels.',
    '**The master-slave pair** (6.1) broke the feedback loop, so that no level could circulate. The asynchronous rhyme is breaking the *demand* for simultaneous secondaries — the race-free state assignment that section 3 builds.',
    '**Edge triggering** (6.1) sampled once per event and ignored everything between. Fundamental mode’s two laws — one change at a time, on a stable machine — are its level-side cousins, and they tame the inputs. But only the inputs. The response is still ours to police.',
  ] },
  { kind: 'callout', tone: 'insight', title: 'The clock was hiding the race', text: 'Chapters 6 and 7 never asked in which order two flip-flops arrived. They never needed to: the shared edge commanded all of them at once, and the next edge sampled the settled result. Delay inequality between secondaries cost setup margin — 7.5’s timing ledger — but never the correctness of the final state. Chapter 8 removes the clock and inherits every timing question it was hiding. From here on, *which secondary lands first* is part of the machine’s logic, whether we wrote that logic or not.' },
  { kind: 'terms', items: [
    { term: 'Race', def: 'the situation in which a single input change commands two or more secondary variables to change at the same time. The secondaries travel unequal gate-and-wire paths, so they cannot actually change together; the machine passes through whichever intermediate total states the delay ordering produces. In five-year-old words: two runners are told to leave together, they never quite do, and whoever leaves first picks the road.' },
    { term: 'Non-critical race', def: 'a race in which every possible order of the secondary changes settles the machine in the same stable state. The orders may tour different intermediate states on the way; the destination is independent of the order.' },
    { term: 'Critical race', def: 'a race in which the possible orders of the secondary changes do not all settle in the same stable state. At least one order is captured by a different stable state, so the final state of the machine depends on which path delay won.' },
    { term: 'Race-free assignment', def: 'a choice of secondary codes for the flow-table states under which every required state transition changes exactly one secondary variable. Every required pair of states sits at Hamming distance 1 — the codes differ in exactly one position — so no transition ever commands two secondaries at once, and no race can occur.' },
  ] },
  { kind: 'heading', text: 'Non-critical versus critical: meet the two witnesses' },
  { kind: 'para', text: 'Both witnesses begin identically, and that is exactly why they are worth showing as a pair. The machine rests in a stable state of some input column. The input changes. And the new column’s cell at $y = 00$ reads $Y = 11$ — both secondaries commanded to rise, neither delay yet known. Here is the code convention, and we keep it for the whole lesson: the pair is written $y_1y_0$, $y_1$ first. So the code $10$ means $y_1 = 1$ and $y_0 = 0$. From this one start, under this one command, the two witnesses differ in a single respect: what the *middle* cells of the column command. In the benign column the middle states are commanded onward toward $11$. In the diversion column each middle state is commanded to stay exactly where it is. That is the whole difference between a harmless race and a treacherous one. The middle cells decide every final behaviour of the machine; the delays decide only which of them gets visited.' },
  { kind: 'para', text: 'Walk the benign column first — the non-critical witness. Suppose the $y_1$ excitation path wins the race. The machine leaves $00$ and enters $10$. But the cell at $y = 10$ in this column also reads $Y = 11$, so $y_0$ is still commanded. The middle state cannot hold, and the machine moves on to $11$ — where excitation finally equals secondary, and it rests. Now rerun the race with the other winner. The $y_0$ path wins, so the machine enters $01$ and finds the very same command, $Y = 11$, pushing it onward to the same destination. Both orders — $00 \\to 10 \\to 11$ and $00 \\to 01 \\to 11$ — land at the stable $11$. Can you see the shape of it? The middle states are springs, not traps: whichever one the race visits, it is ejected toward the common destination. The order changed the itinerary; it did not change the address.' },
  { kind: 'example', title: 'Illustration 1. Both race orders walked step by step', steps: [
    'Take the benign column first: the machine rests at $y = 00$, the input changes, and the new cell commands $Y = 11$ — both secondaries are due to rise, and nobody knows which path will deliver first.',
    'Now, let the $y_1$ path win: $y_1$ rises first, and the machine enters the total state $y = 10$.',
    'So, the cell at $y = 10$ in this column also commands $Y = 11$ — the middle state is unstable, $y_0$ is still commanded — and the machine moves on: $10 \\to 11$.',
    'Check the resting condition at $11$: the column commands $Y = 11$ there, excitation equals secondary, so the machine rests — the $y_1$-first order is home.',
    'Now, rerun the race with the other winner: the $y_0$ path is faster, so the machine leaves $00$ into $y = 01$ instead.',
    'So, the cell at $y = 01$ commands the same $Y = 11$ — the same spring — and the machine moves $01 \\to 11$, arriving at the very same stable state.',
    'Hence the first witness: the orders $00 \\to 10 \\to 11$ and $00 \\to 01 \\to 11$ share the destination $11$ — order does not matter, and this race is non-critical.',
    'Now, edit only the middle cells of the column — the diversion: let the cell at $y = 10$ command $Y = 10$, and the cell at $y = 01$ command $Y = 01$. The start cell is untouched; it still commands $Y = 11$.',
    'Take the $y_1$-first order again: the machine enters $10$, finds excitation equal to secondary — $Y = 10$ at $y = 10$ — and stops there: basin A.',
    'So, with the $y_0$-first order the machine enters $01$, finds $Y = 01$, and stops there instead: basin B.',
    'Hence the second witness: same start, same command $Y = 11$, two different resting states — the race is critical, and the final state is whichever delay happened to win.',
    'Check the taxonomy against both walks: in the first, every order reached the same stable $11$ — non-critical; in the second, the two orders settled apart — critical. The middle cells decided everything.',
  ], answer: 'The middle cells are the whole story. Unstable middles ($Y = 11$ throughout the column) push every order onward to the common stable $11$ — non-critical. Stable middles ($Y = 10$ at $y = 10$, $Y = 01$ at $y = 01$) trap each order in its own basin — critical, and the final state depends on the race order.' },
  { kind: 'figure', caption: 'The two race witnesses in the state plane of the secondary pair $y_1y_0$ (up flips $y_1$, right flips $y_0$). Left, the non-critical witness: from $y = 00$ with both excitations commanded $Y = 11$, the $y_1$-first order walks $00 \\to 10 \\to 11$ and the $y_0$-first order walks $00 \\to 01 \\to 11$ — the middle states are unstable springs, and both orders rest at the stable $11$. Right, the critical witness: same start, same command, but the middle states are stable traps; the $y_1$-first order settles in $10$ (basin A), the $y_0$-first order settles in $01$ (basin B), and the final state depends on the race order.', svg: dld82RacePathsSvg() },
  { kind: 'para', text: 'The critical witness deserves its own reading, because its failure is silent. Nothing oscillates. Nothing glitches for a few nanoseconds and then settles. The machine works *flawlessly* in whichever basin the race delivers it. Picture a valley: rain that falls anywhere in it all drains to the same pond. A basin is that resting region of the state behaviour — the set of total states that drain into one particular stable state. Here there are two of them: basin A owned by the stable $10$, and basin B owned by the stable $01$. From either one, the machine will answer every subsequent input coherently and correctly, forever. So where is the fault? The flow table promised one machine, and the metal built two. Which of them you actually own was decided by a delay difference between two wires. The idealised analysis even admits a third outcome — the perfectly simultaneous change, $00 \\to 11$ in a single hop. But that requires the two paths to be exactly equal, and we have already confessed that no two physical paths are. The tie is a mathematical limit the metal refuses to deliver. The race is always decided, always by physics, never by the logic we wrote.' },
  { kind: 'para', text: 'Read the two panels of the figure as one sentence, and the whole classification falls out. Both witnesses start at $y = 00$. Both are commanded $Y = 11$. Both races run through the same two candidate orders — $y_1$ first or $y_0$ first. The panels differ only in the middle cells: springs on the left, traps on the right. That difference alone separates the benign from the dangerous. The honest taxonomy follows at once, and the direction of the “if” matters. A race is non-critical exactly when **every possible order** of the secondary changes reaches the same stable state. It is not enough that some order behaves. It is not enough that the faster wire won on the prototype. The audit is exhaustive, or it is worthless. With two racing secondaries there are two orders to enumerate. With three secondaries racing there are more interleavings still — and the one order you declined to check is precisely the one the production batch will exercise.' },
  { kind: 'callout', tone: 'theorem', title: 'The honest taxonomy', text: 'A race is non-critical if and only if every possible order in which the racing secondary variables can change settles the machine in the same stable state. If even one order settles elsewhere, the race is critical, and the final state is decided by path delays rather than by logic. In five-year-old words: two runners are told to start together. If every way of running the race ends at the same tree, the race was harmless. If one way ends at a different tree, the race is dangerous — the paths, not your logic, chose the tree. Classifying races from a transition table — enumerate the orders, never sample them — is a repeat mark in the GATE Digital Logic syllabus.' },
  { kind: 'table', caption: 'The two witnesses side by side: same start, same command, different middle cells — and that alone changes the verdict.', head: ['Witness', 'The middle cells of the column', '$y_1$-first order', '$y_0$-first order', 'Verdict'], rows: [
    ['Non-critical', 'at $10$: $Y = 11$; at $01$: $Y = 11$ — both unstable, commanded onward', '$00 \\to 10 \\to 11$', '$00 \\to 01 \\to 11$', 'both orders rest at $11$ — order does not matter'],
    ['Critical (the diversion)', 'at $10$: $Y = 10$; at $01$: $Y = 01$ — both middle states stable', '$00 \\to 10$, and it stops', '$00 \\to 01$, and it stops', 'rests at $10$ or at $01$ — the order decides the final state'],
  ] },
  { kind: 'callout', tone: 'warn', title: 'Order-sensitivity is physics writing your truth table', text: 'A critical race does not announce itself in the lab. If one path is reliably faster on your prototype, every test passes and the design review sees a working machine. Then change the manufacturing batch, the temperature or the routing, and the other path wins — same circuit, same input sequence, different final state. So the audit question is never “does this machine work?”. It is “does every order work?”. Lesson 8.3’s six-step analysis procedure turns the audit into a mechanical walk of the table. The examination hall asks exactly this question, with a transition table in hand.' },
  { kind: 'para', text: 'The taxonomy is a diagnosis, and this diagnosis prescribes its own cure. Since the delays cannot be equalised, refuse to demand simultaneity in the first place. That is a decision about *codes*, not about gates. Choose the secondary codes for the flow-table states so that every required transition changes exactly one secondary. In code terms: every required pair of states must sit at Hamming distance 1 — the distance that counts the differing positions between two equal-length codes. Chapter 6.3 taught the same lesson in the synchronous dialect. There the coding is logic, and the assignment orbits moved the gate bill; here the coding decides whether a race exists at all. The figure below codes our four-state cycle $a \\to b \\to d \\to c \\to a$ both ways. The race-free coding — $a = 00$, $b = 01$, $d = 11$, $c = 10$ — walks the perimeter of the state square. Every required pair sits an edge away, and every step is a single flip. The racing coding — $a = 00$, $b = 11$ — places one required transition on the diagonal at distance 2. That transition must command both secondaries at once: the very race the first coding eliminates. The next section builds the adjacency requirement into a design procedure. And the section after it meets the hazard that no coding can remove — a single input reaching the machine along two unequal paths.' },
  { kind: 'figure', caption: 'The same four-state cycle $a \\to b \\to d \\to c \\to a$ coded two ways on the state square of the secondary pair. Left, the race-free coding $a = 00$, $b = 01$, $d = 11$, $c = 10$: every required transition sits on an edge of the square — Hamming distance 1 — so each step flips exactly one secondary and no race can occur. Right, the racing coding $a = 00$, $b = 11$: the required $a \\to b$ transition spans the diagonal at Hamming distance 2, commanding both secondaries at once — the race the race-free coding eliminates.', svg: dld82AssignmentSvg() },
]

// ==================== seat 82 — part-dld82-b.ts ====================

// ---------------------------------------------------------------------------
// Seat 8.2 — PART b (the middle third: 'Race-free state assignment',
// 'Essential hazards: the sequential hazard').
// Builders assigned to this part: dld82EssentialSvg (the essential-hazard
// delay diagram — two paths from one input, the walk 0 → 1 → 0, and the
// 3-vs-1 delay-order cure) and dld82StaticHazardSvg (the static-1 hazard
// timing chart — the 1 → 0 → 1 glitch with the gate traces).
// ---------------------------------------------------------------------------

/**
 * The essential-hazard delay diagram. Top panel: one input change
 * X: 0 → 1 reaches the excitation logic by two paths — the row-flip path
 * at delay 1 (arrives first) and the X-view path at delay 3 (the old X
 * lingers, arrives last) — so the logic computes on the stale mix (new row,
 * old X) and the secondary walks 0 → 1 → 0: two transitions from one
 * change. Bottom panel: the cure — the delay order enforced 3 vs 1 the safe
 * round, the row-flip path made the longest — and the single transition
 * 0 → 1 survives.
 */
export function dld82EssentialSvg(): string {
  return `<svg viewBox="0 0 780 700" role="img" aria-label="Two panels. Top: the essential hazard — one input change, X rising from 0 to 1, reaches the excitation logic by two paths, the row-flip path at delay 1 arriving first and the X-view path at delay 3 arriving last, so the secondary y walks 0 to 1 and back to 0, two transitions from one change. Bottom: the cure — the delay order enforced 3 versus 1 the safe round, the row-flip path made the longest, so the secondary moves 0 to 1 once and rests at 1." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="390" y="44" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">THE ESSENTIAL HAZARD — one input change, two paths, the order inverted</text>
  <rect x="52" y="74" width="88" height="44" rx="6" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="1"/>
  <text x="96" y="93" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">input X</text>
  <text x="96" y="109" text-anchor="middle" font-size="12" fill="#1e293b">0 → 1</text>
  <rect x="480" y="68" width="200" height="84" rx="6" fill="#7c3aed" fill-opacity="0.10" stroke="#7c3aed" stroke-width="1"/>
  <text x="580" y="92" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1e293b">excitation logic</text>
  <text x="580" y="112" text-anchor="middle" font-size="11" fill="#64748b">computes Y from both views</text>
  <text x="580" y="134" text-anchor="middle" font-size="11" fill="#64748b">secondary: y</text>
  <path d="M 680 110 H 706" fill="none" stroke="#1e293b" stroke-width="2"/>
  <polygon points="706,106 706,114 714,110" fill="#1e293b"/>
  <text x="722" y="114" font-size="12" font-weight="600" fill="#1e293b">y</text>
  <path d="M 140 88 H 220 V 80 H 472" fill="none" stroke="#2563eb" stroke-width="2"/>
  <polygon points="472,76 472,84 480,80" fill="#2563eb"/>
  <path d="M 330 76 V 84" stroke="#2563eb" stroke-width="1.5"/>
  <text x="350" y="70" text-anchor="middle" font-size="11.5" fill="#2563eb">row-flip path — delay 1, arrives FIRST</text>
  <path d="M 140 104 H 170 V 200 H 540 V 160" fill="none" stroke="#d97706" stroke-width="2"/>
  <polygon points="536,160 544,160 540,152" fill="#d97706"/>
  <path d="M 250 196 V 204 M 350 196 V 204 M 450 196 V 204" stroke="#d97706" stroke-width="1.5"/>
  <text x="355" y="216" text-anchor="middle" font-size="11.5" fill="#d97706">X-view path — delay 3, the old X lingers, arrives LAST</text>
  <text x="142" y="286" text-anchor="end" font-size="11" fill="#64748b">y = 1</text>
  <text x="142" y="314" text-anchor="end" font-size="11" fill="#64748b">y = 0</text>
  <path d="M 150 310 H 300 V 282 H 470 V 310 H 690" fill="none" stroke="#1e293b" stroke-width="2"/>
  <circle cx="300" cy="282" r="3.5" fill="#2563eb"/>
  <circle cx="470" cy="310" r="3.5" fill="#dc2626"/>
  <text x="300" y="266" text-anchor="middle" font-size="11.5" fill="#2563eb">the intended 0 → 1</text>
  <text x="470" y="266" text-anchor="middle" font-size="11.5" fill="#dc2626">the spurious 1 → 0</text>
  <text x="595" y="302" text-anchor="middle" font-size="11.5" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">one change, two transitions — rests at 0</text>
  <path d="M 150 336 H 700" stroke="#1e293b" stroke-width="1.5"/>
  <path d="M 150 336 V 342 M 300 336 V 342 M 470 336 V 342" stroke="#1e293b" stroke-width="1.5"/>
  <text x="150" y="356" text-anchor="middle" font-size="11" fill="#64748b">t0 — X changes</text>
  <text x="300" y="356" text-anchor="middle" font-size="11" fill="#64748b">t1 — row flips</text>
  <text x="470" y="356" text-anchor="middle" font-size="11" fill="#64748b">t3 — X view lands</text>
  <text x="390" y="384" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">THE CURE — the delay order enforced, 3 vs 1 the safe round</text>
  <rect x="52" y="414" width="88" height="44" rx="6" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="1"/>
  <text x="96" y="433" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">input X</text>
  <text x="96" y="449" text-anchor="middle" font-size="12" fill="#1e293b">0 → 1</text>
  <rect x="480" y="408" width="200" height="84" rx="6" fill="#7c3aed" fill-opacity="0.10" stroke="#7c3aed" stroke-width="1"/>
  <text x="580" y="432" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1e293b">excitation logic</text>
  <text x="580" y="452" text-anchor="middle" font-size="11" fill="#64748b">computes Y from both views</text>
  <text x="580" y="474" text-anchor="middle" font-size="11" fill="#64748b">secondary: y</text>
  <path d="M 680 452 H 706" fill="none" stroke="#1e293b" stroke-width="2"/>
  <polygon points="706,448 706,456 714,452" fill="#1e293b"/>
  <text x="722" y="456" font-size="12" font-weight="600" fill="#1e293b">y</text>
  <path d="M 140 428 H 220 V 420 H 472" fill="none" stroke="#d97706" stroke-width="2"/>
  <polygon points="472,416 472,424 480,420" fill="#d97706"/>
  <path d="M 330 416 V 424" stroke="#d97706" stroke-width="1.5"/>
  <text x="330" y="406" text-anchor="middle" font-size="11.5" fill="#d97706">X-view path — delay 1: the new X lands FIRST</text>
  <path d="M 140 444 H 170 V 540 H 540 V 500" fill="none" stroke="#2563eb" stroke-width="2"/>
  <polygon points="536,500 544,500 540,492" fill="#2563eb"/>
  <path d="M 250 536 V 544 M 350 536 V 544 M 450 536 V 544" stroke="#2563eb" stroke-width="1.5"/>
  <text x="355" y="556" text-anchor="middle" font-size="11.5" fill="#2563eb">row-flip path — delay 3: the affected path made the LONGEST</text>
  <text x="142" y="622" text-anchor="end" font-size="11" fill="#64748b">y = 1</text>
  <text x="142" y="650" text-anchor="end" font-size="11" fill="#64748b">y = 0</text>
  <path d="M 150 646 H 470 V 618 H 690" fill="none" stroke="#1e293b" stroke-width="2"/>
  <circle cx="470" cy="618" r="3.5" fill="#059669"/>
  <text x="560" y="604" text-anchor="middle" font-size="11.5" fill="#059669">the single transition 0 → 1 survives</text>
  <text x="300" y="634" text-anchor="middle" font-size="11.5" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">at t1 the new X is everywhere — no stale mix can form</text>
  <path d="M 150 668 H 700" stroke="#1e293b" stroke-width="1.5"/>
  <path d="M 150 668 V 674 M 300 668 V 674 M 470 668 V 674" stroke="#1e293b" stroke-width="1.5"/>
  <text x="150" y="688" text-anchor="middle" font-size="11" fill="#64748b">t0 — X changes</text>
  <text x="300" y="688" text-anchor="middle" font-size="11" fill="#64748b">t1 — new X seen</text>
  <text x="470" y="688" text-anchor="middle" font-size="11" fill="#64748b">t3 — row flips</text>
</svg>`
}

/**
 * The static-1 hazard timing chart. The input x falls 1 → 0 while y and z
 * are held at 1; the xy term drops at t1 (one AND delay), while x′ — and
 * then the x′z term — needs until t2 (inverter plus AND), so for one
 * gate delay the OR gate sees two zeros and the output f walks
 * 1 → 0 → 1: the 3-instant census [1, 0, 1] on a constant-1 function.
 */
export function dld82StaticHazardSvg(): string {
  return `<svg viewBox="0 0 780 460" role="img" aria-label="The static-1 hazard timing diagram. The input x falls from 1 to 0 while y and z are held at 1. The xy term drops at t1, while the inverted term x-prime-z rises only at t2 after the inverter and its AND gate respond, so the output f walks 1 to 0 to 1 — a zero-glitch one gate delay wide on a function that never changes value." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="390" y="38" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">THE STATIC-1 HAZARD — f = xy + x′z, held at y = z = 1, walks 1 → 0 → 1</text>
  <text x="390" y="58" text-anchor="middle" font-size="12" fill="#64748b">the 2-level delay model — one input change, three instants, a 0-glitch on a constant-1 function</text>
  <path d="M 250 76 V 374" stroke="#64748b" stroke-width="1" stroke-dasharray="3 4" opacity="0.5"/>
  <path d="M 340 76 V 374" stroke="#64748b" stroke-width="1" stroke-dasharray="3 4" opacity="0.5"/>
  <path d="M 430 76 V 374" stroke="#64748b" stroke-width="1" stroke-dasharray="3 4" opacity="0.5"/>
  <text x="142" y="106" text-anchor="end" font-size="12" fill="#1e293b">x — the input</text>
  <path d="M 150 92 H 250 V 112 H 700" fill="none" stroke="#1e293b" stroke-width="2"/>
  <circle cx="250" cy="112" r="3" fill="#2563eb"/>
  <text x="142" y="138" text-anchor="end" font-size="12" fill="#1e293b">y = 1 (held)</text>
  <path d="M 150 134 H 700" fill="none" stroke="#1e293b" stroke-width="1.5"/>
  <text x="142" y="180" text-anchor="end" font-size="12" fill="#1e293b">z = 1 (held)</text>
  <path d="M 150 176 H 700" fill="none" stroke="#1e293b" stroke-width="1.5"/>
  <text x="142" y="232" text-anchor="end" font-size="12" fill="#1e293b">x′ — rises at t1</text>
  <path d="M 150 238 H 340 V 218 H 700" fill="none" stroke="#1e293b" stroke-width="2"/>
  <text x="142" y="274" text-anchor="end" font-size="12" fill="#1e293b">xy — drops at t1</text>
  <path d="M 150 260 H 340 V 280 H 700" fill="none" stroke="#1e293b" stroke-width="2"/>
  <circle cx="340" cy="280" r="2.5" fill="#dc2626"/>
  <text x="142" y="316" text-anchor="end" font-size="12" fill="#1e293b">x′z — rises at t2</text>
  <path d="M 150 322 H 430 V 302 H 700" fill="none" stroke="#1e293b" stroke-width="2"/>
  <circle cx="430" cy="302" r="2.5" fill="#059669"/>
  <rect x="340" y="336" width="90" height="36" fill="#dc2626" fill-opacity="0.10"/>
  <text x="385" y="330" text-anchor="middle" font-size="11.5" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">the 0-glitch — one gate-delay wide</text>
  <text x="142" y="358" text-anchor="end" font-size="12" font-weight="600" fill="#2563eb">f — the output</text>
  <path d="M 150 344 H 340 V 364 H 430 V 344 H 700" fill="none" stroke="#2563eb" stroke-width="2.5"/>
  <circle cx="250" cy="344" r="3" fill="#2563eb"/>
  <circle cx="385" cy="364" r="3" fill="#dc2626"/>
  <circle cx="500" cy="344" r="3" fill="#059669"/>
  <path d="M 150 392 H 700" stroke="#1e293b" stroke-width="1.5"/>
  <path d="M 250 392 V 398 M 340 392 V 398 M 430 392 V 398" stroke="#1e293b" stroke-width="1.5"/>
  <text x="250" y="412" text-anchor="middle" font-size="11" fill="#64748b">t0 — x falls</text>
  <text x="344" y="412" text-anchor="middle" font-size="11" fill="#64748b">t1 — xy drops</text>
  <text x="434" y="412" text-anchor="middle" font-size="11" fill="#64748b">t2 — x′z rises</text>
  <text x="390" y="436" text-anchor="middle" font-size="12" fill="#1e293b">the function value never changes — both x values give f = 1 — yet the wire reads [1, 0, 1]</text>
</svg>`
}

// ---------------------------------------------------------------------------
// Blocks — the middle third of seat 8.2 (sections 3 and 4).
// ---------------------------------------------------------------------------

export const blocks82b: Block[] = [
  { kind: 'heading', text: 'Race-free state assignment: the adjacency requirement' },

  { kind: 'para', text: 'The critical race of the previous section is ugly, but it arrives with a gift: it is a design defect, not a fact of nature. We can never make two gate delays equal. Wire lengths differ, loads differ, no two fabricated gates are twins. So the race cannot be cured by wishing the delays into symmetry. It can be cured by making the race structurally impossible. Here is the lever: notice what a race actually needs. It needs two or more secondary variables changing at the same time. Remove that coincidence, and the race starves. Hence the load-bearing rule of asynchronous synthesis, the adjacency requirement: every required state transition — every arc of the state diagram — must be assigned codes that sit at Hamming distance 1, so that exactly one secondary variable changes on the move. The fundamental-mode contract of 8.1 promised one input change at a time. The assignment discipline now extends the same courtesy to the secondaries. One input change, one secondary change. And a single variable cannot race against itself, because there is no second runner on the track.' },

  { kind: 'terms', items: [
    { term: 'Race-free state assignment', def: 'A choice of binary codes for the states under which every required transition pair sits at Hamming distance 1, so exactly one secondary variable changes per transition and no race can form.' },
    { term: 'Adjacency requirement', def: 'The rule the assignment must obey: for every arc of the state diagram, the two codes it joins must differ in exactly one bit — adjacent corners of the secondary-variable cube.' },
    { term: 'Hamming distance', def: 'The number of bit positions in which two equal-length codes differ; two codes at Hamming distance 1 differ in exactly one position.' },
  ] },

  { kind: 'para', text: 'Now watch the rule do its work on the four-state cycle this lesson has been carrying: a → b → d → c → a. Assign the codes a = 00, b = 01, d = 11, c = 10, reading each pair as the secondary pair $(y_1, y_0)$. Then walk the cycle arc by arc. The a → b transition is 00 → 01: only $y_0$ moves. The b → d transition is 01 → 11: only $y_1$ moves. The d → c transition is 11 → 10: only $y_0$ moves again. The c → a transition is 10 → 00: only $y_1$ moves again. Every required pair sits at distance 1. Every move the machine is ever asked to make is a single-variable move. So the excitation logic re-settles one gate path at a time, and no second variable is ever racing the first toward a different corner. The four codes occupy the four corners of the state square, and the cycle runs the square’s perimeter: each step lands on an adjacent corner. The audit table below is the whole inspection, and it is short because the coding is good — four required transitions, four single-bit moves, zero simultaneous changes.' },

  { kind: 'table', caption: 'The race-free coding audit: a = 00, b = 01, d = 11, c = 10 on the cycle a → b → d → c → a — every required arc at Hamming distance 1',
    head: ['Required transition', 'Code move', 'Secondaries that change', 'Hamming distance'],
    rows: [
      ['a → b', '00 → 01', '$y_0$ only', '1'],
      ['b → d', '01 → 11', '$y_1$ only', '1'],
      ['d → c', '11 → 10', '$y_0$ only', '1'],
      ['c → a', '10 → 00', '$y_1$ only', '1'],
      ['the whole cycle', 'four arcs', 'never two at once', 'every arc at 1'],
    ] },

  { kind: 'formula', name: 'The adjacency requirement', latex: 'd(s_i,\\, s_j) \\;=\\; 1 \\quad \\text{for every required arc } s_i \\to s_j \\text{ of the state diagram}', note: 'The codes joined by any required transition must differ in exactly one bit. With one secondary changing per move, no two secondaries ever race — the coding itself is the cure.' },

  { kind: 'para', text: 'Now commit the sin deliberately, so you can watch it happen. Keep the same state cycle, the same flow table, the same intended behaviour — and assign the codes lazily, wiring a = 00 and b = 11. The a → b transition now sits at Hamming distance 2: both secondaries must change simultaneously. A machine leaving a is ordered to flip $y_0$ and $y_1$ at once. What happens next? The previous section has already shown it: one gate wins the delay race, the other loses, and the machine drifts through whichever intermediate corner the winner opens — 00 → 10 → 11 on one order, 00 → 01 → 11 on the other — settling wherever the silicon happens to steer it. Nothing in the state diagram changed between the two designs; only the codes moved. The race was manufactured by the coding choice, and a better coding unmakes it. That is the honest lesson of this whole step: the state assignment is not bookkeeping performed after the design. It is logic, in the strict sense that the excitation equations are functions of the codes. Change the codes and you have built a different machine, with different dynamics — not the same machine wearing different labels. And note how little it takes to hang the design: one arc at distance 2 — a single lazy pair of codes — is enough, because the machine is only as race-free as its worst required arc.' },

  { kind: 'para', text: 'The synchronous chapter taught this coding-is-logic lesson first. In 6.3’s assignment-orbit census we counted the ways to hang binary codes on a counter’s states. The 24 assignments of a four-state machine fold into a small census of orbits under the cube’s symmetries. The orbit you choose fixes the excitation logic wired between the flip-flops: some orbits give cheap gates, some give expensive ones. And not one of them changes the sequence the counter walks, because the clock walks it. The asynchronous edition of the lesson is harsher. Here the coding does not merely price the logic; it decides whether the machine races at all. An orbit choice that was an economy in chapter 6 is a correctness condition in chapter 8. Remove the clock, and the labels pasted on the states become the roads the machine must physically travel between them. The same census, read without a clock, turns from a cost table into a safety table.' },

  { kind: 'para', text: 'The honest footnote is that adjacency is a scarce resource. On the two-secondary state square, each corner touches only two neighbours. So a state that must reach three other states directly can never obtain all three transitions at distance 1 — the geometry refuses, no matter how the codes are shuffled. The standard escapes are exactly what they sound like. Grow a third secondary variable, and the cube gains a dimension: every corner gains a neighbour. Or route the crowded transition through an unused code as a planned transient stop, one single-bit move at a time. Both escapes cost hardware, and both enlarge the flow table — race freedom is bought, never free. Our four-state cycle is the friendly case. The cycle is exactly the perimeter of the state square, so the good coding exists, and the audit closes with every arc at 1. Bigger state graphs demand the same audit, with a growing risk that some arc will not fit. That is where the assignment step stops being routine and becomes design.' },

  { kind: 'heading', text: 'Essential hazards: the sequential hazard' },

  { kind: 'para', text: 'A race-free coding settles where the secondaries must go. But it says nothing about how the input’s own change travels through the network — and in that silence hides the last hazard of fundamental mode. Here is the picture. An input lead is not a single point; it is a fan of corridors, the fan-out the gate census of 2.4 priced gate by gate. The single change of X reaches many gates through many wires of different lengths. If two of those routes reconverge at the excitation logic carrying different delays, the logic briefly computes on a mixture the flow table never specified — part new view, part old. The census definition is precise: an essential hazard is caused by unequal delays along two or more paths from the same input. It is called essential because it belongs to the flow table itself. The excitation equations are correct at every stable total state; no rearrangement of the Boolean cover removes the defect. The combinational hazards of the next section are cover defects, and they take logic cures. This one is a timing defect in a machine whose logic is already right — and that distinction decides the cure before the witness even runs.' },

  { kind: 'terms', items: [
    { term: 'Essential hazard', def: 'The sequential hazard of fundamental mode: unequal delays along two or more paths from the same input make the machine execute a spurious extra transition — one input change, the walk 0 → 1 → 0. In five-year-old words: one shout travels two corridors of different length; if the wrong shout arrives first, the machine does the move twice.' },
    { term: 'Delay order', def: 'The enforced ranking of path delays that cures the essential hazard: the affected path is made the longest — 3 against 1 — so the new input view settles everywhere before the state row responds. In five-year-old words: send the important letter by the slowest post, so every door hears the news in the right order.' },
    { term: 'Static-1 hazard', def: 'The combinational cousin: a function that must hold 1 across an input change briefly reads 0 — the three-instant census [1, 0, 1] — because one cover term drops before the other rises.' },
  ] },

  { kind: 'para', text: 'The engine witness is almost embarrassingly small, and that is what makes it frightening. A fundamental-mode machine sits in a stable total state with input X = 0 and secondary y = 0. The design’s order reads: when X rises to 1, the secondary moves 0 → 1 once and rests. But the lead carrying X fans into two routes of different length. The short route — the row-flip path, delay 1 — carries the change into the logic that selects the state row. The long route — the X-view path, delay 3 — carries the same change into the gates that read the input itself, and it delivers late. While it lags, those gates still hold the old view of X as 0. So the machine computes, for one fatal interval, on the pair (new row, old X) — a combination no flow-table row ever specified. That unsolicited pair orders a second transition. The walk the engine records: 0 → 1 → 0. Two executed transitions from one intended change. The figure draws both routes, the inverted order that produces the double transition, and the enforced order that cures it.' },

  { kind: 'figure', caption: 'The essential hazard and its cure. Top: the one input change X: 0 → 1 reaches the excitation logic by two paths — the row-flip path at delay 1 and the X-view path at delay 3 — so the row flips before the new X view lands, the logic computes on the stale mix (new row, old X), and the secondary walks 0 → 1 → 0: two transitions from one change. Bottom: the cure enforces the delay order the safe round, 3 vs 1 — the row-flip path made the longest — and the single transition 0 → 1 survives.', svg: dld82EssentialSvg() },

  { kind: 'example', title: 'Illustration 2. The essential-hazard double transition, narrated instant by instant',
    steps: [
      'Take the machine at rest: input $X = 0$, secondary $y = 0$, and the excitation agrees with the state, $Y = 0$ — a stable total state. The design\'s order is explicit: when $X$ rises to 1, the secondary moves $0 \\to 1$ once and rests there.',
      'So $X$ rises — one change, on one lead, in a machine whose coding is race-free and whose excitation equations are correct at every stable point. The lead fans into two routes: the row-flip path, short, delay 1, into the row-selection logic; the X-view path, long, delay 3, into the gates that read $X$ itself.',
      'Now the first delivery, at time 1: the row-flip path arrives. The excitation logic sees the new row and drives the secondary upward: $0 \\to 1$ — exactly the intended move, on time and correct.',
      'Check what the logic computes at that instant: the row is new, but the X-view path still delivers the old view — it needs 3 units and only 1 has passed — so the gates read the pair (new row, old $X$), a combination the flow table never specified. That stale mix yields an excitation of 0, and the secondary is driven back down: $1 \\to 0$.',
      'Hence the ledger: one physical change of the input, two executed transitions of the secondary — the walk $0 \\to 1 \\to 0$ — and the machine settles at 0, the state that two changes of $X$ would have produced. The circuit has counted a single change as two; the intended single move $0 \\to 1$ never gets to rest.',
    ],
    answer: 'Intended walk 0 → 1; actual walk 0 → 1 → 0 — the spurious second transition fires because the old X view (delay 3) arrives after the state-row flip (delay 1), and the machine rests at 0, the state two input changes would give.' },

  { kind: 'para', text: 'The cure is the honest surprise of the topic: nothing in the logic changes. The excitation equations were correct at every stable point before the fix, and they remain correct after it. What was wrong was the order in which the two views arrived. So the fix enforces that order: make the affected path the longest. Slow the row-flip route to 3 units while the X-view route answers in 1. Now every gate holds the new X view before the row is allowed to flip; the stale mix can never form; the single intended transition 0 → 1 survives, exactly as ordered. The pinned delay order is 3 vs 1, and the trade it encodes is real: the cure is controlling delays, not adding logic. In practice that means buffer delay on the affected route, a deliberately lengthened wire, or a topology in which the safe order holds by construction. And it means accepting that the row flip now waits three units where one used to do. An asynchronous machine sells speed as its whole advantage over the clocked discipline of chapters 6 and 7. The essential-hazard cure spends some of that speed to buy correctness. Every handshake interface on COA’s doorstep encodes the same discipline: wire the views so the order can never invert.' },

  { kind: 'callout', tone: 'warn', title: 'The hazard you cannot gate out', text: 'An essential hazard survives every rewrite of the excitation equations. The cover is already correct at every stable total state; what is wrong is the arrival order of two views of one input. Before signing off a fundamental-mode design, trace every input to every secondary through every path and check the delay order: the input’s own view must settle everywhere before the state row responds. If one route can outrun another, no Karnaugh cleverness and no added gate will save the machine. Slow the affected path (the pinned order 3 vs 1), or redraw the topology. The GATE exam’s hazard questions bank on exactly this distinction: cover defects take logic cures, timing defects take delay cures.' },

  { kind: 'para', text: 'The essential hazard has a combinational cousin, and setting the two side by side shows exactly what the feedback loop adds. Hold $f = xy + x\'z$ at $y = z = 1$: for both values of $x$ the function evaluates to 1, so the wire must simply stay 1 through an $x$ change. Yet when $x$ falls, the $xy$ term drops promptly, while the $x\'z$ term waits out the inverter and then its own AND gate. For that gap the OR gate sees two zeros: the wire walks 1 → 0 → 1, the three-instant census [1, 0, 1], a 0-glitch on a function that never changed value. Now compare the two defects. The static-1 glitch is a wire event that recovers to the correct 1. The essential hazard is a state event that does not recover, because the feedback loop remembers the mis-step and settles the machine in the wrong place. Store a glitch, and it becomes an error. The next section finishes the family portrait: the consensus cure (the redundant term $yz$, agreeable with $f$ on all 8 rows yet holding the wire at 1 through the gap), the static-0 dual on $g = (x + y)(x\' + z)$, and the dynamic hazards named. The timing diagram below draws the static-1 witness at gate level — read it against the essential-hazard figure above. It is the same two-unequal-routes story, but the combinational wire forgives what the sequential loop does not.' },

  { kind: 'figure', caption: 'The static-1 hazard in the two-level delay model. With y = z = 1 held constant, the input x falls at t0; the xy term drops at t1 while x′ — and then the x′z term — needs until t2, so the output f walks 1 → 0 → 1: the three-instant census [1, 0, 1] on a function that never changes value. The wire recovers to the correct 1 — the essential-hazard machine of the previous figure does not.', svg: dld82StaticHazardSvg() },
]

// ==================== seat 82 — part-dld82-c.ts ====================

// CS RUN 31 · seat 8.2 Races and the Essential Hazards · PART c
// Sections 5-7 + the quiz block (V-DLD82) + the exercises block.
// Builders assigned by the orchestrator: dld82ConsensusSvg(), dld82StaticZeroSvg().


/* ------------------------------------------------------------------ */
/* Solution-figure builders (part-c registry names — must match)      */
/* ------------------------------------------------------------------ */

/**
 * The consensus bridge panel. Top: the uncovered wire of f = xy + x'z
 * walks 1 -> 0 -> 1 (the census [1, 0, 1]) because the xy gate drops
 * before the x'z gate answers. Bottom: the yz term holds the wire at 1
 * through the gap.
 */
export function dld82ConsensusSvg(): string {
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  return `<svg viewBox="0 0 680 400" role="img" aria-label="Two timing panels. Top: without the cover, the output of f = xy + x′z walks 1, 0, 1 across the x-change gap. Bottom: with the yz term added, the wire holds 1 throughout.">
<text x="120" y="34" ${font} font-size="13" font-weight="600" fill="#1e293b">No cover: f = xy + x′z walks 1 → 0 → 1</text>
<line x1="200" y1="48" x2="200" y2="252" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="290" y1="48" x2="290" y2="252" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="430" y1="48" x2="430" y2="252" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
<rect x="290" y="206" width="140" height="36" fill="#dc2626" opacity="0.12"/>
<path d="M 120 70 H 200 V 90 H 660" fill="none" stroke="#64748b" stroke-width="2"/>
<path d="M 120 118 H 290 V 138 H 660" fill="none" stroke="#1e293b" stroke-width="2"/>
<path d="M 120 186 H 430 V 166 H 660" fill="none" stroke="#1e293b" stroke-width="2"/>
<path d="M 120 214 H 290 V 234 H 430 V 214 H 660" fill="none" stroke="#dc2626" stroke-width="2"/>
<text x="112" y="84" text-anchor="end" ${font} font-size="12" fill="#1e293b">x</text>
<text x="112" y="132" text-anchor="end" ${font} font-size="12" fill="#1e293b">xy gate</text>
<text x="112" y="180" text-anchor="end" ${font} font-size="12" fill="#1e293b">x′z gate</text>
<text x="112" y="228" text-anchor="end" ${font} font-size="12" fill="#1e293b">f = xy + x′z</text>
<circle cx="255" cy="214" r="3.5" fill="#dc2626"/>
<circle cx="360" cy="234" r="3.5" fill="#dc2626"/>
<circle cx="470" cy="214" r="3.5" fill="#dc2626"/>
<text x="255" y="206" text-anchor="middle" ${font} font-size="11" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">1</text>
<text x="360" y="252" text-anchor="middle" ${font} font-size="11" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">0</text>
<text x="470" y="206" text-anchor="middle" ${font} font-size="11" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">1</text>
<text x="200" y="270" text-anchor="middle" ${font} font-size="11" fill="#64748b">x falls</text>
<text x="290" y="270" text-anchor="middle" ${font} font-size="11" fill="#64748b">xy drops</text>
<text x="430" y="270" text-anchor="middle" ${font} font-size="11" fill="#64748b">x′z rises</text>
<text x="560" y="270" text-anchor="middle" ${font} font-size="11" fill="#64748b">the census [1, 0, 1]</text>
<line x1="120" y1="290" x2="660" y2="290" stroke="#64748b" stroke-width="1" stroke-dasharray="2 4"/>
<text x="120" y="312" ${font} font-size="13" font-weight="600" fill="#1e293b">With the yz cover: the wire holds 1 through the gap</text>
<line x1="290" y1="320" x2="290" y2="384" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="430" y1="320" x2="430" y2="384" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
<rect x="290" y="326" width="140" height="58" fill="#059669" opacity="0.10"/>
<line x1="120" y1="338" x2="660" y2="338" stroke="#d97706" stroke-width="2"/>
<line x1="120" y1="374" x2="660" y2="374" stroke="#059669" stroke-width="2"/>
<text x="112" y="342" text-anchor="end" ${font} font-size="12" fill="#1e293b">yz = 1</text>
<text x="112" y="378" text-anchor="end" ${font} font-size="12" fill="#1e293b">cured f = 1</text>
<text x="360" y="360" text-anchor="middle" ${font} font-size="11" fill="#059669" paint-order="stroke" stroke="#ffffff" stroke-width="3">yz holds 1 through the gap</text>
</svg>`
}

/**
 * The static-0 dual. Top: the uncovered wire of g = (x + y)(x' + z) with
 * y = z = 0 walks 0 -> 1 -> 0 (the dual census [0, 1, 0]) because both OR
 * gates read 1 mid-transition. Bottom: the consensus factor (y + z) clamps
 * the wire at 0 through the gap.
 */
export function dld82StaticZeroSvg(): string {
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  return `<svg viewBox="0 0 680 400" role="img" aria-label="Two timing panels. Top: without the cover, the output of g = (x + y)(x′ + z) walks 0, 1, 0 across the x-change gap. Bottom: with the (y + z) factor multiplied in, the wire stays 0 throughout.">
<text x="120" y="34" ${font} font-size="13" font-weight="600" fill="#1e293b">No cover: g = (x + y)(x′ + z) walks 0 → 1 → 0</text>
<line x1="200" y1="48" x2="200" y2="252" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="290" y1="48" x2="290" y2="252" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="430" y1="48" x2="430" y2="252" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
<rect x="290" y="206" width="140" height="36" fill="#dc2626" opacity="0.12"/>
<path d="M 120 90 H 200 V 70 H 660" fill="none" stroke="#64748b" stroke-width="2"/>
<path d="M 120 138 H 290 V 118 H 660" fill="none" stroke="#1e293b" stroke-width="2"/>
<path d="M 120 166 H 430 V 186 H 660" fill="none" stroke="#1e293b" stroke-width="2"/>
<path d="M 120 234 H 290 V 214 H 430 V 234 H 660" fill="none" stroke="#dc2626" stroke-width="2"/>
<text x="112" y="84" text-anchor="end" ${font} font-size="12" fill="#1e293b">x</text>
<text x="112" y="132" text-anchor="end" ${font} font-size="12" fill="#1e293b">(x + y) gate</text>
<text x="112" y="180" text-anchor="end" ${font} font-size="12" fill="#1e293b">(x′ + z) gate</text>
<text x="112" y="228" text-anchor="end" ${font} font-size="12" fill="#1e293b">g (no cover)</text>
<circle cx="255" cy="234" r="3.5" fill="#dc2626"/>
<circle cx="360" cy="214" r="3.5" fill="#dc2626"/>
<circle cx="470" cy="234" r="3.5" fill="#dc2626"/>
<text x="255" y="252" text-anchor="middle" ${font} font-size="11" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">0</text>
<text x="360" y="206" text-anchor="middle" ${font} font-size="11" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">1</text>
<text x="470" y="252" text-anchor="middle" ${font} font-size="11" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">0</text>
<text x="200" y="270" text-anchor="middle" ${font} font-size="11" fill="#64748b">x rises</text>
<text x="290" y="270" text-anchor="middle" ${font} font-size="11" fill="#64748b">(x + y) rises</text>
<text x="430" y="270" text-anchor="middle" ${font} font-size="11" fill="#64748b">(x′ + z) falls</text>
<text x="560" y="270" text-anchor="middle" ${font} font-size="11" fill="#64748b">the dual census [0, 1, 0]</text>
<line x1="120" y1="290" x2="660" y2="290" stroke="#64748b" stroke-width="1" stroke-dasharray="2 4"/>
<text x="120" y="312" ${font} font-size="13" font-weight="600" fill="#1e293b">With the (y + z) factor: the wire stays 0</text>
<line x1="290" y1="320" x2="290" y2="384" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="430" y1="320" x2="430" y2="384" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
<rect x="290" y="326" width="140" height="58" fill="#059669" opacity="0.10"/>
<line x1="120" y1="338" x2="660" y2="338" stroke="#d97706" stroke-width="2"/>
<line x1="120" y1="374" x2="660" y2="374" stroke="#059669" stroke-width="2"/>
<text x="112" y="342" text-anchor="end" ${font} font-size="12" fill="#1e293b">(y + z) = 0</text>
<text x="112" y="378" text-anchor="end" ${font} font-size="12" fill="#1e293b">cured g = 0</text>
<text x="360" y="360" text-anchor="middle" ${font} font-size="11" fill="#059669" paint-order="stroke" stroke="#ffffff" stroke-width="3">(y + z) = 0 clamps the wire</text>
</svg>`
}

/* ------------------------------------------------------------------ */
/* Blocks — sections 5, 6, 7, then the quiz and the exercises           */
/* ------------------------------------------------------------------ */

export const blocks82c: Block[] = [
  { kind: 'heading', text: 'Combinational hazards recap (the level cousins)' },

  {
    kind: 'para',
    text: 'Strip the feedback loop out of an asynchronous machine, and the delay physics keeps misbehaving. Picture a doorbell that rings, hushes for one blink, and rings again — all from one press. That is the kind of mischief this section names. A **hazard** is a momentary output glitch — a spurious 0, a spurious 1, or a spurious extra transition — produced by unequal path delays inside a combinational network whose steady-state truth table is perfectly correct. The qualifier matters, and it is the whole personality of this section: nothing here is wrong at rest; everything here is wrong in motion. It is the same correct-at-rest, defective-in-transition theme the race witnesses and the essential hazard of the previous section already exposed. The census names three kinds. A **static-1 hazard** dips a should-stay-1 wire down to 0. A **static-0 hazard** spikes a should-stay-0 wire up to 1. And a **dynamic hazard** delivers three output transitions where one was intended. Chapter 2 built these two-level AND-OR and OR-AND networks as the standard forms. Chapter 8 is where their hidden timing bill comes due, because an asynchronous machine — unlike the clocked machines of chapter 7 — reads the wire at every instant.',
  },
  {
    kind: 'para',
    text: 'The static-1 witness fits in one hand. Take $f = xy + x\'z$ with $y = z = 1$ pinned high: the steady-state function collapses to $f = x + x\' = 1$, a constant 1 for both values of $x$. So the wire is not supposed to move at all when $x$ changes. Now build $f$ as the natural two-level AND-OR network, and let $x$ fall from 1 to 0. The $xy$ gate sees the new level after one gate delay and drops to 0. The $x\'z$ path is slower — the inverter must flip first, and only then can its AND gate answer. So there is an interval in which the $xy$ gate has already dropped, the $x\'z$ gate has not yet risen, both product gates read 0, and the OR gate faithfully reports $0 + 0 = 0$. The wire walks 1 → 0 → 1. Sample it at the three instants — before the fall, inside the gap, after the slow gate answers — and the census reads $[1, 0, 1]$: a 0-glitch on a constant-1 function. The truth table cannot see it. A machine that is watching the wire certainly can.',
  },
  {
    kind: 'table',
    caption: 'The 8-row consensus identity — the cover column never disagrees with the original, and the $yz$ column is never the sole 1.',
    head: ['$x$', '$y$', '$z$', '$xy$', "$x'z$", '$yz$', "$xy + x'z$", "$xy + x'z + yz$"],
    rows: [
      ['0', '0', '0', '0', '0', '0', '0', '0'],
      ['0', '0', '1', '0', '1', '0', '1', '1'],
      ['0', '1', '0', '0', '0', '0', '0', '0'],
      ['0', '1', '1', '0', '1', '1', '1', '1'],
      ['1', '0', '0', '0', '0', '0', '0', '0'],
      ['1', '0', '1', '0', '0', '0', '0', '0'],
      ['1', '1', '0', '1', '0', '0', '1', '1'],
      ['1', '1', '1', '1', '0', '1', '1', '1'],
    ],
  },
  {
    kind: 'para',
    text: 'The cure is one redundant gate, and its name is the **consensus term**. Two product terms that disagree on exactly one variable and agree on the rest have a consensus: the product of the literals they share. Here $xy$ and $x\'z$ disagree on $x$, so their consensus is $yz$. Add it, and the cover becomes $f = xy + x\'z + yz$. The table above prices the addition in logic: nothing, on all 8 rows. The two function columns agree everywhere, because $yz$ reads 1 only on rows where one of the original terms already reads 1. But now watch the gap. With $y = z = 1$ the new gate outputs 1 for both values of $x$, so through the transition gap the OR gate reads $0 + 0 + 1$ instead of $0 + 0$: the consensus term bridges the gap, and the wire never dips. Notice the honest contrast with the essential hazard of the previous section. There, no added logic helped, and the cure was delay ordering — making the affected path the longest. Here the delays are left alone, and logic does the work. The two cures are duals of engineering intent, not of algebra.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. the consensus cure on the static-1 witness',
    steps: [
      "Take $f = xy + x'z$ built as a two-level AND-OR network, with $y = z = 1$ pinned high, and let $x$ fall from 1 to 0.",
      "So, while $x = 1$ the $xy$ gate reads 1 and the $x'z$ gate reads 0 — the OR holds the wire at 1, and the steady-state function is $x + x' = 1$ either way.",
      "Now, the fall reaches the two product gates at different times: the $xy$ gate drops after one gate delay, while the $x'z$ path must wait for the inverter to flip and then for its AND gate to answer.",
      "Check the three instants: before the fall the wire reads 1; inside the gap both product gates read 0, so the wire reads 0; after the slow path answers it reads 1 — the census $[1, 0, 1]$, a 0-glitch on a constant-1 function.",
      "Now, add the consensus term: $f = xy + x'z + yz$. With $y = z = 1$ the new gate outputs 1 for both values of $x$ — it cannot blink while $x$ changes.",
      "Hence through the gap the OR reads $0 + 0 + 1 = 1$ and the wire holds 1 at all three instants: the hazard is gone, and the 8-row identity promises the function never changed at all.",
    ],
    answer:
      "The consensus term $yz$ is redundant on all 8 rows yet holds the wire at 1 through the x-change gap — the static-1 hazard is removed without touching the function.",
  },
  {
    kind: 'derivation',
    title: 'Why the consensus term is redundant',
    statement:
      "The cover $xy + x'z + yz$ equals the original $xy + x'z$ on every input row — the algebra behind the 8-row identity in the table.",
    steps: [
      {
        label: 'Start from the cover',
        formula: "xy + x'z + yz",
        explanation:
          "The added term is the consensus of the pair $xy$ and $x'z$: the two products disagree on $x$ and share the literals $y$ and $z$.",
      },
      {
        label: 'Multiply the new term by 1',
        formula: "yz = yz(x + x') = xyz + x'yz",
        explanation:
          "Split $yz$ on the identity $x + x' = 1$ — a step that changes nothing, since the multiplier is identically 1.",
      },
      {
        label: 'Absorb the pieces',
        formula: "xy + xyz = xy(1 + z) = xy",
        explanation:
          "Each new piece is covered by an old one: $xy + xyz = xy(1 + z) = xy$, and likewise $x'z + x'yz = x'z(1 + y) = x'z$.",
      },
      {
        label: 'Collect the survivors',
        formula: "xy + x'z",
        explanation: 'Nothing new survives the absorption — the cover collapses back to the original expression.',
      },
    ],
    result:
      "Hence $xy + x'z + yz = xy + x'z$: the $yz$ term is redundant on all 8 rows — logically free, yet with $y = z = 1$ it is the bridge that holds the wire at 1 through the gap.",
  },
  {
    kind: 'para',
    text: "Every SOP story has a POS mirror, and duality writes this one for free. Take $g = (x + y)(x' + z)$ with $y = z = 0$ pinned low: the steady-state function collapses to $g = x \\cdot x' = 0$, a constant 0 for both values of $x$. Let $x$ rise from 0 to 1. The $(x + y)$ OR gate answers after one gate delay and reads 1. The $(x' + z)$ path — waiting behind the inverter — still reads its old 1. For one interval both sum gates read 1, the AND gate faithfully reports $1 \\cdot 1 = 1$, and the wire walks 0 → 1 → 0: the dual census $[0, 1, 0]$, a 1-glitch on a constant-0 function. The cure is the dual of the cure. Multiply in the consensus **factor** $(y + z)$, giving $g = (x + y)(x' + z)(y + z)$. With $y = z = 0$ the factor reads 0 for both values of $x$ and clamps the product at 0 through the gap. The third cousin needs only a name here: a **dynamic hazard** shows three output transitions where one was intended — 1 → 0 → 1 → 0 when a single 1 → 0 was meant. It requires at least three unequally delayed paths reconverging on one gate. The consensus covers tame the static pair; the dynamic case resists a one-gate fix. That is one more reason the discipline of the next section exists.",
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The hazard taxonomy is a repeat mark',
    text: "The Digital Logic section of GATE returns to this table, and the marks go to clean classification. Static-1: a 0-glitch on a wire that should hold 1 — SOP territory; the cure is to add the consensus term. Static-0: a 1-glitch on a wire that should hold 0 — POS territory; the cure is to multiply in the consensus factor. Dynamic: three transitions where one was intended. Essential: the sequential kind — unequal delays along two paths from one input, cured by delay ordering, not by logic. Here is the classic trap: calling every glitch a race. Races run between secondary variables inside a feedback machine, while hazards live in the combinational cloud. And when a paper asks why a useless-looking gate sits in a netlist, the pinned answer travels well: the consensus term is redundant on all 8 rows — its entire job is the transient.",
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Static-1 hazard',
        def: "A transient 0-glitch on a combinational wire whose steady-state value should stay 1 across an input change. The witness $f = xy + x'z$ with $y = z = 1$ walks the census $[1, 0, 1]$; the cure is the consensus term $yz$.",
      },
      {
        term: 'Static-0 hazard',
        def: "The dual: a transient 1-glitch on a wire that should stay 0. The witness $g = (x + y)(x' + z)$ with $y = z = 0$ walks $[0, 1, 0]$; the cure is the consensus factor $(y + z)$. In five-year-old words: the wire should lie flat at 0, but for one blink it pops up to 1.",
      },
      {
        term: 'Dynamic hazard',
        def: 'Three output transitions where one was intended; it needs three or more unequally delayed paths reconverging on one gate, and a consensus cover does not automatically remove it. In five-year-old words: one nudge, and the wire wobbles three times before it settles.',
      },
      {
        term: 'Consensus term',
        def: "The redundant product of the literals shared by two product terms that disagree on exactly one variable: for $xy$ and $x'z$ the consensus is $yz$ — logically free on all 8 rows, physically the bridge that holds the wire through the transition. In five-year-old words: a spare bridge the map never needs — until the river swells.",
      },
      {
        term: 'Consensus factor',
        def: "The POS dual of the consensus term: for $(x + y)$ and $(x' + z)$ the consensus factor is $(y + z)$; multiplying it in removes the static-0 hazard without changing the function.",
      },
    ],
  },
  {
    kind: 'formula',
    name: 'The consensus cover law',
    latex: "xy + x'z = xy + x'z + yz",
    note: 'Redundant on all 8 rows of the truth table, yet with $y = z = 1$ the $yz$ term holds the wire at 1 through the x-change gap — the static-1 cover.',
  },

  { kind: 'heading', text: 'Why the clock won (the honest close)' },

  {
    kind: 'para',
    text: 'Now the honest close, and it is a story about blindness. In 6.1 the race-around condition had three cures — pulse-width discipline, the master-slave pair, edge triggering — and edge triggering won. Why? Because it turned the question of when the state may change into one global decision. Scaled to whole machines, that decision is the clock, and its power is a blind window. Think of a teacher who checks the room only at fixed moments: between the checks, anything can happen unseen. The flip-flops of a synchronous machine sample only inside the setup-and-hold window of 7.5 around each clock edge. Between edges, the combinational cloud may glitch as wildly as it pleases, because no storage element is looking. The design obligation shrinks to timing closure — every path settles before the next edge — and every hazard of this chapter is thereby rendered harmless. The asynchronous machine enjoys no blind window. It is level-sensitive, correct in fundamental mode at every instant, so every glitch on a feedback-relevant wire is a real event — a captured 0-glitch, a spurious spike, an essential-hazard double move. Races, essential hazards, static glitches: the itemized bill the clock was quietly paying all along.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The engineering ledger',
    text: 'Asynchronous logic buys speed: it responds the moment its gates settle — no clock period, no idle waiting, no clock tree to feed. The clock buys correctness-by-construction: storage reads only at edges, so any transient that settles before the edge never happened. Neither column is free. The asynchronous designer pays in verification. The machine must be right at every instant, and its races, essential hazards and static glitches must be cured by hand — one adjacency coding, one delay order, one consensus cover at a time. The synchronous designer pays in speed — the period is set by the slowest path — and in the power and skew of the clock network itself. Read both columns before choosing. The honest answer is usually both, in different corners of the same system.',
  },
  {
    kind: 'para',
    text: 'None of this makes asynchronous design a museum piece; it earns its keep exactly where a clock cannot reach. Picture the corners. An **arbiter corner** — two requesters, one resource, and no clock on hand to serialize the requests — must decide in fundamental mode, and the arbiter problem you will meet again in computer organization is built right there. A **low-power wait** — a clocked machine burns its clock tree while polling a flag that changes once a second, while an asynchronous waiter sits perfectly still until the request arrives — spends nothing while idle. A **handshake interface** — a request and an acknowledge crossing between two domains that no single clock governs — is asynchronous by definition, and it stands on the doorstep of computer organization. Fundamental mode, races, race-free coding, hazard covers: the toolkit of this chapter is the working toolkit for precisely these corners.',
  },

  { kind: 'heading', text: 'Close' },

  {
    kind: 'para',
    text: 'This lesson took the clock away and watched what fell out: races critical and non-critical, the race-free assignment that removes them, the essential hazard with its delay-order cure, and the combinational cousins with their consensus covers. The next lesson, 8.3, turns the inventory into a procedure — the six-step analysis that labels the feedback paths, writes the excitation equations, plots the transition table, circles the stable cells, names the states into a flow table, and writes the output equations. Auditing a fundamental-mode circuit for races and hazards stops being an art and becomes a checklist — the same disciplined census spirit as the six-step procedure of 4.1. Chapter 9 then hands the whole problem to the synthesis flow: the tool inserts hazard covers automatically, and the consensus term you added by hand in this lesson appears in its netlist by construction. For the GATE lens, keep the classification cold. Critical versus non-critical races, the Hamming-distance-1 requirement, and the static, dynamic and essential hazard taxonomy are repeat marks. And the favorite exam question is which cure fits which defect — answered by the list below.',
  },
  {
    kind: 'list',
    items: [
      'A critical race — the final state depends on the order the secondaries flip: re-code the states so every required transition sits at Hamming distance 1 (the race-free assignment).',
      'An essential hazard — unequal delays along two paths from the same input: enforce the delay order and make the affected path the longest; no added logic helps.',
      "A static-1 hazard — the wire dips to 0 where it should hold 1: add the consensus term ($yz$ on the witness $xy + x'z$).",
      "A static-0 hazard — the wire spikes to 1 where it should hold 0: multiply in the consensus factor ($(y + z)$ on the dual $(x + y)(x' + z)$).",
      'A dynamic hazard — three transitions where one was intended: balance the reconvergent paths, or let the sampling discipline of the clock hide the transient.',
      'A glitch between clock edges — invisible to a synchronous machine, fatal to a fundamental-mode machine that must be right at every instant.',
    ],
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: "In the 2-level delay model, the wire of $f = xy + x'z$ with $y = z = 1$ is sampled at three instants as $x$ falls from 1 to 0. What is the census?",
        options: ['$[0, 1, 0]$', '$[1, 0, 1]$', '$[1, 1, 0]$', '$[0, 0, 1]$', '$[1, 0, 0]$'],
        answer: 1,
        explain:
          "Correct is $[1, 0, 1]$. Before the fall, the $xy$ gate holds the wire at 1. Inside the gap, the $xy$ gate has already dropped, while the slower $x'z$ path (inverter, then AND) has not yet answered — so both product gates read 0. Once the slow gate rises, the wire returns to 1. That is a 0-glitch on a constant-1 function, since with $y = z = 1$ the steady-state value is $x + x' = 1$ for both values of $x$. $[0, 1, 0]$ is the census of the static-0 dual, not of this witness. $[1, 1, 0]$ and $[0, 0, 1]$ end or begin at the wrong level — the steady state is 1 on both sides of the change. $[1, 0, 0]$ would mean the slow path never answers, but the $x'z$ gate does rise once the inverter settles.",
      },
      {
        q: "The consensus cure for the static-1 hazard on $f = xy + x'z$ adds which term?",
        options: ['$xz$', "$x'y$", '$y + z$', "$y'z'$", '$yz$'],
        answer: 4,
        explain:
          "Correct is $yz$: the consensus of the pair $xy$ and $x'z$ — product terms that disagree on $x$ and share $y$ and $z$ — is the product of the shared literals. With $y = z = 1$ it reads 1 for both values of $x$, so it holds the wire at 1 through the gap. And it is redundant on all 8 rows, so the function is untouched. $xz$ changes the function — it is 1 on the row $x = 1, z = 1, y = 0$ where $f = 0$. $x'y$ likewise changes it — 1 on the row $x = 0, y = 1, z = 0$ where $f = 0$. $y + z$ is the cure of the dual, a consensus factor for the POS form; an OR of two literals is not a product term at all. $y'z'$ reads 1 only when $y = z = 0$, exactly when the witness is not on stage — it never bridges anything.",
      },
      {
        q: "The static-0 dual is $g = (x + y)(x' + z)$ with $y = z = 0$. What does the wire do when $x$ rises from 0 to 1, and what is the cure?",
        options: [
          "It walks $0 \\to 1 \\to 0$; multiply in the consensus factor $(y + z)$",
          "It walks $1 \\to 0 \\to 1$; add the consensus term $yz$",
          "It walks $0 \\to 1 \\to 0$; add the consensus term $yz$",
          "It walks $1 \\to 0 \\to 1$; multiply in the consensus factor $(y + z)$",
          'It stays $0$ throughout; no cure is needed',
        ],
        answer: 0,
        explain:
          "Correct: with $y = z = 0$ the steady-state function is $g = x \\cdot x' = 0$. The $(x + y)$ OR gate rises as soon as $x$ does, while the $(x' + z)$ path — waiting behind the inverter — still reads its old 1. For one interval both sum gates read 1, the AND emits 1, and the wire walks 0 → 1 → 0: the dual census $[0, 1, 0]$. The cure is the dual cure: multiply in the consensus factor $(y + z)$, which reads 0 for both values of $x$ when $y = z = 0$ and clamps the wire at 0. The two options that walk $1 \\to 0 \\to 1$ quote the static-1 census — backwards for a constant-0 wire. Adding the term $yz$ is the wrong algebra. As a factor here it is not redundant, because it forces 0 on the row $x = 0, y = 1, z = 0$ where $g = 1$, so it would change the function instead of merely bridging the gap. And the wire does not stay 0 — the glitch is real between the two gate responses.",
      },
      {
        q: 'A dynamic hazard is best described as:',
        options: [
          'A hazard that appears only in circuits whose inputs change while a clock is high',
          'A 0-glitch on a wire whose steady-state value should be 1',
          'A 1-glitch on a wire whose steady-state value should be 0',
          'Three output transitions where one was intended',
          'A race between two secondary variables inside a feedback loop',
        ],
        answer: 3,
        explain:
          'Correct: a dynamic hazard is three output transitions where one was intended — for instance 1 → 0 → 1 → 0 when a single 1 → 0 was meant. It needs three or more unequally delayed paths reconverging on one gate. The 0-glitch on a should-stay-1 wire is the static-1 hazard, the $[1, 0, 1]$ witness of this section. The 1-glitch on a should-stay-0 wire is the static-0 dual — those are the level cousins, where the intended output level never changes. A race between two secondary variables inside a feedback loop is the sequential defect this lesson opened with — races live in the machine, hazards in the combinational cloud. And a dynamic hazard needs no clock at all: it is a delay phenomenon. That is exactly why the asynchronous machine must respect it at every instant, while a synchronous one can sample it away.',
      },
      {
        q: 'Which line of the engineering ledger between asynchronous and synchronous design is the honest one?',
        options: [
          'Asynchronous logic is strictly faster, so the clock is obsolete',
          'The clock buys speed and asynchronous logic buys correctness',
          'Asynchronous logic buys speed by responding as soon as gates settle; the clock buys correctness-by-construction at its edges',
          'Asynchronous machines are hazard-free because they have no clock to glitch',
          'A synchronous machine must be correct at every instant, like an asynchronous one',
        ],
        answer: 2,
        explain:
          'Correct: that is the ledger. The asynchronous machine reacts the moment its gates settle — no clock period, no idle waiting — but it must be correct at every instant, because every glitch is a real event. The clocked machine hands correctness to the sampling discipline: flip-flops read only at edges, so any transient that settles before the edge is invisible. The claim that asynchronous logic is strictly faster overstates one column. The speed is real, but so is the verification bill — which is why the clock dominates general-purpose machines. The option that gives the clock speed and asynchronous logic correctness swaps the ledger: the clock buys correctness-by-construction and pays in speed, since the period is set by the slowest path. Asynchronous machines are not hazard-free — they are the designs that must live with every hazard. And it is the asynchronous machine that must be right at every instant; the synchronous one only at its edges.',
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
            q: "Walk the static-1 witness. For $f = xy + x'z$ built as a two-level AND-OR network with $y = z = 1$, let $x$ fall from 1 to 0. Give the wire census at the three instants and name the defect.",
            solution: [
              "Take $f = xy + x'z$ with $y = z = 1$ pinned high, so the steady-state function is $f = x + x' = 1$ for both values of $x$ — the wire is meant to sit at a constant 1 through the change.",
              "So, while $x = 1$ the $xy$ gate reads 1, the $x'z$ gate reads 0, and the OR holds the wire at 1.",
              "Now, let $x$ fall: the $xy$ gate sees the new level after one gate delay and drops to 0, but the $x'z$ path must wait for the inverter to flip and then for its AND gate to answer — it is the slower path.",
              "Check the three instants: before the fall the wire reads 1; inside the gap both product gates read 0, so the wire reads 0; after the slow path answers the wire reads 1 — the census $[1, 0, 1]$.",
              "Hence the defect is a 0-glitch on a constant-1 function — a static-1 hazard, caught by the 3-instant census even though the steady-state truth is perfect.",
            ],
            answer: 'The census is $[1, 0, 1]$ — a static-1 hazard on the constant-1 witness.',
            figures: [
              {
                caption:
                  "the top panel — the $xy$ gate drops before the $x'z$ gate answers, and the wire walks $[1, 0, 1]$ across the gap",
                svg: dld82ConsensusSvg(),
              },
            ],
          },
          {
            q: "Apply the consensus cure to the witness of the previous question: add the consensus term, verify the 8-row identity, and explain why the bridge works only in motion.",
            solution: [
              "Take the cover $f = xy + x'z + yz$; the new term is the consensus of the pair $xy$ and $x'z$ — the two products disagree on $x$ and share $y$ and $z$, so the consensus is the product of the shared literals.",
              "So, check redundancy row by row: $yz$ reads 1 only where $y = z = 1$, that is on the rows $011$ and $111$ — and on both rows the original already reads 1 (via $x'z$ on $011$, via $xy$ on $111$), so the two function columns agree on all 8 rows.",
              "Now, check the bridge in motion: with $y = z = 1$ the $yz$ gate outputs 1 for both values of $x$, so it cannot blink while $x$ changes.",
              "Check the gap instant: when the $xy$ gate has dropped and the $x'z$ gate has not yet answered, the OR reads $0 + 0 + 1 = 1$ instead of $0 + 0$ — the wire never dips.",
              "Hence the cover is logically free and dynamically decisive: the function is untouched on all 8 rows, and the transient glitch is gone — one extra gate buys correctness at every instant.",
            ],
            answer:
              "The cover $xy + x'z + yz$ equals $xy + x'z$ on all 8 rows, and with $y = z = 1$ the $yz$ term holds the wire at 1 through the gap.",
            figures: [
              {
                caption:
                  'the bottom panel — the $yz$ term holds the wire at 1 while the two original gates swap roles across the gap',
                svg: dld82ConsensusSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: "The static-0 dual. For $g = (x + y)(x' + z)$ with $y = z = 0$, let $x$ rise from 0 to 1. Derive the wire census and the cure by duality.",
            solution: [
              "Take $g = (x + y)(x' + z)$ with $y = z = 0$ pinned low, so the steady-state function is $g = x \\cdot x' = 0$ for both values of $x$ — the wire is meant to sit at a constant 0.",
              "So, while $x = 0$ the $(x + y)$ gate reads 0 and the $(x' + z)$ gate reads 1; the AND holds the wire at 0.",
              "Now, let $x$ rise: the $(x + y)$ OR gate answers after one gate delay, while the $(x' + z)$ path — waiting behind the inverter — still reads its old 1; for one interval both sum gates read 1 and the AND emits $1 \\cdot 1 = 1$.",
              "Check the three instants: 0 before the rise, 1 inside the interval where both sum gates read 1, 0 after the slow gate falls — the dual census $[0, 1, 0]$, a 1-glitch on a constant-0 function.",
              "Now, the cure by duality: multiply in the consensus factor, giving $g = (x + y)(x' + z)(y + z)$; with $y = z = 0$ the factor reads 0 for both values of $x$ and clamps the wire at 0 through the gap.",
              "Hence the static-0 hazard is removed without changing the function on any row — the mirror image of the term-shaped cure on the SOP side.",
            ],
            answer: 'The census is $[0, 1, 0]$; the cure is the consensus factor $(y + z)$ multiplied into the product.',
            figures: [
              {
                caption:
                  'the dual walk and its clamp — both sum gates read 1 mid-transition, and the $(y + z)$ factor holds the wire at 0',
                svg: dld82StaticZeroSvg(),
              },
            ],
          },
          {
            q: 'Classify the four defects and give each cure in one line. (a) From $y = 00$ with excitations $Y = 11$, the order 00 → 10 → 11 and the order 00 → 01 → 11 both settle at the stable 11. (b) One input change should move a secondary from 0 to 1 once; unequal delays from that single input make the machine walk 0 → 1 → 0. (c) $f = xy + x\'z$ with $y = z = 1$ walks $[1, 0, 1]$ when $x$ changes. (d) $g = (x + y)(x\' + z)$ with $y = z = 0$ walks $[0, 1, 0]$ when $x$ changes.',
            solution: [
              'Take (a): the final state is the same stable 11 whichever secondary flips first, so the order does not matter — a non-critical race; the cure is nothing at all, or a race-free assignment (every required transition at Hamming distance 1) to banish the whole class.',
              'So, take (b): a single input change produces the spurious double move 0 → 1 → 0 because two paths from the same input deliver their views in the wrong order — an essential hazard; the cure is delay ordering, making the affected path the longest.',
              "Now, (c): a 0-glitch on a constant-1 combinational wire — a static-1 hazard; the cure is the consensus term $yz$, redundant on all 8 rows yet bridging the gap.",
              "Check (d): a 1-glitch on a constant-0 combinational wire — the static-0 dual; the cure is the consensus factor $(y + z)$ multiplied into the product.",
              'Hence the taxonomy sorts by where the defect lives (feedback machine versus combinational cloud) and by what moves (secondary variables versus one wire level); the dynamic hazard — three transitions where one was intended — appears in none of the four, which is exactly why it is the odd cousin of the census.',
            ],
            answer:
              '(a) non-critical race; (b) essential hazard, delay-order cure; (c) static-1 hazard, consensus term; (d) static-0 hazard, consensus factor.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: "Prove the cover is free. Starting from $xy + x'z + yz$, show algebraically that the consensus term is redundant, and explain why a term that never changes the function is still worth a gate.",
            solution: [
              "Take the cover $xy + x'z + yz$ and isolate the new term: write $yz = yz \\cdot 1 = yz(x + x') = xyz + x'yz$, using the identity $x + x' = 1$.",
              "So, the cover becomes $xy + x'z + xyz + x'yz$; now absorb each new piece into an old one: $xy + xyz = xy(1 + z) = xy$ and $x'z + x'yz = x'z(1 + y) = x'z$.",
              "Now, collect the survivors: nothing new is left — the cover collapses back to $xy + x'z$, so the identity $xy + x'z = xy + x'z + yz$ holds on every row.",
              'Check the count: the truth table has 8 rows, and on all 8 the two columns agree — the census that pins the term as logically free.',
              "Hence the engineering point: redundancy is a statement about steady states, but the hazard is a transient — with $y = z = 1$ the $yz$ gate outputs 1 for both values of $x$ and never blinks while the two original gates swap, so the gate buys correctness at every instant at the price of one product term.",
            ],
            answer:
              "The identity $xy + x'z = xy + x'z + yz$ makes the term redundant on all 8 rows; its value is transient — it bridges the gap.",
          },
          {
            q: 'The blind window. A synchronous controller shows a visible glitch on the scope between clock edges, yet every functional test passes. Explain why, and what changes if the same combinational cloud feeds the level-sensitive input of a fundamental-mode machine instead.',
            solution: [
              'Take the scope trace at face value: the wire really does walk $1 \\to 0 \\to 1$ (or the dual) between edges — the static hazard is present in the hardware, not an artifact of the instrument.',
              'So, ask what samples it: the flip-flops of the controller are edge-triggered, and by the setup-and-hold discipline of 7.5 they read the cloud only in the window around each clock edge.',
              'Now, check the glitch against the window: it appears and settles well before the next edge, so no storage element ever sees it — between edges the synchronous machine is blind, which is why every test passes.',
              'Now, the asynchronous contrast: the fundamental-mode machine is level-sensitive at every instant — its latches and feedback loops treat the glitch as a real input event, and the machinery of this chapter (races, essential hazards) says exactly how that turns into a spurious state change.',
              "So, the asynchronous designer must fix the cloud itself: add the consensus cover (the term $yz$ or the dual factor $(y + z)$) so the wire never blinks, or enforce the delay order on the offending paths.",
              'Hence the ledger in one line: the clock buys correctness-by-construction by refusing to look between edges; the asynchronous machine earns its speed by agreeing to be right at every instant.',
            ],
            answer:
              'The edge-triggered sampler never looks between edges, so the settled glitch is invisible; the level-sensitive machine would capture it, so the cloud itself must be cured.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson 8.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson82: Lesson = {
  id: 'dld-races-essential-hazards',
  number: '8.2',
  title: 'Races and the Essential Hazards',
  concepts: ['the race defined: two secondaries commanded to change simultaneously', 'non-critical versus critical: the order-sensitivity taxonomy', 'the two witnesses: both orders to 11 versus the diversion to different basins', 'the race-free assignment: adjacency at Hamming distance 1', 'the essential hazard: unequal delays along two paths from one input', 'the essential-hazard cure: make the affected path the longest', 'the combinational cousins: static-1, static-0 and dynamic hazards with the consensus cure'],
  objectives: ['define a race, and explain why no two physical delays can ever be made equal', 'classify a race from its two variable orders, using the honest taxonomy', 'build a race-free coding for a state-transition cycle', 'narrate the essential-hazard double transition, and its delay-order cure', 'apply the consensus term to a static-1 hazard, and prove its 8-row redundancy', 'state the static-0 dual, and name the dynamic hazard'],
  prerequisites: ['dld-designing-without-the-clock', 'dld-state-reduction-assignment', 'dld-flip-flops-triggering'],
  sources: ['cs-dld-mano-ch6', 'cs-dld-async-census'],
  blocks: [...blocks82a, ...blocks82b, ...blocks82c],
}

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

export const chapter8: Chapter = {
  number: 8,
  slug: 'asynchronous-circuits',
  title: 'Asynchronous and Pulse-Mode Circuits',
  summary:
    'Now the clock leaves the room. Circuits must be right at every instant: the flow table names every resting spot, races are calmed by neighbourly state names, and hazards are caught by counting. Pulse mode keeps a small clock for handshakes — and the honest trade shows why the big clock usually wins, and where going clockless still earns its keep.',
  status: 'complete',
  lessons: [
    lesson81,
  lesson82,
  lesson83,
  lesson8R,
  ],
  plannedLessons: [],
}

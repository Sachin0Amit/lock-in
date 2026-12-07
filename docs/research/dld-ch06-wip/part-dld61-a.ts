// ---------------------------------------------------------------------------
// Seat 6.1 — part A (sections 1-2): the memoryless ceiling; the SR latch
// defined. CS RUN 29 swarm. Carries the two part-A SVG builders
// (dld61SRLatchSvg, dld61TriptychSvg — the triptych itself is PLACED by
// part B, section 4; part A only defines the builder).
// ---------------------------------------------------------------------------
import type { Block } from '../../../src/data/library/types'

export function dld61SRLatchSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const danger = '#dc2626'
  const grid = '#94a3b8'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 660 292" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="The cross-coupled NOR SR latch with its four-row census. The set input S and the feedback from Q enter the top NOR gate, which drives the complement output Q-prime; the reset input R and the feedback from Q-prime enter the bottom gate, which drives Q. The two violet feedback wires cross in the middle without touching. The census strip lists set, clear, hold and invalid.">`
  // panel titles
  s += `<text x="170" y="46" text-anchor="middle" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>the cross-coupled cell</text>`
  s += `<text x="506" y="46" text-anchor="middle" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>all four input pairs</text>`
  // the two NOR gates (OR shape + inverting bubble)
  s += `<path d="M 120 58 Q 162 58 196 85 Q 162 112 120 112 Q 133 85 120 58 Z" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.8"></path>`
  s += `<circle cx="201.5" cy="85" r="5.5" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.6"></circle>`
  s += `<text x="156" y="89" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>NOR</text>`
  s += `<path d="M 120 196 Q 162 196 196 223 Q 162 250 120 250 Q 133 223 120 196 Z" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.8"></path>`
  s += `<circle cx="201.5" cy="223" r="5.5" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.6"></circle>`
  s += `<text x="156" y="227" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>NOR</text>`
  // external inputs
  s += `<line x1="18" y1="73" x2="128" y2="73" stroke="${ink}" stroke-width="1.6"></line>`
  s += `<text x="13" y="78" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>S</text>`
  s += `<line x1="18" y1="235" x2="128" y2="235" stroke="${ink}" stroke-width="1.6"></line>`
  s += `<text x="13" y="240" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>R</text>`
  // outputs with feedback branch dots
  s += `<line x1="207" y1="85" x2="312" y2="85" stroke="${ink}" stroke-width="1.6"></line>`
  s += `<text x="318" y="89" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>Q′</text>`
  s += `<circle cx="246" cy="85" r="3" fill="${ink}"></circle>`
  s += `<line x1="207" y1="223" x2="312" y2="223" stroke="${ink}" stroke-width="1.6"></line>`
  s += `<text x="318" y="227" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>Q</text>`
  s += `<circle cx="266" cy="223" r="3" fill="${ink}"></circle>`
  // the cross-coupled feedback (violet): Q′ loops to the bottom gate, Q loops to the top gate
  s += `<path d="M 246 85 V 148 H 94 V 211 H 128" fill="none" stroke="${accent2}" stroke-width="1.6"></path>`
  s += `<path d="M 266 223 V 160 H 108 V 97 H 128" fill="none" stroke="${accent2}" stroke-width="1.6"></path>`
  s += `<text x="140" y="138" font-size="10" font-style="italic" fill="${muted}" ${halo}>the feedback cross</text>`
  // ---- the census strip ----
  s += `<rect x="368" y="136" width="276" height="24" fill="${success}" fill-opacity="0.08"></rect>`
  s += `<rect x="368" y="160" width="276" height="24" fill="${danger}" fill-opacity="0.08"></rect>`
  s += `<rect x="368" y="64" width="276" height="120" fill="none" stroke="${ink}" stroke-width="1.2"></rect>`
  s += `<line x1="368" y1="88" x2="644" y2="88" stroke="${grid}" stroke-width="0.8"></line>`
  s += `<line x1="368" y1="112" x2="644" y2="112" stroke="${grid}" stroke-width="0.8"></line>`
  s += `<line x1="368" y1="136" x2="644" y2="136" stroke="${grid}" stroke-width="0.8"></line>`
  s += `<line x1="368" y1="160" x2="644" y2="160" stroke="${grid}" stroke-width="0.8"></line>`
  s += `<line x1="400" y1="64" x2="400" y2="184" stroke="${grid}" stroke-width="0.8"></line>`
  s += `<line x1="432" y1="64" x2="432" y2="184" stroke="${grid}" stroke-width="0.8"></line>`
  s += `<line x1="476" y1="64" x2="476" y2="184" stroke="${grid}" stroke-width="0.8"></line>`
  s += `<line x1="524" y1="64" x2="524" y2="184" stroke="${grid}" stroke-width="0.8"></line>`
  // headers
  s += `<text x="384" y="80" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>S</text>`
  s += `<text x="416" y="80" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>R</text>`
  s += `<text x="454" y="80" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>Q</text>`
  s += `<text x="500" y="80" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>Q′</text>`
  s += `<text x="584" y="80" text-anchor="middle" font-size="11.5" fill="${ink}" ${halo}>what the latch does</text>`
  // row 1: set
  s += `<text x="384" y="104" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>1</text>`
  s += `<text x="416" y="104" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>0</text>`
  s += `<text x="454" y="104" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>1</text>`
  s += `<text x="500" y="104" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>0</text>`
  s += `<text x="584" y="104" text-anchor="middle" font-size="11.5" fill="${ink}" ${halo}>set — Q goes to 1</text>`
  // row 2: clear
  s += `<text x="384" y="128" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>0</text>`
  s += `<text x="416" y="128" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>1</text>`
  s += `<text x="454" y="128" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>0</text>`
  s += `<text x="500" y="128" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>1</text>`
  s += `<text x="584" y="128" text-anchor="middle" font-size="11.5" fill="${ink}" ${halo}>clear — Q goes to 0</text>`
  // row 3: hold
  s += `<text x="384" y="152" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>0</text>`
  s += `<text x="416" y="152" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>0</text>`
  s += `<text x="454" y="152" text-anchor="middle" font-size="12" fill="${success}" ${halo}>Q<tspan dy="3" font-size="9">0</tspan></text>`
  s += `<text x="500" y="152" text-anchor="middle" font-size="12" fill="${success}" ${halo}>Q′<tspan dy="3" font-size="9">0</tspan></text>`
  s += `<text x="584" y="152" text-anchor="middle" font-size="11.5" fill="${success}" ${halo}>hold — the bit stays</text>`
  // row 4: invalid
  s += `<text x="384" y="176" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>1</text>`
  s += `<text x="416" y="176" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>1</text>`
  s += `<text x="454" y="176" text-anchor="middle" font-size="12" fill="${danger}" ${halo}>0</text>`
  s += `<text x="500" y="176" text-anchor="middle" font-size="12" fill="${danger}" ${halo}>0</text>`
  s += `<text x="584" y="176" text-anchor="middle" font-size="11.5" fill="${danger}" ${halo}>invalid — Q = Q′ = 0</text>`
  // strip notes
  s += `<text x="506" y="206" text-anchor="middle" font-size="11" font-style="italic" fill="${success}" ${halo}>the hold row is where the memory lives</text>`
  s += `<text x="506" y="224" text-anchor="middle" font-size="11" font-style="italic" fill="${danger}" ${halo}>the invalid row is forbidden — see the release race</text>`
  // legend
  s += `<text x="330" y="274" text-anchor="middle" font-size="10.5" fill="${muted}" ${halo}>dot = connection · plain crossing = no connection</text>`
  s += `</svg>`
  return s
}

export function dld61TriptychSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const danger = '#dc2626'
  const warn = '#d97706'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 680 576" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="Three stacked timing panels. Panel 1, level-triggered with J and K equal to 1: while CP stays high, Q toggles every propagation delay, racing 1, 0, 1, 0, 1. Panel 2, master-slave: master Y flips at the positive edge and slave Q copies at the negative edge; the timeline of CP, master Y, slave Q reads 000, 110, 110, 011, 011. Panel 3, edge-triggered: Q samples D once at the rising edge and ignores D’s mid-pulse change.">`
  // ---------- panel 1: the race-around ----------
  s += `<text x="20" y="30" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>1 · Level-triggered — the race-around (J = K = 1)</text>`
  s += `<rect x="150" y="36" width="380" height="108" fill="${danger}" fill-opacity="0.06"></rect>`
  s += `<text x="340" y="46" text-anchor="middle" font-size="10" fill="${danger}" ${halo}>the racing window — CP high</text>`
  s += `<path d="M 104 74 H 150 V 50 H 530 V 74 H 648" fill="none" stroke="${ink}" stroke-width="1.6"></path>`
  s += `<path d="M 104 132 H 208 V 108 H 266 V 132 H 324 V 108 H 382 V 132 H 440 V 108 H 498 V 132 H 648" fill="none" stroke="${danger}" stroke-width="1.6"></path>`
  s += `<text x="94" y="66" text-anchor="end" font-size="12" fill="${ink}" ${halo}>CP</text>`
  s += `<text x="94" y="124" text-anchor="end" font-size="12" fill="${ink}" ${halo}>Q</text>`
  const deltas: [number, string][] = [[208, 'Δ'], [266, '2Δ'], [324, '3Δ'], [382, '4Δ'], [440, '5Δ'], [498, '6Δ']]
  for (const [x, t] of deltas) {
    s += `<text x="${x}" y="90" text-anchor="middle" font-size="9.5" fill="${muted}" ${halo}>${t}</text>`
  }
  s += `<text x="104" y="158" font-size="11" fill="${ink}" ${halo}>after Δ, 2Δ, …, 5Δ the witness reads Q = 1, 0, 1, 0, 1 — and it is still racing</text>`
  s += `<text x="104" y="172" font-size="11" font-style="italic" fill="${muted}" ${halo}>the final value depends on how long CP stayed high</text>`
  s += `<line x1="20" y1="184" x2="660" y2="184" stroke="${muted}" stroke-width="1" stroke-dasharray="4 4"></line>`
  // ---------- panel 2: master-slave ----------
  s += `<text x="20" y="202" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>2 · Master-slave — sample on the rise, copy on the fall</text>`
  s += `<line x1="150" y1="212" x2="150" y2="344" stroke="${muted}" stroke-width="1" stroke-dasharray="3 4"></line>`
  s += `<line x1="330" y1="212" x2="330" y2="344" stroke="${muted}" stroke-width="1" stroke-dasharray="3 4"></line>`
  s += `<path d="M 104 244 H 150 V 220 H 330 V 244 H 648" fill="none" stroke="${ink}" stroke-width="1.6"></path>`
  s += `<path d="M 104 290 H 150 V 266 H 648" fill="none" stroke="${accent2}" stroke-width="1.6"></path>`
  s += `<path d="M 104 336 H 330 V 312 H 648" fill="none" stroke="${success}" stroke-width="1.6"></path>`
  s += `<text x="94" y="236" text-anchor="end" font-size="12" fill="${ink}" ${halo}>CP</text>`
  s += `<text x="94" y="282" text-anchor="end" font-size="12" fill="${ink}" ${halo}>master Y</text>`
  s += `<text x="94" y="328" text-anchor="end" font-size="12" fill="${ink}" ${halo}>slave Q</text>`
  s += `<text x="160" y="260" font-size="10.5" fill="${accent2}" ${halo}>master samples</text>`
  s += `<text x="340" y="306" font-size="10.5" fill="${success}" ${halo}>slave copies</text>`
  s += `<text x="104" y="358" font-size="11" fill="${ink}" ${halo}>(CP, master Y, slave Q) = 000 → 110 → 110 → 011 → 011 — one transition per pulse</text>`
  s += `<text x="104" y="372" font-size="11" font-style="italic" fill="${muted}" ${halo}>the master samples at the positive edge; the slave copies at the negative edge</text>`
  s += `<line x1="20" y1="384" x2="660" y2="384" stroke="${muted}" stroke-width="1" stroke-dasharray="4 4"></line>`
  // ---------- panel 3: edge-triggered ----------
  s += `<text x="20" y="402" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>3 · Edge-triggered — the edge is the whole event</text>`
  s += `<line x1="150" y1="412" x2="150" y2="542" stroke="${muted}" stroke-width="1" stroke-dasharray="3 4"></line>`
  s += `<line x1="230" y1="462" x2="230" y2="542" stroke="${warn}" stroke-width="1" stroke-dasharray="3 4"></line>`
  s += `<path d="M 104 446 H 150 V 422 H 300 V 446 H 648" fill="none" stroke="${ink}" stroke-width="1.6"></path>`
  s += `<path d="M 104 468 H 230 V 492 H 648" fill="none" stroke="${accent2}" stroke-width="1.6"></path>`
  s += `<path d="M 104 538 H 150 V 514 H 648" fill="none" stroke="${success}" stroke-width="1.6"></path>`
  s += `<text x="94" y="438" text-anchor="end" font-size="12" fill="${ink}" ${halo}>CP</text>`
  s += `<text x="94" y="484" text-anchor="end" font-size="12" fill="${ink}" ${halo}>D input</text>`
  s += `<text x="94" y="530" text-anchor="end" font-size="12" fill="${ink}" ${halo}>Q</text>`
  s += `<text x="160" y="507" font-size="10" fill="${accent}" ${halo}>the sample</text>`
  s += `<text x="238" y="507" font-size="10" fill="${warn}" ${halo}>mid-pulse change — ignored</text>`
  s += `<text x="104" y="560" font-size="11" fill="${ink}" ${halo}>the transition is the whole event: Q samples D once, at the edge — mid-pulse input changes are locked out</text>`
  s += `</svg>`
  return s
}

export const blocks61a: Block[] = [
  { kind: 'heading', text: '6.1 Flip-Flops and Their Triggering' },
  { kind: 'para', text: 'Five chapters of craft have laboured under one invisible ceiling. From the minterm lists of section 2.3 to the full adder of section 4.2, every machine we have built is combinational: its outputs are a function of its present inputs and of nothing else. Feed such a circuit the same inputs a second time and it must return the same answer — it cannot tell the two occasions apart, because it keeps no record that the first one happened. Chapter 5 pressed the illusion of memory as far as it goes: the ROM and PLA of section 5.4 are called memory, and in a sense they are — but they are memory of a table, not of events. A ROM holds what was engraved into it; it cannot hold what the inputs did a microsecond ago. That missing faculty is not a luxury. A counter that cannot recall its last count, an alarm that cannot recall it was tripped, a door controller that cannot recall which floor it is serving — no amount of combinational logic builds any of them, at any gate count. This chapter removes the ceiling.' },
  { kind: 'para', text: 'The anatomy of every circuit in this chapter is a single block diagram, worth carrying in your head. A combinational circuit sits in the middle. A block of memory elements sits beside it. External inputs feed the combinational circuit; its outputs serve both the outside world and the memory elements; and — the decisive stroke — the outputs of the memory elements loop back into the inputs of the combinational circuit. That closing loop is the feedback path, and it changes the arithmetic of the whole machine: the outputs now depend on the present inputs and on what the memory holds, while what the memory holds depends on earlier inputs. Present inputs and stored bits meet in the same gates, and the circuit has acquired a past.' },
  { kind: 'para', text: 'The stored information deserves a precise name. The state of a sequential circuit is the binary information stored in its memory elements at a given time — a snapshot, not a summary: $m$ stored bits give at most $2^m$ possible states, the same exponential census that sized the truth tables of chapter 2 and the ROM address spaces of chapter 5. Two broad families differ only in when that state may change. A synchronous sequential circuit is timed by a clock: the state may change only at instants the clock permits, and between pulses the inputs may do anything at all while nothing happens. An asynchronous sequential circuit has no clock — the state responds whenever an input changes, its memory may be nothing more than the propagation delay of its own gates, and the order and timing of input changes matter as much as their values.' },
  { kind: 'para', text: 'Why did the clocked, synchronous discipline win? Because a feedback loop is explosive material. A loop of gates can race, oscillate, or settle differently depending on nanosecond-scale delays — the release race at the end of this section is a first taste. The clock tames the loop by cutting time into discrete pulses: during a pulse the memory may respond, between pulses it is frozen, so a runaway race never gets to run. The price is honest — a synchronous machine can run only as fast as its slowest pulse interval, and distributing one clock faithfully to a million flip-flops is an engineering discipline of its own — but the reward is decisive: the state advances in discrete, analysable steps. Nearly every machine in this book, and nearly every chip you will ever open, is synchronous; what asynchronous craft remains is pushed inside the flip-flop, where it is tamed once and reused everywhere.' },
  { kind: 'callout', tone: 'insight', title: 'From f(inputs) to f(inputs, state)', text: 'A combinational circuit computes $y = f(x_1, \\dots, x_n)$: the present answer from the present question. A sequential circuit computes $y = f(x_1, \\dots, x_n, s)$, where $s$ is the stored state, and computes its next state as $s_{next} = g(x_1, \\dots, x_n, s)$ — two functions instead of one, plus a memory to hold $s$ between evaluations. That is the entire conceptual leap of this chapter. The storage register promised in section 1.6 was a promissory note; the flip-flop of this lesson is that note’s cash, and chapter 7 will spend it wholesale.' },
  { kind: 'terms', items: [
    { term: 'Sequential circuit', def: 'a circuit whose outputs depend on the present inputs and on the present state of its memory elements — a circuit with feedback, and therefore a past.' },
    { term: 'State', def: 'the binary information stored in the memory elements at a given time; $m$ stored bits give at most $2^m$ states.' },
    { term: 'Memory element', def: 'a device — or a mere gate delay — that holds one bit of the state; in clocked design, a flip-flop.' },
    { term: 'Flip-flop', def: 'a binary cell storing one bit, with two outputs — Q (the normal output) and Q′ (the complement output); the state of the cell is read from Q.' },
    { term: 'Clock (CP)', def: 'a periodic train of pulses that fixes the instants at which a synchronous circuit may change state; CP abbreviates clock pulse.' },
    { term: 'Feedback path', def: 'the wiring that carries memory-element outputs back into the inputs of the combinational logic — the stroke that makes remembering possible.' },
  ] },
  { kind: 'para', text: 'One naming convention before any building starts. In careful usage, a latch is a cell that responds to its inputs for as long as those inputs are held active — it is level-sensitive. A flip-flop, in the strict sense, responds only at a transition of the clock — it is edge-triggered. The distinction is precisely the subject of section 4 of this lesson, and a good deal of field-wide confusion comes from blurring it; where the difference does not matter, engineers say flip-flop for both, and this chapter keeps the careful line. The plan follows the family tree. First the raw latch — no clock at all — built in this section. Then the clocked family census: RS, D, JK and T, each reduced to one characteristic equation. Then the triggering problem and its two cures, then the direct inputs, and finally the conversion craft — the examination’s favourite — for turning any flip-flop into any other.' },
  { kind: 'heading', text: 'The basic SR latch: memory from two gates' },
  { kind: 'para', text: 'Memory, then, is not a new part; it is a new topology. Take two NOR gates — the workhorse counted in the section 2.4 census — and wire each one’s output into the other one’s input. The top gate receives the set input $S$ and a feedback line from the bottom gate’s output; it drives the complement output Q′. The bottom gate receives the reset input $R$ and a feedback line from the top gate’s output; it drives the normal output Q. The two feedback wires cross in the middle of the drawing and touch nothing — no dot, no connection — which is why the cell is called cross-coupled. Two gates, two inputs, two outputs, one crossing: the smallest remembering machine in this book, and the ancestor of every flip-flop you will ever use.' },
  { kind: 'figure', caption: 'The cross-coupled NOR SR latch. The top gate combines S with the feedback from Q and drives Q′; the bottom gate combines R with the feedback from Q′ and drives Q; the two violet feedback wires cross without touching. The census strip on the right walks all four input pairs: set, clear, hold, invalid.', svg: dld61SRLatchSvg() },
  { kind: 'para', text: 'Reading the cell needs one reflex from chapter 2 and nothing else: a NOR gate’s output falls to 0 the moment any input is 1, and it rises to 1 only while both inputs are 0. Walk the set pair, $S = 1$ with $R = 0$. The top gate sees a 1 on $S$, so Q′ falls to 0 — immediately and unconditionally. That 0 reaches the bottom gate, whose other input $R$ is also 0: with both inputs at 0, the gate drives Q up to 1. The latch is set, and notice the shape of the move: $S$ never touched Q at all. It pulled Q′ down, and the loop delivered the rest. In a cross-coupled cell you never push the output you want — you take the other one away.' },
  { kind: 'derivation', title: 'Why the set pulse sticks: the fixed-point argument', statement: 'Show that after a set pulse the latch re-derives its own outputs forever, with no further help from the inputs.', steps: [
    { label: 'Top gate', formula: "Q' = (S + Q)'", explanation: 'With $S = 0$ (the pulse is over) and $Q = 1$, the gate still sees a 1 among its inputs, so it must keep $Q\' = 0$.' },
    { label: 'Bottom gate', formula: "Q = (R + Q')'", explanation: 'With $R = 0$ and $Q\' = 0$, both inputs are 0, so the gate must keep $Q = 1$.' },
    { label: 'The loop closes', formula: "Q = 1,\\; Q' = 0", explanation: 'Each output is exactly the value the other gate needs in order to reproduce it — the pair regenerates itself while the inputs sit idle.' },
  ], result: 'The pair $Q = 1$, $Q\' = 0$ is a fixed point of the loop under $S = R = 0$: the pulse that wrote the bit is long gone, and the bit remains. This is the memory law, engine-verified — after $S = 1$, $R = 0$ and then $S \\to 0$, $Q$ stays 1.' },
  { kind: 'table', caption: 'The four-row census of the NOR SR latch — set, clear, hold (from either starting state), invalid.', head: ['$S$', '$R$', '$Q$', '$Q\'$', 'Reading'], rows: [
    ['$1$', '$0$', '$1$', '$0$', 'set — $Q$ goes to 1'],
    ['$0$', '$1$', '$0$', '$1$', 'clear — $Q$ goes to 0'],
    ['$0$', '$0$', '$Q_0$', '$Q_0\'$', 'hold — the stored bit is unchanged'],
    ['$1$', '$1$', '$0$', '$0$', 'invalid — forbidden pair'],
  ] },
  { kind: 'para', text: 'The remaining rows fall out of the same reflex. Clear is the mirror of set: $R = 1$ drives Q to 0, which leaves the top gate with both inputs at 0, which drives Q′ to 1. Hold is quieter and stranger: with $S = R = 0$ neither gate is disturbed at all, because each is being shown exactly the value it is already reproducing — the loop is already at a fixed point, and idle inputs leave it there. The engine checked the hold row from both starting states: set-then-release holds the 1, clear-then-release holds the 0. That row is the entire point of the cell — the inputs are normally parked at $S = R = 0$ and interrupted only to write a new bit — and under those parked conditions the latch remembers whichever bit was last written, at zero cost in input activity.' },
  { kind: 'example', title: 'Illustration 1. The latch memory walk: set pulse, release, hold', steps: [
    'Take a latch resting in the clear state: $S = 0$, $R = 0$, $Q = 0$, $Q\' = 1$. Check that it is genuinely at rest: the top gate computes $(S + Q)\' = (0 + 0)\' = 1$ and the bottom computes $(R + Q\')\' = (0 + 1)\' = 0$, so each output regenerates itself.',
    'Now apply the set pulse: $S = 1$ with $R$ still 0. So the top gate sees a 1 and Q′ falls to 0; the bottom gate then sees $R = 0$ and Q′ = 0 — both inputs 0 — and drives Q up to 1. The latch is set.',
    'Now release the pulse: $S$ returns to 0. The top gate sees $S = 0$ and $Q = 1$, so it keeps Q′ = 0; the bottom gate sees $R = 0$ and Q′ = 0, so it keeps $Q = 1$. Nothing moves.',
    'Hence the memory law in person: the bit 1, written by a pulse that has already ended, is held indefinitely — the smallest act of memory in this book, and it cost two gates and one crossing wire.',
  ], answer: 'Set with $S = 1, R = 0$; release to $S = R = 0$; the latch holds $Q = 1$ — and the symmetric walk with $R = 1$ ends holding $Q = 0$.' },
  { kind: 'callout', tone: 'theorem', title: 'The latch memory law', text: 'After $S = 1$, $R = 0$ followed by the release $S \\to 0$, the NOR latch holds $Q = 1$; after $S = 0$, $R = 1$ followed by the release $R \\to 0$, it holds $Q = 0$. Under $S = R = 0$ the stored bit is preserved from either starting state — the hold row is where the memory lives.' },
  { kind: 'para', text: 'The census’s other workhorse builds the mirror image of the same cell. De Morgan’s law from chapter 2 does the translation mechanically — a NAND gate is a NOR gate reading the complements of its inputs, since $(ab)\' = a\' + b\'$ — so two cross-coupled NANDs give a latch whose inputs are active-low: the cell sits parked with both inputs at 1, and a momentary 0 performs the action. A 0 on the set side ($S\' = 0$, $R\' = 1$) sets $Q = 1$; a 0 on the reset side clears; both inputs at 1 hold; and the pair $S\' = R\' = 0$ is the forbidden one — both outputs driven to 1, the complement law broken from above this time. Every 0 and 1 has swapped roles against the NOR census, exactly as a mirror demands.' },
  { kind: 'table', caption: 'The NAND mirror census (active-low inputs, normally both at 1).', head: ['$S\'$', '$R\'$', '$Q$', '$Q\'$', 'Reading'], rows: [
    ['$0$', '$1$', '$1$', '$0$', 'set — a momentary 0 on the set side'],
    ['$1$', '$0$', '$0$', '$1$', 'clear — a momentary 0 on the reset side'],
    ['$1$', '$1$', '$Q_0$', '$Q_0\'$', 'hold — the parked condition'],
    ['$0$', '$0$', '$1$', '$1$', 'invalid — forbidden pair'],
  ] },
  { kind: 'para', text: 'Why keep both cells in the census? Because silicon picks favourites. In the TTL families catalogued in section 5.5, the NAND gate was the cheapest, fastest, densest primitive on the die — a whole technology arranged around one gate — so latches, flip-flops and register internals were NAND cloth from top to bottom. In CMOS the ledger is more even, and you will meet both gates in real designs. The reading discipline is worth fixing now: identify the active level first — does this cell act on a 1 or on a 0? — and the whole census follows. The NOR latch is active-high; the NAND latch is active-low; underneath the notation they are one machine, with the same hold row and the same single forbidden pair.' },
  { kind: 'terms', items: [
    { term: 'Set', def: 'the stored state $Q = 1$ with $Q\' = 0$; to set a latch is to drive it into this state — the 1-state.' },
    { term: 'Clear (reset)', def: 'the stored state $Q = 0$ with $Q\' = 1$; to clear a latch is to drive it into this state — the 0-state.' },
    { term: 'Hold', def: 'the parked condition — $S = R = 0$ on the NOR cell, $S\' = R\' = 1$ on the NAND cell — under which the stored bit is left exactly as it was.' },
    { term: 'Cross-coupled', def: 'wired so that each gate’s output feeds the other gate’s input; the crossing feedback loop is what produces the memory.' },
    { term: 'Active-low input', def: 'an input that performs its action when driven to 0 and rests at 1 when idle; written with a prime, as in $S\'$, or drawn with a bubble.' },
    { term: 'Forbidden pair', def: 'the input combination that drives both outputs to the same value, breaking the complement law — $S = R = 1$ on the NOR cell, $S\' = R\' = 0$ on the NAND cell; forbidden because its release is indeterminate.' },
  ] },
  { kind: 'heading', text: 'The forbidden pair and the release race' },
  { kind: 'para', text: 'The census carries one dishonest row, and this book will not pretend otherwise. Drive $S = R = 1$ on the NOR cell: both gates see a 1, both outputs fall, and $Q = Q\' = 0$. The complement law — the convention that lets us read the state off Q and its complement off Q′ — is broken. Nothing burns; the circuit simply sits in a condition its own reading convention cannot describe. The discipline is therefore a law of use rather than a law of physics: never command set and reset together. Every circuit that embeds an SR cell must guarantee the two commands are mutually exclusive — by construction, not by hope.' },
  { kind: 'para', text: 'The deeper defect is not the forbidden pair but its aftermath, and it deserves a slow walk. Release both inputs together — $S$ and $R$ returning to 0 in the same instant — and each gate suddenly sees two 0s, so both outputs rise toward 1. But each rising output is the other gate’s input, so neither gate keeps its new 1 for long: each one’s rise cancels the other’s. The loop is racing with itself. If the gates were perfectly matched, the chase could in principle continue — an oscillation on paper; with real, slightly unequal delays, one gate wins within a few propagation delays and the cell settles into the set state or the clear state. Which one wins is decided by nanoseconds, temperature and silicon luck — not by logic. The final state is indeterminate, and two copies of the same design, driven by the same waveforms, need not agree.' },
  { kind: 'para', text: 'Notice the shape of the problem: it is not that the forbidden pair is hard to avoid — it is that the release is a lottery, and lotteries do not compose into reliable machines. The next section therefore formalises the guarantee. The clocked RS flip-flop’s characteristic equation $Q(t+1) = S + R\'Q$ holds on exactly the six legal rows, with $SR = 0$ as the standing assumption and the indeterminate pair simply excluded. The JK refinement then removes the problem outright by gating the commands with the state itself — $S = JQ\'$, $R = KQ$, engine-verified to legalise all eight rows — so that no input pattern is ever forbidden. And the whole triggering story of section 4 is the same campaign continued at the level of timing: never let the inputs change while the cell is listening.' },
  { kind: 'callout', tone: 'warn', title: 'The forbidden pair is a design error, not a state to test for', text: 'On the NOR cell, $S = R = 1$ forces $Q = Q\' = 0$; on the NAND cell, $S\' = R\' = 0$ forces $Q = Q\' = 1$. Either way the complement is broken, and releasing both inputs together hands the outcome to a race the logic cannot predict. Design rule: any circuit embedding an SR cell must guarantee that the two active commands are mutually exclusive — in the next section that guarantee is written as the equation $SR = 0$.' },
  { kind: 'para', text: 'What the raw latch lacks, finally, is a notion of when. Its inputs act the instant they change — it is asynchronous, and every glitch, spike and slow edge on S or R is written straight into state. The next section gives it discipline: a pair of steering gates admits the inputs only while a clock pulse is present, and from that clocked RS cell grows the whole family — D, JK, T — whose characteristic equations you will read off maps with the canonical-sum craft of section 2.3 (the T’s one-line law $Q(t+1) = T \\oplus Q$ is a taste). Then comes the timing problem itself — the race-around, the master-slave construction and edge-triggering — and the lesson closes with the direct inputs and the conversion craft that GATE examination papers return to year after year. From there the chapter opens outward: lesson 6.2 analyses circuits built from banks of these cells, chapter 7 banks them into the registers and counters that section 1.6 promised, and Computer Organization and Architecture will read those same registers as the register-transfer machine it is built on.' },
]

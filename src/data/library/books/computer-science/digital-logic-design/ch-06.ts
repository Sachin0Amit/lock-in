import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Digital Logic Design - chapter 6 "Sequential Logic" (whole-chapter
 * 5-of-5: CS RUN 29, 2026-12-07 — opened at lesson 1 and closed in one run
 * by the single-part swarm: fifteen part files landed in waves 1-3 plus a
 * four-part re-authoring wave after a sandbox incident lost seat 6.1 and
 * 6.2b; the orchestrator authored part-dld62-a itself after repeated
 * gateway timeouts on that seat. The pins engine ALL GREEN first
 * (scripts/pins_dld6.py -> pins-dld6.txt): the latch fixed-point laws,
 * the characteristic censuses, the 8-route conversion census, the
 * race-around witness, the double-1 detector (DA=xB, DB=x, y=xB), the
 * XOR machine (JA=KA=x, JB=KB=A), the 6-to-4 reduction that saves a
 * flip-flop, the 3/140/420/840 orbit census, the 15/10/13 pricing table,
 * the 16/16 T law, the reflected-Gray 6-state JK counter (J2=Q1Q0,
 * K2=Q1'Q0', J1=Q0, K1=Q1Q0', J0=Q2', K0=Q2Q1) with one-pulse
 * self-correction 010->001 and 101->111, and its D-route trio. Chapter 6
 * COMPLETE: 6.1, 6.2, 6.3, 6.4, 6.R = 35 lessons in the book. Chapter 7
 * "Registers, Counters and the Memory Unit" is next per the CS pointer.
 *
 * PROVENANCE: ground = cs-dld-mano-ch6 (Mano, Digital Logic and Computer
 * Design, ch.6 'Synchronous Sequential Logic' — Drive cs-14, real book;
 * extract docs/research/dld-ch06-wip/mano-ch6-ref.txt, PDF pp.192-241 =
 * book pp.178-227, 4,913 lines) and cs-dld-nptel-seq (NPTEL 'Digital
 * Circuits and Systems', Prof. S. Srinivasan, IIT Madras, course
 * 117106086, lectures L23-L34 + L41-L43 sequential census — internet,
 * logged in SOURCE_LOG.md) — both logged in docs/project/SOURCE_LOG.md.
 * STUDY-NEVER-REPRODUCE absolute: every roster, figure, quiz item and
 * exercise below is OUR OWN, engine-pinned in scripts/pins_dld6.py and
 * closed per-lesson by the Z census (verify-cs-dld-ch06.ts).
 */
// ==================== seat 61 — part-dld61-a.ts ====================

// ---------------------------------------------------------------------------
// Seat 6.1 — part A (sections 1-2): the memoryless ceiling; the SR latch
// defined. CS RUN 29 swarm. Carries the two part-A SVG builders
// (dld61SRLatchSvg, dld61TriptychSvg — the triptych itself is PLACED by
// part B, section 4; part A only defines the builder).
// ---------------------------------------------------------------------------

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
  s += `<svg viewBox="0 0 702 576" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="Three stacked timing panels. Panel 1, level-triggered with J and K equal to 1: while CP stays high, Q toggles every propagation delay, racing 1, 0, 1, 0, 1. Panel 2, master-slave: master Y flips at the positive edge and slave Q copies at the negative edge; the timeline of CP, master Y, slave Q reads 000, 110, 110, 011, 011. Panel 3, edge-triggered: Q samples D once at the rising edge and ignores D’s mid-pulse change.">`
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
  { kind: 'para', text: 'Here is a little game. Ask a pocket calculator a question. Ask the very same question again. It gives the same answer both times. It cannot even tell that you asked twice. No memory at all. Every time is the first time. That is not a bug. It is the deepest rule of every machine we have built so far. From the minterm lists of section 2.3 to the full adder of section 4.2, every machine is **combinational**: its outputs come from its present inputs and from nothing else. Feed it the same inputs a second time and it must answer the same way. It keeps no record that the first time happened. Chapter 5 pushed this rule as far as it goes. The ROM and PLA of section 5.4 are called memory, and in a way they are. But they remember a table, not events. A ROM holds what was engraved into it. It cannot hold what its inputs did a microsecond ago. This missing power is not a luxury. A counter must recall its last count. An alarm must recall that it was tripped. A door controller must recall which floor it is serving. No amount of combinational logic builds any of them, at any gate count. This chapter removes the ceiling.' },
  { kind: 'para', text: 'Every circuit in this chapter shares one picture. It is worth carrying in your head. A combinational circuit sits in the middle. A block of memory elements sits beside it. Outside inputs feed the combinational circuit. Its outputs go two ways at once. Some serve the outside world. Some feed the memory elements. Then comes the clever stroke. The outputs of the memory elements loop back into the inputs of the combinational circuit. That loop is called the **feedback path** — the wiring that carries memory outputs back around to the front door. The loop changes everything. The outputs now depend on the present inputs and on what the memory holds. And what the memory holds depends on earlier inputs. Present inputs and stored bits meet in the same gates. The circuit has grown a past. Every flip-flop you will ever meet is this picture plus a name.' },
  { kind: 'para', text: 'The stored information deserves a proper name. Picture a row of light switches on a wall. At any moment each one is on or off. The whole pattern at that moment is the machine’s **state**. Three switches? Eight patterns. Formally: the state of a sequential circuit is the binary information stored in its memory elements at a given time. It is a snapshot, not a summary. $m$ stored bits give at most $2^m$ possible states — the same exponential census that sized the truth tables of chapter 2 and the ROM address spaces of chapter 5. Two big families differ only in WHEN the state may change. A **synchronous sequential circuit** has a clock. The state may change only at instants the clock allows. Between pulses, the inputs may wiggle all they like — nothing happens. An **asynchronous sequential circuit** has no clock. Its state responds the moment an input moves. Its memory may be nothing more than the tiny delay of its own gates. There, the order and timing of input changes matter as much as their values.' },
  { kind: 'para', text: 'Why did the clocked, synchronous discipline win? Because a feedback loop can chase its own tail. A loop of gates can race. It can oscillate. It can even settle differently depending on nanosecond-scale delays — the release race at the end of this section gives you a first taste. The clock tames the loop by cutting time into tiny pulses. During a pulse the memory may answer. Between pulses it is frozen. So a runaway race never gets to run. The clock is the referee. The price is honest. A synchronous machine can run only as fast as its slowest pulse interval. And distributing one clock faithfully to a million flip-flops is an engineering job of its own. The reward is bigger: the state moves in neat, countable steps. Nearly every machine in this book is synchronous. Nearly every chip you will ever open is synchronous too. What asynchronous craft remains is pushed inside the flip-flop, where it is tamed once and reused everywhere.' },
  { kind: 'callout', tone: 'insight', title: 'From f(inputs) to f(inputs, state)', text: 'A combinational circuit computes $y = f(x_1, \\dots, x_n)$: the present answer from the present question. A sequential circuit computes two things. It computes $y = f(x_1, \\dots, x_n, s)$, where $s$ is the stored state. And it computes its next state as $s_{next} = g(x_1, \\dots, x_n, s)$. Two functions instead of one. Plus a memory to hold $s$ between visits. That is the entire conceptual leap of this chapter. The storage register promised in section 1.6 was a promissory note. The flip-flop of this lesson is that note’s cash. Chapter 7 will spend it wholesale.' },
  { kind: 'terms', items: [
    { term: 'Sequential circuit', def: 'a circuit with a memory: its outputs depend on the present inputs AND on what its memory elements hold right now. The feedback loop gives the circuit a past.' },
    { term: 'State', def: 'the pattern of binary information stored in the memory elements at a given time — a snapshot of right now. $m$ stored bits give at most $2^m$ states.' },
    { term: 'Memory element', def: 'a little holder that keeps one bit of the state. Sometimes it is a device. Sometimes it is just a gate’s own tiny delay. In clocked design it is a flip-flop.' },
    { term: 'Flip-flop', def: 'a cell that stores one bit. It has two outputs: Q, the normal output, and Q′, the complement output. You read the cell’s state off Q.' },
    { term: 'Clock (CP)', def: 'a steady train of pulses — like a drumbeat. It fixes the only moments at which a synchronous circuit may change state. CP is short for clock pulse.' },
    { term: 'Feedback path', def: 'the wires that carry memory-element outputs back into the inputs of the combinational logic. That little loop is what makes remembering possible.' },
  ] },
  { kind: 'para', text: 'One naming rule before we build anything. Think of a door held by a latch: push it, and it moves the whole time you keep pushing. In careful usage, a **latch** works like that. It responds to its inputs for as long as they are held active. It is **level-sensitive**. A **flip-flop**, in the strict sense, waits instead for a clock edge. It responds only at a transition of the clock. It is **edge-triggered**. Section 4 of this lesson is precisely about that difference. Mixing the two words up has confused many people in the field. Where the difference does not matter, engineers say flip-flop for both. This chapter keeps the careful line. Now the plan, which follows the family tree. First the raw latch — no clock at all — built in this section. Then the clocked family census: RS, D, JK and T, each reduced to one characteristic equation. Then the triggering problem and its two cures. Then the direct inputs. Finally the conversion craft — the examination’s favourite — for turning any flip-flop into any other.' },
  { kind: 'heading', text: 'The basic SR latch: memory from two gates' },
  { kind: 'para', text: 'Memory, then, is not a new part. It is a new way of wiring old parts. Take two NOR gates — the workhorse counted in the section 2.4 census. Wire each gate’s output into the other gate’s input. The top gate receives the set input $S$ and a feedback line from the bottom gate’s output. It drives the complement output Q′. The bottom gate receives the reset input $R$ and a feedback line from the top gate’s output. It drives the normal output Q. In the drawing, the two feedback wires cross in the middle and touch nothing — no dot, no connection. That crossing is why the cell is called **cross-coupled**: each gate’s output feeds the other gate’s input. Two gates. Two inputs. Two outputs. One crossing. No magic. Just a loop. It is the smallest remembering machine in this book, and the ancestor of every flip-flop you will ever use.' },
  { kind: 'figure', caption: 'The cross-coupled NOR SR latch. The top gate combines S with the feedback from Q and drives Q′. The bottom gate combines R with the feedback from Q′ and drives Q. The two violet feedback wires cross without touching. The census strip on the right walks all four input pairs: set, clear, hold, invalid.', svg: dld61SRLatchSvg() },
  { kind: 'para', text: 'Reading the cell needs one reflex from chapter 2, and nothing more. A NOR gate’s output falls to 0 the moment ANY input is 1. It rises to 1 only while both inputs are 0. Now walk the set pair, $S = 1$ with $R = 0$. The top gate sees a 1 on $S$. So Q′ falls to 0 — at once, no questions asked. That 0 reaches the bottom gate. Its other input $R$ is 0 too. With both inputs at 0, the gate pushes Q up to 1. The latch is set. Notice the shape of the move. $S$ never touched Q at all. It pulled Q′ down, and the loop delivered the rest. In a cross-coupled cell you never push the output you want. You take the other one away. A funny trick — and it works every time.' },
  { kind: 'derivation', title: 'Why the set pulse sticks: the fixed-point argument', statement: 'Show that after a set pulse the latch keeps making its own outputs forever, with no further help from the inputs.', steps: [
    { label: 'Top gate', formula: "Q' = (S + Q)'", explanation: 'The pulse is over, so $S = 0$. But $Q = 1$. The gate still sees a 1 among its inputs, so it must keep $Q\' = 0$.' },
    { label: 'Bottom gate', formula: "Q = (R + Q')'", explanation: 'Now $R = 0$ and $Q\' = 0$. Both inputs are 0. So the gate must keep $Q = 1$.' },
    { label: 'The loop closes', formula: "Q = 1,\\; Q' = 0", explanation: 'Each output is exactly the value the other gate needs. So the pair remakes itself while the inputs sit idle.' },
  ], result: 'The pair $Q = 1$, $Q\' = 0$ is a fixed point of the loop under $S = R = 0$. The pulse that wrote the bit is long gone. The bit remains. This is the memory law, engine-verified — after $S = 1$, $R = 0$ and then $S \\to 0$, $Q$ stays 1.' },
  { kind: 'table', caption: 'The four-row census of the NOR SR latch — set, clear, hold (from either starting state), invalid.', head: ['$S$', '$R$', '$Q$', '$Q\'$', 'Reading'], rows: [
    ['$1$', '$0$', '$1$', '$0$', 'set — $Q$ goes to 1'],
    ['$0$', '$1$', '$0$', '$1$', 'clear — $Q$ goes to 0'],
    ['$0$', '$0$', '$Q_0$', '$Q_0\'$', 'hold — the stored bit is unchanged'],
    ['$1$', '$1$', '$0$', '$0$', 'invalid — forbidden pair'],
  ] },
  { kind: 'para', text: 'The remaining rows fall out of the same reflex. Clear is the mirror of set. $R = 1$ pushes Q down to 0. That leaves the top gate with both inputs at 0. So Q′ rises to 1. Hold is quieter, and a little strange. With $S = R = 0$, neither gate is disturbed at all. Each gate is being shown exactly the value it is already making. The loop is already at a fixed point, and idle inputs leave it there. The engine checked the hold row from both starting states. Set-then-release holds the 1. Clear-then-release holds the 0. That row is the entire point of the cell. The inputs sit parked at $S = R = 0$ most of the time. They move only to write a new bit. Everything else is quiet time. Under those parked conditions, the latch remembers whichever bit was last written — at zero cost in input activity.' },
  { kind: 'example', title: 'Illustration 1. The latch memory walk: set pulse, release, hold', steps: [
    'Take a latch resting in the clear state: $S = 0$, $R = 0$, $Q = 0$, $Q\' = 1$. Check that it is truly at rest. The top gate computes $(S + Q)\' = (0 + 0)\' = 1$. The bottom computes $(R + Q\')\' = (0 + 1)\' = 0$. Each output remakes itself. Good.',
    'Now apply the set pulse: $S = 1$ with $R$ still 0. So the top gate sees a 1 and Q′ falls to 0. The bottom gate then sees $R = 0$ and Q′ = 0 — both inputs 0 — and pushes Q up to 1. The latch is set.',
    'Now release the pulse: $S$ returns to 0. The top gate sees $S = 0$ and $Q = 1$, so it keeps Q′ = 0. The bottom gate sees $R = 0$ and Q′ = 0, so it keeps $Q = 1$. Nothing moves.',
    'Hence the memory law in person: the bit 1, written by a pulse that has already ended, is held forever. The smallest act of memory in this book. It cost two gates and one crossing wire.',
  ], answer: 'Set with $S = 1, R = 0$; release to $S = R = 0$; the latch holds $Q = 1$. The mirror walk with $R = 1$ ends holding $Q = 0$.' },
  { kind: 'callout', tone: 'theorem', title: 'The latch memory law', text: 'After $S = 1$, $R = 0$ and then the release $S \\to 0$, the NOR latch holds $Q = 1$. After $S = 0$, $R = 1$ and then the release $R \\to 0$, it holds $Q = 0$. Under $S = R = 0$ the stored bit stays put from either starting state. The hold row is where the memory lives.' },
  { kind: 'para', text: 'The census’s other workhorse builds the mirror image of the same cell. De Morgan’s law from chapter 2 does the translation for us. A NAND gate is a NOR gate reading the complements of its inputs, since $(ab)\' = a\' + b\'$. So two cross-coupled NANDs make a latch whose inputs are **active-low**: the cell sits parked with both inputs at 1, and a quick 0 does the work. A 0 on the set side ($S\' = 0$, $R\' = 1$) sets $Q = 1$. A 0 on the reset side clears. Both inputs at 1 hold. And the pair $S\' = R\' = 0$ is the forbidden one — both outputs driven to 1, the complement law broken from above this time. Every 0 and every 1 has swapped roles against the NOR census. Two cells, one machine, two costumes. That is exactly what a mirror should do.' },
  { kind: 'table', caption: 'The NAND mirror census (active-low inputs, normally both at 1).', head: ['$S\'$', '$R\'$', '$Q$', '$Q\'$', 'Reading'], rows: [
    ['$0$', '$1$', '$1$', '$0$', 'set — a momentary 0 on the set side'],
    ['$1$', '$0$', '$0$', '$1$', 'clear — a momentary 0 on the reset side'],
    ['$1$', '$1$', '$Q_0$', '$Q_0\'$', 'hold — the parked condition'],
    ['$0$', '$0$', '$1$', '$1$', 'invalid — forbidden pair'],
  ] },
  { kind: 'para', text: 'Why keep both cells in the census? Because silicon picks favourites. In the TTL families catalogued in section 5.5, the NAND gate was the cheapest, fastest, densest primitive on the die. A whole technology grew up around one gate. So latches, flip-flops and register internals were NAND cloth from top to bottom. In CMOS the ledger is more even. You will meet both gates in real designs. Fix this reading habit now: find the active level first. Does this cell act on a 1 or on a 0? Then the whole census follows. The NOR latch is active-high. The NAND latch is active-low. Underneath the notation they are one machine, with the same hold row and the same single forbidden pair.' },
  { kind: 'terms', items: [
    { term: 'Set', def: 'the stored state $Q = 1$ with $Q\' = 0$ — the 1-state. To set a latch is to drive it there.' },
    { term: 'Clear (reset)', def: 'the stored state $Q = 0$ with $Q\' = 1$ — the 0-state. To clear a latch is to drive it there.' },
    { term: 'Hold', def: 'the parked condition: $S = R = 0$ on the NOR cell, $S\' = R\' = 1$ on the NAND cell. The stored bit is left exactly as it was.' },
    { term: 'Cross-coupled', def: 'wired so each gate’s output feeds the other gate’s input. That crossing loop is what makes the memory.' },
    { term: 'Active-low input', def: 'an input that acts when driven to 0 and rests at 1 when idle. Written with a prime, as in $S\'$, or drawn with a bubble.' },
    { term: 'Forbidden pair', def: 'the input pair that drives both outputs to the same value, breaking the complement law. $S = R = 1$ on the NOR cell; $S\' = R\' = 0$ on the NAND cell. Forbidden because its release is indeterminate — a race, not a rule.' },
  ] },
  { kind: 'heading', text: 'The forbidden pair and the release race' },
  { kind: 'para', text: 'The census carries one dishonest row, and this book will not pretend otherwise. Drive $S = R = 1$ on the NOR cell. Both gates see a 1. Both outputs fall. Now $Q = Q\' = 0$. The complement law is broken. That law is the deal which lets us read the state off Q and its complement off Q′. Nothing burns. The circuit just sits in a condition its own reading rules cannot describe. So the discipline is a law of USE, not a law of physics. Never command set and reset together. Every circuit that contains an SR cell must promise the two commands never arrive together — by construction, not by hope.' },
  { kind: 'para', text: 'The deeper defect is not the pair itself. It is what happens when you let go, and it deserves a slow walk. Release both inputs together — $S$ and $R$ returning to 0 in the same instant. Each gate suddenly sees two 0s. So both outputs rise toward 1. But each rising output is the other gate’s input. Neither gate keeps its new 1 for long. Each one’s rise cancels the other’s. The loop is racing with itself. If the gates were perfectly matched, the chase could go on forever — an oscillation on paper. Real gates are never perfectly equal. One wins within a few propagation delays, and the cell settles into the set state or the clear state. Which one wins? Nanoseconds, temperature and silicon luck decide — not logic. The final state is indeterminate. Two copies of the same design, fed the same waveforms, need not agree.' },
  { kind: 'para', text: 'Notice the shape of the problem. It is not that the forbidden pair is hard to avoid. It is that the release is a lottery — and lotteries do not build reliable machines. The next section makes the promise formal. The clocked RS flip-flop’s characteristic equation $Q(t+1) = S + R\'Q$ holds on exactly the six legal rows. The standing assumption is $SR = 0$; the indeterminate pair is simply left out. The JK refinement then removes the problem for good. It gates the commands with the state itself — $S = JQ\'$, $R = KQ$, engine-verified to legalise all eight rows — so no input pattern is ever forbidden. And the whole triggering story of section 4 is the same campaign, fought at the level of timing: never let the inputs change while the cell is listening.' },
  { kind: 'callout', tone: 'warn', title: 'The forbidden pair is a design error, not a state to test for', text: 'On the NOR cell, $S = R = 1$ forces $Q = Q\' = 0$. On the NAND cell, $S\' = R\' = 0$ forces $Q = Q\' = 1$. Either way the complement is broken. And letting go of both inputs together hands the result to a race the logic cannot predict. Design rule: any circuit with an SR cell must guarantee the two active commands never arrive together. In the next section that promise is written as the equation $SR = 0$.' },
  { kind: 'para', text: 'What does the raw latch still lack? A sense of WHEN. Its inputs act the instant they move. It is asynchronous, so every glitch, spike and slow edge on S or R is written straight into state. The next section gives it discipline. A pair of steering gates will admit the inputs only while a clock pulse is present. From that clocked RS cell grows the whole family — D, JK, T. You will read their characteristic equations off maps, with the canonical-sum craft of section 2.3. (The T’s one-line law $Q(t+1) = T \\oplus Q$ is a taste.) Then comes the timing problem itself — the race-around, the master-slave construction and edge-triggering. The lesson closes with the direct inputs and the conversion craft that GATE examination papers return to year after year. From there the chapter opens outward. Lesson 6.2 analyses circuits built from banks of these cells. Chapter 7 banks them into the registers and counters that section 1.6 promised. And Computer Organization and Architecture will read those same registers as the register-transfer machine it is built on.' },
]

// ==================== seat 61 — part-dld61-b.ts ====================

// ---------------------------------------------------------------------------
// Seat 6.1 — part B (sections 3-4): the clocked family census; triggering.
// CS RUN 29 swarm.
// ---------------------------------------------------------------------------

// The characteristic-table family strip: four equal panels — clocked RS (the
// forbidden row banded red), D (the inverter pre-wire, Q listed and ignored),
// JK (the toggle row banded green) and T (the two toggle rows banded green) —
// each with its mini characteristic table, its census line, its equation and
// the wiring move that produced it.
export function dld61CharFamilySvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const warn = '#d97706'
  const danger = '#dc2626'
  const grid = '#94a3b8'
  const neutral = '#64748b'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'

  const panels = [
    {
      x: 12, title: 'Clocked RS', tone: warn,
      sub: 'the pair 1·1 stays forbidden',
      hA: 'S', hB: 'R',
      rows: [
        { a: '0', b: '0', q: 'Q', reads: 'hold', band: '', qTone: '' },
        { a: '0', b: '1', q: '0', reads: 'clear', band: '', qTone: '' },
        { a: '1', b: '0', q: '1', reads: 'set', band: '', qTone: '' },
        { a: '1', b: '1', q: '?', reads: 'forbidden', band: danger, qTone: danger },
      ],
      census: '8 rows: 6 legal · 2 forbidden',
      eq: 'Q(t+1) = S + R′Q',
      note: 'valid only while SR = 0',
      craft: 'two AND gates clock S and R',
    },
    {
      x: 240, title: 'D latch', tone: accent,
      sub: 'the pair 1·1 made unreachable',
      hA: 'D', hB: 'Q',
      rows: [
        { a: '0', b: '0', q: '0', reads: 'holds 0', band: '', qTone: '' },
        { a: '0', b: '1', q: '0', reads: 'clears', band: '', qTone: '' },
        { a: '1', b: '0', q: '1', reads: 'sets', band: '', qTone: '' },
        { a: '1', b: '1', q: '1', reads: 'holds 1', band: '', qTone: '' },
      ],
      census: '4 rows: the law ignores Q',
      eq: 'Q(t+1) = D',
      note: 'the only law that forgets Q',
      craft: 'one inverter: S = D, R = D′',
    },
    {
      x: 468, title: 'JK', tone: success,
      sub: 'the pair 1·1 redefined: toggle',
      hA: 'J', hB: 'K',
      rows: [
        { a: '0', b: '0', q: 'Q', reads: 'hold', band: '', qTone: '' },
        { a: '0', b: '1', q: '0', reads: 'clear', band: '', qTone: '' },
        { a: '1', b: '0', q: '1', reads: 'set', band: '', qTone: '' },
        { a: '1', b: '1', q: 'Q′', reads: 'toggle', band: success, qTone: success },
      ],
      census: '8 rows: all legal · no constraint',
      eq: 'Q(t+1) = JQ′ + K′Q',
      note: 'no constraint — every row defined',
      craft: 'two ANDs gate: S = JQ′, R = KQ',
    },
    {
      x: 696, title: 'T', tone: accent2,
      sub: 'the JK specialised to toggle',
      hA: 'T', hB: 'Q',
      rows: [
        { a: '0', b: '0', q: '0', reads: 'hold', band: '', qTone: '' },
        { a: '0', b: '1', q: '1', reads: 'hold', band: '', qTone: '' },
        { a: '1', b: '0', q: '1', reads: 'toggle', band: success, qTone: success },
        { a: '1', b: '1', q: '0', reads: 'toggle', band: success, qTone: success },
      ],
      census: '4 rows: all legal · the XOR',
      eq: 'Q(t+1) = T ⊕ Q',
      note: 'hold when T = 0 · toggle when T = 1',
      craft: 'one wire: J = K = T',
    },
  ]

  let s = ''
  s += `<svg viewBox="0 0 920 330" role="img" aria-label="The flip-flop family strip: mini characteristic tables and equations for the clocked RS, the D latch, the JK and the T — the RS forbids the pair 1·1 (red row with a question mark), the D pre-wires it away with one inverter, the JK redefines it as the toggle row (green), and the T ties J = K into a single toggle input">`
  for (const p of panels) {
    const cx = p.x + 106
    const x0 = p.x + 16
    const yT = 76
    const th = 20 + p.rows.length * 20
    // the panel card
    s += `<rect x="${p.x}" y="16" width="212" height="300" rx="10" fill="${muted}" fill-opacity="0.04" stroke="${grid}" stroke-width="1.2"></rect>`
    s += `<text x="${cx}" y="42" text-anchor="middle" ${font} font-size="13.5" font-weight="700" fill="${ink}" ${halo}>${p.title}</text>`
    s += `<text x="${cx}" y="60" text-anchor="middle" ${font} font-size="10" fill="${muted}" ${halo}>${p.sub}</text>`
    // the mini characteristic table
    s += `<rect x="${x0}" y="${yT}" width="180" height="${th}" fill="none" stroke="${grid}" stroke-width="1"></rect>`
    s += `<rect x="${x0}" y="${yT}" width="180" height="20" fill="${accent}" fill-opacity="0.10"></rect>`
    s += `<line x1="${x0}" y1="${yT + 20}" x2="${x0 + 180}" y2="${yT + 20}" stroke="${grid}" stroke-width="0.8"></line>`
    for (let i = 1; i < p.rows.length; i++) {
      s += `<line x1="${x0}" y1="${yT + 20 + 20 * i}" x2="${x0 + 180}" y2="${yT + 20 + 20 * i}" stroke="${grid}" stroke-width="0.6"></line>`
    }
    s += `<line x1="${x0 + 56}" y1="${yT}" x2="${x0 + 56}" y2="${yT + th}" stroke="${grid}" stroke-width="0.8"></line>`
    s += `<line x1="${x0 + 108}" y1="${yT}" x2="${x0 + 108}" y2="${yT + th}" stroke="${grid}" stroke-width="0.8"></line>`
    s += `<line x1="${x0 + 28}" y1="${yT + 20}" x2="${x0 + 28}" y2="${yT + th}" stroke="${grid}" stroke-width="0.6"></line>`
    const hy = yT + 13.5
    s += `<text x="${x0 + 14}" y="${hy}" text-anchor="middle" ${font} font-size="10.5" font-weight="700" fill="${ink}" ${halo}>${p.hA}</text>`
    s += `<text x="${x0 + 42}" y="${hy}" text-anchor="middle" ${font} font-size="10.5" font-weight="700" fill="${ink}" ${halo}>${p.hB}</text>`
    s += `<text x="${x0 + 82}" y="${hy}" text-anchor="middle" ${font} font-size="10.5" font-weight="700" fill="${ink}" ${halo}>Q(t+1)</text>`
    s += `<text x="${x0 + 144}" y="${hy}" text-anchor="middle" ${font} font-size="10.5" font-weight="700" fill="${ink}" ${halo}>reads</text>`
    p.rows.forEach((r, i) => {
      const ry = yT + 20 + 20 * i
      if (r.band) {
        s += `<rect x="${x0}" y="${ry}" width="180" height="20" fill="${r.band}" fill-opacity="0.08"></rect>`
      }
      const by = ry + 14
      s += `<text x="${x0 + 14}" y="${by}" text-anchor="middle" ${font} font-size="11" font-weight="600" fill="${ink}" ${halo}>${r.a}</text>`
      s += `<text x="${x0 + 42}" y="${by}" text-anchor="middle" ${font} font-size="11" font-weight="600" fill="${ink}" ${halo}>${r.b}</text>`
      s += `<text x="${x0 + 82}" y="${by}" text-anchor="middle" ${font} font-size="11.5" font-weight="700" fill="${r.qTone || ink}" ${halo}>${r.q}</text>`
      s += `<text x="${x0 + 144}" y="${by}" text-anchor="middle" ${font} font-size="10" font-weight="${r.band ? '700' : '400'}" fill="${r.band || muted}" ${halo}>${r.reads}</text>`
    })
    // census line, aligned under the (equal-height) tables
    s += `<text x="${cx}" y="194" text-anchor="middle" ${font} font-size="10" fill="${muted}" ${halo}>${p.census}</text>`
    // the equation band
    s += `<rect x="${p.x + 16}" y="208" width="180" height="30" rx="6" fill="${p.tone}" fill-opacity="0.12" stroke="${p.tone}" stroke-width="1.1"></rect>`
    s += `<text x="${cx}" y="228" text-anchor="middle" ${font} font-size="12.5" font-weight="700" fill="${p.tone}" ${halo}>${p.eq}</text>`
    // the constraint line and the wiring move
    s += `<text x="${cx}" y="258" text-anchor="middle" ${font} font-size="10" fill="${muted}" ${halo}>${p.note}</text>`
    s += `<text x="${cx}" y="284" text-anchor="middle" ${font} font-size="10" font-style="italic" fill="${neutral}" ${halo}>${p.craft}</text>`
  }
  s += `</svg>`
  return s
}

// The master-slave timeline: three aligned waveforms — CP pulses once; the
// master Y samples at the positive edge (after its delay Δ) and holds; the
// slave Q copies at the negative edge — with the five pinned snapshot triples
// (CP, Y, Q) = 000, 110, 110, 011, 011 as chips along the bottom.
export function dld61TimelineSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const grid = '#94a3b8'
  const neutral = '#64748b'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'

  const lanes = [
    { name: 'CP', color: accent, hi: 64, lo: 112, path: 'M 92 112 H 190 V 64 H 550 V 112 H 866' },
    { name: 'master Y', color: accent2, hi: 142, lo: 190, path: 'M 92 190 H 215 V 142 H 866' },
    { name: 'slave Q', color: success, hi: 220, lo: 268, path: 'M 92 268 H 575 V 220 H 866' },
  ]
  const snaps = [
    { x: 140, t: '000', stroke: grid, fill: muted, text: neutral },
    { x: 252, t: '110', stroke: accent, fill: accent, text: accent },
    { x: 400, t: '110', stroke: accent, fill: accent, text: accent },
    { x: 628, t: '011', stroke: success, fill: success, text: success },
    { x: 790, t: '011', stroke: success, fill: success, text: success },
  ]

  let s = ''
  s += `<svg viewBox="0 0 900 336" role="img" aria-label="Master-slave timeline: the clock CP pulses once, the master output Y samples at the positive edge after its propagation delay and holds, and the slave output Q copies at the negative edge; the five snapshot triples (CP, Y, Q) read 000, 110, 110, 011, 011 — one visible transition per pulse">`
  // the title
  s += `<text x="480" y="26" text-anchor="middle" ${font} font-size="13" font-weight="700" fill="${ink}" ${halo}>One master-slave pulse, five snapshots</text>`
  // the five snapshot reference lines
  for (const sn of snaps) {
    s += `<line x1="${sn.x}" y1="70" x2="${sn.x}" y2="290" stroke="${grid}" stroke-width="1" stroke-dasharray="3 4" stroke-opacity="0.9"></line>`
  }
  // lane names, level marks and waveforms
  for (const l of lanes) {
    const mid = (l.hi + l.lo) / 2 + 4
    s += `<text x="74" y="${mid}" text-anchor="end" ${font} font-size="12" font-weight="700" fill="${l.color}" ${halo}>${l.name}</text>`
    s += `<text x="88" y="${l.hi + 4}" text-anchor="end" ${font} font-size="10.5" fill="${muted}" ${halo}>1</text>`
    s += `<text x="88" y="${l.lo + 4}" text-anchor="end" ${font} font-size="10.5" fill="${muted}" ${halo}>0</text>`
    s += `<path d="${l.path}" fill="none" stroke="${l.color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"></path>`
  }
  // the two edge annotations
  s += `<text x="196" y="46" text-anchor="start" ${font} font-size="10.5" font-weight="600" fill="${accent}" ${halo}>positive edge — master samples</text>`
  s += `<text x="556" y="46" text-anchor="start" ${font} font-size="10.5" font-weight="600" fill="${accent2}" ${halo}>negative edge — slave copies</text>`
  // the two propagation-delay marks
  s += `<text x="224" y="130" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>Δ</text>`
  s += `<text x="584" y="208" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>Δ</text>`
  // the two invariant annotations
  s += `<text x="723" y="136" text-anchor="middle" ${font} font-size="10" font-weight="600" fill="${accent2}" ${halo}>master holds its sample</text>`
  s += `<text x="720" y="252" text-anchor="middle" ${font} font-size="10" font-weight="600" fill="${success}" ${halo}>one transition per pulse</text>`
  // the time axis
  s += `<line x1="92" y1="292" x2="858" y2="292" stroke="${grid}" stroke-width="1"></line>`
  s += `<path d="M 858 288 L 866 292 L 858 296 Z" fill="${grid}"></path>`
  s += `<text x="866" y="308" text-anchor="end" ${font} font-size="10" fill="${muted}" ${halo}>time</text>`
  // the five snapshot chips
  for (const sn of snaps) {
    s += `<rect x="${sn.x - 23}" y="302" width="46" height="22" rx="6" fill="${sn.fill}" fill-opacity="0.12" stroke="${sn.stroke}" stroke-width="1.2"></rect>`
    s += `<text x="${sn.x}" y="317.5" text-anchor="middle" ${font} font-size="12" font-weight="700" fill="${sn.text}" ${halo}>${sn.t}</text>`
  }
  s += `<text x="10" y="317" text-anchor="start" ${font} font-size="10.5" fill="${muted}" ${halo}>read (CP, Y, Q)</text>`
  s += `</svg>`
  return s
}

export const blocks61b: Block[] = [
  { kind: 'heading', text: 'Clocked flip-flops: the family census' },
  { kind: 'para', text: "The SR latch of the previous section is an honest device, but an undisciplined one. It acts the instant its inputs move. In a system of many latches, the inputs move at many different instants, for many different reasons. The synchronous discipline that section 1 promised asks for better manners. Memory elements should stand still between pulses and step together when the clock says step. The repair costs two AND gates. Gate $S$ with the clock and $R$ with the clock, and feed the two gated signals into the latch’s inputs. While $CP = 0$, the latch sees the hold pair $00$, no matter what the outside world does. The bit is frozen. While $CP = 1$, the gates open and the latch receives $S$ and $R$ exactly as given — transparent, just as in section 2 — but only for as long as the pulse lasts. This is the **clocked RS flip-flop**. Two AND gates bought all that discipline. Cheap. Every member of the family in this section is the same skeleton plus one engineering decision about the forbidden pair. The census takes four positions on that pair, in turn: forbid it, wire it unreachable, redefine it, and embrace it." },
  { kind: 'callout', tone: 'definition', title: 'Characteristic table, characteristic equation', text: "A flip-flop’s **characteristic table** states its law in the forward direction: the inputs and the present state $Q$ on the left, the next state $Q(t+1)$ on the right, one row per combination. The **characteristic equation** compresses the same law into a single Boolean expression for $Q(t+1)$. The two are one object in two dresses — precisely the relationship 2.3 established between a truth table and its canonical sum of products, now with the state variable $Q$ standing among the inputs. In five-year-old words: the table is the rule written out row by row, like a picture book that shows every question with its answer; the equation is the same rule squeezed onto one line, small enough to carry in your pocket." },
  { kind: 'para', text: "The clocked RS takes the first position: forbid. Its characteristic table has four rows, and three of them are peaceful. $SR = 00$ holds the bit — the memory row, the whole point of the device. $SR = 01$ clears, driving $Q$ to 0. $SR = 10$ sets, driving $Q$ to 1. Three peaceful rows, one outlaw. The fourth row is the disgraced pair. $SR = 11$ is forbidden. During the pulse it forces both outputs low — the invalid NOR condition of section 2. And when the clock drops, both gated inputs return to $00$ together — exactly the release race we met there. Count the census honestly in the full $(Q, S, R)$ space. Eight combinations. Six legal. Exactly two rows carry $S = R = 1$, one at each present state. On the six legal rows the law $Q(t+1) = S + R'Q$ holds throughout. On the two illegal ones, the device has no answer at all." },
  { kind: 'table', caption: 'The clocked RS characteristic table, compressed to four input pairs. Expanded over (Q, S, R) the law Q(t+1) = S + R′Q holds on all 6 legal rows; exactly 2 rows carry the forbidden pair S = R = 1.', head: ['S', 'R', 'Q(t+1)', 'reads as'], rows: [
    ['0', '0', '$Q$', 'hold — the memory row'],
    ['0', '1', '0', 'clear'],
    ['1', '0', '1', 'set'],
    ['1', '1', '?', 'forbidden: forces Q = Q′ = 0 during the pulse, then the release race'],
  ] },
  { kind: 'derivation', title: 'Reading the RS characteristic equation off the map', statement: 'Compress the six legal rows of the clocked RS law into one Boolean expression for the next state, over the three variables S, R and Q.', steps: [
    { label: 'Mark the 1-cells', formula: "Q(t+1) = \\Sigma m(1,4,5) \\text{ over } (S,R,Q)", explanation: 'Expand the table over $(S, R, Q)$. Set fires from either present state — cells 100 and 101. Hold-at-1 keeps a stored 1 — cell 001, the pair $SR = 00$ sitting at $Q = 1$. Three 1-cells among the six legal ones.' },
    { label: 'Enter the forbidden pair as X', formula: "X \\text{ at } m(6,7)", explanation: "The two cells with $S = R = 1$ are never visited by a legal input. So they enter the map as don't-cares — 3.4's X, back again, now as the forbidden input combination. A cover may borrow them. The constraint itself stays in force." },
    { label: 'Group the S column', formula: "\\{4,5,6,7\\} \\Rightarrow S", explanation: 'The two set cells sit in the $S = 1$ column, along with that column’s two X’s. So the whole column folds into the single literal $S$. One group. One literal. Two 1-cells and two don’t-cares swallowed.' },
    { label: 'Pair the leftover 1', formula: "\\{1,5\\} \\Rightarrow R'Q", explanation: "The hold-at-1 cell 001 has no 1-neighbour left inside the legal region. But it pairs with the set cell 101 across the $S$ boundary. Both have $R = 0$ and $Q = 1$, so the pair reads $R'Q$. Nothing more is needed." },
  ], result: "The clocked RS characteristic equation: $Q(t+1) = S + R'Q$, valid under the standing constraint $SR = 0$ — three 1-cells, two don't-cares, one equation." },
  { kind: 'equation', latex: "Q(t+1) = S + R'Q \\quad \\text{with the constraint } SR = 0", note: 'The characteristic equation of the clocked RS flip-flop. The constraint is part of the law. The pair $S = R = 1$ must never be applied — or the release race of section 2 returns at the end of every pulse.' },
  { kind: 'para', text: "Table and equation are the same law seen twice. Learn one, and you know the other. The trade between them is 2.3’s trade. The table is exhaustive — every row visible, nothing to remember. The equation is compact — one line a synthesis tool can substitute into and simplify. When a later lesson wires a counter, it is the equations that get pushed around. When you meet an unfamiliar flip-flop in an examination, it is the table you write first, to see what the device is claiming." },
  { kind: 'para', text: "The same map craft — 3.1 and 3.2’s readings, now with $Q$ among the variables — finishes the rest of the family, one line each. The D map over $(D, Q)$ carries ones at $\\Sigma m(2,3)$ — the whole $D = 1$ column. It collapses to the single literal $D$: the shortest law in the family. The JK map over $(J, K, Q)$ carries ones at $\\Sigma m(1,4,5,6)$. The pair $\\{4,6\\}$ reads $JQ'$, and the pair $\\{1,5\\}$ reads $K'Q$. The JK equation falls out of the map, with no substitution at all. The T map over $(T, Q)$ carries ones at $\\Sigma m(1,2)$ — the two diagonal cells. No single group can swallow them both. The honest two-pair read is $T'Q + TQ'$ — exactly the XOR $T \\oplus Q$ wearing its sum-of-products work clothes. Four maps. Four equations. One craft." },
  { kind: 'para', text: "The second position: wire the pair unreachable. Bolt one inverter between the two input lines. Now the forbidden combination stops being a rule violation. It becomes a physical impossibility. A single outside line $D$ drives $S$ directly and $R$ through the inverter. The skeleton forever receives $01$ or $10$, and the pair $11$ cannot be built from outside. While $CP = 1$ the device is transparent: whatever $D$ reads is what $Q$ becomes. That is why it is called the data latch. Write D in, read Q out. The characteristic law shrinks to a shadow of the RS one. Over all four $(Q, D)$ rows the next state equals the data — $Q(t+1) = D$, on 4 out of 4. And $Q$ has vanished from the right-hand side entirely. The D law is the family’s only equation that forgets the present state. It is pure transcription — memory as a copying clerk. That is exactly the behaviour 1.6’s storage register wanted. A bank of D flip-flops on one clock line is a register that takes a word per pulse. Chapter 7 picks the idea up and never puts it down. Chapter 5’s ROM was the opposite trade — logic pretending to be memory. The D latch is memory proper, one bit per device." },
  { kind: 'table', caption: 'The D characteristic table over all four (Q, D) rows: the next state is the data, whatever the present state — the law that forgets Q.', head: ['D', 'Q', 'Q(t+1)', 'reads as'], rows: [
    ['0', '0', '0', 'holds 0'],
    ['0', '1', '0', 'clears'],
    ['1', '0', '1', 'sets'],
    ['1', '1', '1', 'holds 1'],
  ] },
  { kind: 'para', text: "The third position is the boldest: redefine the pair. Keep the RS skeleton, but gate the inputs by the state itself. Drive the skeleton with $S = JQ'$ and $R = KQ$. Now the flip-flop can only be asked to set while it is presently 0, and only asked to clear while it is presently 1. Now interrogate the old forbidden pair $J = K = 1$. With $Q = 0$, the set gate opens ($S = Q' = 1$) and the clear gate stays shut ($R = Q = 0$). So the device sets. With $Q = 1$, the roles swap, and it clears. From either state, the pair that used to be a defect now delivers the complement. The conflict became an instruction: **toggle** — flip the bit to its other value. A defect turned into a superpower. The construction is certified on all eight rows. Gating $S = JQ'$, $R = KQ$ inside the SR skeleton removes the illegal pair outright." },
  { kind: 'derivation', title: 'Deriving the JK characteristic equation', statement: 'Substitute the gated inputs S = JQ′ and R = KQ into the RS characteristic equation and simplify — the whole refinement in one line of algebra.', steps: [
    { label: 'Substitute the gating', formula: "Q(t+1) = S + R'Q = JQ' + (KQ)'Q", explanation: 'The gated skeleton still obeys the RS law. Swapping $S$ and $R$ for their gated expressions changes the notation, not the behaviour.' },
    { label: 'Open the complement', formula: "(KQ)' = K' + Q'", explanation: "De Morgan from chapter 2 — the complement of a product is the sum of the complements." },
    { label: 'Distribute and absorb', formula: "Q(t+1) = JQ' + (K' + Q')Q = JQ' + K'Q", explanation: "The distribution leaves the cross term $Q'Q$ — the impossible product, 0 in both states. It vanishes without ceremony. Two terms survive: $J$ gated by the complement of the present state, and $K'$ gated by the present state itself." },
    { label: 'Count the legal rows', formula: "\\text{all 8 rows of } (J,K,Q) \\text{ legal}", explanation: 'Nothing in the result needs a constraint. $JK = 00$ holds. $01$ clears. $10$ sets. $11$ toggles — the two toggle rows are $110 \\to 1$ and $111 \\to 0$. Every one of the eight combinations is legal. The JK law needs no asterisk.' },
  ], result: "The JK characteristic equation: $Q(t+1) = JQ' + K'Q$, valid on all eight rows — the refinement that deleted the illegal pair instead of forbidding it." },
  { kind: 'table', caption: 'The JK characteristic table in full: all eight (J, K, Q) rows are legal — the last two rows are what the forbidden pair became.', head: ['J', 'K', 'Q', 'Q(t+1)', 'reads as'], rows: [
    ['0', '0', '0', '0', 'hold'],
    ['0', '0', '1', '1', 'hold'],
    ['0', '1', '0', '0', 'clear'],
    ['0', '1', '1', '0', 'clear'],
    ['1', '0', '0', '1', 'set'],
    ['1', '0', '1', '1', 'set'],
    ['1', '1', '0', '1', 'toggle'],
    ['1', '1', '1', '0', 'toggle'],
  ] },
  { kind: 'para', text: "The fourth position: embrace the toggle and drop everything else. Tie the two inputs together — $J = K = T$, T for toggle. The JK collapses to a one-input device with exactly two instructions. $T = 0$ is the hold pair $JK = 00$. $T = 1$ is the toggle pair $11$. There is only one input wire, so no other combination even exists. One wire, two jobs: hold and flip. The characteristic table has four rows, and every one is legal: $Q(t+1) = T \\oplus Q$, on 4 out of 4. This is the XOR of 2.4's gate census, promoted from arithmetic to memory. A flip-flop that complements on command is the counter's atom. 6.4's reflected-Gray counter and the binary counters of chapter 7 are columns of T flip-flops. Their toggle inputs are told, bit by bit, exactly when to flip." },
  { kind: 'table', caption: 'The T characteristic table: four rows, all legal — the XOR law Q(t+1) = T ⊕ Q in tabular form.', head: ['T', 'Q', 'Q(t+1)', 'reads as'], rows: [
    ['0', '0', '0', 'hold'],
    ['0', '1', '1', 'hold'],
    ['1', '0', '1', 'toggle'],
    ['1', '1', '0', 'toggle'],
  ] },
  { kind: 'figure', caption: 'The family strip, one panel per member. The clocked RS forbids the pair 1·1 (the red row). The D pre-wires it unreachable with one inverter. The JK redefines it as the toggle row (green) by gating S = JQ′ and R = KQ. The T ties J = K into a single toggle input. Censuses: 6 legal + 2 forbidden rows for the RS, 4/4 for the D with Q ignored, 8/8 for the JK, 4/4 for the T.', svg: dld61CharFamilySvg() },
  { kind: 'para', text: "Step back, and the census reads as one argument told four ways, priced in three currencies. The RS keeps the pair forbidden and pays in constraints — every user must promise $SR = 0$. The D buys its safety by construction and pays in expressiveness: one input can write any bit, but it cannot toggle on demand. The JK buys the same safety by redirection and pays in wiring: two AND terms inside the skeleton. The T specialises the JK and pays in range: it holds or complements, but it cannot set or clear a chosen value in one step. Two ideas organise the whole family. Gate by Q — the JK gating that kills the illegal pair. And XOR feeding — the toggle. Both are load-bearing ideas. They return as the two recurring tricks of the eight-route conversion census later in this lesson. They return again as the design engines of 6.4's counter flagship." },
  { kind: 'formula', name: 'The characteristic quartet', latex: "\\begin{aligned} \\text{RS: }&\\ Q(t+1) = S + R'Q, \\quad SR = 0 \\\\ \\text{D: }&\\ Q(t+1) = D \\\\ \\text{JK: }&\\ Q(t+1) = JQ' + K'Q \\\\ \\text{T: }&\\ Q(t+1) = T \\oplus Q \\end{aligned}", note: 'The four laws of the clocked family, in census order: forbid the pair, wire it away, redefine it, embrace it.' },
  { kind: 'callout', tone: 'exam', title: 'The quartet is thirty-second marks', text: "The GATE Digital Logic section asks characteristic equations by name. The answers are exactly the quartet: RS $Q(t+1) = S + R'Q$ with the constraint $SR = 0$; D $Q(t+1) = D$; JK $Q(t+1) = JQ' + K'Q$; T $Q(t+1) = T \\oplus Q$. Two traps recur. An RS answer without the constraint claims two rows the device cannot honour — the pair $S = R = 1$ is indeterminate, and the examiner knows that you know. And a JK answer with the primes swapped — $JQ + K'Q'$ — is the classic near-miss. Re-derive it from the gating $S = JQ'$, $R = KQ$. Do not trust memory under pressure." },
  { kind: 'heading', text: 'Triggering: the timing problem' },
  { kind: 'para', text: "The census gave every member a law. But every law quietly assumed it would be consulted once per pulse. The characteristic equations answer WHAT. They are silent about WHEN — and when is exactly where the level-triggered family breaks. A clocked JK as built so far is level-triggered. Its input gates stand open for the whole stretch that $CP = 1$. So its law holds through the pulse, not at one instant of it. Load the toggle pair $J = K = 1$ and hold the clock high. The device complements. Then its own fresh output feeds back around the input gates and complements it again. Once per trip around the loop. Once every propagation delay $\\Delta t$. The output does not settle. It races. Watch the witness table below — it counts the race out loud. This is the **race-around condition**. And it is not an exotic corner case. It is what happens on every pulse, to every level-triggered JK that is asked to count." },
  { kind: 'table', caption: 'The race-around witness: a level-triggered JK with J = K = 1 and CP held high, starting from Q = 0 — the state after each propagation delay Δt around the feedback loop.', head: ['Propagation deltas elapsed', '1', '2', '3', '4', '5'], rows: [
    ['Q after each delta', '1', '0', '1', '0', '1'],
  ] },
  { kind: 'para', text: "Five deltas in, the flip-flop has been 1, 0, 1, 0, 1. The bit that survives is whichever value the state happened to hold when the clock finally dropped. At five deltas the survivor is 1. Shave one propagation delay off the pulse, and the survivor is 0. A memory device whose stored bit depends on the nanosecond width of a pulse is not a memory device. It is a coin flip with a clock input. A memory device should never gamble. The race needs three ingredients at once: a level-sensitive trigger, the toggle pair $J = K = 1$ on the inputs, and a pulse wider than the loop propagation delay. The second cannot be given up — that would mean giving up the toggle instruction, the whole reason the JK exists. So the cures attack the first and the third." },
  { kind: 'callout', tone: 'warn', title: 'When the characteristic table lies', text: "Every characteristic table in this lesson silently assumes one update per clock pulse. A level-triggered flip-flop under a wide pulse makes not one update — it makes one per propagation delay, and the table's promise dissolves. The table is not wrong. The clocking is. Timing discipline is what buys the characteristic table the right to speak at all. That is why the rest of this section exists." },
  { kind: 'list', items: [
    "**Cure i — pulse-width discipline:** keep $CP$ high for less than one loop delay $\\Delta t$. The feedback cannot finish a second complement. Fragile.",
    "**Cure ii — the master-slave construction:** two flip-flops and an inverter. The sample and the publication move to opposite flanks of the pulse. One transition per pulse, by structure.",
    "**Cure iii — edge-triggering:** respond to the transition itself, not the level. Sample once at the edge, then go deaf.",
  ] },
  { kind: 'para', text: "Every beginner invents cure i. Every professional retires it. If $CP$ stays high for less than one propagation delay around the loop, the feedback cannot finish a second complement before the gates close. At most one toggle survives — which is all the table ever promised. The arithmetic works on paper and fails in the field. Why? Because $\\Delta t$ is not a number. It drifts with temperature, supply voltage, loading and the individual die. A machine that stores bits correctly only while its clock pulses are narrower than its own gate delays has a race wired in, waiting for a hot day. A clock should not need good weather. The discipline survives only where a dedicated narrow-pulse generator sits beside each flip-flop. As a general clocking scheme it was retired, with good reason, and the two structural cures took its place." },
  { kind: 'para', text: "Cure ii buys one transition per pulse with structure, not timing. Cascade two flip-flops. The first — the **master** — is clocked by $CP$ itself. The second — the **slave** — is clocked by $CP$ inverted. Call the master's output $Y$ and the slave's $Q$. At the positive edge, the master opens and takes its sample. $Y$ steps after the master's propagation delay. Meanwhile the slave is held frozen by the inverted clock, so $Q$ — the only output the outside world sees — does not move. When $CP$ falls, the master switches off and the slave opens, copying $Y$ into $Q$ at the negative edge. The visible output can change only at that negative edge. And by then the assembly's input gates are already shut. Nothing the output's movement does to the inputs can race back inside. Whatever the gate delays happen to be that day, one pulse delivers exactly one visible transition. That is structure doing the guarding. Devices built this way are also called **pulse-triggered**. The sample is taken on one flank, the publication on the other, and the whole pulse is spent between them." },
  { kind: 'figure', caption: 'The master-slave timeline as three aligned waveforms. CP pulses once. The master output Y samples at the positive edge — after its propagation delay Δ — and holds for the rest of the pulse. The slave output Q copies Y at the negative edge, after its own delay, and then rests. The five snapshot triples read (CP, Y, Q) = 000, 110, 110, 011, 011 — the pulse width cannot change the story.', svg: dld61TimelineSvg() },
  { kind: 'derivation', title: 'Walking the five snapshots', statement: 'Read the pinned timeline (CP, master Y, slave Q) = 000 → 110 → 110 → 011 → 011 and check that each step is forced by the construction, not by any delay.', steps: [
    { label: 'Snapshot 1 — before the pulse', formula: "(CP,Y,Q) = 000", explanation: '$CP = 0$: the master is switched off, so $Y$ rests. The slave is switched on, but there is nothing new to copy, so $Q$ rests too.' },
    { label: 'Snapshot 2 — the positive edge', formula: "(CP,Y,Q) = 110", explanation: 'CP rises and the master opens. It samples its input — here a 1 — into $Y$, after its propagation delay. The slave is still gated shut, so $Q$ has not moved. The outside world sees nothing yet.' },
    { label: 'Snapshot 3 — CP still high', formula: "(CP,Y,Q) = 110", explanation: 'The pulse continues, and the master holds its sample. The master’s output cannot loop back through $Q$ — the slave is frozen — so no feedback path reaches it while the clock is up. The repeated triple is the whole point: however wide the pulse, the master samples once.' },
    { label: 'Snapshot 4 — the negative edge', formula: "(CP,Y,Q) = 011", explanation: 'CP falls: the master switches off, the slave opens, and $Y = 1$ is copied into $Q$ after the slave’s delay. The visible output moves exactly once, at the negative edge. Snapshot 3’s $Q = 0$ becomes 1 with the clock already low.' },
    { label: 'Snapshot 5 — between pulses', formula: "(CP,Y,Q) = 011", explanation: 'The assembly is asleep until the next pulse. The master cannot sample. The slave has already copied. The triple repeats, and the next pulse replays the same five-step walk.' },
  ], result: 'One pulse, one sample, one visible transition: the timeline 000 → 110 → 110 → 011 → 011 is the race-around condition dissolved by structure rather than by luck.' },
  { kind: 'para', text: "The construction also answers the feedback question, and the answer is its finest property. In a real sequential circuit, the flip-flop's output feeds the combinational logic that computes its own $J$ and $K$. So the instant $Q$ moves, the inputs may move with it — at the very same negative edge. The master-slave does not care. Its sample was taken at the positive edge and is already locked away. Inputs may change at the same edge the output changes, and the captured bit does not notice. One honest footnote. In the classic master-slave, the master is itself level-sensitive for the whole of $CP = 1$. An input that changes mid-pulse can still be caught by a still-open master — the ones-catching habit. Our timeline fed the master a steady 1, so the question never came up. When it matters, the third cure is waiting." },
  { kind: 'para', text: "Cure iii changes what the device listens to. An **edge-triggered** flip-flop responds to the transition of $CP$, not to its level. It captures the input values current at the instant of the edge. Afterwards — even with $CP$ still high — its input gates are dead. The race-around witness becomes harmless. Hold $J = K = 1$ across a dozen pulses, and the device toggles exactly once per edge, once per pulse. Mid-pulse changes are locked out by construction. The price is a pair of promises about the input, both counted from the edge. The **setup time** is the stretch before the edge during which the input must already be steady. The **hold time** is the stretch after the edge during which it must stay steady. Break either promise and the capture is unreliable. Two tiny windows, one on each side of the edge. The device may take the old value, the new one, or wobble between them — a failure with the same family tree as the release race of section 2. Setup and hold are the edge-triggered descendants of the pulse-width constraint. One big difference: they are specifications with margins a designer can check and meet — not races to be lost on a hot day." },
  { kind: 'figure', caption: 'The triggering triptych: one clock story in three stacked panels. Top: the level-triggered JK with J = K = 1 races 1, 0, 1, 0, 1 across a wide pulse — the surviving bit decided by the pulse width. Middle: the master-slave pair — the master samples at the positive edge, the frozen slave publishes one transition at the negative edge. Bottom: the edge-triggered device samples once at the transition, and mid-pulse input changes are locked out.', svg: dld61TriptychSvg() },
  { kind: 'para', text: "Which transition does the listening? Both kinds are manufactured. A **positive-edge** device captures on the $0 \\to 1$ transition of $CP$. A **negative-edge** device captures on the $1 \\to 0$. The schematic notation settles the question without a word of text. On a flip-flop symbol, the clock input carries the **dynamic indicator** — a small triangle pointing into the body of the symbol. It marks that input as transition-operated, not level-operated. Add the standard negation bubble outside the triangle, and the choice flips. Triangle alone reads positive-edge. Bubble-plus-triangle reads negative-edge. It is the same bubble that turned an AND into a NAND in chapter 2's gate symbols, doing the same job on a timing flank. Same bubble, new job. Read the symbol before you wire. A board designed for positive edges but populated with negative-edge devices does not fail quietly. It clocks on the wrong flank of every pulse — and 6.2's analysis procedure will trace exactly where the state walk goes wrong." },
  { kind: 'callout', tone: 'insight', title: 'Three cures, one invariant', text: "Each cure restores the same quiet promise the characteristic table assumed all along: one update per clock pulse. Pulse-width discipline buys it with arithmetic on gate delays — fragile, because delays drift. The master-slave buys it with structure — sample on one flank, publish on the other, and no delay in the chain can make a second transition. Edge-triggering buys it with capture — listen to the transition, then go deaf. The last two are robust for the same deep reason: their correctness never consults a propagation delay at all." },
  { kind: 'para', text: "One loose end remains before the lesson turns to its final craft. Everything a flip-flop does so far needs a clock. But a digital system must begin somewhere. On power-up, the flip-flops hold whatever the silicon happens to deliver. The **direct inputs** — preset and clear — are the override that reaches past the clock entirely. They are the next section's subject: the override census, the master-reset ritual that gives every state machine in this book its start state, and the reason a direct clear must reach both the master and the slave. After that, the conversion census — building any flip-flop out of any other — closes the lesson. And Computer Organization and Architecture will receive these devices as the state holders of the register-transfer machine." },
  { kind: 'terms', items: [
    { term: 'Characteristic table', def: "a flip-flop's forward law: the inputs and the present state $Q$ in, the next state $Q(t+1)$ out, one row per combination." },
    { term: 'Characteristic equation', def: "the same law as one Boolean expression — RS $Q(t+1) = S + R'Q$ with $SR = 0$; D $Q(t+1) = D$; JK $Q(t+1) = JQ' + K'Q$; T $Q(t+1) = T \\oplus Q$." },
    { term: 'JK refinement', def: "gating the RS skeleton with $S = JQ'$ and $R = KQ$ so the forbidden pair becomes the toggle instruction — the illegal pair removed, all 8 rows legal." },
    { term: 'Race-around condition', def: "level-triggered JK with $J = K = 1$ and CP high for longer than the loop delay: $Q$ complements once per propagation delay — the witness 1, 0, 1, 0, 1 — and the final value depends on how long CP stayed high." },
    { term: 'Master-slave flip-flop', def: "two cascaded flip-flops, the slave clock-inverted: the master samples at the positive edge, the slave publishes at the negative edge — one transition per pulse, and inputs may change at the same edge the output does." },
    { term: 'Setup and hold time', def: "the stretches before and after the triggering edge during which an edge-triggered input must stay steady, so the capture is reliable." },
    { term: 'Dynamic indicator', def: "the small triangle on a flip-flop’s clock input. It marks edge operation. With a bubble outside it, negative-edge triggering." },
  ] },
]

// ==================== seat 61 — part-dld61-c.ts ====================

// ---------------------------------------------------------------------------
// Seat 6.1 — part C (sections 5-7): direct inputs; the conversion craft; the
// close. CS RUN 29 swarm. Carries Illustration 2 (the SR→T derivation, table
// to wiring), the three part-C figures, quiz V-DLD61 and the lesson exercises.
// ---------------------------------------------------------------------------

export function dld61SrToTSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const warn = '#d97706'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const arr = (x: number, y: number, c: string) =>
    `<path d="M ${x - 8} ${y - 4} L ${x} ${y} L ${x - 8} ${y + 4} Z" fill="${c}"></path>`
  let s = ''
  s += `<svg viewBox="0 0 560 300" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="The SR to T conversion wiring: the T input and the flip-flop's own Q and Q-complement outputs feed two AND gates, whose outputs S equals T times Q-complement and R equals T times Q drive the S and R inputs of the SR flip-flop box.">`
  // panel title
  s += `<text x="282" y="84" text-anchor="middle" font-size="10.5" fill="${muted}" ${halo}>conversion logic</text>`
  // ---- T input: enters gate 2 upper (y=208), branch rises to gate 1 lower (y=134)
  s += `<text x="10" y="212" font-size="12" fill="${ink}" ${halo}>T</text>`
  s += `<path d="M 24 208 H 244" fill="none" stroke="${accent}" stroke-width="1.8"></path>`
  s += `<path d="M 120 208 V 134 H 244" fill="none" stroke="${accent}" stroke-width="1.8"></path>`
  s += `<circle cx="120" cy="208" r="2.6" fill="${accent}"></circle>`
  s += arr(252, 208, accent)
  s += arr(252, 134, accent)
  // ---- gate 1: S = TQ'
  s += `<path d="M 252 106 H 284 A 20 20 0 0 1 284 146 H 252 Z" fill="${accent2}" fill-opacity="0.06" stroke="${accent2}" stroke-width="1.6"></path>`
  s += `<text x="278" y="98" text-anchor="middle" font-size="11.5" font-weight="bold" fill="${warn}" ${halo}>S = TQ′</text>`
  s += `<path d="M 304 126 H 374" fill="none" stroke="${warn}" stroke-width="1.8"></path>`
  s += arr(382, 126, warn)
  // ---- gate 2: R = TQ
  s += `<path d="M 252 196 H 284 A 20 20 0 0 1 284 236 H 252 Z" fill="${accent2}" fill-opacity="0.06" stroke="${accent2}" stroke-width="1.6"></path>`
  s += `<text x="278" y="188" text-anchor="middle" font-size="11.5" font-weight="bold" fill="${warn}" ${halo}>R = TQ</text>`
  s += `<path d="M 304 216 H 340 V 186 H 374" fill="none" stroke="${warn}" stroke-width="1.8"></path>`
  s += arr(382, 186, warn)
  // ---- the SR flip-flop box
  s += `<rect x="382" y="90" width="128" height="120" rx="8" fill="none" stroke="${ink}" stroke-width="1.8"></rect>`
  s += `<text x="446" y="108" text-anchor="middle" font-size="13" font-weight="bold" fill="${ink}" ${halo}>SR</text>`
  s += `<path d="M 330 156 H 380" fill="none" stroke="${muted}" stroke-width="1.4"></path>`
  s += `<path d="M 382 150 L 394 156 L 382 162 Z" fill="none" stroke="${ink}" stroke-width="1.4"></path>`
  s += `<text x="334" y="148" font-size="10.5" fill="${muted}" ${halo}>CP</text>`
  s += `<text x="350" y="119" font-size="10.5" fill="${ink}" ${halo}>S</text>`
  s += `<text x="352" y="179" font-size="10.5" fill="${ink}" ${halo}>R</text>`
  // ---- Q' output (top right), wraps the top rail back to gate 1 upper (y=118)
  s += `<path d="M 510 116 H 528" fill="none" stroke="${success}" stroke-width="1.8"></path>`
  s += arr(536, 116, success)
  s += `<text x="522" y="104" text-anchor="middle" font-size="12" font-weight="bold" fill="${success}" ${halo}>Q′</text>`
  s += `<circle cx="518" cy="116" r="2.6" fill="${success}"></circle>`
  s += `<path d="M 518 116 V 52 H 100 V 118 H 244" fill="none" stroke="${success}" stroke-width="1.6"></path>`
  s += arr(252, 118, success)
  // ---- Q output (bottom right), wraps the bottom rail to gate 2 lower (y=224)
  s += `<path d="M 510 194 H 528" fill="none" stroke="${accent2}" stroke-width="1.8"></path>`
  s += arr(536, 194, accent2)
  s += `<text x="522" y="182" text-anchor="middle" font-size="12" font-weight="bold" fill="${accent2}" ${halo}>Q</text>`
  s += `<circle cx="518" cy="194" r="2.6" fill="${accent2}"></circle>`
  s += `<path d="M 518 194 V 272 H 150 V 224 H 244" fill="none" stroke="${accent2}" stroke-width="1.6"></path>`
  s += arr(252, 224, accent2)
  s += `</svg>`
  return s
}

export function dld61RaceZoomSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const danger = '#dc2626'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const xs = [110, 178, 246, 314, 382, 450]
  const dm = [144, 212, 280, 348, 416]
  const dn = ['Δ1', 'Δ2', 'Δ3', 'Δ4', 'Δ5']
  let s = ''
  s += `<svg viewBox="0 0 580 246" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="The race-around zoom: CP rises and stays high while a level-triggered JK flip-flop with J = K = 1 races — Q complements once per propagation delay, reading 1, 0, 1, 0, 1 across deltas one to five, then holds once CP falls.">`
  s += `<text x="40" y="24" font-size="11" fill="${muted}" ${halo}>level-triggered JK · J = K = 1</text>`
  // the race window band: CP high from x=110 to x=470
  s += `<rect x="110" y="34" width="360" height="134" fill="${danger}" fill-opacity="0.04"></rect>`
  for (const x of xs) {
    s += `<line x1="${x}" y1="34" x2="${x}" y2="168" stroke="${muted}" stroke-width="1" stroke-dasharray="3 4"></line>`
  }
  // CP wave: low, high 110..470, low
  s += `<path d="M 40 64 H 110 V 40 H 470 V 64 H 540" fill="none" stroke="${muted}" stroke-width="1.6"></path>`
  s += `<text x="12" y="56" font-size="12" fill="${ink}" ${halo}>CP</text>`
  s += `<text x="478" y="58" font-size="10.5" fill="${muted}" ${halo}>CP falls</text>`
  // delta labels between the guides
  for (let i = 0; i < 5; i++) {
    s += `<text x="${dm[i]}" y="78" text-anchor="middle" font-size="10.5" fill="${muted}" ${halo}>${dn[i]}</text>`
  }
  // Q wave: 0 until 178, then 1,0,1,0,1 at each delta
  s += `<path d="M 40 150 H 178 V 126 H 246 V 150 H 314 V 126 H 382 V 150 H 450 V 126 H 540" fill="none" stroke="${accent}" stroke-width="1.8"></path>`
  s += `<text x="12" y="144" font-size="12" fill="${ink}" ${halo}>Q</text>`
  s += `<text x="74" y="166" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>0</text>`
  s += `<text x="212" y="118" text-anchor="middle" font-size="11" font-weight="bold" fill="${accent}" ${halo}>1</text>`
  s += `<text x="280" y="166" text-anchor="middle" font-size="11" font-weight="bold" fill="${accent}" ${halo}>0</text>`
  s += `<text x="348" y="118" text-anchor="middle" font-size="11" font-weight="bold" fill="${accent}" ${halo}>1</text>`
  s += `<text x="416" y="166" text-anchor="middle" font-size="11" font-weight="bold" fill="${accent}" ${halo}>0</text>`
  s += `<text x="495" y="118" text-anchor="middle" font-size="11" font-weight="bold" fill="${accent}" ${halo}>1</text>`
  s += `<text x="290" y="184" text-anchor="middle" font-size="10.5" fill="${danger}" ${halo}>the race window — Q complements once per propagation delay</text>`
  s += `<text x="290" y="212" text-anchor="middle" font-size="12" font-weight="bold" fill="${ink}" ${halo}>Q after Δ1…Δ5 = 1, 0, 1, 0, 1 — the pinned witness</text>`
  s += `<text x="290" y="230" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>the final value depends only on how long CP stayed high</text>`
  s += `</svg>`
  return s
}

export function dld61DirectInputsSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const warn = '#d97706'
  const danger = '#dc2626'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const combos = [
    ['0', '0', '0'],
    ['0', '0', '1'],
    ['0', '1', '0'],
    ['0', '1', '1'],
    ['1', '0', '0'],
    ['1', '0', '1'],
    ['1', '1', '0'],
    ['1', '1', '1'],
  ]
  let s = ''
  s += `<svg viewBox="0 0 580 326" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="Left: a master-slave JK flip-flop box with J, CP and K inputs, Q and Q-complement outputs, and dashed direct preset and clear rails entering from above and below. Right: the override census table — with clear = 0, all eight J, K, CP rows force Q to 0.">`
  // ---- left panel: the JK box with its direct pins
  s += `<rect x="52" y="92" width="180" height="160" rx="8" fill="none" stroke="${ink}" stroke-width="1.8"></rect>`
  s += `<text x="142" y="112" text-anchor="middle" font-size="13" font-weight="bold" fill="${ink}" ${halo}>JK</text>`
  s += `<text x="142" y="126" text-anchor="middle" font-size="9.5" fill="${muted}" ${halo}>master-slave</text>`
  // clocked inputs: J, CP (dynamic wedge), K
  s += `<text x="8" y="144" font-size="12" fill="${ink}" ${halo}>J</text>`
  s += `<path d="M 24 140 H 52" fill="none" stroke="${ink}" stroke-width="1.6"></path>`
  s += `<path d="M 52 136 L 62 140 L 52 144 Z" fill="${ink}"></path>`
  s += `<text x="8" y="175" font-size="12" fill="${ink}" ${halo}>CP</text>`
  s += `<path d="M 26 171 H 52" fill="none" stroke="${ink}" stroke-width="1.6"></path>`
  s += `<path d="M 52 165 L 64 171 L 52 177 Z" fill="none" stroke="${ink}" stroke-width="1.4"></path>`
  s += `<text x="8" y="206" font-size="12" fill="${ink}" ${halo}>K</text>`
  s += `<path d="M 24 202 H 52" fill="none" stroke="${ink}" stroke-width="1.6"></path>`
  s += `<path d="M 52 198 L 62 202 L 52 206 Z" fill="${ink}"></path>`
  // outputs
  s += `<path d="M 232 140 H 256" fill="none" stroke="${ink}" stroke-width="1.6"></path>`
  s += `<path d="M 256 136 L 264 140 L 256 144 Z" fill="${ink}"></path>`
  s += `<text x="268" y="144" font-size="12" fill="${ink}" ${halo}>Q</text>`
  s += `<path d="M 232 202 H 256" fill="none" stroke="${ink}" stroke-width="1.6"></path>`
  s += `<path d="M 256 198 L 264 202 L 256 206 Z" fill="${ink}"></path>`
  s += `<text x="268" y="206" font-size="12" fill="${ink}" ${halo}>Q′</text>`
  // direct pins, dashed: they act without the clock
  s += `<text x="105" y="46" text-anchor="middle" font-size="12" font-weight="bold" fill="${warn}" ${halo}>PRE′</text>`
  s += `<path d="M 105 52 V 92" fill="none" stroke="${warn}" stroke-width="1.6" stroke-dasharray="5 4"></path>`
  s += `<path d="M 100 92 L 105 102 L 110 92 Z" fill="${warn}"></path>`
  s += `<path d="M 105 292 V 252" fill="none" stroke="${warn}" stroke-width="1.6" stroke-dasharray="5 4"></path>`
  s += `<path d="M 100 252 L 105 242 L 110 252 Z" fill="${warn}"></path>`
  s += `<text x="105" y="304" text-anchor="middle" font-size="12" font-weight="bold" fill="${warn}" ${halo}>CLR′</text>`
  // ---- right panel: the override census
  s += `<text x="426" y="56" text-anchor="middle" font-size="12.5" font-weight="bold" fill="${ink}" ${halo}>clear = 0 — the override census</text>`
  s += `<text x="426" y="72" text-anchor="middle" font-size="10.5" fill="${muted}" ${halo}>all eight (J, K, CP) combinations</text>`
  s += `<text x="340" y="92" text-anchor="middle" font-size="11.5" font-weight="bold" fill="${ink}" ${halo}>J</text>`
  s += `<text x="386" y="92" text-anchor="middle" font-size="11.5" font-weight="bold" fill="${ink}" ${halo}>K</text>`
  s += `<text x="436" y="92" text-anchor="middle" font-size="11.5" font-weight="bold" fill="${ink}" ${halo}>CP</text>`
  s += `<text x="512" y="92" text-anchor="middle" font-size="11.5" font-weight="bold" fill="${ink}" ${halo}>Q</text>`
  s += `<line x1="300" y1="100" x2="548" y2="100" stroke="${muted}" stroke-width="1"></line>`
  for (let i = 0; i < 8; i++) {
    const y = 120 + 22 * i
    if (i % 2 === 1) {
      s += `<rect x="300" y="${y - 14}" width="248" height="20" fill="${ink}" fill-opacity="0.03"></rect>`
    }
    s += `<text x="340" y="${y}" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${combos[i][0]}</text>`
    s += `<text x="386" y="${y}" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${combos[i][1]}</text>`
    s += `<text x="436" y="${y}" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${combos[i][2]}</text>`
    s += `<rect x="488" y="${y - 14}" width="48" height="20" rx="4" fill="${danger}" fill-opacity="0.08" stroke="${danger}" stroke-width="1.2"></rect>`
    s += `<text x="512" y="${y}" text-anchor="middle" font-size="12.5" font-weight="bold" fill="${danger}" ${halo}>0</text>`
  }
  s += `<text x="426" y="298" text-anchor="middle" font-size="10.5" fill="${muted}" ${halo}>preset = 0 forces Q = 1 on the same 8 rows</text>`
  s += `</svg>`
  return s
}

export const blocks61c: Block[] = [
  // ---------------------------------------------------------------- section 5
  { kind: 'heading', text: 'Direct inputs: asynchronous preset and clear' },
  { kind: 'para', text: 'Everything the clocked inputs promise is conditional. $J$, $K$ and CP decide the next state — but only at an edge, and only inside the clocked discipline. That leaves the flip-flop helpless at the moment that matters most: power-up. When supply first reaches a register, every cell wakes in an arbitrary state, 0 or 1, decided by noise and stray physics. A machine started in an unknown state cannot be trusted to do anything at all. The clocked inputs cannot repair this in one stroke either. They act one edge at a time. Until the present state is known, not even the effect of the next edge can be predicted. What the register needs is a way to FORCE the state — immediately, with the clock neither asked nor needed. That is the job of the direct inputs: asynchronous preset and asynchronous clear. Two extra pins that reach inside the cell and clamp it. Think of them as the cell’s own big red switch.' },
  { kind: 'para', text: 'The word asynchronous is doing precise work here. The direct pins act whether CP is 0 or 1, mid-pulse or between pulses, before the first pulse has ever arrived. On typical packages both pins are active-low. Preset = 0 forces the cell to 1. Clear = 0 forces it to 0. Their idle value 1 quietly means "do nothing". The engine ran the honest audit for us. Holding clear = 0, it walked a JK flip-flop through all eight $(J, K, CP)$ combinations — both clock levels crossed with all four data pairs. Q read 0 every single time. Eight for eight. No exceptions. The clocked inputs were not merely outvoted. They were fully overridden, as if the cell had been lifted out of its circuit. The mirror census holds at the other pin. Preset = 0 forces Q = 1 on the same eight combinations.' },
  { kind: 'table', caption: 'The direct-input override census (engine-verified)', head: ['Direct input', 'J, K, CP', 'Q'], rows: [
    ['clear = 0', 'all 8 combinations', '0 — forced; the clock is fully overridden'],
    ['preset = 0', 'all 8 combinations', '1 — forced; the clock is fully overridden'],
    ['clear = preset = 0', 'any combination', 'invalid — set and clear fighting; never wire this'],
  ] },
  { kind: 'figure', caption: 'A master-slave JK with its direct pins. The preset rail enters from above, the clear rail from below — drawn dashed because they act with no clock pulse required. Right, the override census: with clear = 0, all eight (J, K, CP) rows force Q = 0. The preset mirror forces Q = 1 on the same eight.', svg: dld61DirectInputsSvg() },
  { kind: 'para', text: 'This override is the foundation of the master-reset ritual. A sequential machine is only as good as its promise that the register starts in a known state. The ritual delivers that promise in one move. After power-up, hold clear = 0 for as long as one pulse period. The clock may be running or stalled — it makes no difference. Then release. That is the whole ritual. Every flip-flop in the register now reads 0. The machine sits in its reset state — the all-zero code that our detectors and counters of 6.2 through 6.4 start from. Notice the quiet convention this buys. State 0 is almost always the reset state, because reset is free. One shared rail, held low once, zeroes the whole register. It is the storage-register idea of section 1.6, grown a forcing pin. And when 6.3 spends the rows of an unreachable state as synthesis don\'t-cares, the licence always carries the same small print — "provided a reset is guaranteed". This pin is the guarantee being named.' },
  { kind: 'para', text: 'Why must the direct clear reach BOTH stages of a master-slave pair? Follow the output. While CP is high, the slave drives Q and the master is free to change. A clear that clamped only the master would leave the slave broadcasting the stale bit until the next negative edge — up to one full pulse of wrong output after the "reset". A clear wired only to the slave fails in mirror image. The un-clamped master keeps the old bit and re-infects the slave at the very next negative edge. The "reset" would last half a pulse. The cure is structural. Inside the package, the direct rails clamp master and slave together. So the forced state is the state on the pins at every instant of the override. The same argument governs the preset rail and the internal stages of an edge-triggered cell. That is why datasheets draw preset and clear entering the box itself, not the clocked logic around it.' },
  { kind: 'terms', items: [
    { term: 'Direct inputs', def: 'the asynchronous preset and clear pins of a flip-flop: extra inputs that force the cell to 1 or 0 immediately, without a clock pulse and in override of every clocked input.' },
    { term: 'Override', def: 'the direct pins\' authority over the cell: with clear = 0, Q = 0 on all eight (J, K, CP) combinations — the clock and the data inputs are not consulted at all.' },
    { term: 'Master reset', def: 'the power-up ritual: assert clear (or preset) until every flip-flop sits at the chosen start state, then release into clocked operation from a known state.' },
  ] },
  { kind: 'callout', tone: 'warn', title: 'Never assert both direct inputs', text: 'Preset and clear at 0 together is the forbidden pair reborn at pin level. One rail commands a set. The other commands a reset. The internal latch does what the basic SR latch of section 2 always did under S = R = 1 — it lands on an invalid output pair. And releasing the two lows together is a race whose winner is gate physics, not your design. Each rail alone is a guaranteed override. The two together are guaranteed nothing. Wire the controller so the two lows can never coincide. And prefer a reset strategy that uses exactly one of them.' },
  // ---------------------------------------------------------------- section 6
  { kind: 'heading', text: 'The conversion craft: one flip-flop dressed as another' },
  { kind: 'para', text: 'Now the exam repeat — and, quietly, the deepest idea of the lesson. You designed around T flip-flops and opened the parts cabinet to find a shelf of D flip-flops. Or the question says "realise a JK using an SR flip-flop" and offers four wirings. The saving observation is that the family is ONE family. Every member\'s next state is a function of its inputs and the present Q. So any member can impersonate any other — provided a little conversion logic computes, from the required inputs and Q, the excitation the given cell actually wants to see. Building that logic is flip-flop conversion. Tiny logic, big costume. The ritual is short enough to memorise and general enough to scale. Run it on one cell here. In 6.3 and 6.4, the same loop — required behaviour, excitation, maps, wiring — grows up into the excitation-table method for whole registers.' },
  { kind: 'algorithm', title: 'The conversion ritual — from the given cell to the required cell', lines: [
    { code: 'write the required cell\'s truth table: (inputs, Q) → Q(t+1)', note: 'the law you must deliver — for a T, the four rows of Q(t+1) = T ⊕ Q' },
    { code: 'append the given cell\'s excitation column, row by row', note: 'read the given cell\'s characteristic table backwards: what inputs force each Q → Q(t+1)?' },
    { code: 'map each given input against (required inputs, Q) and read the minimal cover', note: 'chapter 3\'s maps; X-cells are free, as always' },
    { code: 'wire the functions; clock both cells from the same rail', note: 'one clock — the conversion must not add timing of its own' },
  ], note: 'Four steps, one page, every route in the census.' },
  { kind: 'callout', tone: 'definition', title: 'Excitation table — the reverse gear', text: 'A characteristic table reads forward: given the inputs and Q, what is Q(t+1)? An **excitation table** reads BACKWARD: given the transition Q → Q(t+1) you want, what must the inputs be? The SR pair asks 0, X for 0 → 0 (a hold needs no reset), 1, 0 for 0 → 1, 0, 1 for 1 → 0, and X, 0 for 1 → 1. The JK is looser still — every row can be bought with one input free: set is 1, X; clear is X, 1; hold is 0, X from 0 or X, 0 from 1; and the toggle rows can also ride J = K = 1. D answers in one line, D = Q(t+1), whatever the transition. T answers a single question — T = 1 exactly when the bit must change. That X-wealth ranking (JK richest, D and T poorest) will price every route below. In five-year-old words: the characteristic table answers "what will happen?", the excitation table answers "what must I press to make it happen?" — the same list, walked from the other end.' },
  { kind: 'table', caption: 'The excitation tables of the four clocked cells', head: ['Transition', 'SR needs', 'JK needs', 'D needs', 'T needs'], rows: [
    ['$0 \\to 0$', '0, X', '0, X', '0', '0'],
    ['$0 \\to 1$', '1, 0', '1, X', '1', '1'],
    ['$1 \\to 0$', '0, 1', 'X, 1', '0', '1'],
    ['$1 \\to 1$', 'X, 0', 'X, 0', '1', '0'],
  ] },
  { kind: 'para', text: 'Watch the ritual run once, end to end, on the route the exam loves best. Watch it also show the craft\'s two recurring moves in their natural habitat.' },
  { kind: 'example', title: 'Illustration 2. Dress an SR flip-flop as a T — the full ritual, table to wiring', steps: [
    'Take the required law: a T flip-flop toggles, $Q(t+1) = T \\oplus Q$, so the required truth table has four rows — $(T, Q) = (0, 0) \\to 0$, $(0, 1) \\to 1$, $(1, 0) \\to 1$, $(1, 1) \\to 0$.',
    'So, append the given cell\'s excitation column: $0 \\to 0$ needs $S = 0$ with R free; $1 \\to 1$ needs $R = 0$ with S free; $0 \\to 1$ needs $S = 1, R = 0$; $1 \\to 0$ needs $S = 0, R = 1$.',
    'Now, read the S column against $(T, Q)$: its forced 1 sits at $(1, 0)$ alone, and its one don\'t-care at $(0, 1)$ cannot buy anything cheaper — so $S = TQ\'$. The R column\'s forced 1 sits at $(1, 1)$ alone: $R = TQ$.',
    'Check the wiring on every row: with $T = 0$ both gates deliver 0 — a hold, whatever Q is; with $T = 1$ exactly one gate fires — $S = TQ\'$ when Q = 0 (a set), $R = TQ$ when Q = 1 (a reset) — a toggle, and only a toggle. The illegal pair is structurally dead: $S \\cdot R = TQ\' \\cdot TQ = 0$ on every row, X-cells included.',
    'Hence two AND gates turn the SR into a T — and the engine confirms the toggle law on all 4 of 4 rows.',
  ], answer: 'The conversion wiring is $S = TQ\'$ and $R = TQ$: two AND gates reading T and the cell\'s own outputs, delivering $Q(t+1) = T \\oplus Q$ on 4/4 rows.' },
  { kind: 'figure', caption: 'The SR → T conversion wiring. The T rail feeds both AND gates. The box\'s own $Q$ and $Q\'$ outputs feed back — $Q\'$ into the set gate, $Q$ into the reset gate — and the gate outputs land on $S$ and $R$. With $T = 0$ both gates are quiet (hold). With $T = 1$ exactly one fires: set when $Q = 0$, reset when $Q = 1$.', svg: dld61SrToTSvg() },
  { kind: 'para', text: 'That is one route. The engine has walked all eight, and the full census deserves to be seen in one glance before we derive it.' },
  { kind: 'table', caption: 'The full conversion census — all eight routes engine-verified', head: ['Route', 'Conversion wiring', 'Engine verdict'], rows: [
    ['SR → D', '$S = D$, $R = D\'$', 'D law, 4/4 rows'],
    ['SR → T', '$S = TQ\'$, $R = TQ$', 'T law, 4/4 rows'],
    ['SR → JK', '$S = JQ\'$, $R = KQ$', 'JK law, 8/8 rows'],
    ['JK → D', '$J = D$, $K = D\'$', 'D law, 4/4 rows'],
    ['JK → T', '$J = K = T$', 'T law, 4/4 rows'],
    ['D → T', '$D = T \\oplus Q$', 'T law, 4/4 rows'],
    ['D → JK', '$D = JQ\' + K\'Q$', 'JK law, 8/8 rows'],
    ['T → JK', '$T = JQ\' + KQ$', 'JK law, 8/8 rows'],
  ] },
  { kind: 'para', text: 'THE SR AS BASE — three routes. For SR → D the required law is $Q(t+1) = D$. The excitation column asks the SR for a set-or-hold whenever D = 1, and a reset-or-hold whenever D = 0. The maps collapse to $S = D$, $R = D\'$ — one inverter and a wire. Pause on what that wiring is. The D flip-flop of section 3 is exactly this conversion soldered permanent — the inverter pre-wired between the pins of an SR skeleton. For SR → T we have just walked the whole ritual in Illustration 2: $S = TQ\'$, $R = TQ$, two AND gates. For SR → JK the required table is the full eight-row JK law, and the maps read $S = JQ\'$, $R = KQ$. The set gate may fire only when the cell sits at 0 and J asks for 1. The reset gate may fire only when the cell sits at 1 and K asks for 0. The illegal pair dies structurally: $S \\cdot R = JQ\' \\cdot KQ = 0$. That is precisely the JK-refinement law of section 3. The refinement and this conversion route are one and the same wiring.' },
  { kind: 'para', text: 'THE JK AS BASE — two routes, and the cheapest conversions in the census. JK → D reads $J = D$, $K = D\'$. With D = 1, the pair 1, 0 forces the next state to 1 from either present state. With D = 0, the pair 0, 1 forces 0. One inverter — a mirror of the SR route. JK → T is the census bargain. The excitation for a toggle is simply $J = K = 1$, and for a hold $J = K = 0$. So the entire conversion is one wire: tie both pins to T and spend no gate at all. The X-wealth of the JK excitation table is paying that bill. And the reason deserves saying aloud. A base whose transitions can be bought with one input free is a base that converts cheaply. Every other route in the census pays at least one gate for the same costume.' },
  { kind: 'para', text: 'THE D AS BASE — the most obedient cell to feed, and the most expensive to costume. The D law is $Q(t+1) = D$. The cell merely loads. So the conversion\'s whole job is to COMPUTE the required next state and hand it to the D pin. For D → T the required next state is the toggle law itself, so $D = T \\oplus Q$ — one XOR gate, the "feed the XOR" route. With T = 0 it hands the cell $D = Q$, the perfect hold. With T = 1 it hands over $D = Q\'$, the perfect complement. For D → JK the required next state is the entire JK characteristic equation, $D = JQ\' + K\'Q$ — two inverters feeding an AND-OR network, the priciest wiring in the census. The pattern is the lesson. Cheap to feed, dear to dress. Converting INTO D is cheap, because D forgives — it never consults Q. Converting OUT of D costs gates, because the conversion must do the consulting on D\'s behalf.' },
  { kind: 'para', text: 'THE T AS BASE — one route, and it states the toggle\'s exact price. To dress a T as a JK, the T input must fire precisely when the JK would change the bit. A change is demanded when $J = 1$ with the cell at 0 (the set rows), and when $K = 1$ with the cell at 1 (the clear rows). So $T = JQ\' + KQ$. Check it around the corners. $J = 1, Q = 0$ gives T = 1, and the T cell toggles up to 1. $K = 1, Q = 1$ gives T = 1, and it toggles down to 0. $J = K = 1$ gives $T = Q\' + Q = 1$ — the JK\'s famous toggle, delivered honestly. $J = K = 0$ gives T = 0 — the hold. The engine confirms the JK law on 8/8 rows, at the price of two ANDs and an OR.' },
  { kind: 'para', text: 'Read the census as a whole and two ideas recur. The first is GATE BY Q: $S = JQ\'$, $R = KQ$, $T = JQ\' + KQ$, $D = JQ\' + K\'Q$. Four different routes, one move: consult the present state to decide which action the required inputs imply. This is feedback in miniature — the cell\'s own output reaching around into its own input logic. It is the seed of everything the rest of the chapter builds. 6.2 will trace exactly such wires backwards, to reconstruct a state table. 6.4 will design them forwards. The second idea is FEED THE XOR. Wherever the required behaviour is "complement the bit", the XOR appears. $D = T \\oplus Q$ is the conversion. The T law $Q(t+1) = T \\oplus Q$ is the same sentence spoken as a characteristic equation. Toggle means XOR. The family has been telling us so since section 3.' },
  { kind: 'callout', tone: 'insight', title: 'One family, eight doors', text: 'The eight routes are not eight tricks. They are one ritual run eight times — and the engine has walked them all, 8/8 routes green. Read as a whole, the census is an engineering menu. Convert out of the JK when you can, because its X-cells make the wiring vanish. Convert into the D when you can, because it merely loads. Expect the SR and the T to charge for what the JK gives free. When 6.4 later prices a whole counter in JK versus D, it finds the JK\'s don\'t-cares worth a three-literal win. That verdict is this census, scaled up from one bit to a register.' },
  { kind: 'formula', name: 'SR → T conversion', latex: "S = TQ',\\; R = TQ", note: 'two AND gates on an SR box deliver the toggle law on 4/4 rows' },
  { kind: 'formula', name: 'D → T conversion', latex: 'D = T \\oplus Q', note: 'one XOR gate: hold when T = 0, complement when T = 1' },
  // ---------------------------------------------------------------- section 7
  { kind: 'heading', text: 'The close: flip-flops are the atoms of state' },
  { kind: 'para', text: 'Look at what the lesson assembled, in order. Two cross-coupled gates held a bit by pure feedback. A clocked discipline made changing that bit a discrete, deliberate event. A family census — SR, D, JK, T — filled in one law apiece. The race-around was exposed and cured three ways, the master-slave timeline and the edge trigger among them. And the direct inputs reached past all of it at pin level. The product is small enough to hold in one hand and central enough to carry the chapter: one bit, reliably stored, reliably changed, reliably forced. The atom of state. One bit. Held safe, changed on purpose, forced when needed. Every machine from here on is these atoms in combination. The state of a sequential circuit IS the contents of its flip-flops — and nothing else.' },
  { kind: 'para', text: 'The road forward is short and steep. But you now hold the hardest part: the atom itself. Lesson 6.2 takes circuits built from flip-flops and reads them backwards to their state tables — the analysis craft, and our first real machines. 6.3 asks when two machines are the same machine, then re-codes them. 6.4 runs the design pipeline forwards onto counters. Chapter 7 assembles the atoms into banks. Registers are flip-flops on a shared clock rail. Counters are registers wired to walk their own codes. The memory unit grants chapter 5\'s "logic as memory" the one thing a read-only fabric never had — a write line. Beyond that, Computer Organization and Architecture builds the register-transfer machine on exactly these cells. Every one of those subjects opens by asking what the flip-flops hold. The exam asks first — which is the lens below.' },
  { kind: 'callout', tone: 'exam', title: 'The GATE lens', text: 'Flip-flop questions are among the fastest marks in the exam\'s Digital Logic section. Know cold: the characteristic equations ($Q(t+1) = S + R\'Q$ with $SR = 0$; $= D$; $= JQ\' + K\'Q$; $= T \\oplus Q$); the conversion census — one-question material, and the eight-route table above is the whole of it; the race-around (level JK, J = K = 1, CP held high: Q complements every propagation delta, witness 1, 0, 1, 0, 1) with the master-slave timeline 000 → 110 → 110 → 011 → 011; and the direct-input override — clear = 0 forces Q = 0 on all eight (J, K, CP) combinations. Excitation tables, with their X-cells, are the working tool behind both conversions and 6.4\'s counter design. One mark now, a method later.' },
  // ------------------------------------------------------------------- quiz
  { kind: 'heading', text: 'Check yourself' },
  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'A master-slave JK flip-flop is running when the direct clear is asserted: clear = 0. Look across all eight (J, K, CP) combinations. How many leave Q = 1?', options: [
      'All 8 — the clocked inputs still control the cell',
      'Exactly 4 — the rows where J dominates K',
      'None — clear = 0 forces Q = 0 on all eight; the clock and the data pins are fully overridden',
      'Only the row (J, K, CP) = (1, 1, 1), where the toggle would otherwise win',
      'It depends on the present state Q — the clear only works when Q = 1',
    ], answer: 2, explain: 'The engine census is unambiguous. With clear = 0 the cell read Q = 0 on all eight (J, K, CP) rows — both clock levels crossed with all four data pairs. So the answer is "none", option 2. Option 0 inverts the census: the clocked inputs are not weakened during an override. They are bypassed entirely. Option 1 imagines a vote among the data pins. An override holds no elections. Option 3 names the row a designer might fear most — the toggle. But even J = K = 1 with CP high is overridden, exactly as the census shows. Option 4 describes the clocked law\'s habit of depending on the present state. A direct clear FORCES the state, whatever it was. That is the whole point of the pin.' },
    { q: 'An SR flip-flop must be dressed as a T flip-flop. Which conversion wiring delivers the toggle law $Q(t+1) = T \\oplus Q$ on all four (T, Q) rows?', options: [
      '$S = TQ\'$ and $R = TQ$',
      '$S = TQ$ and $R = TQ\'$',
      '$S = T$ and $R = T\'$',
      '$S = Q\'$ and $R = Q$',
      '$S = T \\oplus Q$ and $R = T \\oplus Q\'$',
    ], answer: 0, explain: 'Run the ritual. The row $(T, Q) = (1, 0)$ needs a set, so S must be 1 exactly there — $S = TQ\'$. The row $(1, 1)$ needs a reset, so $R = TQ$. The hold rows keep both gates quiet. The engine confirms the toggle law on 4/4 rows — option 0. Option 1 swaps the gates: from $(1, 0)$ it drives $R = 1$. The cell stays at 0, and the toggle is killed. Option 2 ignores Q: with T = 1 it sets from either state — a data load of the constant 1, not a complement. And with T = 0 it clears, failing both hold rows. Option 3 ignores T entirely and toggles unconditionally every clock. Option 4 borrows the XOR of the D → T route and lands on the illegal pair $S = R = 1$ on the row $(1, 0)$. An SR cannot be fed both rails at once.' },
    { q: 'A level-triggered JK flip-flop holds J = K = 1 and starts from Q = 0. CP rises and stays high. What does Q read after 1, 2, 3, 4, 5 propagation deltas?', options: [
      '1, 1, 1, 1, 1 — it sets once and stays',
      '0, 0, 0, 0, 0 — nothing may change while CP is high',
      '1, 0, 1, 0, 1, and then it stops — five toggles exhaust the cell',
      '1, 0, 1, 0, 1 — and the final value depends only on how long CP stayed high',
      '0, 1, 0, 1, 0 — the first toggle waits for the second delta',
    ], answer: 3, explain: 'While CP is high the cell is transparent, and the JK law collapses to $Q(t+1) = Q\'$. Every propagation delta complements Q once. That gives 1, 0, 1, 0, 1 across deltas one to five — the pinned witness. So option 3 is right, and its moral is the race-around condition: the final value is a function of pulse width, not of inputs. Option 0 forgets the feedback: with J = K = 1 the cell keeps complementing and never settles. Option 1 inverts the level discipline. Holding is what happens when CP is LOW. High is precisely when the race runs. Option 2 invents an exhaustion — a sixth delta would deliver 0; only CP falling stops the race. Option 4 misplaces the first toggle: the first complement lands one delta after the edge, not two. Starting from 0, the first reading must be 1.' },
    { q: 'A master-slave JK pair idles at (CP, master Y, slave Q) = 000 with J = K = 1 held. CP now runs one full pulse — up, then down. Which timeline is the pinned witness?', options: [
      '000 → 011 → 011 → 110 → 110 — the slave moves first',
      '000 → 110 → 110 → 011 → 011 — the master samples at the positive edge, the slave copies at the negative edge',
      '000 → 111 → 111 → 111 — master and slave move together at the positive edge',
      '000 → 100 → 100 → 001 → 001 — the master holds its 0; only the slave ever toggles',
      '000 → 000 → 000 → 000 — nothing moves until CP returns low, and then both move',
    ], answer: 1, explain: 'At the positive edge, the master — the only stage enabled while CP is high — samples J = K = 1 and toggles Y to 1. The state reads 110 with the slave still at 0. At the negative edge, the slave copies Y into Q while the now-disabled master holds. That gives 011 and then 011 again — the pinned timeline, option 1, one output transition per pulse. Option 0 cannot happen: the slave is disabled while CP is high, so nothing it does can precede the master\'s sample. Option 2 breaks the construction itself — simultaneous movement is the level-triggered behaviour the pair exists to prevent. Option 3 gets the stages\' roles right but denies the master its toggle. With J = K = 1 the enabled master does change — 110, not 100 — and once disabled it holds its sample rather than returning to 0. Option 4 mistakes "the slave waits for CP low" for "everything waits". The master is exactly the stage that does not wait.' },
    { q: 'Which characteristic equation holds on all eight (J, K, Q) rows — the family law with no illegal row anywhere?', options: [
      '$Q(t+1) = S + R\'Q$ with $SR = 0$',
      '$Q(t+1) = JQ + K\'Q$',
      '$Q(t+1) = T \\oplus Q$',
      '$Q(t+1) = JQ\' + KQ$',
      '$Q(t+1) = JQ\' + K\'Q$',
    ], answer: 4, explain: 'The JK law is $Q(t+1) = JQ\' + K\'Q$, engine-verified on 8/8 rows with no constraint and no illegal pair — option 4. Option 0 is the RS law, another family\'s equation. It drags the constraint $SR = 0$ behind it — exactly the illegal pair the JK was built to remove. Option 1 mis-gates the feedback: at $J = K = 1$ it evaluates to $Q$, a hold — a device that never toggles. Option 2 is the T law, true of the one-input cell, not of the JK\'s eight rows. Option 3 is the T → JK conversion wiring, $T = JQ\' + KQ$ — the function you would feed a T cell to impersonate a JK, not the JK\'s own law. As a characteristic equation it would force the cell to 1 whenever $J = K = 1$.' },
  ] },
  // -------------------------------------------------------------- exercises
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'A master-slave JK flip-flop with direct preset and clear pins powers up in an unknown state. The designer asserts clear = 0. Then (J, K, CP) walks through all eight combinations. Then the clear is released, and one clock pulse arrives with J = K = 0. (a) What does Q read during the override, on each of the eight rows? (b) What is Q after the release pulse? (c) Why must the package\'s clear rail reach the slave, not just the master?', solution: [
        'Take the override law first. With clear = 0, the direct rail wins before the clocked inputs are even consulted. The pinned census forced Q = 0 on all eight (J, K, CP) combinations — both clock levels crossed with all four data pairs.',
        'So, during the override the answer is the same eight times over: Q = 0. Whether CP sits at 0 or at 1, whatever J and K hold — the clock and the data pins are fully overridden, not merely outvoted.',
        'Now, the release: clear returns to 1, and the cell re-enters clocked operation from the known state Q = 0. The pulse arrives with J = K = 0. The JK law gives $Q(t+1) = JQ\' + K\'Q = 0 + 1 \\cdot Q = Q$. Q is 0 here, so it is a hold — Q stays 0. That is precisely what the master-reset ritual banks on.',
        'Check the master-slave half. During the override, the slave is the stage driving Q. A clear wired only to the master would leave the slave broadcasting the stale bit until the next negative edge — up to one full pulse of wrong output after the "reset". And an un-cleared master would re-infect the slave at the next edge just as fast.',
        'Hence (a) Q = 0 on all eight rows, (b) Q = 0 still — the hold preserves the reset state — and (c) both stages must be clamped together, or the forced state is not the state on the pins.',
      ], answer: '(a) Q = 0 on all 8 combinations; (b) Q = 0 — a hold from the reset state; (c) the slave drives Q and the master re-arms it, so a one-stage clear leaks a stale bit for up to a full pulse.', figures: [
        { caption: 'The direct-input panel: the dashed preset and clear rails act with no clock required, and the override census shows clear = 0 forcing Q = 0 on all eight (J, K, CP) rows.', svg: dld61DirectInputsSvg() },
      ] },
      { q: 'A level-triggered JK flip-flop holds J = K = 1 and starts from Q = 0. CP rises and stays high. (a) List Q after each of the first five propagation deltas. (b) What would Q have been had CP fallen after exactly four deltas? (c) What does the comparison prove about level triggering, and what are the three cures?', solution: [
        'Take the mechanism: while CP is high the cell is transparent to J = K = 1, and the JK law collapses to $Q(t+1) = JQ\' + K\'Q = Q\'$ — every propagation delta complements Q once.',
        'So, count the deltas from Q = 0: delta 1 gives Q = 1, delta 2 gives 0, delta 3 gives 1, delta 4 gives 0, delta 5 gives 1 — the pinned witness 1, 0, 1, 0, 1.',
        'Now, cut the pulse early: had CP fallen after exactly four deltas, the toggling would stop at Q = 0 — same circuit, same inputs, a different final state.',
        'Check the moral: the final value is not a function of the inputs at all; it is a function of HOW LONG CP stayed high — pulse width and gate delays decide the outcome. That is the race-around condition.',
        'Hence (a) 1, 0, 1, 0, 1; (b) 0; and (c) level triggering cannot host a toggling cell until it is cured — by pulse-width discipline, by the master-slave construction, or by edge-triggering.',
      ], answer: '(a) 1, 0, 1, 0, 1; (b) 0; (c) the final value depends only on how long CP stayed high — cured by pulse-width discipline, master-slave, or edge-triggering.', figures: [
        { caption: 'The race-around witness: CP high across five propagation deltas, Q complementing once per delta — 1, 0, 1, 0, 1 — then holding once CP falls.', svg: dld61RaceZoomSvg() },
      ] },
    ] },
    { level: 'L2', questions: [
      { q: 'Dress an SR flip-flop as a D flip-flop using the four-step ritual — table, excitation column, maps, wiring. Check the row (D, Q) = (1, 0) explicitly, then name the familiar device the finished wiring turns out to be.', solution: [
        'Take the required law: the D cell must deliver $Q(t+1) = D$ — next state 1 on the rows $(D, Q) = (1, 0)$ and $(1, 1)$, next state 0 on $(0, 0)$ and $(0, 1)$.',
        'So, read the SR excitation column row by row: $0 \\to 0$ needs $S = 0$ with R free; $1 \\to 1$ needs $R = 0$ with S free; $0 \\to 1$ needs $S = 1, R = 0$; $1 \\to 0$ needs $S = 0, R = 1$.',
        'Now, the maps. The S column is 1 at $(1, 0)$ and free at $(1, 1)$ — the whole D = 1 column of the two-variable map. The cheapest cover reads $S = D$. The R column is 1 at $(0, 1)$ and free at $(0, 0)$ — the D = 0 column. It reads $R = D\'$.',
        'Check the row $(D, Q) = (1, 0)$. The wiring drives $S = 1, R = 0$ — a clean set. So Q goes to 1 = D, as the law demands. The engine confirms the D law on 4/4 rows.',
        'Hence $S = D$, $R = D\'$ — one inverter and a wire — and the finished wiring IS the D flip-flop of section 3: that cell is this conversion, frozen into silicon with the inverter pre-wired between the pins.',
      ], answer: '$S = D$, $R = D\'$ — the SR box with one inverter pre-wired, which is exactly what a D flip-flop is.' },
      { q: 'The toggle routes, both directions. (a) Dress a JK flip-flop as a T. (b) Dress a T flip-flop as a JK. Derive both wirings with the ritual, price each, and explain the asymmetry in the bills.', solution: [
        'Take (a) first: the T law $Q(t+1) = T \\oplus Q$ demands a hold on the T = 0 rows ($0 \\to 0$ and $1 \\to 1$) and a change on the T = 1 rows ($0 \\to 1$ and $1 \\to 0$).',
        'So, consult the JK excitation table: a hold is bought with $J = K = 0$ and a change with $J = K = 1$ — the toggle row the JK owns by right — and the maps collapse to a single wire, $J = K = T$. Cost: zero gates; engine verdict, the T law on 4/4 rows.',
        'Now, (b). The JK\'s eight rows demand a change exactly when $J = 1$ with the cell at 0 (the set rows), or $K = 1$ with the cell at 1 (the clear rows). The T input is 1 precisely on the change rows, so it reads $T = JQ\' + KQ$.',
        'Check the corners of (b): $J = K = 1$ gives $T = Q\' + Q = 1$, the toggle; $J = K = 0$ gives T = 0, the hold; $J = 1, Q = 0$ sets; $K = 1, Q = 1$ clears — the JK law on 8/8 rows, engine-verified, at the price of two ANDs and an OR.',
        'Hence (a) is one wire and (b) is a gate network, and the asymmetry is the excitation wealth of the bases: the JK\'s X-cells make it cheap to costume into others, while the T\'s forced table — a 1 on every change row, no freedom anywhere — makes it expensive to costume into the JK\'s full eight-row law.',
      ], answer: '(a) $J = K = T$ — one wire, no gates; (b) $T = JQ\' + KQ$ — two ANDs and an OR; the JK\'s X-cells pay the first bill, the T\'s forced table sets the second.' },
    ] },
    { level: 'L3', questions: [
      { q: 'The D flip-flop as base. (a) Dress a D as a T. (b) Dress a D as a JK. Derive both wirings, check each on its toggle corner, and account for the difference in price.', solution: [
        'Take the D law seriously: the cell merely loads, $Q(t+1) = D$, so the conversion\'s entire job is to compute the required next state and hand it to the D pin.',
        'So, for (a) the required next state is the T law\'s $Q(t+1) = T \\oplus Q$. Handing it over gives $D = T \\oplus Q$ directly — one XOR gate. Check the toggle corner. $T = 1, Q = 1$ gives $D = 0$: the cell clears — a complement. And $T = 0$ gives $D = Q$, the perfect hold.',
        'Now, (b): the required next state is the JK characteristic equation itself, so $D = JQ\' + K\'Q$ — two inverters ($Q\'$ and $K\'$) feeding an AND-OR network, the priciest wiring in the census.',
        'Check the toggle corner of (b): $J = K = 1$ gives $D = 1 \\cdot Q\' + 0 \\cdot Q = Q\'$ — the cell loads the complement and the bit toggles; the engine confirms the JK law on 8/8 rows (and 4/4 for part (a)).',
        'Hence (a) costs one XOR and (b) costs an AND-OR network plus two inverters: D never consults Q, so any required behaviour that reads Q — toggle, JK gating — must be built for it gate by gate. That is the "feed the XOR" and "gate by Q" ideas with their price tags attached.',
      ], answer: '(a) $D = T \\oplus Q$ — one XOR gate; (b) $D = JQ\' + K\'Q$ — an AND-OR network with two inverters; D forgives nothing that reads Q.' },
      { q: 'The wiring panel below claims the SR → T conversion is $S = TQ\'$ and $R = TQ$. (a) Verify all four (T, Q) rows against the toggle law. (b) Show the illegal pair S = R = 1 is structurally impossible in this wiring. (c) Count the conversion cost, assuming the package exposes Q and its complement as native outputs.', solution: [
        'Take the wiring from the panel. The T rail feeds both AND gates. The set gate also reads the cell\'s complement output; the reset gate reads the cell\'s Q. So $S = TQ\'$ and $R = TQ$ reach the box.',
        'So, walk the T = 0 rows. $(0, 0)$ gives $S = 0, R = 0$ — a hold, next state 0 as the law demands. $(0, 1)$ gives the same quiet pair — a hold, next state 1. Both rows agree with $Q(t+1) = T \\oplus Q$.',
        'Now, the T = 1 rows. $(1, 0)$ gives $S = 1, R = 0$ — a set, next state 1 as required. $(1, 1)$ gives $S = 0, R = 1$ — a reset, next state 0 as required. The toggle law holds on 4/4 rows — the engine\'s verdict exactly.',
        'Check the illegal pair: $S \\cdot R = (TQ\') \\cdot (TQ) = T^2(Q\'Q) = 0$ on every row. The forbidden combination cannot be wired into existence. No X-cells are even needed to dodge it.',
        'Hence (a) verified on all four rows, (b) $S \\cdot R = 0$ identically — the gating by Q kills the illegal pair by construction — and (c) two 2-input AND gates and nothing else: the native complement output makes the inverter free.',
      ], answer: 'All four rows deliver $Q(t+1) = T \\oplus Q$; $S \\cdot R = 0$ identically; the cost is two AND gates and zero inverters.', figures: [
        { caption: 'The SR → T wiring under audit: T feeds both AND gates, the box\'s $Q$ and $Q\'$ outputs feed back, and the gate outputs land on S and R — two AND gates, zero inverters.', svg: dld61SrToTSvg() },
      ] },
    ] },
  ] },
]

// ---------------------------------------------------------------------------
// Lesson 6.1 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson61: Lesson = {
  id: 'dld-flip-flops-triggering',
  number: '6.1',
  title: 'Flip-Flops and Their Triggering',
  concepts: ['the memoryless ceiling: why combinational machines cannot remember', 'the sequential block diagram: combinational circuit plus memory elements plus the feedback path', 'the SR latch from cross-coupled NOR and NAND gates and its forbidden pair', 'the clocked family census: RS, D, JK and T characteristic tables and equations', 'the race-around condition and its three cures: pulse-width discipline, master-slave, edge triggering', 'direct asynchronous preset and clear: the master-reset ritual', 'the 8-route flip-flop conversion census: gate by Q or feed the XOR'],
  objectives: ['state the sequential block diagram, and define state, synchronous and asynchronous', 'derive the SR latch census on all 4 input pairs, and explain the forbidden pair and the release race', 'derive all four characteristic equations from their tables (RS S+R′Q with SR=0, JK JQ′+K′Q on 8 rows, D, T XOR)', 'explain the race-around condition, and how master-slave and edge-triggered constructions each kill it', 'use direct inputs to force an initial state on all 8 (J,K,CP) combinations', 'derive all 8 conversion wirings between the SR, JK, D and T families'],
  prerequisites: ['dld-gate-census-ic-families', 'dld-nand-nor-implementation', 'dld-rom-pla-logic-as-memory'],
  sources: ['cs-dld-mano-ch6', 'cs-dld-nptel-seq'],
  blocks: [...blocks61a, ...blocks61b, ...blocks61c],
}

// ==================== seat 62 — part-dld62-a.ts ====================

// ---------------------------------------------------------------------------
// Seat 6.2 — part A (sections 1-3): analysis run backwards; the double-1
// detector flagship; the state diagram. CS RUN 29 swarm.
// ---------------------------------------------------------------------------

export function dld62DetectorSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 480 330" role="img" aria-label="The double-1 detector: an AND gate computing x times B feeds both the D input of flip-flop A and the external output y; the D input of flip-flop B is wired directly to x">`
  // the shared AND gate (the one gate, two jobs)
  s += `<rect x="96" y="118" width="86" height="54" rx="8" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.6"></rect>`
  s += `<text x="139" y="141" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>AND</text>`
  s += `<text x="139" y="160" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>xB</text>`
  // input x rail
  s += `<line x1="18" y1="76" x2="60" y2="76" stroke="${ink}" stroke-width="1.6"></line>`
  s += `<text x="20" y="66" font-size="13" fill="${ink}" ${halo}>x</text>`
  s += `<circle cx="60" cy="76" r="3" fill="${ink}"></circle>`
  s += `<line x1="60" y1="76" x2="60" y2="130" stroke="${ink}" stroke-width="1.4"></line>`
  s += `<line x1="60" y1="130" x2="96" y2="130" stroke="${ink}" stroke-width="1.4"></line>`
  s += `<line x1="60" y1="76" x2="60" y2="240" stroke="${ink}" stroke-width="1.4"></line>`
  s += `<text x="40" y="240" font-size="12" fill="${muted}" ${halo}>to D of B</text>`
  s += `<line x1="60" y1="240" x2="238" y2="240" stroke="${ink}" stroke-width="1.4"></line>`
  // B feedback into the AND gate
  s += `<line x1="360" y1="240" x2="420" y2="240" stroke="${success}" stroke-width="1.4"></line>`
  s += `<line x1="420" y1="240" x2="420" y2="310" stroke="${success}" stroke-width="1.4"></line>`
  s += `<line x1="420" y1="310" x2="48" y2="310" stroke="${success}" stroke-width="1.4"></line>`
  s += `<line x1="48" y1="310" x2="48" y2="160" stroke="${success}" stroke-width="1.4"></line>`
  s += `<line x1="48" y1="160" x2="96" y2="160" stroke="${success}" stroke-width="1.4"></line>`
  s += `<text x="330" y="258" font-size="12" fill="${success}" ${halo}>Q of B</text>`
  // AND output: to D of A, and to y (the junction)
  s += `<line x1="182" y1="145" x2="238" y2="145" stroke="${accent}" stroke-width="1.6"></line>`
  s += `<circle cx="210" cy="145" r="3" fill="${accent}"></circle>`
  s += `<line x1="210" y1="145" x2="210" y2="286" stroke="${accent}" stroke-width="1.6"></line>`
  s += `<line x1="210" y1="286" x2="384" y2="286" stroke="${accent}" stroke-width="1.6"></line>`
  s += `<text x="392" y="290" font-size="13" fill="${accent}" ${halo}>y</text>`
  // flip-flop A
  s += `<rect x="238" y="100" width="122" height="86" rx="8" fill="${accent2}" fill-opacity="0.07" stroke="${accent2}" stroke-width="1.8"></rect>`
  s += `<text x="252" y="122" font-size="12" fill="${ink}" ${halo}>D</text>`
  s += `<text x="252" y="180" font-size="12" fill="${ink}" ${halo}>CP</text>`
  s += `<path d="M 252 172 l 0 10 l 9 -5 z" fill="${accent2}" stroke="none"></path>`
  s += `<text x="299" y="148" text-anchor="middle" font-size="14" fill="${ink}" ${halo}>A</text>`
  s += `<text x="348" y="122" font-size="12" fill="${ink}" ${halo}>Q</text>`
  s += `<text x="348" y="180" font-size="12" fill="${ink}" ${halo}>Q&#8242;</text>`
  s += `<line x1="360" y1="118" x2="396" y2="118" stroke="${ink}" stroke-width="1.4"></line>`
  // flip-flop B
  s += `<rect x="238" y="206" width="122" height="86" rx="8" fill="${accent2}" fill-opacity="0.07" stroke="${accent2}" stroke-width="1.8"></rect>`
  s += `<text x="252" y="228" font-size="12" fill="${ink}" ${halo}>D</text>`
  s += `<text x="252" y="286" font-size="12" fill="${ink}" ${halo}>CP</text>`
  s += `<path d="M 252 278 l 0 10 l 9 -5 z" fill="${accent2}" stroke="none"></path>`
  s += `<text x="299" y="254" text-anchor="middle" font-size="14" fill="${ink}" ${halo}>B</text>`
  s += `<text x="348" y="228" font-size="12" fill="${ink}" ${halo}>Q</text>`
  s += `<text x="348" y="286" font-size="12" fill="${ink}" ${halo}>Q&#8242;</text>`
  // CP rail
  s += `<line x1="18" y1="40" x2="464" y2="40" stroke="${muted}" stroke-width="1.3" stroke-dasharray="5 4"></line>`
  s += `<text x="32" y="60" font-size="12" fill="${muted}" ${halo}>CP rail (both flip-flops)</text>`
  s += `<line x1="299" y1="40" x2="299" y2="100" stroke="${muted}" stroke-width="1.2" stroke-dasharray="5 4"></line>`
  s += `<line x1="314" y1="40" x2="314" y2="206" stroke="${muted}" stroke-width="1.2" stroke-dasharray="5 4"></line>`
  // the annotation
  s += `<text x="240" y="30" text-anchor="middle" font-size="12" fill="${accent}" ${halo}>one gate, two jobs: xB drives D of A AND the output y</text>`
  s += `</svg>`
  return s
}

export function dld62StateDiagramSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const warn = '#d97706'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const r = 38
  const states: { x: number; y: number; label: string; dashed: boolean }[] = [
    { x: 120, y: 96, label: '00', dashed: false },
    { x: 400, y: 96, label: '01', dashed: false },
    { x: 258, y: 258, label: '11', dashed: false },
    { x: 486, y: 258, label: '10', dashed: true },
  ]
  let s = ''
  s += `<svg viewBox="0 0 560 336" role="img" aria-label="State diagram of the double-1 detector: four circles; from reset the states 00, 01 and 11 are reachable, 10 is unreachable and drawn dashed">`
  for (const st of states) {
    s += `<circle cx="${st.x}" cy="${st.y}" r="${r}" fill="${st.dashed ? warn : accent}" fill-opacity="0.08" stroke="${st.dashed ? warn : accent}" stroke-width="1.8" ${st.dashed ? 'stroke-dasharray="6 4"' : ''}></circle>`
    s += `<text x="${st.x}" y="${st.y + 5}" text-anchor="middle" font-size="14" fill="${ink}" ${halo}>${st.label}</text>`
  }
  // 00 self-loop (x=0): arc above 00
  s += `<path d="M ${120 - 20} ${96 - 33} q 20 -26 40 0" fill="none" stroke="${accent2}" stroke-width="1.6"></path>`
  s += `<path d="M ${120 - 24} ${96 - 32} l 6 -6 l -10 1 z" fill="${accent2}"></path>`
  s += `<text x="120" y="40" text-anchor="middle" font-size="12" fill="${accent2}" ${halo}>0/0</text>`
  // 00 -> 01 (1/0)
  s += `<line x1="${120 + r + 4}" y1="96" x2="${400 - r - 8}" y2="96" stroke="${accent}" stroke-width="1.6"></line>`
  s += `<path d="M ${400 - r - 8} 96 l -11 -5 l 0 10 z" fill="${accent}"></path>`
  s += `<text x="260" y="86" text-anchor="middle" font-size="12" fill="${accent}" ${halo}>1/0</text>`
  // 01 self-loop (0/0): arc right of 01
  s += `<path d="M ${400 + 33} ${96 - 20} q 26 20 0 40" fill="none" stroke="${accent2}" stroke-width="1.6"></path>`
  s += `<path d="M ${400 + 32} ${96 - 24} l 6 6 l 1 -10 z" fill="${accent2}"></path>`
  s += `<text x="452" y="92" text-anchor="middle" font-size="12" fill="${accent2}" ${halo}>0/0</text>`
  // 01 -> 11 (1/1)
  s += `<line x1="372" y1="124" x2="288" y2="222" stroke="${accent}" stroke-width="1.6"></line>`
  s += `<path d="M 288 222 l 2 -12 l 9 7 z" fill="${accent}"></path>`
  s += `<text x="352" y="180" text-anchor="middle" font-size="12" fill="${accent}" ${halo}>1/1</text>`
  // 11 self-loop (1/1): arc below 11
  s += `<path d="M ${258 - 20} ${258 + 33} q 20 26 40 0" fill="none" stroke="${accent2}" stroke-width="1.6"></path>`
  s += `<path d="M ${258 - 24} ${258 + 32} l 6 6 l -10 1 z" fill="${accent2}"></path>`
  s += `<text x="258" y="318" text-anchor="middle" font-size="12" fill="${accent2}" ${halo}>1/1</text>`
  // 11 -> 00 (0/0)
  s += `<line x1="234" y1="226" x2="146" y2="130" stroke="${accent}" stroke-width="1.6"></line>`
  s += `<path d="M 146 130 l 2 12 l 9 -7 z" fill="${accent}"></path>`
  s += `<text x="168" y="182" text-anchor="middle" font-size="12" fill="${accent}" ${halo}>0/0</text>`
  // 10 self-loop (0/0): arc right of 10
  s += `<path d="M ${486 + 33} ${258 - 20} q 26 20 0 40" fill="none" stroke="${warn}" stroke-width="1.5"></path>`
  s += `<text x="534" y="254" text-anchor="middle" font-size="12" fill="${warn}" ${halo}>0/0</text>`
  // 10 -> 01 (1/0)
  s += `<line x1="486" y1="${258 - r - 4}" x2="414" y2="${96 + r + 10}" stroke="${warn}" stroke-width="1.5" stroke-dasharray="7 4"></line>`
  s += `<path d="M 414 ${96 + r + 10} l 10 -5 l -8 -8 z" fill="${warn}"></path>`
  s += `<text x="478" y="176" text-anchor="middle" font-size="12" fill="${warn}" ${halo}>1/0</text>`
  // legend
  s += `<text x="60" y="318" font-size="11" fill="${muted}" ${halo}>solid = reachable from reset 00</text>`
  s += `<text x="400" y="318" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>labels: input / output</text>`
  s += `</svg>`
  return s
}

export const blocks62a: Block[] = [
  { kind: 'heading', text: '6.2 Analysis of Clocked Sequential Circuits' },
  { kind: 'para', text: 'Chapters 1 through 5 gave you a complete craft for machines with no past. A combinational circuit answers with outputs that depend only on the inputs present right now. Ask it the same question twice. You get the same answer, every time. Now flip-flops arrive. A flip-flop is a tiny remember-it box: it holds one bit until the clock says otherwise. Give a circuit flip-flops, and it gains something no truth table alone can hold — a memory of what happened before. How can you describe that memory? **Analysis** is the discipline of predicting it: look at a logic diagram full of flip-flops and gates, and produce a faithful description of the time sequence of states and outputs. It is design run backwards. And the same instruments serve both directions.' },
  { kind: 'para', text: 'This chapter hands you four instruments. You will learn to play all of them on the same little machine. The **state table** is the list instrument: for every present state and every input, it writes the next state and the output. The **state diagram** is the drawing instrument: the same information, as circles and directed arrows. The **state equations** are the algebra instrument: one expression per flip-flop. The **flip-flop input functions** are the wiring instrument: they record the combinational wiring that drives each flip-flop input. Four costumes, one machine. And the census law fixes the size of the first costume before we draw anything: a circuit with $m$ flip-flops and $n$ input variables has $2^m$ state rows, and its next-state and output sections each have $2^n$ columns, one per input combination. Say it simply: the flip-flops give the rows, the inputs give the columns.' },
  { kind: 'terms', items: [
    { term: 'State table', def: 'the complete listing of a sequential circuit: for every present state (one row per state) and every input combination (one column pair per input), the next state and the present output. In five-year-old words: the machine’s whole diary — one line for every place it can stand, and on each line, where it goes next for every possible press of the button.' },
    { term: 'State diagram', def: 'the graphical form of the state table: one circle per state, one directed edge per (state, input) pair, each edge labelled input/output. In five-year-old words: the diary drawn as a treasure map — every state is a spot, and every arrow says which press takes you there and what the machine shouts on the way.' },
    { term: 'State equation', def: 'an algebraic expression for one flip-flop: its next state as a Boolean function of the present state and the inputs, written $A(t+1)$ for the value one clock pulse later. In five-year-old words: a little recipe that looks at today and says what one tick of the clock will bring.' },
    { term: 'Flip-flop input function', def: 'the Boolean function wired to one flip-flop input, named by two letters — the input letter first, the flip-flop letter second, as in $D_A$ or $K_B$. In five-year-old words: the note that says which wire feeds which memory box, with the pin’s letter written first and the box’s letter second.' },
  ] },
  { kind: 'callout', tone: 'insight', title: 'Why analysis is worth a whole lesson', text: 'Design gets the glory. But analysis is the skill you will use constantly. You will verify a shipped circuit before you trust it. You will read someone else’s schematic and ask, what does this really do? You will debug a counter that miscounts. You will check what a synthesizer did with your don’t-cares. Section 6.4 will close the loop by analysing the circuits it designs — the unused-state audit there is pure analysis applied to a machine you just built. Learn this lesson well. It is the mirror you will hold up to every machine you ever meet.' },
  { kind: 'heading', text: 'The flagship: the double-1 detector' },
  { kind: 'para', text: 'Now meet our running machine for this lesson. It is small enough to trace by hand, and rich enough to show every instrument at work. Picture a toy with two tiny memory boxes, one button and one bell. The memory boxes are two D flip-flops labelled $A$ and $B$. The button is the external input $x$. The bell is the output $y$. The wiring between them is almost embarrassingly thin — and that is the point. The input functions are $D_A = xB$ and $D_B = x$, and the output function is $y = xB$. Look closely before we even power it on. The very same product $xB$ feeds both the $D$ input of flip-flop $A$ and the external output. One gate, two jobs — the circuit remembers with the same signal it announces with.' },
  { kind: 'figure', caption: 'The double-1 detector: one AND gate computes $xB$ and drives both the D input of flip-flop A and the output y. The D input of flip-flop B is wired straight to x. Both flip-flops share the clock rail.', svg: dld62DetectorSvg() },
  { kind: 'para', text: 'How does it behave? A D flip-flop copies its D input at every clock pulse. Copy — that is the whole trick. So the next state of $A$ is whatever $xB$ is now, and the next state of $B$ is whatever $x$ is now. The output during the present state is $y = xB$. That is the entire mechanics. Everything else is bookkeeping. So let us do the bookkeeping honestly, row by row, over all $2^2 \\times 2 = 8$ combinations of present state $AB$ and input $x$.' },
  { kind: 'example', title: 'Illustration 1. Derive the state table of the double-1 detector, one row at a time', steps: [
    'Take the first row: present state $AB = 00$, input $x = 0$. Then $D_A = xB = 0 \\cdot 0 = 0$ and $D_B = x = 0$. Both flip-flops hold 0, so the next state is $00$; the output is $y = xB = 0$. The machine idles. Nothing happened, and it remembers that.',
    'Take the same state with $x = 1$: $D_A = 1 \\cdot 0 = 0$ but $D_B = 1$. So the next state is $AB = 01$ with $y = 0$. One 1 has been seen. The machine starts counting.',
    'So, from $AB = 01$ with $x = 1$: now $D_A = 1 \\cdot 1 = 1$ and $D_B = 1$. The next state is $11$, and the output is $y = 1 \\cdot 1 = 1$. The output fires during this pulse — the second consecutive 1. That is the bell ringing.',
    'Now check the pair $AB = 11$, $x = 1$: $D_A = 1$ and $D_B = 1$. The state stays $11$ and $y = 1$ again. Once detected, always detected — until a 0 arrives.',
    'Take any state with $x = 0$: $D_A = 0$ and $D_B = 0$. So the next state is $00$ and $y = 0$, wherever we were. A single 0 resets everything.',
    'Hence, the remaining row $AB = 10$, $x = 1$ gives $D_A = 1 \\cdot 0 = 0$, $D_B = 1$: next state $01$, output $0$. The stray 1 in $A$ is forgotten.',
  ], answer: 'The full eight-row table: $x=0$ sends every state to $00$ with $y=0$; $x=1$ sends $00 \\to 01$, $01 \\to 11$, $10 \\to 01$ and $11 \\to 11$, with $y=1$ exactly from states $01$ and $11$.' },
  { kind: 'table', caption: 'The state table of the double-1 detector, all 8 rows (present state, input → next state, output)', head: ['Present $AB$', '$x$', 'Next $AB$', '$y$'], rows: [
    ['00', '0', '00', '0'], ['00', '1', '01', '0'],
    ['01', '0', '00', '0'], ['01', '1', '11', '1'],
    ['10', '0', '00', '0'], ['10', '1', '01', '0'],
    ['11', '0', '00', '0'], ['11', '1', '11', '1'],
  ] },
  { kind: 'para', text: 'Read the table as a story. State $00$ is the idle state — nothing seen yet, the machine is waiting. State $01$ means "exactly one 1 seen just now". State $11$ means "two or more consecutive 1s". And $11$ is absorbing under $x=1$: from $11$, the machine stays at $11$. A single input of 0 throws any state back to $00$. Everything starts over. The output $y$ fires exactly during the pulses that are the second or later member of a run of 1s. Can you guess the law behind that? It can be stated cleanly, and the engine behind this chapter verified it by brute force on all sixteen possible input sequences of length four: $y = 1$ precisely when the current run of consecutive 1s has length at least 2.' },
  { kind: 'callout', tone: 'definition', title: 'The run-of-1s law', text: 'From reset $00$, the detector outputs $y=1$ on a pulse if and only if that pulse carries a 1 AND the pulse before it also carried a 1. Equivalently: $y$ marks the second and every later member of each run of consecutive 1s. In five-year-old words: this is a clap game — the bell rings on the second clap, and on every clap after it, until a 0 comes and the game starts over. Engine census: all 16 length-4 input sequences checked, zero exceptions.' },
  { kind: 'heading', text: 'The state diagram' },
  { kind: 'para', text: 'Now draw the same eight rows. The drawing is the state diagram. Picture a game map. Each circle is a spot, and it holds a state’s binary name. Each directed edge is a hop, and it carries a two-part label $input/output$ — the value of $x$ that selects the edge, then the value of $y$ during the present state. This reading — output depends on the input as well as the state — carries a name you must know. It is the **Mealy** form, and section 6.7 of this lesson contrasts it with the Moore form. One more word: a self-loop is an edge from a circle back to itself. It means "this input leaves the state alone".' },
  { kind: 'figure', caption: 'The state diagram: from reset, states 00, 01 and 11 are reachable (solid); state 10 is unreachable from 00 and drawn dashed. Edge labels are input/output pairs.', svg: dld62StateDiagramSvg() },
  { kind: 'para', text: 'Now follow a journey around the picture. The witness input sequence is $0,1,1,0,1,1,1$, and we start from reset $00$. The first 0 loops at $00$ (output 0). The first 1 walks $00 \\to 01$ (output 0 — not yet). The second 1 walks $01 \\to 11$ (output 1 — detected). Did you see it ring? The 0 drops $11 \\to 00$ (output 0). Then 1 takes us to $01$ (output 0), 1 again takes us to $11$ (output 1), and the final 1 loops at $11$ (output 1). The complete state sequence is $00, 00, 01, 11, 00, 01, 11, 11$ and the output sequence is $0,0,1,0,0,1,1$. That is the firing pattern of the run-law, drawn as a timeline.' },
  { kind: 'callout', tone: 'insight', title: 'The unreachable state', text: 'Try to reach $10$ from $00$. Every edge into it would need... there is none. The census is decisive. Starting from reset, the reachable set is exactly $\\{00, 01, 11\\}$; state $10$ cannot occur. That is not a defect. It is a gift. For synthesis, the rows of the state table that need state $10$ as present state are don’t-cares — the same X-craft chapter 3.4 taught on maps. But one caution. The gift is safe only because a reset is guaranteed. If the machine could wake up in $10$ after power-on, those rows stop being don’t-cares. So the honest designer checks the reset path (the direct inputs of lesson 6.1) before cashing an unreachable state.' },
  { kind: 'para', text: 'The diagram also tells you the machine’s character. Three states stand in a line — idle, warming, firing — with a bypass edge from $10$ back into the ladder. The shape of the picture is the shape of the behaviour. Once you can read state diagrams at a glance, you will see this "progress ladder with reset-to-idle" pattern everywhere, from vending machines to interrupt controllers. So the diagram is not merely a picture of the table. It is the specification designers argue over before any gate is drawn.' },
  { kind: 'para', text: 'Two instruments down, two to go. Can you feel your tools filling up? The next section turns the table into algebra — the state equations. Then it runs the same analysis on a machine wired with JK flip-flops instead. There the shortcut we are about to enjoy disappears, and the characteristic equation must be worked by hand.' },
]

// ==================== seat 62 — part-dld62-b.ts ====================

// ---------------------------------------------------------------------------
// Seat 6.2 — part B (sections 4-6): state equations; the XOR machine; the
// two-letter convention. CS RUN 29 swarm. Carries Illustration 2 and the two
// part-B figures (the XOR 4-cycle panels; the two-letter wiring panel).
// ---------------------------------------------------------------------------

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
  { kind: 'para', text: 'The state table is complete but inert. To learn where the machine goes next, you look a row up. Algebra makes the table computable. The bridge is the **state equation** — the next state of one flip-flop, written as a Boolean function of the present state and the inputs. The clock lives inside the notation, like page numbers in an album: $A(t+1)$ means "the value $A$ will hold after the next pulse", while a bare $A$ (or $A(t)$, when we want to be explicit) means the value during the present one. Time here is measured in clock pulses, not seconds. The internals of lesson 6.1 are behind us, folded into the edge-triggered promise: whatever the inputs select at the edge is settled before the next edge arrives. So a state equation is a bridge between two snapshots. Evaluate its right-hand side with the values holding during pulse $t$, and you have predicted the state during pulse $t+1$.' },
  { kind: 'para', text: 'How do you read such an equation out of a table you already trust? With the minterm craft of chapter 2.3, one column at a time. First give every row its own address, like houses on a street. Fix the variable order — $(A, B, x)$, with $A$ the most significant — so every row of the detector table carries its minterm index $m = 4A + 2B + x$, from $m_0$ to $m_7$. Then scan one next-state column and list the rows in which it reads 1. That list IS the function. Why? One column of a state table is nothing but a truth table of one Boolean function of three variables. The detector conceals three such functions side by side. Each takes a minute to extract.' },
  { kind: 'derivation', title: 'Reading the detector’s three functions off the table', statement: 'Treat each output column of the 8-row state table as a standalone truth table over $(A, B, x)$ and read its 1s as a minterm list.', steps: [
    { label: 'Fix the addresses', formula: 'm = 4A + 2B + x', explanation: 'With the order $(A, B, x)$ pinned and weights 4, 2, 1, each row — present state $AB$ with input $x$ — owns one minterm index. It is a house address, exactly as in chapter 2’s truth tables.' },
    { label: 'Read the A column', formula: 'A(t+1) = \\Sigma m(3,7)', explanation: 'The next-state column of flip-flop $A$ holds 1 in only two rows, both with $B = 1$ and $x = 1$: rows $(0,1,1)$ and $(1,1,1)$, the minterms $m_3$ and $m_7$.' },
    { label: 'Read the B column', formula: 'B(t+1) = \\Sigma m(1,3,5,7)', explanation: 'Flip-flop $B$ steps to 1 in every row with $x = 1$, whatever $A$ and $B$ hold. All four odd-numbered minterms light up.' },
    { label: 'Read the output column', formula: 'y = \\Sigma m(3,7)', explanation: 'The output fires on exactly the two rows that promoted $A$ — the same pair $m_3, m_7$. That is the algebraic echo of the shared gate.' },
  ], result: 'Three columns, three functions over $(A, B, x)$: $A(t+1) = \\Sigma m(3,7)$, $B(t+1) = \\Sigma m(1,3,5,7)$ and $y = \\Sigma m(3,7)$.' },
  { kind: 'para', text: 'Minterm lists are the raw, honest form. Simplification is where the wiring reappears. Expand the pair for $A$: $A\'Bx + ABx = Bx(A\' + A) = xB$. The two minterms differ only in $A$, so $A$ drops away — the adjacent-pair law of chapter 3, seen in algebraic clothing. (The maps themselves are drawn when this machine is re-encoded later in the lesson.) The list for $B$ collapses much further: $B(t+1) = x$. A one-literal next-state function! An entire column of table compressed into a single wire — which is why the circuit panel needed no gate at all on that path. And the output list repeats the first pair: $y = xB$. Notice the census shape of the three lists — two, four and two minterms. The busiest function is the one answering to the input alone.' },
  { kind: 'equation', latex: "A(t+1) = \\Sigma m(3,7) = A'Bx + ABx = xB", note: 'Two minterms that differ only in $A$: the shared literals $x$ and $B$ survive, and the function is the wired $D_A$.' },
  { kind: 'equation', latex: 'B(t+1) = \\Sigma m(1,3,5,7) = x', note: 'A one-literal next-state function: the whole column is the input wire itself — no gate on this path.' },
  { kind: 'equation', latex: 'y = \\Sigma m(3,7) = xB = D_A', note: 'The same function that feeds the D input of A: one gate, two jobs, now written as an equation.' },
  { kind: 'callout', tone: 'insight', title: 'The D flip-flop shortcut', text: 'Substitute nothing, look up nothing. For a D machine, the state equation IS the input function, because the D law of lesson 6.1 says $Q(t+1) = D$ outright. So the next-state columns of the table are the D inputs themselves. No excitation table ever opens on this route, and the analysis of a D-flip-flop machine is one step long. Why so short? It is the D flip-flop’s transparency: D never consults the present state. The next machine withdraws the shortcut and walks the honest JK route — characteristic equation, substitution, simplification.' },
  { kind: 'formula', name: 'The D shortcut (state equation = input function)', latex: 'A(t+1) = D_A, \\quad B(t+1) = D_B', note: 'With D flip-flops the next-state columns ARE the excitation. On the detector: $A(t+1) = D_A = xB$ and $B(t+1) = D_B = x$, straight off the wiring.' },
  { kind: 'para', text: 'Two more readings of this algebra. First, the identity $y = D_A$ promotes the wiring economy to a theorem. The output function and flip-flop A’s next-state function are the same function. So the machine announces with the very gate it remembers by — the schematic showed one gate doing two jobs, and now the equations assert it. Second, the state equations are the meeting point of analysis and design. Chapter 4’s procedure ended at Boolean equations for memoryless machines. Lesson 6.4 will derive equations like these from a state table on purpose. Here we ran the route backwards — wiring to table to algebra — and arrived at the same three lines a designer would have started from: $A(t+1) = xB$, $B(t+1) = x$, $y = xB$. Three lines. The smallest complete description of the detector’s logic.' },
  { kind: 'callout', tone: 'warn', title: 'The clock is the unit of time', text: 'A common slip reads $A(t+1)$ as "one second later", or as arithmetic — "A plus 1". Neither! The variable $t$ counts clock pulses. $A(t+1)$ is the entire next-state value of the flip-flop named A, one pulse after the present snapshot. The clock may tick in nanoseconds or once an hour. The equation is the same either way. Behaviour is indexed by pulse number, not by wall time. And $A(t+2)$, should you ever meet it, simply means "apply the equation twice."' },
  // ------------------------------------------------------------------ section 5
  { kind: 'heading', text: 'The JK exercise: the XOR machine' },
  { kind: 'para', text: 'The D shortcut deserves an honest test on a machine that cannot use it. Our second machine keeps the frame of the first — two flip-flops $A$ and $B$, one input $x$ — but this pair are JK flip-flops, wired by $J_A = K_A = x$ and $J_B = K_B = A$. No output gate is attached this time. The machine’s whole business is its state walk, and that suits the exercise perfectly: the task is to predict that walk from the wiring alone. (The two-letter names $J_A$, $K_A$, $J_B$, $K_B$ get their full story in the next section. For now, read them as "the J and K inputs of flip-flop A" and "of flip-flop B".)' },
  { kind: 'para', text: 'Intuition before algebra. Picture a light that flips every time you clap. Whenever a JK flip-flop receives the same value on both pins, it behaves as a T flip-flop with $T$ set to that shared value — the $J = K = T$ conversion of lesson 6.1’s census, whose law is $Q(t+1) = T \\oplus Q$. Both of our flip-flops are wired exactly that way. So the toggle reading is immediate: flip-flop A toggles on every pulse with $x = 1$, and flip-flop B toggles on every pulse with $A = 1$. The machine is a toggle chain — $x$ commands A, and A commands B. If you now suspect that exclusive-OR is about to appear, you are reading ahead of the algebra. And correctly!' },
  { kind: 'formula', name: 'JK characteristic equation — the analysis engine', latex: "Q(t+1) = JQ' + K'Q", note: 'The engine-verified law of lesson 6.1, checked on all 8/8 rows of the JK characteristic table. Analysis of a JK machine is substitution into this equation: the input functions supply $J$ and $K$, and the state equation falls out.' },
  { kind: 'example', title: 'Illustration 2. Derive the state equations of the XOR machine from its input functions', steps: [
    'Take flip-flop A. Its inputs are $J = J_A = x$ and $K = K_A = x$, and its present state is $Q = A$. Substitute into the JK characteristic equation: $A(t+1) = J_A A\' + K_A\' A = xA\' + x\'A$.',
    'So, recognize the shape: $xA\' + x\'A$ is 1 exactly when $x$ and $A$ disagree. That is the exclusive-OR. The state equation is $A(t+1) = x \\oplus A$. As a minterm list over $(A, B, x)$, the 1s are the two cells with $x = 1, A = 0$ — $m_1, m_3$ — plus the two with $x = 0, A = 1$ — $m_4, m_6$ — giving $\\Sigma m(1,3,4,6)$, with $B$ absent from the function entirely.',
    'Now, flip-flop B: $J = J_B = A$ and $K = K_B = A$ with $Q = B$, so $B(t+1) = AB\' + A\'B = A \\oplus B$. The 1s are the four cells where $A$ and $B$ differ — $m_2, m_3$ with $A = 0, B = 1$, and $m_4, m_5$ with $A = 1, B = 0$ — giving $\\Sigma m(2,3,4,5)$, with $x$ absent.',
    'Check one row before trusting the algebra. Present state $AB = 10$ with $x = 0$: $A(t+1) = 0 \\oplus 1 = 1$ and $B(t+1) = 1 \\oplus 0 = 1$, so the next state is $11$. The toggle reading agrees: $x = 0$, so A holds; $A = 1$, so B flips.',
    'Hence the state equations of the machine are $A(t+1) = x \\oplus A$ and $B(t+1) = A \\oplus B$. Two difference detectors in a chain: A reports whether the input disagrees with A, and B reports whether A disagrees with B.',
  ], answer: '$A(t+1) = x \\oplus A = \\Sigma m(1,3,4,6)$ and $B(t+1) = A \\oplus B = \\Sigma m(2,3,4,5)$.' },
  { kind: 'table', caption: 'The XOR machine’s state table, all 8 rows: under $x = 1$ the four states run one closed tour; under $x = 0$ the graph splits into two parked states and one swapping pair.', head: ['Present $AB$', '$x$', 'Next $AB$'], rows: [
    ['00', '0', '00'], ['00', '1', '10'],
    ['01', '0', '01'], ['01', '1', '11'],
    ['10', '0', '11'], ['10', '1', '01'],
    ['11', '0', '10'], ['11', '1', '00'],
  ] },
  { kind: 'para', text: 'Hold $x = 1$ from reset $00$ and read the table as a walk: $00 \\to 10 \\to 01 \\to 11 \\to 00$. A closed tour through all four states, home again after exactly four pulses. The walk has a rhythm worth hearing aloud. With $x = 1$ the first equation collapses to $A(t+1) = A\'$ — flip-flop A becomes a mirror, complementing itself every pulse. The second, $B(t+1) = A \\oplus B$, flips B exactly when the present A is 1. So the four hops alternate between single and double flips: $00 \\to 10$ (A flips, B holds, because A was 0), $10 \\to 01$ (both flip, because A was 1), $01 \\to 11$ (A flips, B holds), $11 \\to 00$ (both flip). On the square of states — the Gray square of chapter 3 — the tour steps along an edge, cuts a diagonal, steps along an edge, cuts the other diagonal: a reflected walk that visits every vertex exactly once before closing. No state is absorbing here. And — unlike the detector — no state is unreachable either: the tour from 00 reaches all four, so there are no don’t-care rows to harvest here.' },
  { kind: 'para', text: 'Drop $x$ to 0 and the tour dissolves. The equations become $A(t+1) = 0 \\oplus A = A$ — a mirror with no command: A freezes. And $B(t+1) = A \\oplus B$ still flips B whenever A is 1. Read the consequences straight off the table. The states 00 and 01, with $A = 0$, sit on self-loops, parked. The pair 10 and 11, with $A = 1$, exchange — 10 to 11 on one pulse, straight back on the next. A two-state shuttle. So the $x = 0$ graph falls into three disconnected pieces: two parked states and one swapping pair, with no edge from any piece into another while $x$ stays 0. The census of the two regimes says it sharpest: $x = 1$ welds all four states into a single closed 4-cycle, while $x = 0$ splits them into loops and a shuttle. One input bit selects between one society and three hermitages — same wiring, opposite social lives.' },
  { kind: 'figure', caption: 'The XOR machine’s two regimes. Left: with $x = 1$ the states run one closed tour, $00 \\to 10 \\to 01 \\to 11 \\to 00$, period four. Right: with $x = 0$ the graph splits — 00 and 01 park on self-loops while 10 and 11 exchange. No output gate is wired on this machine, so the edges carry the input value alone.', svg: dld62XorCycleSvg() },
  { kind: 'para', text: 'Why does exclusive-OR keep surfacing? Lesson 4.5’s census of the primitives catalogued the gate’s character once and for all: a difference detector, 1 exactly when its inputs differ. This machine promotes that character to state. Each flip-flop stores the running difference between its commander and itself: A holds the verdict on whether $x$ has been disagreeing, and B holds the verdict on whether A has. Even the minterm lists wear the fingerprint. $\\Sigma m(1,3,4,6)$ is the checkerboard — 1 on every cell where $x$ and $A$ disagree, with B’s dimension untouched. And $\\Sigma m(2,3,4,5)$ is the same pattern woven from $A$ and $B$. Checkerboards refuse chapter 3’s pair-grouping craft, because no two adjacent cells share the pattern. So these state equations are already minimal — XOR is its own simplest form. The thread continues into lesson 6.4, whose reflected-Gray counter flips exactly one bit per step. And one-bit-flipping is precisely what $\\oplus$ does.' },
  { kind: 'callout', tone: 'exam', title: 'The substitution drill', text: 'GATE’s Digital Logic section leans on this exact move. Given a JK (or SR, or T) machine’s input functions, produce the state equation — or run the conversion backwards from a target behaviour, the family lesson 6.1 exercised. The drill never changes. Write the characteristic equation $Q(t+1) = JQ\' + K\'Q$. Substitute the input functions. Simplify. Recognize the shapes — $xA\' + x\'A$ is $x \\oplus A$, and $J = K$ always means toggling. Train your eye until the checkerboard $\\Sigma m(1,3,4,6)$ and its cousin $\\Sigma m(2,3,4,5)$ are names you know on sight, the way $\\Sigma m(3,7) = xB$ already is.' },
  // ------------------------------------------------------------------ section 6
  { kind: 'heading', text: 'Flip-flop input functions and the two-letter convention' },
  { kind: 'para', text: 'Every clocked sequential circuit divides into two parts. Think of a puppet and its strings. The puppet is the memory elements — the storage-register idea of chapter 1, now disciplined by a clock. The strings are the combinational wiring around them, the subject of chapters 2 through 5. The wiring does two jobs. The part that computes the external outputs we have already named and used: the output functions, like $y = xB$. The part that computes the signals delivered to the flip-flop pins has its own name: the **flip-flop input functions** (older texts say input equations). Our two machines have now exhibited all of them — the detector’s $D_A = xB$ and $D_B = x$, and the XOR machine’s $J_A = K_A = x$ and $J_B = K_B = A$. Taken together — the flip-flop types, the input functions and the output functions — they are a complete algebraic description of a logic diagram. Enough to draw a circuit you have never seen, gate for gate. Enough to check one you have.' },
  { kind: 'para', text: 'The naming convention deserves its own moment, because it is doing quiet structural work. A flip-flop input variable gets two letters, like a locker label: the first letter names the input, the second names the flip-flop. In $D_A$, the D is the pin — the data input of a D flip-flop — and the A is the chip: the flip-flop we have been calling A all along. In $J_A$ and $K_A$, the letters J and K pick out the two pins of flip-flop A’s pair; in $J_B$ and $K_B$, the same pins on flip-flop B. Read each pair as ONE symbol, never as a product: $J_A$ is not $J$ times $A$. When we mean a product we juxtapose the letters or write the dot, as in $xB$. And a name-set like $J_B = K_B = A$ then reads aloud as wiring: "the J and K pins of flip-flop B are wired to the state variable A."' },
  { kind: 'para', text: 'Why input first, flip-flop second? The surface reason is reading order. You ask of a wire "which pin? — J; of which flip-flop? — A". The name answers in the order you asked. The deeper reason is that the second letter already holds a full-time job: the Q output of flip-flop A IS the state variable $A$ that fills our tables, equations and diagrams. By naming each input after its flip-flop, the convention welds the wiring alphabet to the state alphabet. Every two-letter name tells you which memory cell the wire serves. Every state letter on a right-hand side tells you which memory cell the wire listens to. On the XOR machine, $J_B = K_B = A$ announces in one line that flip-flop B listens to A and to nothing else — no $x$, no $B$. The detector’s $D_A = xB$ says flip-flop A listens to the input and to B. The wiring documentation writes itself.' },
  { kind: 'figure', caption: 'The two-letter convention on the XOR machine’s wiring. The driver box delivers $J_A = K_A = x$ to flip-flop A; the state variable A (green) fans back to the second driver, which delivers $J_B = K_B = A$ to flip-flop B. Pin letter first, flip-flop letter second — each pair is one symbol.', svg: dld62TwoLetterSvg() },
  { kind: 'para', text: 'The input functions are the algebraic form of a logic diagram, and the translation runs both ways. From equations to diagram — the direction design will use in lesson 6.4 — you draw one box per flip-flop, labelled with its letter. You draw the gate each right-hand side describes. You wire each output to the pin named by the two-letter variable. $D_A = xB$ becomes one AND gate feeding A’s D pin. $D_B = x$ becomes a bare wire. From diagram to equations — the analysis direction — you trace every wire entering a flip-flop pin, name it by the convention, and read off the driving expression. The wiring panel above is the XOR machine rebuilt from its four input functions alone. The detector’s circuit panel earlier in this lesson is that machine rebuilt from its three. Neither drawing contains one symbol the equations did not already hold. That is the round-trip proof: the algebraic form loses nothing.' },
  { kind: 'list', marker: 'disc', items: [
    'From the input functions plus the characteristic equations, the state equations follow by substitution. Illustration 2 did it for the XOR machine.',
    'From the state equations, the state table follows by evaluating all $2^m$ state rows against all input columns — the census law of this lesson’s opening, run forwards.',
    'From the state table, the state diagram follows by drawing. The detector’s eight edges were drawn exactly that way.',
    'From any of the four forms, the others can be rebuilt: diagram, table, equations, input functions. Four costumes, one machine.',
  ] },
  { kind: 'para', text: 'So the algebraic form is complete. And complete has a precise meaning here: nothing about the circuit’s logical behaviour is missing from it. What it deliberately omits is everything physical: placement, wire lengths, propagation delays, the clock distribution. Those belong to implementation. Forgetting them is what makes the description checkable, portable and simulatable. One behavioural question the equations do answer — differently for different wirings — is where the output lives. Every machine in this lesson that has an output at all computes it from the present state AND the present input together. $y = xB$ consults both. That property has a name, the Mealy character. Its alternative — output from the state alone, the Moore character — trades a clock of latency for cleaner timing. Giving the pair their names, and watching what changes when our own detector is re-encoded from one to the other, is the work of the next section. Beyond it, chapter 7 assembles whole registers from flip-flops plus wiring described exactly this way.' },
]

// ==================== seat 62 — part-dld62-c.ts ====================

// ---------------------------------------------------------------------------
// Seat 6.2 — part C (sections 7-9): Mealy vs Moore; the trace craft; the
// close. CS RUN 29 swarm. Carries Illustration 3, the three part-C figures,
// quiz V-DLD62 and the lesson exercises.
// ---------------------------------------------------------------------------

export function dld62MealyMooreSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const warn = '#d97706'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  // column boundaries b0..b7: seven witness pulses, edges at b1..b7
  const b = [112, 166, 220, 274, 328, 382, 436, 490]
  let s = ''
  s += `<svg viewBox="0 0 548 240" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="Two aligned timing timelines on the witness input 0,1,1,0,1,1,1: the Mealy output y equals x times B fires during each qualifying pulse, and the Moore output y equals A times B fires the same pattern one clock later">`
  // column guides
  for (let i = 0; i <= 7; i++) {
    s += `<line x1="${b[i]}" y1="32" x2="${b[i]}" y2="196" stroke="${muted}" stroke-width="1" stroke-dasharray="3 4"></line>`
  }
  s += `<text x="90" y="26" text-anchor="end" font-size="10.5" fill="${muted}" ${halo}>reset</text>`
  // CP wave: low lead-in, seven rising edges at b1..b7
  let cp = `M 64 56 H ${b[1]}`
  for (let k = 1; k <= 7; k++) {
    cp += ` V 40 H ${Math.min(b[k] + 27, 512)}`
    if (k < 7) cp += ` V 56 H ${b[k + 1]}`
  }
  s += `<path d="${cp}" fill="none" stroke="${muted}" stroke-width="1.4"></path>`
  for (let k = 1; k <= 7; k++) {
    s += `<path d="M ${b[k] - 4} 54 L ${b[k] + 4} 54 L ${b[k]} 41 Z" fill="${accent2}"></path>`
  }
  s += `<text x="8" y="51" font-size="12" fill="${ink}" ${halo}>CP</text>`
  // pulse numbers
  for (let k = 1; k <= 7; k++) {
    s += `<text x="${b[k - 1] + 27}" y="75" text-anchor="middle" font-size="10.5" fill="${muted}" ${halo}>${k}</text>`
  }
  s += `<text x="8" y="75" font-size="10.5" fill="${muted}" ${halo}>pulse</text>`
  // input x: 0,1,1,0,1,1,1 (changes just after each edge)
  s += `<path d="M 64 104 H ${b[1]} V 88 H ${b[3]} V 104 H ${b[4]} V 88 H ${b[7]}" fill="none" stroke="${accent}" stroke-width="1.8"></path>`
  s += `<text x="8" y="101" font-size="12" fill="${ink}" ${halo}>x</text>`
  // Mealy y = 0,0,1,0,0,1,1 (fires during the pulse)
  s += `<path d="M 64 144 H ${b[2]} V 128 H ${b[3]} V 144 H ${b[5]} V 128 H ${b[7]}" fill="none" stroke="${accent2}" stroke-width="1.8"></path>`
  s += `<text x="8" y="137" font-size="12" fill="${ink}" ${halo}>Mealy y</text>`
  s += `<text x="8" y="151" font-size="10.5" fill="${muted}" ${halo}>y = xB</text>`
  // Moore y = 0,0,0,1,0,0,1 (one clock later) + dotted echo stub
  s += `<path d="M 64 184 H ${b[3]} V 168 H ${b[4]} V 184 H ${b[6]} V 168 H ${b[7]}" fill="none" stroke="${success}" stroke-width="1.8"></path>`
  s += `<path d="M ${b[7]} 168 H 512" fill="none" stroke="${success}" stroke-width="1.8" stroke-dasharray="2 4"></path>`
  s += `<text x="517" y="173" font-size="12" fill="${muted}" ${halo}>…</text>`
  s += `<text x="8" y="177" font-size="12" fill="${ink}" ${halo}>Moore y</text>`
  s += `<text x="8" y="191" font-size="10.5" fill="${muted}" ${halo}>y = AB</text>`
  // the one-clock-later arrows
  s += `<path d="M 258 131 Q 280 150 297 164" fill="none" stroke="${warn}" stroke-width="1.6"></path>`
  s += `<path d="M 299 166 L 291 163 L 295 172 Z" fill="${warn}"></path>`
  s += `<path d="M 418 131 Q 440 150 457 164" fill="none" stroke="${warn}" stroke-width="1.6"></path>`
  s += `<path d="M 459 166 L 451 163 L 455 172 Z" fill="${warn}"></path>`
  s += `<text x="356" y="160" text-anchor="middle" font-size="11" fill="${warn}" ${halo}>one clock later</text>`
  // run brackets under the input
  s += `<path d="M ${b[1]} 192 L ${b[1]} 200 M ${b[1]} 196 H ${b[3]} M ${b[3]} 192 L ${b[3]} 200" fill="none" stroke="${muted}" stroke-width="1.2"></path>`
  s += `<text x="${(b[1] + b[3]) / 2}" y="212" text-anchor="middle" font-size="10.5" fill="${muted}" ${halo}>run of two 1s</text>`
  s += `<path d="M ${b[4]} 192 L ${b[4]} 200 M ${b[4]} 196 H ${b[7]} M ${b[7]} 192 L ${b[7]} 200" fill="none" stroke="${muted}" stroke-width="1.2"></path>`
  s += `<text x="${(b[4] + b[7]) / 2}" y="212" text-anchor="middle" font-size="10.5" fill="${muted}" ${halo}>run of three 1s</text>`
  s += `</svg>`
  return s
}

export function dld62TraceSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const b = [96, 148, 200, 252, 304, 356, 408, 460]
  const xv = ['0', '1', '1', '0', '1', '1', '1']
  const sv = ['00', '00', '01', '11', '00', '01', '11', '11']
  const yv = ['0', '0', '1', '0', '0', '1', '1']
  let s = ''
  s += `<svg viewBox="0 0 560 240" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="The witness trace of the double-1 detector as a timeline: an input row with 0,1,1,0,1,1,1, a state row reading 00, 00, 01, 11, 00, 01, 11 with a final outcome cell of 11, and an output row reading 0,0,1,0,0,1,1">`
  // column-3 highlight band (the first fire), drawn under everything
  s += `<rect x="201.5" y="32" width="49" height="172" fill="${accent}" fill-opacity="0.06"></rect>`
  // guides at every boundary
  for (let i = 0; i <= 7; i++) {
    s += `<line x1="${b[i]}" y1="30" x2="${b[i]}" y2="208" stroke="${muted}" stroke-width="1" stroke-dasharray="3 4"></line>`
  }
  s += `<text x="90" y="26" text-anchor="end" font-size="10.5" fill="${muted}" ${halo}>reset</text>`
  // CP wave with seven rising edges
  let cp = `M 40 50 H ${b[1]}`
  for (let k = 1; k <= 7; k++) {
    cp += ` V 36 H ${Math.min(b[k] + 27, 496)}`
    if (k < 7) cp += ` V 50 H ${b[k + 1]}`
  }
  s += `<path d="${cp}" fill="none" stroke="${muted}" stroke-width="1.4"></path>`
  for (let k = 1; k <= 7; k++) {
    s += `<path d="M ${b[k] - 4} 48 L ${b[k] + 4} 48 L ${b[k]} 37 Z" fill="${accent2}"></path>`
  }
  s += `<text x="8" y="47" font-size="12" fill="${ink}" ${halo}>CP</text>`
  // header: pulse numbers + the outcome-cell tag
  s += `<text x="8" y="68" font-size="10.5" fill="${muted}" ${halo}>pulse</text>`
  for (let k = 1; k <= 7; k++) {
    s += `<text x="${b[k - 1] + 26}" y="68" text-anchor="middle" font-size="10.5" fill="${muted}" ${halo}>${k}</text>`
  }
  s += `<text x="480" y="68" text-anchor="middle" font-size="10" fill="${muted}" ${halo}>after pulse 7</text>`
  // input row
  s += `<text x="8" y="100" font-size="12" fill="${ink}" ${halo}>input x</text>`
  for (let k = 0; k < 7; k++) {
    s += `<rect x="${b[k] + 1.5}" y="80" width="49" height="32" rx="5" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.4"></rect>`
    s += `<text x="${b[k] + 26}" y="100" text-anchor="middle" font-size="13" fill="${xv[k] === '1' ? accent : muted}" ${xv[k] === '1' ? 'font-weight="bold"' : ''} ${halo}>${xv[k]}</text>`
  }
  // state row: 8 cells (7 present states + the outcome), cell 1 tagged reset
  s += `<text x="8" y="146" font-size="12" fill="${ink}" ${halo}>state AB</text>`
  for (let k = 0; k < 7; k++) {
    s += `<rect x="${b[k] + 1.5}" y="124" width="49" height="36" rx="5" fill="${accent2}" fill-opacity="0.07" stroke="${accent2}" stroke-width="1.4"></rect>`
    s += `<text x="${b[k] + 26}" y="143" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>${sv[k]}</text>`
  }
  s += `<text x="122" y="157" text-anchor="middle" font-size="9.5" fill="${muted}" ${halo}>reset</text>`
  s += `<rect x="461.5" y="124" width="37" height="36" rx="5" fill="${accent2}" fill-opacity="0.04" stroke="${accent2}" stroke-width="1.4" stroke-dasharray="5 4"></rect>`
  s += `<text x="480" y="143" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>${sv[7]}</text>`
  // output row: y = xB, firing cells tinted
  s += `<text x="8" y="191" font-size="12" fill="${ink}" ${halo}>output y = xB</text>`
  for (let k = 0; k < 7; k++) {
    if (yv[k] === '1') {
      s += `<rect x="${b[k] + 1.5}" y="172" width="49" height="32" rx="5" fill="${success}" fill-opacity="0.15" stroke="${success}" stroke-width="1.6"></rect>`
      s += `<text x="${b[k] + 26}" y="192" text-anchor="middle" font-size="13" font-weight="bold" fill="${success}" ${halo}>1</text>`
    } else {
      s += `<rect x="${b[k] + 1.5}" y="172" width="49" height="32" rx="5" fill="none" stroke="${muted}" stroke-width="1.2"></rect>`
      s += `<text x="${b[k] + 26}" y="192" text-anchor="middle" font-size="13" fill="${muted}" ${halo}>0</text>`
    }
  }
  // the worked-column note
  s += `<text x="97" y="224" font-size="11" fill="${ink}" ${halo}>column 3: state 01, x = 1 → y = 1, next state 11</text>`
  s += `</svg>`
  return s
}

export function dld62MintermMapsSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  // rows AB in Gray order 00, 01, 11, 10; columns x = 0, 1
  const rows = ['00', '01', '11', '10']
  const maps: { mx: number; title: string; ones: number[][]; result: string; col: boolean }[] = [
    { mx: 14, title: 'A(t+1) = Σm(3,7)', ones: [[1, 1], [2, 1]], result: '= xB', col: false },
    { mx: 162, title: 'B(t+1) = Σm(1,3,5,7)', ones: [[0, 1], [1, 1], [2, 1], [3, 1]], result: '= x', col: true },
    { mx: 310, title: 'y = Σm(3,7)', ones: [[1, 1], [2, 1]], result: '= xB', col: false },
  ]
  let s = ''
  s += `<svg viewBox="0 0 420 166" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="Three three-variable Karnaugh maps over A, B and x for the detector: A of t plus one equals Sigma m of 3 and 7, B of t plus one equals Sigma m of 1, 3, 5 and 7, and y equals Sigma m of 3 and 7, each with its chosen group">`
  for (const m of maps) {
    s += `<text x="${m.mx + 59}" y="20" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${m.title}</text>`
    s += `<text x="${m.mx + 24}" y="40" text-anchor="end" font-size="10" fill="${muted}" ${halo}>AB</text>`
    s += `<text x="${m.mx + 43}" y="40" text-anchor="middle" font-size="10" fill="${muted}" ${halo}>x=0</text>`
    s += `<text x="${m.mx + 69}" y="40" text-anchor="middle" font-size="10" fill="${muted}" ${halo}>x=1</text>`
    for (let r = 0; r < 4; r++) {
      s += `<text x="${m.mx + 24}" y="${57 + 22 * r + 4}" text-anchor="end" font-size="10.5" fill="${muted}" ${halo}>${rows[r]}</text>`
      for (let c = 0; c < 2; c++) {
        const isOne = m.ones.some(o => o[0] === r && o[1] === c)
        s += `<rect x="${m.mx + 30 + 26 * c}" y="${46 + 22 * r}" width="26" height="22" fill="${isOne ? accent : 'none'}" fill-opacity="${isOne ? 0.12 : 0}" stroke="${muted}" stroke-width="1"></rect>`
        s += `<text x="${m.mx + 43 + 26 * c}" y="${57 + 22 * r + 4}" text-anchor="middle" font-size="12" fill="${isOne ? accent : muted}" ${isOne ? 'font-weight="bold"' : ''} ${halo}>${isOne ? '1' : '0'}</text>`
      }
    }
    // the chosen group
    if (m.col) {
      s += `<rect x="${m.mx + 54}" y="44" width="30" height="92" rx="6" fill="none" stroke="${accent2}" stroke-width="1.8"></rect>`
    } else {
      s += `<rect x="${m.mx + 54}" y="66" width="30" height="48" rx="6" fill="none" stroke="${accent2}" stroke-width="1.8"></rect>`
    }
    s += `<text x="${m.mx + 59}" y="152" text-anchor="middle" font-size="12.5" font-weight="bold" fill="${accent2}" ${halo}>${m.result}</text>`
  }
  s += `</svg>`
  return s
}

export const blocks62c: Block[] = [
  // ------------------------------------------------------------------ section 7
  { kind: 'heading', text: 'Mealy versus Moore: where the output lives' },
  { kind: 'para', text: 'The XOR machine of the previous section ended on the two-letter convention — name the input first, the flip-flop second, as in $J_A = K_A = x$. With it, the algebraic picture of analysis was complete: diagram, table, equations, input functions. One property, however, has been shared by every machine in this lesson, and it deserves its name before we close. Ask: where does the output listen? The double-1 detector’s output $y = xB$ is an AND of one state variable and one input. The output is computed from the present state AND the present input, combinationally, the instant the input arrives. That is the **Mealy** character. The alternative — the **Moore** character — lets the output be a function of the state alone. Whatever the input does, the output can change only when a clock edge moves the state. In the diagram, the difference is where the output lives. A Mealy output rides the edge, labelled $input/output$, exactly as our detector’s $1/1$ edges do. A Moore output sits inside the circle, beside the state’s name, because no incoming edge can alter it.' },
  { kind: 'terms', items: [
    { term: 'Mealy machine', def: 'a clocked sequential circuit whose output is a function of the present state and the inputs together; in the state diagram the output rides the edges, labelled input/output, and it can change the instant the input changes. In five-year-old words: the machine answers the very moment you press the button — the answer rides on the press itself.' },
    { term: 'Moore machine', def: 'a clocked sequential circuit whose output is a function of the present state alone; in the state diagram the output sits inside the state circle, and it changes only when a clock edge moves the state. In five-year-old words: the machine answers only when the clock lets it — one slow tick later, but steady and calm.' },
  ] },
  { kind: 'formula', name: 'Mealy and Moore outputs', latex: 'y_{\\mathrm{Mealy}} = f(\\text{state},\\ x) \\qquad y_{\\mathrm{Moore}} = f(\\text{state})', note: 'The input variable may appear in a Mealy output function. It can never appear in a Moore one. The Moore output answers one clock later, and that latency is the price of the input-free output.' },
  { kind: 'para', text: 'The two characters are not rival machines. They are two encodings of one behaviour, and the trade between them is worth watching by hand on our own detector. The idea of a re-encode: keep what the machine knows, change only how it announces. Now, the detector’s three reachable states already carry meanings. $00$ is “no 1 pending”. $01$ is “exactly one consecutive 1 seen”. $11$ is “a run of two or more”. Those meanings are facts about the state alone. A Moore machine may read its output straight off such a meaning, because the meaning IS the state. So we re-name the ladder $S_0, S_1, S_2$, keep the binary codes, and move the announcement from the edge into the circle.' },
  { kind: 'example', title: 'Illustration 3. Re-encode the double-1 detector as a Moore machine', steps: [
    'Take the meanings the detector’s states already carry: $00$ is the idle state (no 1 pending), $01$ is “one consecutive 1 seen”, $11$ is “a run of two or more”. Each is a fact about the state alone. No input is needed to read it off.',
    'So, give the meanings names and codes: $S_0 = 00$ idle, $S_1 = 01$ one 1 seen, $S_2 = 11$ run of two or more. The announcement the machine owes the world is “a run of two or more has happened”. That is true exactly in $S_2$ — so the Moore output is $y = 1$ in $S_2$ and $y = 0$ in $S_0$ and $S_1$.',
    'Now, with the codes kept as the pair $AB$, that output rule is a single product of state variables: $y = AB$ — one in $11$, zero in $00$ and $01$. No $x$ appears in it at all.',
    'Check the transition census against the detector’s own table: under $x = 1$ the rows read $00 \\to 01$, $01 \\to 11$, $11 \\to 11$, which is $S_0 \\to S_1$, $S_1 \\to S_2$, $S_2 \\to S_2$ (absorbing). Under $x = 0$ every row of the table returns to $00$, so every state returns to $S_0$.',
    'Hence the Moore re-encode is a three-state ladder — $S_0 \\xrightarrow{x=1} S_1 \\xrightarrow{x=1} S_2 \\xrightarrow{x=1} S_2$, with every $x = 0$ edge pointing home to $S_0$ — and its entire output section is one line: $y = AB$.'
  ], answer: 'Three states $S_0 = 00$, $S_1 = 01$, $S_2 = 11$ with output $y = AB$ (1 only in $S_2$); on $x = 1$: $S_0 \\to S_1 \\to S_2 \\to S_2$; on $x = 0$: every state to $S_0$.' },
  { kind: 'table', caption: 'The Moore re-encode of the double-1 detector — the output column no longer depends on x', head: ['Present state', 'Code $AB$', 'Next, $x=0$', 'Next, $x=1$', 'Output $y = AB$'], rows: [
    ['$S_0$ — idle', '00', '$S_0$', '$S_1$', '0'],
    ['$S_1$ — one 1 seen', '01', '$S_0$', '$S_2$', '0'],
    ['$S_2$ — run of two or more', '11', '$S_0$', '$S_2$', '1'],
  ] },
  { kind: 'para', text: 'Now run both machines on the same witness input $0,1,1,0,1,1,1$ from reset and watch the clock, not the table. The Mealy detector fires during the pulse. At pulse 3 — the second member of the first run — the machine stands in state 01 while $x = 1$, so $y = xB = 1$ during that very pulse. At pulses 6 and 7 the same product fires again, and the full output list is $0,0,1,0,0,1,1$. The Moore re-encode receives the same input and walks the same ladder — $S_0, S_0, S_1, S_2, S_0, S_1, S_2$, with the outcome cell holding $S_2$ — but its output can only speak when the state speaks. It enters $S_2$ at pulse 3’s clock edge, so its first 1 lands during pulse 4, one clock later. And pulse 4 carries $x = 0$! The announcement says “I have seen two consecutive 1s”, and it says it during the pulse after the fact, regardless of what that pulse carries. The full Moore list is $0,0,0,1,0,0,1$: the same pattern, slid one pulse to the right. The second run repeats the slide — the Mealy fires at pulses 6 and 7, the Moore answers at pulse 7, and its echo of pulse 7 would land one pulse beyond the witness window.' },
  { kind: 'figure', caption: 'Mealy versus Moore on the witness input $0,1,1,0,1,1,1$: the input $x$, the Mealy output $y = xB$ firing during the qualifying pulses, and the Moore output $y = AB$ firing one clock later. The amber arrows mark the one-clock slide in each run of 1s.', svg: dld62MealyMooreSvg() },
  { kind: 'para', text: 'Here is the quiet surprise that makes this re-encode worth performing by hand: with the natural codes $S_0 = 00$, $S_1 = 01$, $S_2 = 11$, the flip-flop wiring does not change at all. Push the Moore census through the detector’s own input functions. From $S_0$ with $x = 1$, $D_A = xB = 1 \\cdot 0 = 0$ and $D_B = x = 1$, so the next state is $01$ — which is $S_1$, exactly where the ladder must go. From $S_1$ with $x = 1$, $D_A = 1 \\cdot 1 = 1$ and $D_B = 1$, giving $11 = S_2$. From $S_2$ the same product holds the machine at $11$. The ladder the Mealy machine walked is, wire for wire, the ladder the Moore machine walks. On the maps this becomes a one-map edit. The first two maps — $A(t+1) = \\Sigma m(3,7)$ and $B(t+1) = \\Sigma m(1,3,5,7)$ — carry over untouched. Only the third map is replaced. The Mealy $y$ groups the pair at $m_3, m_7$ into $xB$. The Moore $y = AB$ instead fills the whole $AB = 11$ row, and a group that spans both $x$ columns eliminates $x$ — the algebraic signature of a Moore output. The bill arrives as one gate. The Mealy machine borrowed its announcement from the AND gate it already needed (one gate, two jobs). The Moore machine must build a second AND for $y = AB$. Cleaner timing is not free; here it costs exactly one gate.' },
  { kind: 'figure', caption: 'The detector’s three functions as 3-variable maps over $(A, B, x)$, rows $AB$ in Gray order: the chosen groups are the vertical pair at $m_3, m_7$ — read $xB$, appearing twice — and the four-cell $x = 1$ column — read $x$. A Moore re-encode keeps the first two maps and replaces only the third.', svg: dld62MintermMapsSvg() },
  { kind: 'table', caption: 'Mealy versus Moore, the census in one glance', head: ['', 'Mealy form', 'Moore form'], rows: [
    ['Where the output lives', 'on the edge, labelled $input/output$', 'inside the circle, beside the state'],
    ['The output function', '$y = xB$ — state AND input', '$y = AB$ — state only'],
    ['On the witness $0,1,1,0,1,1,1$', 'fires during the pulse: $0,0,1,0,0,1,1$', 'fires one clock later: $0,0,0,1,0,0,1$'],
    ['States for a behaviour', 'typically fewer states', 'may need an extra state to say what the edge said'],
    ['Timing character', 'tracks the raw input — can move mid-cycle', 'settles with the state — blind to input glitches'],
  ] },
  { kind: 'callout', tone: 'insight', title: 'Which form should you reach for?', text: 'Reach **Mealy** when states are the scarce resource. A Mealy edge label reacts to the input on the spot. So a Mealy machine typically needs fewer states than the Moore twin announcing the same behaviour — sometimes a whole state less, since the Moore machine must remember in a state what the Mealy says on the edge. Reach **Moore** when timing is the scarce resource. The output is a function of settled flip-flop outputs alone. So after the brief settling window it is stable for the rest of the clock cycle — glitch-free in exactly the sense a combinational function of the raw input can never be, because the input $x$ simply cannot appear in $y = AB$. The price is stated in one clock: a Moore machine always answers one pulse later than its Mealy twin. Our detector is a comfortable case — both forms fit in three states and two flip-flops, and the whole difference lands in one output gate. But the trade, states against a clean clock, is general.' },
  // ------------------------------------------------------------------ section 8
  { kind: 'heading', text: 'The trace craft: reading a timing chart column by column' },
  { kind: 'para', text: 'The state table is a census, the diagram is a map, the equations are algebra. And the timing chart is the machine unfolded in time. A chart is drawn in rows but read in columns. One row per signal (the input $x$, the state $AB$, the output $y$), one column per clock pulse, with the clock’s rising edges ruling the column boundaries. The state row always runs one cell longer than the input row. Why? The reason is mechanical. The first cell holds the reset state the machine wakes in. Every later state cell is the outcome of the pulse to its left. So the final cell — the outcome of the last pulse — has no pulse to its right, and still it must be drawn. Reading order is the whole craft: top to bottom within a column, then one column right. A chart read row by row is noise. The same chart read column by column is the machine thinking.' },
  { kind: 'algorithm', title: 'Reading a timing chart, column by column', lines: [
    { code: 'set the first state cell to the reset state (here 00)', note: 'the direct inputs of lesson 6.1 deliver this before any pulse' },
    { code: 'read column k: present state (state row) and input (input row)' },
    { code: 'write the output during the pulse: y = xB — present state AND present input' },
    { code: 'apply the clock edge: next state = the state-table row for (present state, input); write it into the next state cell' },
    { code: 'advance to column k + 1 and repeat until the input row ends', note: 'the leftover final state cell is the outcome of the last pulse — the state row runs one cell longer by design' },
  ], note: 'Every column is one lookup in the state table: a timing chart is just the table with time running left to right.' },
  { kind: 'figure', caption: 'The pinned witness trace: the input row $0,1,1,0,1,1,1$, the state row $00, 00, 01, 11, 00, 01, 11$ with the outcome cell $11$, and the output row $0,0,1,0,0,1,1$. Column 3 is tinted: state 01 with $x = 1$ fires $y = 1$ during the pulse and the edge delivers 11.', svg: dld62TraceSvg() },
  { kind: 'para', text: 'Here is the pinned witness trace, drawn to the ritual. The reset fills the first state cell with $00$. Column 1: state $00$, input $0$ — output $y = 0 \\cdot 0 = 0$, edge delivers $00$. Column 2: state $00$, input $1$ — $y = 1 \\cdot 0 = 0$, edge delivers $01$. Column 3: state $01$, input $1$ — $y = 1 \\cdot 1 = 1$. The first fire! And the edge delivers $11$. Column 4: state $11$, input $0$ — $y = 0$, and the edge resets to $00$. Columns 5, 6 and 7 walk the same ladder again, outputs $0, 1, 1$, ending in the absorbing $11$. Now read off the rows. The state cells spell $00, 00, 01, 11, 00, 01, 11$ with the outcome cell holding $11$. The output row spells $0,0,1,0,0,1,1$. Every engine-pinned value, reproduced by seven table lookups.' },
  { kind: 'para', text: 'This is the craft’s payoff. A witness trace is the cheapest proof of life a circuit can offer. The habit to build is deliberate. After any analysis — and after any design, as 6.4’s procedure will demand of you — pick a short input that exercises the interesting rows. Then drive the machine through it by hand. A good witness is lazy but thorough. Our $0,1,1,0,1,1,1$ contains a run of two 1s (to test the fire), a 0 (to test the reset), and a run of three (to test the absorbing self-loop). Three behaviours, seven pulses, no waste. Then compare against the machine itself. In practice this is what a simulator does at scale, and the waveform viewer it prints IS this chart. The engine behind this chapter certified the run-of-1s law the same way, exhaustively on all sixteen inputs of length four. And when your hand trace and the table disagree, you have not merely found a bug. You have localised it to one column, one lookup, one row.' },
  { kind: 'callout', tone: 'warn', title: 'The three classic trace errors', text: 'First, the off-by-one: applying the clock edge first, then reading the output from the new state — Moore eyes on a Mealy machine. On our witness that error predicts $0,0,0,1,0,0,1$, exactly the Moore strip, instead of the true Mealy $0,0,1,0,0,1,1$. If you “predict” the Moore list while tracing the Mealy machine, you have made this error — not found a discovery. Second, forgetting the input in the output: $y = xB$ is not $B$. During column 4 the state is $11$ (so $B = 1$), yet $y = 0$ because $x = 0$. Third, drawing the state row the same length as the input row. That silently deletes the outcome cell and loses the final state $11$. All three errors are caught by the same two checks. The state row runs one cell longer. And every column is exactly one lookup in the table.' },
  // ------------------------------------------------------------------ section 9
  { kind: 'heading', text: 'Four instruments, one machine — and the road to 6.3' },
  { kind: 'para', text: 'The **state table** is the ground truth. It is complete by construction. The census law of the opening section guarantees $2^m$ state rows crossed with $2^n$ input columns, so nothing the machine can do is missing from it. Every other instrument is translated from it and checked against it. It is also the artifact the next lesson consumes. State reduction and state assignment both begin life as operations on a table — exactly like our detector’s eight rows, with the unreachable 10 hiding inside them.' },
  { kind: 'para', text: 'The **state diagram** is the specification humans argue over. The table is complete but unreadable at a glance. The diagram shows the machine’s character in one look — the three-step ladder of our detector with its absorbing 11 and its universal reset edge, the closed 4-cycle of the XOR machine under $x = 1$, the dashed circle of the unreachable state. Two audits live naturally in the picture. Reachability: which states can never occur from reset? Component structure: does the machine split under some input? Before any gate is drawn in practice, it is this picture that a team reviews and signs.' },
  { kind: 'para', text: 'The **state equations** are the algebra: $A(t+1) = \\Sigma m(3,7) = xB$, $B(t+1) = \\Sigma m(1,3,5,7) = x$, $y = \\Sigma m(3,7) = xB$. Each next-state column of the table is read as a minterm list over $(A, B, x)$ — the same Σ-craft chapter 2 taught on truth tables, now with a clock ticking through it. The D flip-flop shortcut lives here. With D flip-flops the next-state columns ARE the excitation; no excitation table is required. The JK route of the XOR machine, $A(t+1) = x \\oplus A$ and $B(t+1) = A \\oplus B$, shows the honest detour through the characteristic equation when the shortcut is not available.' },
  { kind: 'para', text: 'The **flip-flop input functions** are the wiring as algebra — $D_A = xB$, $D_B = x$, or $J_A = K_A = x$, $J_B = K_B = A$ — named by the two-letter convention: input first, flip-flop second. They are the bridge instrument. Analysis reads them off a schematic and pushes them through the characteristic equations to get the table. Design, in 6.4, writes them down from the table and hands them to the gates. They are also how a re-encode gets checked. Pushing the Moore census of section 7 through $D_A = xB$, $D_B = x$ and finding the ladder intact was the proof that the re-wiring touches only the output gate.' },
  { kind: 'para', text: 'Where does all of this go? Straight into 6.3, because a state table is not a record. It is raw material. Two states whose table rows agree everywhere are equivalent, and equivalent states merge. State reduction is the search for such mergers. 6.3 will watch a six-state machine shrink to four and hand back a whole flip-flop (three flip-flops, $2^3 = 8$ slots, compressed to two, $2^2 = 4$). State assignment then asks which binary codes the surviving states should carry. A free choice? Anything but free — the choice is priced in gate literals. And 6.4 closes the circle by running the machinery forward: design, with analysis — this lesson — as its final audit step.' },
  { kind: 'callout', tone: 'exam', title: 'The GATE lens', text: 'State-table completion is a repeat performer in the GATE exam’s Digital Logic section. Given a logic diagram, fill in the next-state and output columns. Given a state diagram, translate it into a table — and the reverse translation is asked too. Mealy-versus-Moore appears as output placement (edge label versus in-circle value) and as timing: which pulse fires the output, and what the Moore re-encode would print one clock later. Our witness $0,1,1,0,1,1,1$ with its two answers $0,0,1,0,0,1,1$ and $0,0,0,1,0,0,1$ is that drill in miniature. Flip-flop conversions from lesson 6.1 plus this lesson’s four instruments are, between them, most of the sequential-logic questions the exam asks.' },
  // ------------------------------------------------------------------ the quiz
  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'In the double-1 detector ($D_A = xB$, $D_B = x$, $y = xB$), the present state is $01$ and the input is $x = 1$. What happens?', options: [
      'Next state $10$, output $y = 0$',
      'Next state $11$, output $y = 1$',
      'Next state $00$, output $y = 0$',
      'Next state $11$, output $y = 0$',
      'Next state $01$, output $y = 1$',
    ], answer: 1, explain: 'Substitute directly: $D_A = xB = 1 \\cdot 1 = 1$ and $D_B = x = 1$, so the edge delivers $11$. The output also fires during this very pulse, $y = xB = 1$ — the second consecutive 1. That is option 1. Option 0 is wrong twice over: $D_A = 1$ sends the machine to 11, not 10 — and 10 is unreachable from 00 anyway. Option 2 describes the $x = 0$ behaviour, which resets every state to 00 with $y = 0$. Option 3 gets the state right but the output wrong: a Mealy output sees the present input, so $y = 1$, not 0. Option 4 has the state hold at 01 — impossible under $x = 1$, because $D_B = x = 1$ forces $B$ to 1. Holding is the $x = 0$ story.' },
    { q: 'The witness input $0,1,1,0,1,1,1$ drives the Mealy detector to outputs $0,0,1,0,0,1,1$. What does the honest Moore re-encode ($S_0 = 00$, $S_1 = 01$, $S_2 = 11$, $y = AB$) output on the same input, cycle by cycle?', options: [
      '$0,0,1,0,0,1,1$ — identical, pulse for pulse',
      '$1,1,0,1,1,0,0$ — the complement',
      '$0,0,1,1,0,0,1$',
      '$0,0,0,1,0,0,1$ — the same pattern, one clock later',
      '$0,1,1,0,1,1,1$ — it echoes the input',
    ], answer: 3, explain: 'A Moore output depends on the state alone. The state changes only at a clock edge, so every fire slides one pulse to the right: the machine enters $S_2$ at pulse 3’s edge and announces $y = AB = 1$ during pulse 4, giving $0,0,0,1,0,0,1$ — option 3. Option 0 would require the output to see the input during the pulse — precisely the Mealy property the re-encode removes. Option 1 invents a complement: re-encoding changes the timing of an announcement, never its meaning. Option 2 is a near miss that fires a pulse too early on the first run — during pulse 3 the Moore machine is still in $S_1 = 01$, where $y = 0 \\cdot 1 = 0$. Option 4 mistakes the output for an echo of the input. The detector reports runs of two consecutive 1s, not the input itself.' },
    { q: 'The XOR machine has $J_A = K_A = x$ and $J_B = K_B = A$. With $x = 1$ held and the start state $00$, which cycle do the states trace?', options: [
      '$00 \\to 10 \\to 01 \\to 11 \\to 00$',
      '$00 \\to 01 \\to 10 \\to 11 \\to 00$',
      '$00 \\to 10 \\to 11 \\to 01 \\to 00$',
      '$00 \\to 01 \\to 11 \\to 10 \\to 00$',
      'Every state self-loops; nothing moves',
    ], answer: 0, explain: 'With $x = 1$, $A(t+1) = x \\oplus A$ flips $A$ every pulse, while $B(t+1) = A \\oplus B$ flips $B$ exactly when $A = 1$. From 00 the walk runs 10, then 01, then 11, then back to 00 — a reflected walk, the pinned 4-cycle, which is option 0. Options 1 and 3 are straight binary counts. They would need $B$ to answer to $x$ or to the clock, not to $A$. Option 2 swaps the middle hops: from 10 ($A = 1$, $B = 0$) the next state is 01 — $A$ flips back while $B$ flips — not 11. Option 4 confuses the machine with its own $x = 0$ behaviour. Under $x = 0$ only 00 and 01 self-loop (with 10 and 11 exchanging), and under $x = 1$ nothing holds, because $A$ toggles every pulse.' },
    { q: 'Expanded over the variables $(A, B, x)$, the detector’s next-state function $B(t+1) = x$ is which minterm list?', options: [
      '$\\Sigma m(3,7)$',
      '$\\Sigma m(2,3,6,7)$',
      '$\\Sigma m(1,3,5,7)$',
      '$\\Sigma m(0,2,4,6)$',
      '$\\Sigma m(1,5)$',
    ], answer: 2, explain: '$B(t+1) = x$ is 1 whenever $x = 1$, whatever $A$ and $B$ are — the four minterms with a 1 in the $x$ position: $(0,0,1) = m_1$, $(0,1,1) = m_3$, $(1,0,1) = m_5$, $(1,1,1) = m_7$, so $\\Sigma m(1,3,5,7)$ — option 2. Option 0 is $A(t+1) = xB$ (and also the output $y$): both of its 1s require $B = 1$. Option 1 is the function $B$ alone — state feedback that ignores the input entirely. Option 3 is $x′$, the complement column. Option 4 is $B′x$, which quietly drops the two states where $B = 1$ — exactly the states the detector’s fire depends on.' },
    { q: 'Which statement about state 10 of the double-1 detector is true?', options: [
      'It is reached from 00 by the input sequence 1, 0',
      'It is reached from 01 by a single input of 1',
      'It must be eliminated before the circuit can work',
      'In state 10 the detector outputs $y = 1$ whenever $x = 1$',
      'From reset it can never occur, so its table rows may be treated as synthesis don’t-cares — provided a reset to 00 is guaranteed',
    ], answer: 4, explain: 'The reachability census from reset 00 pins the reachable set at exactly $\\{00, 01, 11\\}$. State 10 never occurs, so its rows are free for a minimizer — the classic synthesis don’t-care, conditional on the reset being real. That is option 4. Option 0 fails on the walk: 00 with $x = 1$ goes to 01, and 01 with $x = 0$ returns to 00 — no route enters 10. Option 1 names the detect edge itself: 01 with $x = 1$ goes to 11, not 10. Option 2 overstates the case: the wired circuit works perfectly with 10 sitting unvisited in its table. An unreachable state is harmless, never a fault. Option 3 mis-evaluates the output: $y = xB$ and $B = 0$ in state 10, so $y = 0$ there — the wired row sends 10 with $x = 1$ to 01 with $y = 0$.' },
  ] },
  // ------------------------------------------------------------------ exercises
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Drive the double-1 detector from reset $00$ with the witness input $0,1,1,0,1,1,1$. List the state present during each pulse, the output during each pulse, and the state after the final pulse.', solution: [
        'Take the reset: before any pulse the machine sits in $00$, and that value fills the first state cell.',
        'So, pulse 1 finds state $00$ with $x = 0$: $y = xB = 0 \\cdot 0 = 0$, and a 0 sends every state to $00$ — the next state cell also reads $00$.',
        'Now, pulse 2 finds $00$ with $x = 1$: $y = 1 \\cdot 0 = 0$, next state $01$. Pulse 3 finds $01$ with $x = 1$: $y = 1 \\cdot 1 = 1$ — the first fire, during the pulse — and the edge delivers $11$.',
        'Check pulse 4: state $11$ with $x = 0$ gives $y = 0$ and resets to $00$; pulses 5, 6, 7 then walk $00 \\to 01 \\to 11 \\to 11$ with outputs $0, 1, 1$.',
        'Hence the state cells read $00, 00, 01, 11, 00, 01, 11$ across the pulses, the outputs read $0,0,1,0,0,1,1$, and the outcome cell after pulse 7 holds $11$.'
      ], answer: 'Present states during the pulses: $00, 00, 01, 11, 00, 01, 11$; outputs $0,0,1,0,0,1,1$; after pulse 7 the state is $11$ — the full state list $00, 00, 01, 11, 00, 01, 11, 11$ including reset.', figures: [
        { caption: 'The witness trace: input row, state row, output row — $y$ fires on the second and later pulses of each run of 1s.', svg: dld62TraceSvg() },
      ] },
      { q: 'Use the run-of-1s law to predict the detector’s output on the input $1,1,1,1$ from reset, then confirm every pulse against the state table.', solution: [
        'Take the law: $y = 1$ exactly on the second and every later member of a run of consecutive 1s — the engine checked it on all sixteen inputs of length four.',
        'So, the input $1,1,1,1$ is a single run of length four: the law predicts $y = 0,1,1,1$ — quiet on the first 1, firing on the second, third and fourth.',
        'Now, confirm from the table: pulse 1 finds $00$ with $x = 1$ — next state $01$, $y = 0$; pulse 2 finds $01$ with $x = 1$ — next state $11$, $y = 1$.',
        'Check pulse 3: state $11$ is absorbing under $x = 1$ — next state $11$ again, $y = 1$; pulse 4 repeats the same row, $11 \\to 11$ with $y = 1$.',
        'Hence table and law agree: $y = 0,1,1,1$, with the state list $00, 01, 11, 11, 11$.'
      ], answer: '$y = 0,1,1,1$; the states walk $00 \\to 01 \\to 11 \\to 11 \\to 11$.' },
    ] },
    { level: 'L2', questions: [
      { q: 'Drive the Moore re-encode ($S_0 = 00$, $S_1 = 01$, $S_2 = 11$, output $y = AB$) with the same witness input $0,1,1,0,1,1,1$. List the output during each pulse and compare with the Mealy detector.', solution: [
        'Take the reset state $S_0 = 00$: its Moore output is $y = AB = 0 \\cdot 0 = 0$, announced during every pulse the machine spends there.',
        'So, pulses 1 and 2: the machine sits in $S_0$ with outputs $0, 0$; pulse 2’s edge moves it to $S_1 = 01$, where $y = 0 \\cdot 1 = 0$.',
        'Now, pulse 3: state $S_1$ with $x = 1$ — the second consecutive 1 — yet $y = AB = 0$ still, because the Moore output cannot see $x$; the edge delivers $S_2 = 11$.',
        'Check pulse 4: state $S_2$, so $y = 1 \\cdot 1 = 1$ — the fire lands during pulse 4, one clock after the Mealy fire at pulse 3, and pulse 4 carries $x = 0$. That same $x = 0$ edge then resets the machine to $S_0$.',
        'Hence pulses 5, 6, 7 walk $S_0 \\to S_1 \\to S_2 \\to S_2$ with outputs $0, 0, 1$, giving the full Moore list $0,0,0,1,0,0,1$ — the Mealy list $0,0,1,0,0,1,1$ slid one pulse later.'
      ], answer: 'Moore outputs $0,0,0,1,0,0,1$ — the Mealy pattern $0,0,1,0,0,1,1$ arriving one clock later.', figures: [
        { caption: 'The two timelines aligned: the Mealy fire during each qualifying pulse, the Moore fire one clock after it.', svg: dld62MealyMooreSvg() },
      ] },
      { q: 'Draw 3-variable maps over $(A, B, x)$ for $A(t+1) = \\Sigma m(3,7)$, $B(t+1) = \\Sigma m(1,3,5,7)$ and $y = \\Sigma m(3,7)$; choose the minimal groups and read off the simplified functions.', solution: [
        'Take the frame: rows $AB$ in Gray order $00, 01, 11, 10$; columns $x = 0, 1$; a cell’s address over $(A, B, x)$ is its minterm index.',
        'So, place the 1s: $A(t+1)$ gets $m_3$ at $(AB, x) = (01, 1)$ and $m_7$ at $(11, 1)$; $B(t+1)$ gets the entire $x = 1$ column, all four minterms $m_1, m_3, m_5, m_7$. $y$ repeats the $A(t+1)$ pair.',
        'Now, group on the first map: the two 1s sit vertically adjacent in the $x = 1$ column across rows $01$ and $11$; the pair holds $x = 1$ and $B = 1$ while $A$ varies — read $xB$.',
        'Check the second map: the four-cell column spans all four rows, so both $A$ and $B$ drop out — read $x$, a one-literal next-state function.',
        'Hence $A(t+1) = xB$, $B(t+1) = x$ and $y = xB$ — the wired equations of the detector, recovered by pure map reading: chapter 3’s craft applied to a table with a clock on it.'
      ], answer: '$A(t+1) = xB$, $B(t+1) = x$, $y = xB$ — one vertical pair (twice) and one full column.', figures: [
        { caption: 'The three maps with the chosen groups: the pair at $m_3, m_7$ reading $xB$ on the A and y maps, and the four-cell $x = 1$ column reading $x$.', svg: dld62MintermMapsSvg() },
      ] },
    ] },
    { level: 'L3', questions: [
      { q: 'State 10 of the detector is unreachable from reset. (a) What does the wired circuit do from 10 under each input? (b) Why may a synthesizer treat those two table rows as don’t-cares, and what is the licence’s condition?', solution: [
        'Take the wired equations $D_A = xB$, $D_B = x$, $y = xB$ and evaluate them from the present state $AB = 10$.',
        'So, with $x = 0$: $D_A = 0 \\cdot 0 = 0$ and $D_B = 0$ — next state $00$ with $y = 0$, one clean-up pulse and the machine rejoins the ladder. With $x = 1$: $D_A = 1 \\cdot 0 = 0$ and $D_B = 1$ — next state $01$ ($S_1$), again with $y = 0$.',
        'Now, observe: both destinations, $00$ and $01$, lie inside the reachable set $\\{00, 01, 11\\}$. Even a bad wake-up in 10 rejoins the working machine in a single pulse, so the wired circuit self-recovers.',
        'Check the licence: the reachability census is taken from reset $00$ and pins the reachable set at exactly $\\{00, 01, 11\\}$; rows the machine can never visit impose no behaviour, so a minimizer may resolve them however it likes — chapter 3.4’s don’t-care craft, now earned by reachability rather than granted by a specification.',
        'Hence (a) from 10: $x = 0 \\to 00$ with $y = 0$, $x = 1 \\to 01$ with $y = 0$; (b) the rows are synthesis don’t-cares provided a reset to $00$ is genuinely guaranteed through the direct inputs — and 6.4 will ask exactly this question about a counter’s unused states.'
      ], answer: 'From 10 the wired machine goes to $00$ (when $x = 0$) or $01$ (when $x = 1$), both with $y = 0$; the rows are don’t-cares for synthesis as long as the reset to 00 is guaranteed.' },
      { q: 'The XOR machine has $J_A = K_A = x$ and $J_B = K_B = A$. Hold $x = 1$ and start from $00$: show that the machine walks a closed four-state cycle, then say where $x = 0$ sends each of the four states.', solution: [
        'Take the characteristic-equation route: with $J_A = K_A = x = 1$, flip-flop $A$ toggles every pulse, $A(t+1) = x \\oplus A$; with $J_B = K_B = A$, flip-flop $B$ toggles exactly when $A = 1$, so $B(t+1) = A \\oplus B$.',
        'So, from $00$: pulse 1 flips $A$ and holds $B$ (for $A$ was 0) — the state becomes $10$. Pulse 2 flips $A$ back and flips $B$ (for $A$ was 1) — the state becomes $01$.',
        'Now, pulse 3 flips $A$ and holds $B$ — $11$; pulse 4 flips both — $00$: the cycle closes after four pulses as $00 \\to 10 \\to 01 \\to 11 \\to 00$, a reflected walk, not a binary count.',
        'Check $x = 0$: now $A$ holds, since $A(t+1) = 0 \\oplus A = A$, while $B$ still answers to $A$: from $00$ and from $01$ (where $A = 0$) the machine self-loops; from $10$ and $11$ (where $A = 1$) the pair exchanges, $10 \\leftrightarrow 11$.',
        'Hence under $x = 1$ the graph is one closed 4-cycle $00 \\to 10 \\to 01 \\to 11 \\to 00$; under $x = 0$ it splits into two self-loops ($00$, $01$) and one exchanging pair ($10 \\leftrightarrow 11$) — two components.'
      ], answer: 'Under $x = 1$: the closed cycle $00 \\to 10 \\to 01 \\to 11 \\to 00$; under $x = 0$: self-loops on $00$ and $01$, with $10$ and $11$ exchanging.' },
    ] },
  ] },
]

// ---------------------------------------------------------------------------
// Lesson 6.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson62: Lesson = {
  id: 'dld-analysis-sequential-circuits',
  number: '6.2',
  title: 'Analysis of Clocked Sequential Circuits',
  concepts: ['analysis as design run backwards: the four instruments', 'the double-1 detector flagship DA=xB, DB=x, y=xB and its 8-row state table', 'the state diagram with input/output edge labels and the Mealy reading', 'state equations as minterm censuses over (A,B,x)', 'the XOR machine JA=KA=x, JB=KB=A: A(t+1) = x XOR A', 'the two-letter flip-flop input function convention', 'Mealy versus Moore: the 3-state re-encode and the one-clock shift', 'unreachable states as synthesis don’t-cares'],
  objectives: ['state the census law: m flip-flops give 2^m state rows and n inputs give 2^n columns', 'derive the detector state table on all 8 rows and read its run-of-1s law', 'translate both ways between state table, state diagram and state equations', 'analyse a JK machine: substitute its input functions into the characteristic equation', 're-encode a Mealy detector as a Moore machine and predict the one-clock output shift', 'identify unreachable states and say when their rows are don’t-cares'],
  prerequisites: ['dld-flip-flops-triggering', 'dld-canonical-standard-forms', 'dld-map-method-two-three-vars'],
  sources: ['cs-dld-mano-ch6', 'cs-dld-nptel-seq'],
  blocks: [...blocks62a, ...blocks62b, ...blocks62c],
}

// ==================== seat 63 — part-dld63-a.ts ====================

// ---------------------------------------------------------------------------
// Seat 6.3 — part A (sections 1-4): the two cost levers; the equivalence law;
// the 6-to-4 reduction flagship; the equivalence witness. CS RUN 29 swarm.
// ---------------------------------------------------------------------------

export function dld63ReductionSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const warn = '#d97706'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const r = 34
  const p0 = { x: 100, y: 210 }
  const p1 = { x: 300, y: 120 }
  const p2 = { x: 300, y: 330 }
  const p3 = { x: 540, y: 120 }
  const p4 = { x: 540, y: 330 }
  const p5 = { x: 720, y: 210 }
  const faded = ' stroke-dasharray="7 4"'

  // straight arrow from a toward b, trimmed by trimA at the tail and trimB at the head
  const arrow = (
    a: { x: number; y: number },
    b: { x: number; y: number },
    trimA: number,
    trimB: number,
    color: string,
    w: number,
    dash: string,
  ): string => {
    const dx = b.x - a.x
    const dy = b.y - a.y
    const len = Math.sqrt(dx * dx + dy * dy)
    const ux = dx / len
    const uy = dy / len
    const x1 = (a.x + ux * trimA).toFixed(1)
    const y1 = (a.y + uy * trimA).toFixed(1)
    const x2 = (b.x - ux * trimB).toFixed(1)
    const y2 = (b.y - uy * trimB).toFixed(1)
    const bx = b.x - ux * (trimB + 11)
    const by = b.y - uy * (trimB + 11)
    const nx = -uy
    const ny = ux
    return (
      `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"${dash}></line>` +
      `<path d="M ${x2} ${y2} L ${(bx + nx * 4.5).toFixed(1)} ${(by + ny * 4.5).toFixed(1)} L ${(bx - nx * 4.5).toFixed(1)} ${(by - ny * 4.5).toFixed(1)} Z" fill="${color}"></path>`
    )
  }

  let s = ''
  s += `<svg viewBox="0 0 820 500" role="img" aria-label="State diagram of the six-state machine p0 to p5. p0 branches to p1 on input 0 and to p2 on input 1; p2 folds into p1 and p4 folds into p3 along violet merge arrows; the surviving four-state machine p0, p1, p3, p5 is drawn bold; p5 returns to p0 on input 0 with output 1 and loops on input 1 with output 0.">`

  // ---- the doomed duplicate lanes first (dashed, faded) ----
  s += arrow(p0, p2, 38, 40, warn, 1.5, faded) // p0, x=1: into the doomed p2
  s += arrow(p2, p3, 38, 40, warn, 1.5, faded) // p2, x=0 lane (identical to p1's)
  s += arrow(p2, p4, 38, 40, warn, 1.5, faded) // p2, x=1 lane (identical to p1's)
  s += arrow(p4, p5, 38, 40, warn, 1.5, faded) // p4, both lanes (identical to p3's)
  // the crossing of p1->p4 over p2->p3 at (420, 225) is broken by a white hop
  s += `<line x1="410.2" y1="216.4" x2="429.8" y2="233.6" stroke="#ffffff" stroke-width="7"></line>`
  s += arrow(p1, p4, 38, 40, warn, 1.5, faded) // p1's original x=1 lane into p4

  // ---- the reduced machine (bold) ----
  s += arrow(p0, p1, 38, 40, accent, 2.2, '') // reduced: both inputs, z=0
  s += arrow(p1, p3, 38, 40, accent, 2.2, '') // reduced: both inputs, z=0
  s += arrow({ x: 574, y: 130 }, { x: 688, y: 187 }, 0, 0, accent, 2.2, '') // p3, x=0 road
  s += arrow({ x: 566, y: 146 }, { x: 682, y: 199 }, 0, 0, accent, 2.2, '') // p3, x=1 road
  // the return arc p5 -> p0 (x=0, z=1)
  s += `<path d="M 718 243 C 680 450, 140 450, 100 244" fill="none" stroke="${accent}" stroke-width="2.2"></path>`
  s += `<path d="M 100 244 L 106.5 253.9 L 97.7 255.7 Z" fill="${accent}"></path>`
  // p5 self-loop (x=1, z=0)
  s += `<path d="M 750 236 Q 788 210, 750 184" fill="none" stroke="${accent}" stroke-width="2.2"></path>`
  s += `<path d="M 750 184 L 761.6 186.5 L 756.6 193.9 Z" fill="${accent}"></path>`

  // ---- the merge arrows (violet) ----
  s += `<line x1="300" y1="292" x2="300" y2="162" stroke="${accent2}" stroke-width="2"></line>`
  s += `<path d="M 300 158 L 304.5 169 L 295.5 169 Z" fill="${accent2}"></path>`
  s += `<line x1="540" y1="292" x2="540" y2="162" stroke="${accent2}" stroke-width="2"></line>`
  s += `<path d="M 540 158 L 544.5 169 L 535.5 169 Z" fill="${accent2}"></path>`

  // ---- states ----
  const state = (c: { x: number; y: number }, label: string, color: string, doomed: boolean): string =>
    `<circle cx="${c.x}" cy="${c.y}" r="${r}" fill="${color}" fill-opacity="${doomed ? 0.07 : 0.1}" stroke="${color}" stroke-width="${doomed ? 1.6 : 2.4}"${doomed ? ' stroke-dasharray="6 4"' : ''}></circle>` +
    `<text x="${c.x}" y="${c.y + 5}" text-anchor="middle" font-size="14" fill="${ink}" ${halo}>${label}</text>`
  s += state(p0, 'p0', accent, false)
  s += state(p1, 'p1', accent, false)
  s += state(p2, 'p2', warn, true)
  s += state(p3, 'p3', accent, false)
  s += state(p4, 'p4', warn, true)
  s += state(p5, 'p5', accent, false)

  // ---- edge labels ----
  const lbl = (x: number, y: number, t: string, color: string, size = 12): string =>
    `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" fill="${color}" ${halo}>${t}</text>`
  s += lbl(184, 146, '0/0 · 1/0', accent) // p0 -> p1 (reduced: both inputs, z=0)
  s += lbl(419, 104, '0/0 · 1/0', accent) // p1 -> p3 (reduced: both inputs, z=0)
  s += lbl(636, 140, '0/0', accent) // p3 -> p5, x=0 road
  s += lbl(630, 200, '1/1', accent) // p3 -> p5, x=1 road
  s += lbl(410, 412, '0/1', accent) // p5 -> p0 return arc
  s += lbl(772, 174, '1/0', accent) // p5 self-loop
  s += lbl(191, 286, '1/0', warn) // p0 -> p2 (original x=1 lane)
  s += lbl(385, 222, '1/0', warn) // p1 -> p4 (original x=1 lane)
  s += lbl(446, 179, '0/0', warn) // p2 -> p3
  s += lbl(420, 352, '1/0', warn) // p2 -> p4
  s += lbl(648, 300, '0/0 · 1/1', warn) // p4 -> p5 (both lanes)
  s += lbl(250, 224, '≡', accent2, 15)
  s += lbl(250, 242, 'same row', accent2, 10.5)
  s += lbl(590, 224, '≡', accent2, 15)
  s += lbl(590, 242, 'same row', accent2, 10.5)
  s += lbl(54, 176, 'start', muted, 11)

  // ---- legend ----
  const lstart = (x: number, y: number, t: string, color: string): string =>
    `<text x="${x}" y="${y}" font-size="11" fill="${color}" ${halo}>${t}</text>`
  s += lstart(60, 442, 'bold — the reduced four-state machine', accent)
  s += lstart(60, 460, 'dashed — the original’s doomed lanes', warn)
  s += lstart(60, 478, 'violet — the merges p2 → p1 and p4 → p3', accent2)

  s += `</svg>`
  return s
}

export function dld63RefinementSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const warn = '#d97706'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'

  // one block: rounded rect + a chip per state
  const block = (x: number, cy: number, states: string[], color: string, strong = false): string => {
    const width = 54 + 42 * (states.length - 1)
    let b = ''
    b += `<rect x="${x}" y="${cy - 26}" width="${width}" height="52" rx="10" fill="${color}" fill-opacity="0.06" stroke="${color}" stroke-width="${strong ? 2 : 1.6}"></rect>`
    states.forEach((st, i) => {
      const cx = x + 27 + 42 * i
      b += `<circle cx="${cx}" cy="${cy}" r="17" fill="${color}" fill-opacity="0.16" stroke="${color}" stroke-width="1.4"></circle>`
      b += `<text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${st}</text>`
    })
    return b
  }

  // small dashed connector between a parent block and its child
  const conn = (x1: number, y1: number, x2: number, y2: number): string => {
    const dx = x2 - x1
    const dy = y2 - y1
    const len = Math.sqrt(dx * dx + dy * dy)
    const ux = dx / len
    const uy = dy / len
    const bx = x2 - ux * 8
    const by = y2 - uy * 8
    return (
      `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${muted}" stroke-width="1.2" stroke-dasharray="4 3"></line>` +
      `<path d="M ${x2} ${y2} L ${(bx - uy * 3.5).toFixed(1)} ${(by + ux * 3.5).toFixed(1)} L ${(bx + uy * 3.5).toFixed(1)} ${(by - ux * 3.5).toFixed(1)} Z" fill="${muted}"></path>`
    )
  }

  let s = ''
  s += `<svg viewBox="0 0 700 512" role="img" aria-label="Partition refinement of the six states: round 0 holds all six states in one block; round 1 splits by output signature into three blocks; round 2 splits by successor blocks into four blocks; round 3 is unchanged, so the partition is stable at four classes.">`

  // round 0 — one block, all six states
  s += block(120, 84, ['p0', 'p1', 'p2', 'p3', 'p4', 'p5'], muted)
  // round 1 — split by output signature
  s += block(120, 188, ['p0', 'p1', 'p2'], accent)
  s += block(278, 188, ['p3', 'p4'], accent2)
  s += block(394, 188, ['p5'], warn)
  // round 2 — split by successor blocks
  s += block(120, 292, ['p0'], accent)
  s += block(192, 292, ['p1', 'p2'], accent)
  s += block(306, 292, ['p3', 'p4'], accent2)
  s += block(420, 292, ['p5'], warn)
  // round 3 — identical partition, drawn strong
  s += block(120, 396, ['p0'], accent, true)
  s += block(192, 396, ['p1', 'p2'], accent, true)
  s += block(306, 396, ['p3', 'p4'], accent2, true)
  s += block(420, 396, ['p5'], warn, true)

  // connectors parent -> child
  s += conn(252, 110, 189, 162) + conn(252, 110, 326, 162) + conn(252, 110, 421, 162)
  s += conn(189, 214, 147, 266) + conn(189, 214, 240, 266)
  s += conn(326, 214, 354, 266) + conn(421, 214, 447, 266)
  s += conn(147, 318, 147, 370) + conn(240, 318, 240, 370) + conn(354, 318, 354, 370) + conn(447, 318, 447, 370)

  // row labels
  const rowlab = (y1: number, name: string, y2: number, sub: string): string =>
    `<text x="16" y="${y1}" font-size="13" fill="${ink}" ${halo}>${name}</text>` +
    `<text x="16" y="${y2}" font-size="10.5" fill="${muted}" ${halo}>${sub}</text>`
  s += rowlab(82, 'Round 0', 100, 'one block')
  s += rowlab(186, 'Round 1', 204, 'by outputs')
  s += rowlab(290, 'Round 2', 308, 'by successors')
  s += rowlab(394, 'Round 3', 412, 'stable')

  // right-hand annotations
  const note = (x: number, y: number, t: string): string =>
    `<text x="${x}" y="${y}" font-size="11" fill="${muted}" ${halo}>${t}</text>`
  s += note(402, 78, 'the optimistic start —')
  s += note(402, 94, 'all six states guessed equivalent')
  s += note(466, 182, 'states stay together only if')
  s += note(466, 198, 'outputs match: (0,0) (0,1) (1,0)')
  s += note(492, 278, 'p0 splits from {p1, p2} —')
  s += note(492, 294, 'successors in different blocks')

  // the stability pill
  s += `<rect x="492" y="372" width="192" height="32" rx="16" fill="${success}" fill-opacity="0.08" stroke="${success}" stroke-width="1.6"></rect>`
  s += `<text x="588" y="393" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>stable — no further splits</text>`

  // the takeaway strip
  s += `<rect x="120" y="442" width="544" height="48" rx="10" fill="${success}" fill-opacity="0.07" stroke="${success}" stroke-width="1.4"></rect>`
  s += `<text x="392" y="471" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>4 classes → 4 states → 2 flip-flops — the reduction 6 → 4 saves a flip-flop</text>`

  s += `</svg>`
  return s
}

export const blocks63a: Block[] = [
  { kind: 'heading', text: '6.3 State Reduction and State Assignment' },
  { kind: 'para', text: 'A big machine is designed in stages, like a toy built from a box. First come words. Then the words become a state diagram — little circles and arrows. Then the diagram becomes a state table: a list whose rows are lettered states — $p_0$, $p_1$, $p_2$, … — still made of nothing but paper. Paper is cheap. Flip-flops are not. (A flip-flop is the tiny one-bit memory box inside the computer, and a state is one setting the machine can sit in.) At this lettered stage the designer holds two independent levers, and this lesson pulls both. Lever one, **state reduction**, asks whether the table carries more states than the behaviour needs. If nothing the machine outputs can ever tell two states apart, one of them is dead weight. Delete it. That can — can, not must — remove a flip-flop from the circuit. Lever two, **state assignment**, asks a different question entirely: once the state count is settled, which binary code should each letter receive? The flip-flops stay put. But the codes decide how tangled the combinational logic between them grows — the difference between a next-state function of one literal and one of six. (A literal is one named piece of a logic sum, like the $x$ in $Ax$.)' },
  { kind: 'para', text: 'Keep the levers in separate hands, because they pull on different toys. Reduction pulls on the **flip-flops themselves** — the memory boxes. A machine with $S$ states needs $m = \\lceil \\log_2 S \\rceil$ of them. So a shrink that crosses a power of two removes a flip-flop outright. That box is precious: by the package census of section 5.5 it is the most expensive component on the board, and it is the very device section 1.6 first met as the storage register. Assignment pulls only on the **combinational logic** — the wiring between the boxes. The flip-flop count is fixed. But every code choice rewrites the truth tables feeding the flip-flop inputs, and the gate census of section 2.4 prices those tables literal by literal. Confuse the levers and you fix the wrong thing. Later in this lesson, a pure change of codes — not one flip-flop touched — will cut a machine’s logic by a third.' },
  { kind: 'callout', tone: 'warn', title: 'The honest scope law: reduction preserves only the external contract', text: 'Reduction throws away everything inside — the states visited, their names, even their number. It saves exactly one thing: the input-output behaviour observed at the terminals, from the designated start state. So ask one question before any merge. Is this machine judged by its output wire? Or is it judged by its state sequence? A sequence detector is judged at the wire: reducible. A binary counter is the opposite. Its whole product IS its state sequence — the codes 000, 001, 010, … it walks are the outputs. So merging two counter states to save a row destroys the count the machine exists to perform. The GATE exam’s Digital Logic section probes exactly this boundary: reduction applies when behaviour is read at the terminals, never when the flip-flop contents are the deliverable.' },
  { kind: 'terms', items: [
    { term: 'State reduction', def: 'deleting states that are equivalent to other states, without altering the machine’s external input-output behaviour — the first cost lever of sequential synthesis. Two states behave like twins; one twin goes home.' },
    { term: 'State assignment', def: 'choosing which binary code each lettered state receives in the flip-flops (also called state encoding); the second cost lever — it changes the combinational logic, never the flip-flop count.' },
    { term: 'Equivalent states', def: 'two states that produce the same output and equivalent successors for every input — twins no experiment can tell apart; formalized in the law below and found in practice by partition refinement.' },
    { term: 'External behaviour', def: 'what a watcher at the terminals sees: the mapping from input sequences to output sequences, measured from the designated start state — the only thing reduction promises to preserve.' },
  ] },
  { kind: 'heading', text: 'The equivalence law' },
  { kind: 'para', text: 'The merging lever runs on one law. Take two states $p$ and $q$. Call them **equivalent** — written $p \\equiv q$ — exactly when two things hold at once: for every input, both states produce the same output, and both states move to the same state or to equivalent states. When two states are equivalent, one may be removed without altering the input-output relationship. Why? Every experiment the terminals can run is answered identically from either. Write $\\delta(s, x)$ for the next state from $s$ on input $x$, and $z(s, x)$ for the output emitted. The law then reads:' },
  { kind: 'equation', latex: 'p \\equiv q \\iff \\big(\\, z(p, x) = z(q, x) \\;\\text{ and }\\; \\delta(p, x) \\equiv \\delta(q, x) \\;\\text{ for every input } x \\,\\big)', note: 'The equivalence law: same outputs now, and successors equivalent under this very same law. The rule points at itself. That self-reference is why we need a patient procedure, not a one-shot test.' },
  { kind: 'para', text: 'Notice what the law demands. To certify $p \\equiv q$, you must already know whether their successors are equivalent. The definition chases its own tail. A direct test is therefore impossible. A patient process is not. So run the definition as a sorting game instead. Begin by guessing optimistically that all states are equivalent — one single block — and destroy the guess wherever it fails. Does a block hold states that disagree on outputs? It can never be merged, so split it. Does a block agree on outputs but hide a failure one step ahead — two states sending some input into different blocks? Then the law’s second clause fails, so split again. Each round consults the previous round’s blocks. So a split anywhere can force more splits somewhere else on the next pass — the cascade. That is why the loop must run until a full round changes nothing.' },
  { kind: 'algorithm', title: 'Partition refinement — the state-minimization procedure', lines: [
    { code: 'P ← one block holding every state', note: 'round 0: the happiest possible guess — all states equivalent' },
    { code: 'split every block by output signature', note: 'states may stay together only if their outputs agree for every input' },
    { code: 'split every block by successor blocks', note: 'using the previous round’s blocks: for every input, the next states must land in the same block' },
    { code: 'repeat until a round changes nothing', note: 'the partition is stable — nothing left to split' },
    { code: 'keep one state per block; redirect every arrow', note: 'each block becomes one state of the reduced machine' },
  ], note: 'Each round either splits at least one block or stops. A partition of $n$ states can grow to at most $n$ blocks, so the procedure always ends.' },
  { kind: 'para', text: 'Two honest questions about the procedure. Does it stop? Every round either splits at least one block or changes nothing. And a partition of $n$ states can grow to at most $n$ blocks. So the splitting cannot continue forever — the loop terminates. Is its answer right? If the law holds between two states, no round ever separates them. Their output signatures agree. And their successors land in the same block inductively, round after round. If the law fails, some round catches it: an output disagreement immediately, a successor disagreement one round after the blocks holding those successors part company. Stability, in other words, is exactly the equivalence law holding everywhere at once. The classes of the stable partition are the equivalence classes of the machine, and the reduced machine keeps one state per class.' },
  { kind: 'callout', tone: 'theorem', title: 'Equivalence is an equivalence relation', text: 'The relation $\\equiv$ on states is reflexive ($p \\equiv p$), symmetric (from $p \\equiv q$ follows $q \\equiv p$) and transitive (from $p \\equiv q$ and $q \\equiv r$ follows $p \\equiv r$). Why care? Transitivity is the workhorse. It makes the states fall into complete classes instead of a pairwise tangle of merges, so the reduced machine needs exactly one state per class. And the stable partition of the refinement procedure IS that class list.' },
  { kind: 'heading', text: 'The reduction flagship: six states to four' },
  { kind: 'para', text: 'Here is the machine this lesson was built around. It is ours — not the classic textbook specimen — engineered so that the reduction pays in real hardware. It has one input $x$, one output $z$ and six states $p_0$ through $p_5$, with the output listed per input in the Mealy style of section 6.2. Its full state table is pinned below. Every later claim — the merges, the census, the witness — is checked against exactly these entries. Can you spot the twin rows before we name them?' },
  { kind: 'table', caption: 'The pinned six-state machine: one input $x$, one output $z$. Read row $p_0$ as: on $x=0$ go to $p_1$ and emit $z=0$; on $x=1$ go to $p_2$ and emit $z=0$. Two pairs of rows are identical — that is the redundancy reduction removes.', head: ['Present state', 'Next state, $x=0$', 'Next state, $x=1$', '$z$ at $x=0$', '$z$ at $x=1$'], rows: [
    ['$p_0$', '$p_1$', '$p_2$', '0', '0'],
    ['$p_1$', '$p_3$', '$p_4$', '0', '0'],
    ['$p_2$', '$p_3$', '$p_4$', '0', '0'],
    ['$p_3$', '$p_5$', '$p_5$', '0', '1'],
    ['$p_4$', '$p_5$', '$p_5$', '0', '1'],
    ['$p_5$', '$p_0$', '$p_5$', '1', '0'],
  ] },
  { kind: 'para', text: 'Read the table as a journey with two lanes. From $p_0$ the input picks a lane: $x = 0$ walks to $p_1$, and $x = 1$ walks to $p_2$. One step on, the lanes act like identical twins: $p_1$ and $p_2$ both send $x = 0$ to $p_3$ and $x = 1$ to $p_4$, both humming $z = 0$ as they go. A step later the lanes meet again: $p_3$ and $p_4$ both drop into $p_5$ on either input, and they say $z = 1$ only when the input is 1. And $p_5$ is the exit door. On $x = 0$ it shouts $z = 1$ and goes home to $p_0$. On $x = 1$ it sits quiet at $z = 0$ and stays put. The output signatures sort the states at a glance: $p_0$, $p_1$, $p_2$ all read $(0, 0)$; $p_3$, $p_4$ read $(0, 1)$; $p_5$ alone reads $(1, 0)$.' },
  { kind: 'example', title: 'Illustration 1. Walk both merges on the state table', steps: [
    'Take the table and scan row pairs for identical rows — the easy case of the equivalence law, where the successors are not merely equivalent but literally equal. Rows $p_1$ and $p_2$ both read: on $x = 0$ go to $p_3$ emitting $z = 0$; on $x = 1$ go to $p_4$ emitting $z = 0$. Same outputs, same successors. So the law certifies $p_1 \\equiv p_2$ — the direct merge.',
    'So, delete the $p_2$ row and rewrite every $p_2$ in the next-state columns as $p_1$. Exactly one entry changes: $p_0$’s $x = 1$ successor becomes $p_1$. Five rows remain.',
    'Now re-scan the rewritten table — the cascade: each merge rewrites other rows, so the scan must run again before the table settles. Rows $p_3$ and $p_4$ both read: on $x = 0$ go to $p_5$ emitting $z = 0$; on $x = 1$ go to $p_5$ emitting $z = 1$. Same outputs, and their common successor $p_5$ is a single state. So the law certifies $p_3 \\equiv p_4$ with no circularity at all.',
    'Delete the $p_4$ row and rewrite $p_4$ as $p_3$ wherever it appears: only $p_1$’s $x = 1$ successor changes, now landing on $p_3$. Four rows remain — the rewrite cascaded one lane over.',
    'Check the survivors. From $p_0$ both inputs now go to $p_1$ with $z = 0$. From $p_1$ both go to $p_3$ with $z = 0$. From $p_3$ both go to $p_5$, with $z = 0$ on $x = 0$ and $z = 1$ on $x = 1$. From $p_5$, $x = 0$ returns to $p_0$ with $z = 1$, while $x = 1$ self-loops with $z = 0$. No two rows are identical. And the refinement census below confirms that no two are equivalent in the deeper, recursive sense: the reduction is complete at four states.',
    'Hence the reduced machine keeps the states $\\{p_0, p_1, p_3, p_5\\}$ with the redirect map $p_2 \\to p_1$ and $p_4 \\to p_3$. Six states in, four states out — and a flip-flop saved, as the counting below shows.',
  ], answer: 'The reduced table keeps only $p_0$, $p_1$, $p_3$, $p_5$; the merges are $p_2 \\to p_1$ (direct — identical rows) and $p_4 \\to p_3$ (confirmed on the rewritten table — the cascade).' },
  { kind: 'figure', caption: 'The reduction panel: the six-state machine of the table. The dashed lanes are the doomed duplicates — $p_2$ folding into $p_1$ and $p_4$ into $p_3$, along the violet merge arrows. The bold four-state cycle $p_0 \\to p_1 \\to p_3 \\to p_5 \\to p_0$ is the survivor that ships. Edge labels are input/output pairs; the bold 0/0 · 1/0 marks an edge both inputs now traverse with the same output.', svg: dld63ReductionSvg() },
  { kind: 'table', caption: 'The reduced machine: four states, one flip-flop fewer. Both lanes out of $p_0$ now land on $p_1$, and both lanes out of $p_1$ land on $p_3$ — the duplicate lanes have fused.', head: ['Present state', 'Next state, $x=0$', 'Next state, $x=1$', '$z$ at $x=0$', '$z$ at $x=1$'], rows: [
    ['$p_0$', '$p_1$', '$p_1$', '0', '0'],
    ['$p_1$', '$p_3$', '$p_3$', '0', '0'],
    ['$p_3$', '$p_5$', '$p_5$', '0', '1'],
    ['$p_5$', '$p_0$', '$p_5$', '1', '0'],
  ] },
  { kind: 'para', text: 'The row-scan worked because both merges happened to be identical-row pairs. The refinement procedure is the general instrument. Run it on the same machine, and it both reproduces the merges and proves that no third one hides. Round 0 is the optimistic guess: one block holding all six states. Round 1 splits by output signature. The $(0, 0)$ states $p_0$, $p_1$, $p_2$ hold together, the $(0, 1)$ states $p_3$, $p_4$ hold together, and $p_5$’s $(1, 0)$ stands alone — three blocks. Round 2 splits by successor blocks, consulting round 1’s partition. $p_0$ sends both inputs into the first block, while $p_1$ and $p_2$ send both inputs into the second. So $\\{p_0, p_1, p_2\\}$ tears into $\\{p_0\\}$ and $\\{p_1, p_2\\}$. The block $\\{p_3, p_4\\}$ holds — both of its states send every input to $p_5$’s block. And $\\{p_5\\}$ has nothing to split. Four blocks. Round 3 applies the same test and finds no block whose states disagree. The partition is stable at four classes, and the classes are exactly the reduced machine’s states.' },
  { kind: 'table', caption: 'The refinement census: each round either splits a block or confirms stability. Round 3 equals round 2, so the partition is stable at four classes — the equivalence classes of the machine.', head: ['Round', 'Partition', 'Classes'], rows: [
    ['0 — start', '$\\{p_0, p_1, p_2, p_3, p_4, p_5\\}$', '1'],
    ['1 — by output signature', '$\\{p_0, p_1, p_2\\}$  $\\{p_3, p_4\\}$  $\\{p_5\\}$', '3'],
    ['2 — by successor blocks', '$\\{p_0\\}$  $\\{p_1, p_2\\}$  $\\{p_3, p_4\\}$  $\\{p_5\\}$', '4'],
    ['3 — unchanged', '$\\{p_0\\}$  $\\{p_1, p_2\\}$  $\\{p_3, p_4\\}$  $\\{p_5\\}$', '4 (stable)'],
  ] },
  { kind: 'figure', caption: 'The partition-refinement census: round 0’s single block splits by output signature in round 1, by successor blocks in round 2 ($p_0$ leaves $\\{p_1, p_2\\}$), and round 3 finds nothing left to split — stable at four classes, hence four states, hence two flip-flops.', svg: dld63RefinementSvg() },
  { kind: 'para', text: 'Now price the saving in hardware, like counting candles on a cake. Six states need $\\lceil \\log_2 6 \\rceil = 3$ flip-flops — $2^3 = 8$ codes, with two spare. Four states need $\\lceil \\log_2 4 \\rceil = 2$ — $2^2 = 4$ codes, with none to spare. So the reduction did not merely tidy the state list: it removed a flip-flop from the circuit. Here is the honest contrast the classics skate over. The famous textbook reduction takes a seven-state machine down to five states and saves no hardware at all. Why not? Seven states need three flip-flops ($2^2 = 4$ codes cannot hold seven), and five states still need three ($2^2 = 4$ cannot hold five either). States vanish; silicon stays. Our machine was engineered to sit astride the boundary. It enters with six states inside $2^3 = 8$ and leaves with four inside $2^2 = 4$. The excitation maps shrink from three state variables to two besides, so every function that had to span eight codes now spans four. That is the don’t-care room section 3.4 taught us to spend, arriving here as a dividend.' },
  { kind: 'callout', tone: 'insight', title: 'Why crossing the boundary matters', text: 'A reduction removes a flip-flop only when the state count crosses a power of two. Ours crosses $8 \\to 4$: six states in (three flip-flops), four states out (two). The classic $7 \\to 5$ reduction crosses nothing — three flip-flops before and after. That is why the flagship was built at six states. The merges $p_2 \\to p_1$ and $p_4 \\to p_3$ delete real silicon: the flip-flop itself, its wiring, its clock load, and — in the ROM and PLA implementations of section 5.4 — a whole address bit of the logic-as-memory array.' },
  { kind: 'formula', name: 'Flip-flops needed for S states', latex: 'm = \\lceil \\log_2 S \\rceil', note: 'The census behind the saving: 6 states force 3 flip-flops ($2^3 = 8$), 4 states force 2 ($2^2 = 4$). A reduction removes hardware exactly when it crosses one of these power-of-two boundaries.' },
  { kind: 'heading', text: 'The equivalence witness' },
  { kind: 'para', text: 'A merge is a claim: that no input sequence, applied from the start state $p_0$, will ever let the terminals tell the six-state original from the four-state reduction. Claims about every sequence deserve a witness. So watch one sequence make the trip through both machines at once. The input is $0, 1, 0, 0, 1, 1, 0, 1$ — eight bits chosen to exercise every merge. The walk passes through $p_2$’s lane and $p_4$’s, exactly where the two machines must disagree internally.' },
  { kind: 'table', caption: 'The witness input $0, 1, 0, 0, 1, 1, 0, 1$ from $p_0$, walked through both machines. The transition columns disagree at steps 2, 5 and 6 — exactly the merged states — while both output columns read $0, 0, 0, 1, 0, 0, 0, 0$.', head: ['Step', 'Input $x$', 'Original: state → next', '$z$', 'Reduced: state → next', '$z$'], rows: [
    ['1', '0', '$p_0 \\to p_1$', '0', '$p_0 \\to p_1$', '0'],
    ['2', '1', '$p_1 \\to p_4$', '0', '$p_1 \\to p_3$', '0'],
    ['3', '0', '$p_4 \\to p_5$', '0', '$p_3 \\to p_5$', '0'],
    ['4', '0', '$p_5 \\to p_0$', '1', '$p_5 \\to p_0$', '1'],
    ['5', '1', '$p_0 \\to p_2$', '0', '$p_0 \\to p_1$', '0'],
    ['6', '1', '$p_2 \\to p_4$', '0', '$p_1 \\to p_3$', '0'],
    ['7', '0', '$p_4 \\to p_5$', '0', '$p_3 \\to p_5$', '0'],
    ['8', '1', '$p_5 \\to p_5$', '0', '$p_5 \\to p_5$', '0'],
  ] },
  { kind: 'para', text: 'Follow the two state columns side by side. The machines run in lockstep through step 1 — both leave $p_0$ for $p_1$ — and then part ways inside. Step 2 finds the original stepping $p_1 \\to p_4$ while the reduction steps $p_1 \\to p_3$ (the $p_3 \\equiv p_4$ merge). Step 5 finds $p_0 \\to p_2$ against $p_0 \\to p_1$ (the $p_1 \\equiv p_2$ merge). Step 6 finds $p_2 \\to p_4$ against $p_1 \\to p_3$ — both merges at once. The original’s full state sequence is $p_0, p_1, p_4, p_5, p_0, p_2, p_4, p_5, p_5$. The reduction’s is $p_0, p_1, p_3, p_5, p_0, p_1, p_3, p_5, p_5$. They differ at three of the nine positions — wherever the original lingers in a doomed state. But the output columns never notice: both machines emit $0, 0, 0, 1, 0, 0, 0, 0$. The lone 1 is step 4, where both sit at $p_5$ reading $x = 0$ — the reset shout, identical in both machines because $p_5$ was never merged.' },
  { kind: 'para', text: 'One witness is a sanity check, not a proof. So the engine behind this chapter ran the brute-force census: every one of the $2^8 = 256$ input sequences of length eight, applied from $p_0$ to both machines, produces identical output strings — all 256 agree, no exceptions. Even that is evidence rather than a guarantee, since it fixes the length at eight. The guarantee is the refinement argument, which covers sequences of every length at once. Stability of the partition means the equivalence law holds at every state, and the law composes step after step for as long as inputs keep arriving. Had any one of the 256 disagreed, the merge would have been falsified on the spot. A single disagreeing sequence is a complete refutation — that is what makes the census worth running. Together they close the case: the state sequences differ, the input-output contract does not.' },
  { kind: 'callout', tone: 'theorem', title: 'Equivalent, not identical', text: 'The reduction preserves the contract, not the circuit. On the witness walk the two machines are internally different at three of the nine positions of the state sequence. Yet no terminal experiment can expose the difference — that is precisely what $p_1 \\equiv p_2$ and $p_3 \\equiv p_4$ mean. Keep that boundary in mind when a question asks whether two circuits are ‘the same’. Same contract, yes. Same machine, no.' },
  { kind: 'para', text: 'The first lever is now pulled as far as it goes for this machine. Six states became four, and a flip-flop left the board with the contract intact. The second lever waits. Which two-bit codes should $p_0$, $p_1$, $p_3$ and $p_5$ receive? To answer, we first need the designer’s reverse gear — the excitation tables that run from a desired transition back to the inputs that cause it. Then we need a counting argument for how many distinct codings exist. And then a pricing contest among them, where one assignment turns a six-literal function into a single literal and cuts the whole machine’s logic by a third.' },
]

// ==================== seat 63 — part-dld63-b.ts ====================

// ---------------------------------------------------------------------------
// Seat 6.3 — part B (sections 5-6): excitation tables; state assignment.
// CS RUN 29 swarm.
// ---------------------------------------------------------------------------

// The pricing triptych: the reduced four-state machine built with D flip-flops
// under all three distinct assignments — 15 / 10 / 13 literal verdicts, the
// one-literal winner highlighted.
export function dld63PricingSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const success = '#059669'
  const warn = '#d97706'
  const neutral = '#64748b'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'

  const panels = [
    {
      x: 12,
      title: 'Assignment 1',
      winner: false,
      tone: warn,
      codes: [['p0', '00'], ['p1', '01'], ['p3', '10'], ['p5', '11']],
      rows: [
        { f: 'A', expr: 'A′B + AB′ + Ax', n: '6', hot: false },
        { f: 'B', expr: 'B′ + Ax', n: '3', hot: false },
        { f: 'z', expr: 'AB′x + ABx′', n: '6', hot: false },
      ],
      total: 'total 15 literals',
    },
    {
      x: 260,
      title: 'Assignment 2',
      winner: true,
      tone: success,
      codes: [['p0', '00'], ['p1', '01'], ['p3', '11'], ['p5', '10']],
      rows: [
        { f: 'A', expr: 'B + Ax', n: '3', hot: false },
        { f: 'B', expr: 'A′', n: '1', hot: true },
        { f: 'z', expr: 'AB′x′ + ABx', n: '6', hot: false },
      ],
      total: 'total 10 — the winner',
    },
    {
      x: 508,
      title: 'Assignment 3',
      winner: false,
      tone: neutral,
      codes: [['p0', '00'], ['p1', '11'], ['p3', '01'], ['p5', '10']],
      rows: [
        { f: 'A', expr: 'A′ + B′x', n: '3', hot: false },
        { f: 'B', expr: 'A′B′ + AB', n: '4', hot: false },
        { f: 'z', expr: 'A′Bx + AB′x′', n: '6', hot: false },
      ],
      total: 'total 13 literals',
    },
  ]

  let s = ''
  s += `<svg viewBox="0 0 760 330" role="img" aria-label="The pricing triptych: three state assignments of the same four-state machine priced in D flip-flop literals, with totals 15, 10 (the winner) and 13">`
  for (const p of panels) {
    // the panel card
    s += `<rect x="${p.x}" y="16" width="232" height="300" rx="10" fill="${p.winner ? success : muted}" fill-opacity="${p.winner ? 0.06 : 0.04}" stroke="${p.winner ? success : '#94a3b8'}" stroke-width="${p.winner ? 2 : 1.2}"></rect>`
    s += `<text x="${p.x + 24}" y="44" font-size="14" font-weight="700" fill="${ink}" ${halo}>${p.title}</text>`
    if (p.winner) {
      s += `<rect x="${p.x + 148}" y="29" width="72" height="17" rx="8.5" fill="${success}"></rect>`
      s += `<text x="${p.x + 184}" y="41" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff" letter-spacing="1">WINNER</text>`
    }
    // the assignment table (state → code)
    s += `<rect x="${p.x + 52}" y="58" width="128" height="76" rx="4" fill="${muted}" fill-opacity="0.05" stroke="#94a3b8" stroke-width="1"></rect>`
    s += `<line x1="${p.x + 112}" y1="58" x2="${p.x + 112}" y2="134" stroke="#94a3b8" stroke-width="0.8"></line>`
    for (let i = 1; i < 4; i++) {
      s += `<line x1="${p.x + 52}" y1="${58 + 19 * i}" x2="${p.x + 180}" y2="${58 + 19 * i}" stroke="#94a3b8" stroke-width="0.6"></line>`
    }
    p.codes.forEach(([st, code], i) => {
      const by = 58 + 19 * i + 13.5
      s += `<text x="${p.x + 82}" y="${by}" text-anchor="middle" font-size="11" font-weight="600" fill="#334155" ${halo}>p<tspan font-size="8" dy="2">${st[1]}</tspan></text>`
      s += `<text x="${p.x + 142}" y="${by}" text-anchor="middle" font-size="11" font-weight="700" fill="${accent}" ${halo}>${code}</text>`
    })
    // the literal-cost ledger
    s += `<text x="${p.x + 24}" y="158" font-size="9" font-weight="600" fill="#94a3b8" letter-spacing="0.5">LITERAL COST · D FLIP-FLOPS</text>`
    p.rows.forEach((r, i) => {
      const y = 182 + 22 * i
      if (r.f === 'z') {
        s += `<text x="${p.x + 24}" y="${y}" font-size="11.5" font-weight="600" fill="${muted}" ${halo}>z</text>`
      } else {
        s += `<text x="${p.x + 24}" y="${y}" font-size="11.5" font-weight="600" fill="${muted}" ${halo}>D<tspan font-size="8" dy="2">${r.f}</tspan></text>`
      }
      s += `<text x="${p.x + 54}" y="${y}" font-size="11.5" font-weight="${r.hot ? '800' : '500'}" fill="${r.hot ? success : ink}" ${halo}>${r.expr}</text>`
      s += `<text x="${p.x + 208}" y="${y}" text-anchor="end" font-size="13" font-weight="700" fill="${r.hot ? success : ink}" ${halo}>${r.n}</text>`
    })
    // the verdict bar
    s += `<rect x="${p.x + 20}" y="240" width="192" height="28" rx="6" fill="${p.tone}" fill-opacity="${p.winner ? 0.14 : 0.12}" stroke="${p.tone}" stroke-width="${p.winner ? 1.5 : 1.1}"></rect>`
    s += `<text x="${p.x + 116}" y="259" text-anchor="middle" font-size="12.5" font-weight="700" fill="${p.tone}" ${halo}>${p.total}</text>`
    // the footnote
    if (p.winner) {
      s += `<text x="${p.x + 116}" y="290" text-anchor="middle" font-size="10" font-weight="600" fill="${success}" ${halo}>D<tspan font-size="7.5" dy="2">B</tspan><tspan dy="-2"> is the single literal A′</tspan></text>`
    } else if (p.title === 'Assignment 3') {
      s += `<text x="${p.x + 116}" y="290" text-anchor="middle" font-size="10" fill="${muted}" ${halo}>D<tspan font-size="7.5" dy="2">B</tspan><tspan dy="-2"> pays for the swap</tspan></text>`
    } else {
      s += `<text x="${p.x + 116}" y="290" text-anchor="middle" font-size="10" fill="${muted}" ${halo}>the plain binary-order code</text>`
    }
  }
  s += `</svg>`
  return s
}

// The assignment-count ladder: 4 states / 2 FFs → 3 distinct assignments;
// 5 states / 3 FFs → 140; 6 → 420; 7 → 840 — with the counting formula.
export function dld63OrbitsSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'

  const rungs = [
    { line1: '4 states · 2 flip-flops · N = 4', line2: '4! / (0! · 2² · 2!) = 24 / 8', count: '3', w: 20, cw: 9, ours: true },
    { line1: '5 states · 3 flip-flops · N = 8', line2: '8! / (3! · 2³ · 3!) = 40320 / 288', count: '140', w: 139, cw: 26, ours: false },
    { line1: '6 states · 3 flip-flops · N = 8', line2: '8! / (2! · 2³ · 3!) = 40320 / 96', count: '420', w: 240, cw: 26, ours: false },
    { line1: '7 states · 3 flip-flops · N = 8', line2: '8! / (1! · 2³ · 3!) = 40320 / 48', count: '840', w: 340, cw: 26, ours: false },
  ]

  let s = ''
  s += `<svg viewBox="0 0 760 300" role="img" aria-label="The assignment-count ladder: 3 distinct assignments for 4 states in 2 flip-flops, then 140 for 5 states, 420 for 6 and 840 for 7, with the counting formula">`
  // the formula band
  s += `<rect x="16" y="14" width="728" height="46" rx="10" fill="${accent}" fill-opacity="0.06" stroke="${accent}" stroke-opacity="0.35" stroke-width="1"></rect>`
  s += `<text x="380" y="34" text-anchor="middle" font-size="13.5" font-weight="700" fill="${ink}" ${halo}>N! / ( (N − S)! · 2<tspan font-size="9" dy="-4">m</tspan><tspan dy="4"> · m! ) with N = 2</tspan><tspan font-size="9" dy="-4">m</tspan></text>`
  s += `<text x="380" y="51" text-anchor="middle" font-size="10" fill="${muted}" ${halo}>N = 2<tspan font-size="7.5" dy="-3">m</tspan><tspan dy="3"> codes available · S lettered states to seat · m flip-flops</tspan></text>`
  // the ladder rungs
  for (let i = 0; i < rungs.length; i++) {
    const r = rungs[i]
    const y0 = 74 + 50 * i
    s += `<text x="28" y="${y0 + 15}" font-size="11.5" font-weight="600" fill="${ink}" ${halo}>${r.line1}</text>`
    s += `<text x="28" y="${y0 + 31}" font-size="10" fill="${muted}" ${halo}>${r.line2}</text>`
    s += `<rect x="300" y="${y0 + 4}" width="${r.w}" height="22" rx="5" fill="${accent}" fill-opacity="0.16" stroke="${accent}" stroke-width="1.2"></rect>`
    const cx = 300 + r.w + 10
    s += `<text x="${cx}" y="${y0 + 20}" font-size="15" font-weight="800" fill="${accent}" ${halo}>${r.count}</text>`
    s += `<text x="${cx + r.cw + 5}" y="${y0 + 20}" font-size="9.5" fill="${muted}" ${halo}>distinct</text>`
    if (r.ours) {
      s += `<text x="${cx + r.cw + 50}" y="${y0 + 20}" font-size="9.5" font-weight="600" fill="${success}" ${halo}>— our machine</text>`
    }
  }
  s += `<text x="380" y="278" text-anchor="middle" font-size="9.5" fill="#94a3b8" ${halo}>bar lengths on a square-root scale — the count 3 would vanish on a linear scale</text>`
  s += `</svg>`
  return s
}

export const blocks63b: Block[] = [
  { kind: 'heading', text: 'Excitation tables: the designer’s reverse gear' },
  { kind: 'para', text: "Every flip-flop we have met in this chapter arrived with a characteristic table — a forward lookup. Hand it the present state and the inputs, and it answers “what will the next state be?” The D flip-flop owns the shortest law in the book, $Q(t+1) = D$. The RS answers with $Q(t+1) = S + R'Q$. The JK answers with $Q(t+1) = JQ' + K'Q$. The toggle answers with $Q(t+1) = T \\oplus Q$. All four read the same way — inputs in, next state out. That is the **analysis** direction: the exact direction 6.2 used when it took wired circuits apart and predicted them row by row." },
  { kind: 'para', text: "Design runs the film backwards. By synthesis time the state table has already settled every transition. When the machine sits in $p_0$ and the input reads $x = 0$, the next state shall be $p_1$ — decided, not asked. So the designer’s question flips. It is no longer “what happens if I apply these inputs?” It is now “which inputs must I apply to make exactly this transition happen?” Reverse the characteristic table and you hold the answer key: an **excitation table**, one row per possible transition $Q \\to Q(t+1)$, and in the columns the input values that license it. This little table is the hinge of the whole design procedure. The state table hands its transitions to the excitation table. The excitation table hands its X-rich columns to the K-maps of 3.1 and 3.2. And 4.1’s six-step combinational recipe takes over from there." },
  { kind: 'callout', tone: 'definition', title: 'Excitation table', text: "The design-time lookup of a flip-flop: for each of the four transitions $0 \\to 0$, $0 \\to 1$, $1 \\to 0$ and $1 \\to 1$, the input values that produce it, with a don’t-care X wherever an input has no influence on the outcome. The characteristic table maps inputs to next state; the excitation table maps the transition to the required inputs. In five-year-old words: it is the recipe card read backwards — you point at the cake you want, and the card tells you which knobs to turn. And where a knob cannot spoil anything, the card just says X: turn it however you like." },
  { kind: 'para', text: "The RS flip-flop shows where the don’t-cares come from. Its law is $Q(t+1) = S + R'Q$, and the pair $S = R = 1$ is the one forbidden combination — the one switch setting nobody may ever touch. Take the four transitions one at a time, and let the algebra volunteer its own freedom." },
  { kind: 'derivation', title: 'Deriving the RS excitation table row by row', statement: "For each transition $Q \\to Q(t+1)$, find every input pair $(S, R)$ that the law $Q(t+1) = S + R'Q$ permits, then compress the answer to its shortest form.", steps: [
    { label: 'Row 0 → 0', formula: "Q(t+1) = 0", explanation: "With $Q = 0$ the law collapses to $Q(t+1) = S$. The flip-flop is empty, so $R$ has nothing to release and cannot matter. Setting $S = 0$ holds the 0; $S = 1$ would set it, which this row forbids. So $S = 0$ while $R$ floats free — the entry is $0\\,X$." },
    { label: 'Row 0 → 1', formula: "Q(t+1) = 1", explanation: "With $Q = 0$ the law is still $Q(t+1) = S$, so $S = 1$ is forced. And since $S$ and $R$ may not both be 1, $R = 0$ is forced too. Setting is the only route — the entry is $1\\,0$." },
    { label: 'Row 1 → 0', formula: "Q(t+1) = 0", explanation: "With $Q = 1$ the law reads $Q(t+1) = S + R'$. To drive it to 0, both products must die: $S = 0$ and $R' = 0$, that is $R = 1$. Clearing is the only route — the entry is $0\\,1$." },
    { label: 'Row 1 → 1', formula: "Q(t+1) = 1", explanation: "With $Q = 1$ we need $S + R' = 1$, with $S$ and $R$ never both 1. Either $S = 1$, $R = 0$ (set a flip-flop that is already set) or $S = 0$, $R = 0$ (hold). Both keep $R = 0$, and $S$ floats — the entry is $X\\,0$." },
  ], result: "The RS excitation table: $0 \\to 0$ needs $S\\,R = 0\\,X$; $0 \\to 1$ needs $1\\,0$; $1 \\to 0$ needs $0\\,1$; $1 \\to 1$ needs $X\\,0$. Two of the eight entries are don’t-cares — one on each holding row." },
  { kind: 'table', caption: 'The excitation-table family: what each flip-flop type needs to make each transition happen (X = don’t-care — an input the transition does not constrain)', head: ['Transition', 'S', 'R', 'J', 'K', 'D', 'T'], rows: [
    ['$0 \\to 0$', '0', 'X', '0', 'X', '0', '0'],
    ['$0 \\to 1$', '1', '0', '1', 'X', '1', '1'],
    ['$1 \\to 0$', '0', '1', 'X', '1', '0', '1'],
    ['$1 \\to 1$', 'X', '0', 'X', '0', '1', '0'],
  ] },
  { kind: 'para', text: "Now ask the same four questions of the JK law $Q(t+1) = JQ' + K'Q$, and watch the don’t-cares multiply. With $Q = 0$, the term $K'Q$ is dead no matter what $K$ reads. So $K$ floats on both rows that leave 0, and $J$ alone chooses between holding and setting. With $Q = 1$, the term $JQ'$ is dead. So $J$ floats on both rows that leave 1, and $K$ alone chooses between holding and clearing. Every JK row frees exactly one input: $0\\,X$, $1\\,X$, $X\\,1$, $X\\,0$. Four don’t-cares in eight entries — half of every JK-driven map is unconstrained before the first cover is drawn. A whole half-map, free. Really." },
  { kind: 'para', text: "This is the chapter-3 craft coming home. In 3.4 a don’t-care was a cell the specification never visits — free to join whichever cover made the bigger block. Here an excitation don’t-care is a cell the flip-flop itself does not care about — free in exactly the same way. When a design fills its $J$ and $K$ maps, every X in this table lands on the map as an X, and the covers grow fat on it. In 6.4, the JK route through a six-state counter will beat the D route by three literals (10 against 13) on precisely this account. A flip-flop that doesn’t care is a discount coupon. It whispers: “draw me into your biggest group.”" },
  { kind: 'para', text: "The D and T columns are X-free, and each buys a different simplicity instead. D’s excitation table is its characteristic equation standing still — $D = Q(t+1)$. So designing a D input is pure transcription: copy the next-state column of the state table straight into the map. No translation layer at all. That is exactly why the pricing experiment below runs on D flip-flops. With D, whatever the maps cost is charged purely to the assignment, not to excitation cleverness. T’s table is the XOR lens, $T = Q \\oplus Q(t+1)$. T is 1 exactly on the two rows where the bit must change, and 0 on the two rows where it rests. Toggle when you change. Rest when you don’t." },
  { kind: 'para', text: "A quick visit to the machine this lesson has been carrying since the reduction. The survivor’s first row sends $p_0$ to $p_1$ under both inputs, and one of the codes we price below writes $p_0 = 00$ and $p_1 = 01$. On that row, the A bit holds 0 while the B bit climbs $0 \\to 1$. The excitation table reads off the wiring demands instantly: for A, the row $0 \\to 0$ demands $J\\,K = 0\\,X$ (or $S\\,R = 0\\,X$); for B, the row $0 \\to 1$ demands $J\\,K = 1\\,X$. The row leaving $p_5$ under $x = 0$ is a $11 \\to 00$ plunge in that code — both bits take the $1 \\to 0$ row, $X\\,1$ on each. Nothing was re-derived from a characteristic law. The designer simply looks it up. In 6.4 this lookup becomes a production step: an 18-entry excitation census turns a six-state counter’s table straight into JK covers." },
  { kind: 'callout', tone: 'warn', title: 'Do not design from the characteristic table', text: "The classic slip is reading the characteristic table at synthesis time. It answers “what happens if I apply these inputs?” — but the state table has already fixed what must happen. The unknown is the inputs, not the outcome. Design reads the excitation table, transition first. If you catch yourself scanning a characteristic table for a row with your chosen inputs, you are solving the wrong problem in the right table." },
  { kind: 'heading', text: 'State assignment: counting the orbits' },
  { kind: 'para', text: "Reduction left us a four-state machine with lettered names — $p_0$, $p_1$, $p_3$, $p_5$ — and a promise kept: two flip-flops now suffice, because $2^2 = 4$ codes seat four states exactly. But flip-flops hold bits, not letters. They are 1.6’s storage-register idea, now asked to carry a state’s name instead of a data value. So someone must still decide which letter gets which bits. That decision is the **state assignment** (giving each lettered state its own binary code): the one-to-one map from the lettered states onto the binary codes carried by the flip-flops we keep. The map cannot touch the machine’s contract — build the next-state logic honestly, and the input-output behaviour is the lettered machine’s behaviour, whatever codes ride underneath. But it touches the bill. Which states land adjacent on the next-state maps decides which ones can be covered together. And adjacency, as 3.1 and 3.2 taught, is money." },
  { kind: 'para', text: "How many ways can the assignment even go? With $m$ flip-flops there are $N = 2^m$ codes, and seating $S$ states in order gives $\\frac{N!}{(N-S)!}$ injections. But most of those are one circuit wearing different hats — two twins in different coats. Two relabelings leave every gate, every wire and every literal untouched. Permuting the flip-flops — which physical chip’s output we happen to call $A$ — folds $m!$ injections into one. And complementing — reading the $\\bar{Q}$ pin instead of the $Q$ pin on any subset of the flip-flops — folds $2^m$ more into one. Divide both out, and only the genuinely distinct assignments remain." },
  { kind: 'derivation', title: 'Counting the distinct assignments', statement: "Seat $S$ lettered states into the $N = 2^m$ codes of $m$ flip-flops, then quotient out the two relabelings that leave the circuit and its cost untouched.", steps: [
    { label: 'Seat the states in order', formula: "\\frac{N!}{(N-S)!}", explanation: "An injection from states to codes. The first state picks any of the $N$ codes. The next picks any of the remaining. And so on for all $S$ states." },
    { label: 'Divide out flip-flop permutations', formula: "\\div\\, m!", explanation: "Relabeling which flip-flop is called A, B, and so on merely renames variables and permutes the functions. The gate structure and its literal count never notice. All $m!$ relabelings of one assignment are one circuit." },
    { label: 'Divide out complementations', formula: "\\div\\, 2^m", explanation: "Reading the complementary pin of any subset of the flip-flops also just renames literals. Every expression survives with the same count. Each of the $m$ bits can be complemented or not: $2^m$ choices." },
    { label: 'Apply it to our survivor', formula: "\\frac{4!}{0! \\cdot 2^2 \\cdot 2!} = \\frac{24}{8} = 3", explanation: "Four states, two flip-flops, $N = 4$: exactly 3 distinct assignments — the three the pricing audit below will exhaust, one by one." },
  ], result: "Distinct assignments: $\\frac{N!}{(N-S)!\\,2^m\\,m!}$ with $N = 2^m$ — for our four-state machine, exactly 3." },
  { kind: 'formula', name: 'The state-assignment census', latex: "\\frac{N!}{(N-S)!\\;2^{m}\\,m!}\\,,\\quad N = 2^{m}", note: "$N = 2^m$ codes available in $m$ flip-flops, $S$ states to seat; the divisions by $m!$ and $2^m$ quotient out flip-flop permutations and complementations." },
  { kind: 'table', caption: 'The assignment census: distinct assignments as the state count grows, with $N = 2^m$ codes available and both symmetries divided out. Five states is the classic 140.', head: ['States $S$', 'Flip-flops $m$', 'Codes $N$', 'Distinct assignments'], rows: [
    ['4', '2', '4', '3'],
    ['5', '3', '8', '140'],
    ['6', '3', '8', '420'],
    ['7', '3', '8', '840'],
  ] },
  { kind: 'figure', caption: "The assignment-count ladder: the distinct assignments for 4, 5, 6 and 7 states, with the flip-flop count each needs and the arithmetic of $\\frac{N!}{(N-S)!\\,2^m\\,m!}$ with $N = 2^m$. Bar lengths are drawn on a square-root scale — a linear scale would shrink the count 3 to an invisible sliver.", svg: dld63OrbitsSvg() },
  { kind: 'para', text: "Our survivor sits at the polite end of the ladder: exactly 3 distinct assignments — few enough to price exhaustively by hand. And because the three exhaust every orbit, the best of them is not merely the best we found. It is the best there is. The ladder also explains a professional habit. Five states in three flip-flops already means 140 distinct assignments. Six means 420. Seven means 840. Exhaustive pricing dies almost immediately. So state assignment turns out to be a genuine optimization problem hiding inside a bookkeeping step." },
  { kind: 'callout', tone: 'exam', title: 'The census is a thirty-second mark', text: "Examination papers love this formula. Read off $m$. Compute $N = 2^m$. Substitute. Divide. Six states in three flip-flops: $\\frac{8!}{2!\\,2^3\\,3!} = \\frac{40320}{96} = 420$ — done in half a minute. The trap options are the un-quotiented $\\frac{8!}{2!} = 20160$, and the half-quotiented 2520 (only $2^m$ divided out) or 3360 (only $m!$ divided out). Both halves of the symmetry division must appear, every time." },
  { kind: 'heading', text: 'The pricing table: the same machine, three bills' },
  { kind: 'para', text: "Here is the experiment. Take the reduced machine — the survivor whose table the first half of this lesson earned — and build it three times over with D flip-flops, once per distinct assignment. D is the honest baseline: its excitation table is bare transcription, so nothing but the coding can influence the cost. For each build, read three maps over the variables $(A, B, x)$ — $A$ the high code bit, $B$ the low, $x$ the input — and count the literals in minimal sums of products for $D_A$, for $D_B$, and for the output $z$. In 5.4’s vocabulary the three functions would live together in one PLA, and the assignment chooses how that PLA’s input wires are strung: recoding the states is re-routing its AND plane. The machine is fixed. The behaviour is fixed. Only the code moves — watch the bill move with it. The gate census of 2.4 taught us to count literals as the price of wiring; this table is that census applied to memory." },
  { kind: 'table', caption: 'The machine being priced: the four-state survivor of the 6 → 4 reduction, with next state and output $z$ under each input value.', head: ['Present state', 'Next, $x=0$', 'Next, $x=1$', 'Output $z$, $x=0$', 'Output $z$, $x=1$'], rows: [
    ['$p_0$', '$p_1$', '$p_1$', '0', '0'],
    ['$p_1$', '$p_3$', '$p_3$', '0', '0'],
    ['$p_3$', '$p_5$', '$p_5$', '0', '1'],
    ['$p_5$', '$p_0$', '$p_5$', '1', '0'],
  ] },
  { kind: 'para', text: "Assignment 1 is the code you would type first — the states in binary order: $p_0 = 00$, $p_1 = 01$, $p_3 = 10$, $p_5 = 11$. Recoded, the table reads $00 \\to 01$ (either input), $01 \\to 10$, $10 \\to 11$, and $11 \\to 00$ when $x = 0$ but $11 \\to 11$ when $x = 1$. The output still fires on the pair ($p_3$, $x = 1$) and the pair ($p_5$, $x = 0$). Now the maps. $D_A$ carries ones at $\\Sigma m(2,3,4,5,7)$: the $A'B$ pair from the $p_1$ row, the $AB'$ pair from the $p_3$ row, and the lone cell 111, which hitches to its neighbour 101 as $Ax$. Three terms, six literals: $D_A = A'B + AB' + Ax$. $D_B$ carries ones at $\\Sigma m(0,1,4,5,7)$. The $B'$ block swallows four of them, and the stray 111 again rides $Ax$: $D_B = B' + Ax$, three literals. The output’s two ones — cells 101 and 110 — are adjacent to nothing, so each stands alone: $z = AB'x + ABx'$, six literals. Assignment 1’s bill: $6 + 3 + 6 = 15$." },
  { kind: 'para', text: "Assignment 2 is assignment 1 with a single swap — $p_3$ takes 11 and $p_5$ takes 10 — and it wins by a mile. Walk its three maps, and you can see the anatomy of the win." },
  { kind: 'example', title: 'Illustration 2. Walk assignment 2’s three maps to the 3/1/6 covers', steps: [
    "Take the recoded table: $00 \\to 01$ (either input), $01 \\to 11$, $11 \\to 10$, and $10 \\to 00$ when $x = 0$ but $10 \\to 10$ when $x = 1$; the output still fires on ($p_3$, $x = 1$) and ($p_5$, $x = 0$), now cells 111 and 100.",
    "Now the $D_B$ map. The B bit climbs to 1 exactly on the rows leaving $p_0$ and $p_1$ — cells 000, 001, 010 and 011, which is $\\Sigma m(0,1,2,3)$. That is one clean block: the whole $A = 0$ half of the map. So $D_B = A'$ — ONE literal, a single wire.",
    "So, for $D_A$: its ones land at $\\Sigma m(2,3,5,6,7)$. The four $B = 1$ cells (010, 011, 110, 111) fold into the single literal $B$, and the leftover cell 101 joins 111 in the pair $Ax$. Hence $D_A = B + Ax$, three literals.",
    "Check $z$: its ones sit at cells 100 and 111, which differ in two positions — too far apart to pair with each other. Each of their map neighbours is a 0, so both stand alone: $z = AB'x' + ABx$, six literals — the same bill the output charged in assignment 1.",
    "Hence assignment 2 costs $3 + 1 + 6 = 10$ literals. The input-output behaviour is indistinguishable from assignment 1’s. A third of its next-state logic has simply vanished into the coding.",
  ], answer: "$D_A = B + Ax$ (3 literals), $D_B = A'$ (1 literal), $z = AB'x' + ABx$ (6 literals) — total 10, the winner." },
  { kind: 'para', text: "The third orbit swaps the other way: $p_1$ takes 11 while $p_3$ takes 01 (and $p_5$ slides to 10). The recoded table now reads $00 \\to 11$, $11 \\to 01$, $01 \\to 10$, and $10 \\to 00$ or $10 \\to 10$ by the input. The $D_A$ map gets lucky — its ones at $\\Sigma m(0,1,2,3,5)$ give the $A'$ block four cells and let the stray 101 pair with 001 as $B'x$: $D_A = A' + B'x$, three literals. But $D_B$ pays for the swap. Its ones at $\\Sigma m(0,1,6,7)$ are two separated pairs, $A'B'$ and $AB$ — four literals. The output’s two ones — cells 011 and 100 — are maximally separated and stand alone again: $z = A'Bx + AB'x'$, six. Assignment 3’s bill: $3 + 4 + 6 = 13$." },
  { kind: 'table', caption: 'The pricing table: literal counts for the reduced machine under D flip-flops, all three distinct assignments audited (totals in bold).', head: ['Assignment', 'Codes for $p_0, p_1, p_3, p_5$', '$D_A$', '$D_B$', '$z$', 'Total'], rows: [
    ["1 — binary order", '00 · 01 · 10 · 11', "$A'B + AB' + Ax$ (6)", "$B' + Ax$ (3)", "$AB'x + ABx'$ (6)", '**15**'],
    ['2 — the swap', '00 · 01 · 11 · 10', "$B + Ax$ (3)", "$A'$ (1)", "$AB'x' + ABx$ (6)", '**10**'],
    ['3 — the other swap', '00 · 11 · 01 · 10', "$A' + B'x$ (3)", "$A'B' + AB$ (4)", "$A'Bx + AB'x'$ (6)", '**13**'],
  ] },
  { kind: 'para', text: "The three totals differ — and that difference is itself evidence. Two codes drawn from the same orbit would bill identically. So 15, 10 and 13 certify that these really are the three distinct assignments the census promised. Same machine. Same behaviour. Same flip-flops. A third of the logic saved or wasted on the coding alone." },
  { kind: 'figure', caption: "The pricing triptych: the same four-state machine built three times over with D flip-flops, one panel per distinct assignment. The literal bills read 15, 10 and 13; the middle panel’s swap of codes between $p_3$ and $p_5$ collapses $D_B$ to the single literal $A'$ — and wins.", svg: dld63PricingSvg() },
  { kind: 'para', text: "Look closely at what the winner did. Under assignment 2, the B bit of the code answers one question: “is the machine still in the front half of its chain?” $p_0$ and $p_1$ are exactly the states with $A = 0$. Every transition out of that half lands on a state with $B = 1$. And no transition out of the back half ever does. So “B will be 1 next” condenses to “A is 0 now”: $D_B = A'$ — one literal, one wire. The next-state function was not simplified. It was encoded away. Even $D_A$’s three literals have a plain reading: $B + Ax$ says “A is 1 next when the machine is leaving a middle state ($B = 1$ — the $p_1$ and $p_3$ rows), or when $p_5$ holds its ground under $x = 1$.” The coding is the logic." },
  { kind: 'callout', tone: 'insight', title: 'The coding is the logic', text: "A state assignment is not a nameplate; it is a layer of combinational design. Assignment 2 placed the chain’s first two states in the $A = 0$ half of the code space, and the next-state map paid for that structure with a one-literal function, $D_B = A'$. The cheapest gate is the one the encoding makes unnecessary: the flip-flop’s next-state logic was designed by the choice of codes, before a single K-map was read. Think of it as tidying a playroom before the guests arrive — the right shelving means nobody has to run around later." },
  { kind: 'para', text: "Two honest footnotes close the audit. First, the output never moved. In all three orbits the two cells carrying $z = 1$ — the pair ($p_3$, $x = 1$) and the pair ($p_5$, $x = 0$) — stayed mutually isolated on the map, so the z bill held at six literals every time. In this machine the coding buys next-state logic, not output logic. Second, the exhaustiveness itself is the lesson. Four states in two flip-flops admit exactly three distinct assignments, so pricing the three is a complete search. And 10 is the proven minimum among D-flip-flop implementations of this machine in minimal two-level form — not the best we found, the best there is. That luxury dies fast. Five states already means 140 assignments, seven means 840, and no procedure known to the trade guarantees the minimum. The working engineer reaches for heuristics — give states that share a next state adjacent codes, give states with a common predecessor adjacent codes — and then verifies the result with 6.2’s analysis procedure. State assignment is a genuine optimization problem wearing a flip-flop costume, and nobody has a general shortcut." },
  { kind: 'para', text: "One last bookkeeping note. Our survivor seats all four of its flip-flop codes — four states, four codes, nothing spare — so this particular machine has no unused states to worry about. The moment $S$ falls below $2^m$, spare codes appear. What the built circuit does if it ever lands in one becomes a live question: self-correction or lockout. That audit belongs to the final third of this lesson, and 6.4’s counters will live entirely inside it." },
  { kind: 'terms', items: [
    { term: 'Excitation table', def: "the design-time lookup of a flip-flop: for each transition $Q \\to Q(t+1)$, the input values that produce it, with X wherever an input has no influence." },
    { term: 'State assignment', def: "the one-to-one mapping of a machine’s $S$ lettered states onto distinct binary codes carried by its $m$ flip-flops, where $2^m \\ge S$ — each state gets its own room." },
    { term: 'Distinct assignments', def: "assignments counted up to flip-flop permutation and complementation: $\\frac{N!}{(N-S)!\\,2^m\\,m!}$ with $N = 2^m$ — 3 for four states in two flip-flops, 140 for five in three." },
    { term: 'Literal cost', def: "the bill of an implementation: the total count of literals in the minimal sum-of-products forms of the flip-flop input functions and the output function — fewer literals, less wiring." },
  ] },
]

// ==================== seat 63 — part-dld63-c.ts ====================

// ---------------------------------------------------------------------------
// Seat 6.3 — part C (sections 7-9): unused states; the close. CS RUN 29 swarm.
// ---------------------------------------------------------------------------

// The equivalence witness: one input stream, two machines, one output stream.
// Columns show the state entering each pulse; tinted cells mark where the
// merged pairs make the state NAMES differ; the z rows never differ.
export function dld63WitnessTraceSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const warn = '#d97706'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const xIn = [0, 1, 0, 0, 1, 1, 0, 1]
  const origState = ['p0', 'p1', 'p4', 'p5', 'p0', 'p2', 'p4', 'p5']
  const redState = ['p0', 'p1', 'p3', 'p5', 'p0', 'p1', 'p3', 'p5']
  const z = [0, 0, 0, 1, 0, 0, 0, 0]
  const cx: number[] = []
  for (let i = 0; i < 8; i++) cx.push(121 + 62 * i)
  let s = ''
  s += `<svg viewBox="0 0 600 350" role="img" aria-label="The equivalence witness: the input sequence 0,1,0,0,1,1,0,1 applied from state p0 drives the original six-state machine through the states p0 p1 p4 p5 p0 p2 p4 p5 and the reduced four-state machine through p0 p1 p3 p5 p0 p1 p3 p5; both machines output the identical sequence 0,0,0,1,0,0,0,0.">`
  s += `<text x="300" y="22" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>the equivalence witness — input 0,1,0,0,1,1,0,1 from p0, both machines</text>`
  // column grid
  for (let i = 0; i <= 8; i++) {
    s += `<line x1="${90 + 62 * i}" y1="44" x2="${90 + 62 * i}" y2="256" stroke="${muted}" stroke-width="1" stroke-opacity="0.35"></line>`
  }
  // pulse header
  s += `<text x="16" y="54" font-size="11" fill="${muted}" ${halo}>pulse</text>`
  for (let i = 0; i < 8; i++) s += `<text x="${cx[i]}" y="54" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>${i + 1}</text>`
  // input row
  s += `<text x="16" y="84" font-size="12" fill="${ink}" ${halo}>input x</text>`
  for (let i = 0; i < 8; i++) s += `<text x="${cx[i]}" y="84" text-anchor="middle" font-size="14" fill="${ink}" ${halo}>${xIn[i]}</text>`
  // band labels
  s += `<text x="94" y="104" font-size="11" fill="${accent}" ${halo}>original — six states, three flip-flops</text>`
  s += `<text x="94" y="184" font-size="11" fill="${success}" ${halo}>reduced — four states, two flip-flops</text>`
  // band rects
  s += `<rect x="90" y="108" width="496" height="64" rx="8" fill="${accent}" fill-opacity="0.05" stroke="${accent}" stroke-width="1.2" stroke-opacity="0.5"></rect>`
  s += `<rect x="90" y="188" width="496" height="64" rx="8" fill="${success}" fill-opacity="0.05" stroke="${success}" stroke-width="1.2" stroke-opacity="0.5"></rect>`
  // row labels
  s += `<text x="16" y="132" font-size="11" fill="${muted}" ${halo}>state</text>`
  s += `<text x="16" y="160" font-size="11" fill="${muted}" ${halo}>z</text>`
  s += `<text x="16" y="212" font-size="11" fill="${muted}" ${halo}>state</text>`
  s += `<text x="16" y="240" font-size="11" fill="${muted}" ${halo}>z</text>`
  // state cells (tint where the merged pairs make the names differ)
  for (let i = 0; i < 8; i++) {
    if (origState[i] !== redState[i]) {
      s += `<rect x="${cx[i] - 16}" y="118" width="32" height="26" rx="5" fill="${accent2}" fill-opacity="0.09"></rect>`
      s += `<rect x="${cx[i] - 16}" y="198" width="32" height="26" rx="5" fill="${accent2}" fill-opacity="0.09"></rect>`
    }
  }
  for (let i = 0; i < 8; i++) {
    const diff = origState[i] !== redState[i]
    s += `<text x="${cx[i]}" y="132" text-anchor="middle" font-size="13" fill="${diff ? accent2 : ink}" ${halo}>${origState[i]}</text>`
    s += `<text x="${cx[i]}" y="212" text-anchor="middle" font-size="13" fill="${diff ? accent2 : ink}" ${halo}>${redState[i]}</text>`
  }
  // output rows, the lone 1 ringed
  s += `<rect x="292" y="146" width="30" height="20" rx="6" fill="${warn}" fill-opacity="0.14" stroke="${warn}" stroke-width="1.5"></rect>`
  s += `<rect x="292" y="226" width="30" height="20" rx="6" fill="${warn}" fill-opacity="0.14" stroke="${warn}" stroke-width="1.5"></rect>`
  for (let i = 0; i < 8; i++) {
    s += `<text x="${cx[i]}" y="160" text-anchor="middle" font-size="13" fill="${z[i] ? warn : ink}" ${halo}>${z[i]}</text>`
    s += `<text x="${cx[i]}" y="240" text-anchor="middle" font-size="13" fill="${z[i] ? warn : ink}" ${halo}>${z[i]}</text>`
  }
  // verdict strip
  s += `<rect x="90" y="266" width="496" height="34" rx="8" fill="${success}" fill-opacity="0.08" stroke="${success}" stroke-width="1.2"></rect>`
  s += `<text x="338" y="287" text-anchor="middle" font-size="12" fill="${success}" ${halo}>both z rows read 0 0 0 1 0 0 0 0 — the output contract is identical</text>`
  s += `<text x="338" y="318" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>tinted cells: state names differ there — p2 walks as p1, p4 walks as p3</text>`
  s += `<text x="338" y="334" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>engine census: all 256 length-8 input streams from p0 — identical outputs everywhere</text>`
  s += `</svg>`
  return s
}

// The excitation family: RS, JK, D and T side by side over the four
// transitions, the X cells tinted — the JK is the X-richest of the four.
export function dld63ExcitationFamilySvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const rows = ['0→0', '0→1', '1→0', '1→1']
  const fams = [
    { px: 14, w: 104, name: 'RS', cols: ['S', 'R'], vals: [['0', 'X'], ['1', '0'], ['0', '1'], ['X', '0']] },
    { px: 130, w: 104, name: 'JK', cols: ['J', 'K'], vals: [['0', 'X'], ['1', 'X'], ['X', '1'], ['X', '0']] },
    { px: 246, w: 76, name: 'D', cols: ['D'], vals: [['0'], ['1'], ['0'], ['1']] },
    { px: 334, w: 76, name: 'T', cols: ['T'], vals: [['0'], ['1'], ['1'], ['0']] },
  ]
  let s = ''
  s += `<svg viewBox="0 0 424 240" role="img" aria-label="The four excitation tables side by side: for the transitions 0→0, 0→1, 1→0 and 1→1 the RS table reads 0/X, 1/0, 0/1 and X/0; the JK reads 0/X, 1/X, X/1 and X/0; the D column reads 0, 1, 0, 1; the T column reads 0, 1, 1, 0; the X cells are tinted.">`
  s += `<text x="212" y="20" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>what each flip-flop family demands for each transition</text>`
  for (const f of fams) {
    const ccx = f.cols.length === 2 ? [f.px + 62, f.px + 90] : [f.px + 62]
    s += `<text x="${f.px + f.w / 2}" y="50" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>${f.name}</text>`
    s += `<rect x="${f.px}" y="60" width="${f.w}" height="128" fill="${accent}" fill-opacity="0.03" stroke="${muted}" stroke-width="1.2"></rect>`
    s += `<line x1="${f.px + 48}" y1="60" x2="${f.px + 48}" y2="188" stroke="${muted}" stroke-width="1"></line>`
    if (f.cols.length === 2) s += `<line x1="${f.px + 76}" y1="60" x2="${f.px + 76}" y2="188" stroke="${muted}" stroke-width="1"></line>`
    for (const hy of [84, 110, 136, 162]) s += `<line x1="${f.px}" y1="${hy}" x2="${f.px + f.w}" y2="${hy}" stroke="${muted}" stroke-width="1"></line>`
    s += `<text x="${f.px + 24}" y="77" text-anchor="middle" font-size="10" fill="${muted}" ${halo}>Q → Q+</text>`
    for (let c = 0; c < f.cols.length; c++) s += `<text x="${ccx[c]}" y="77" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${f.cols[c]}</text>`
    for (let r = 0; r < 4; r++) {
      const top = 84 + 26 * r
      const base = top + 17
      s += `<text x="${f.px + 24}" y="${base}" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${rows[r]}</text>`
      for (let c = 0; c < f.cols.length; c++) {
        const v = f.vals[r][c]
        if (v === 'X') {
          s += `<rect x="${ccx[c] - 14}" y="${top + 3}" width="28" height="20" rx="5" fill="${accent2}" fill-opacity="0.13"></rect>`
          s += `<text x="${ccx[c]}" y="${base}" text-anchor="middle" font-size="13" fill="${accent2}" ${halo}>X</text>`
        } else {
          s += `<text x="${ccx[c]}" y="${base}" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>${v}</text>`
        }
      }
    }
  }
  s += `<text x="66" y="206" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>2 X-cells of 8</text>`
  s += `<text x="182" y="206" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>4 X-cells of 8</text>`
  s += `<text x="284" y="206" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>no X-cells</text>`
  s += `<text x="372" y="206" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>no X-cells</text>`
  s += `<text x="212" y="228" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>X = don't care — the JK offers 4 free cells of 8; D and T none</text>`
  s += `</svg>`
  return s
}

// Assignment 2's three maps over (A, B, x), rows in Gray order 00, 01, 11, 10,
// walked to the covers: D_A = B + Ax (blue block + violet pair, overlapping at
// m7), D_B = A′ (one green block), z = ABx + AB′x′ (two isolated cells).
export function dld63AssignMapsSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const gray = ['00', '01', '11', '10']
  const panels = [
    { px: 14, name: 'D_A', vals: [[0, 0], [1, 1], [1, 1], [0, 1]] },
    { px: 150, name: 'D_B', vals: [[1, 1], [1, 1], [0, 0], [0, 0]] },
    { px: 286, name: 'z', vals: [[0, 0], [0, 0], [0, 1], [1, 0]] },
  ]
  let s = ''
  s += `<svg viewBox="0 0 424 258" role="img" aria-label="Assignment 2's three K-maps over A, B and x with rows in Gray order 00, 01, 11, 10: D_A has ones in rows 01 and 11 plus the cell 101, covered as B plus Ax; D_B has ones exactly in the A=0 half, one group A′; z fires only in the cells 100 and 111, two isolated terms.">`
  for (const p of panels) {
    s += `<text x="${p.px + 62}" y="24" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>${p.name}</text>`
    s += `<text x="${p.px + 18}" y="46" text-anchor="middle" font-size="10" fill="${muted}" ${halo}>AB</text>`
    s += `<text x="${p.px + 58}" y="46" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>x=0</text>`
    s += `<text x="${p.px + 102}" y="46" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>x=1</text>`
    s += `<rect x="${p.px}" y="52" width="124" height="136" fill="${accent}" fill-opacity="0.03" stroke="${muted}" stroke-width="1.2"></rect>`
    s += `<line x1="${p.px + 36}" y1="52" x2="${p.px + 36}" y2="188" stroke="${muted}" stroke-width="1"></line>`
    s += `<line x1="${p.px + 80}" y1="52" x2="${p.px + 80}" y2="188" stroke="${muted}" stroke-width="1"></line>`
    for (const hy of [86, 120, 154]) s += `<line x1="${p.px}" y1="${hy}" x2="${p.px + 124}" y2="${hy}" stroke="${muted}" stroke-width="1"></line>`
    for (let r = 0; r < 4; r++) {
      const top = 52 + 34 * r
      const base = top + 21
      const A = gray[r].charCodeAt(0) - 48
      const B = gray[r].charCodeAt(1) - 48
      s += `<text x="${p.px + 18}" y="${base}" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${gray[r]}</text>`
      for (let c = 0; c < 2; c++) {
        const m = 4 * A + 2 * B + c
        const cellRight = c === 0 ? p.px + 80 : p.px + 124
        s += `<text x="${cellRight - 3}" y="${top + 11}" text-anchor="end" font-size="9" fill="${muted}" ${halo}>m${m}</text>`
        s += `<text x="${p.px + 58 + 44 * c}" y="${base}" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>${p.vals[r][c]}</text>`
      }
    }
  }
  // group overlays: D_A = B (blue) + Ax (violet, overlapping at m7)
  s += `<rect x="52" y="88" width="84" height="64" rx="6" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.8"></rect>`
  s += `<rect x="96" y="122" width="40" height="64" rx="6" fill="${accent2}" fill-opacity="0.12" stroke="${accent2}" stroke-width="1.8"></rect>`
  // D_B = A′ (green, the A=0 half)
  s += `<rect x="188" y="54" width="84" height="64" rx="6" fill="${success}" fill-opacity="0.12" stroke="${success}" stroke-width="1.8"></rect>`
  // z: the two isolated cells m4 (violet) and m7 (blue)
  s += `<rect x="368" y="122" width="40" height="30" rx="5" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.6"></rect>`
  s += `<rect x="324" y="156" width="40" height="30" rx="5" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1.6"></rect>`
  // cover lines (term colours match their group rects)
  s += `<text x="34" y="208" font-size="13" fill="${ink}" ${halo}>D_A =</text>`
  s += `<text x="82" y="208" font-size="13" fill="${accent}" ${halo}>B</text>`
  s += `<text x="97" y="208" font-size="13" fill="${ink}" ${halo}>+</text>`
  s += `<text x="112" y="208" font-size="13" fill="${accent2}" ${halo}>Ax</text>`
  s += `<text x="176" y="208" font-size="13" fill="${ink}" ${halo}>D_B =</text>`
  s += `<text x="220" y="208" font-size="13" fill="${success}" ${halo}>A′</text>`
  s += `<text x="294" y="208" font-size="13" fill="${ink}" ${halo}>z =</text>`
  s += `<text x="326" y="208" font-size="13" fill="${accent}" ${halo}>ABx</text>`
  s += `<text x="362" y="208" font-size="13" fill="${ink}" ${halo}>+</text>`
  s += `<text x="380" y="208" font-size="13" fill="${accent2}" ${halo}>AB′x′</text>`
  s += `<text x="76" y="224" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>3 literals</text>`
  s += `<text x="212" y="224" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>1 literal</text>`
  s += `<text x="348" y="224" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>6 literals</text>`
  s += `<text x="212" y="246" text-anchor="middle" font-size="11" fill="${success}" ${halo}>3 + 1 + 6 = 10 literals — the rival codings cost 15 and 13</text>`
  s += `</svg>`
  return s
}

export const blocks63c: Block[] = [
  { kind: 'heading', text: 'Unused states: the codes the table never mentions' },
  { kind: 'para', text: 'Reduction and assignment both end in codes. The surviving states receive binary names — $m$ bits apiece, $2^m$ possible names — and the register can spell every one of them, whether we designed a state to sit there or not. When the state count $S$ fills the code space exactly, as our reduced machine does with 4 states on $2^2 = 4$ codes, every name is a working state and nothing is left over. The general case is looser. Had we built the original six-state machine on three flip-flops, the $2^3 = 8$ codes would carry six states and leave 2 spare. Under the natural coding $p_0..p_5 = 000..101$, the codes 110 and 111 would belong to no state at all. This section is about the spare codes, because they are worthless and dangerous at the same time.' },
  { kind: 'para', text: 'Worthless first. A spare code never appears as a present state in the state table. The machine, as designed, is never there, so the map rows for those codes specify nothing. For the combinational synthesis that makes them **don’t-cares**: the covers may absorb those cells, ignore them, or resolve them any way the groupings please — and the price only improves. This is the same X-craft chapter 3.4 taught on maps, and the same licence lesson 6.2 cashed when the unreachable state 10 of the double-1 detector handed its rows to the covers for free. The binary coding pays a quiet dividend here: states you do not use are free simplification.' },
  { kind: 'para', text: 'Dangerous next. The physical register has not read our state table. It really does own $2^m$ states, and any of them can hold the machine after a power-up, a marginal timing violation, or a single flipped bit — the same uninvited guests every analysis in 6.2 had to entertain. And the shipped circuit — the covers we actually chose — has already decided what the spare codes do. The don’t-care cells were resolved to 0s and 1s during synthesis like any other cells, and those values now define transitions out of states nobody designed. Two outcomes are possible, and they are opposites.' },
  { kind: 'para', text: 'Self-correction: every spare code steps back into the designed set within a pulse or two — the machine hiccups and recovers on its own. Lockout: the spare codes resolve into one another, closing an invalid cycle that no input sequence can leave. The machine is alive, drawing current, and permanently wrong; only the direct clear of lesson 6.1 can rescue it. Lesson 6.4 makes this audit a formal design step, and the engine pinned both outcomes on its six-state counter. The shipped design self-corrects: its two unused codes 010 and 101 re-enter the main cycle in one pulse each (010 → 001, 101 → 111). But a careless cover that resolves those same two don’t-cares into each other (010 → 101 → 010) traps the machine in a closed invalid 2-cycle forever.' },
  { kind: 'terms', items: [
    { term: 'Self-correction', def: 'the property of a shipped sequential circuit that every unused (spare) code state reaches a designed state within a few clock pulses — a stray landing recovers on its own.' },
    { term: 'Lockout', def: 'the failure mode in which unused code states form a closed cycle among themselves — no input sequence re-enters the designed state set, and only a direct reset can recover the machine.' },
  ] },
  { kind: 'callout', tone: 'warn', title: 'The don\'t-care is a promise about the table, not the circuit', text: 'Writing X in a map cell says only "the state table does not care what happens here". The circuit still does something. The covers you chose wired real 0s and 1s into those positions, and whatever behaviour they create will happen in the field. A don’t-care is a synthesis licence, never an audit exemption. After pricing the covers, you must analyse the shipped machine over every code the register can spell — the 6.2 skill — before calling the design done.' },
  { kind: 'algorithm', title: 'The unused-state audit — run it after the covers are chosen', lines: [
    { code: 'resolve every X: the don\'t-care cells now hold the 0s and 1s the covers picked', note: 'the maps stop being X-tables; they are the shipped wiring' },
    { code: 'extend the state table with one new row per unused code', note: 'pure analysis (lesson 6.2): the circuit, not the intent, speaks here' },
    { code: 'for each unused code, compute the next code under every input', note: 'the covers define real transitions out of states nobody designed' },
    { code: 'chase each unused code: does it reach a designed state within a few pulses?', note: 'all yes → self-correcting; any closed invalid loop → lockout' },
    { code: 'if lockout: reprice the covers, or wire the direct clear into the reset ritual', note: 'lesson 6.1\'s direct inputs are the last line of defence' },
  ], note: 'A machine that can lock out is not finished — it is a time bomb with a clock attached.' },
  { kind: 'para', text: 'Our reduced machine, look closely, owes no audit at all: 4 states on $2^2 = 4$ codes — fully packed, nothing left over. That is no accident. It is a dividend of the reduction: the flip-flop we removed carried its spare codes with it. The honest contrast is instructive. The classic 7 → 5 textbook reduction saves no flip-flop — three flip-flops before and after, two spare codes both times — so that machine ships with an audit obligation ours simply does not have. Fewer states is not merely cheaper logic. When the count crosses a power of two, it is also a smaller space of things that can go wrong.' },
  { kind: 'heading', text: 'Two levers, one order' },
  { kind: 'para', text: 'Set the two levers side by side before the procedure hardens. The first is **state reduction**: merging equivalent states — $p_2$ into $p_1$, $p_4$ into $p_3$ — took this machine from 6 states to 4 and, because 4 crosses the power-of-two boundary, from three flip-flops to two. Hardware removed; a whole map variable deleted. The second is **state assignment**: the same reduced machine, the same behaviour, priced under its three canonical codings at 15, 10 and 13 literals — a third of the combinational wiring gone, with the flip-flop count untouched. Reduction attacks the register. Assignment attacks the cloud of gates that feeds it. The levers are independent in mechanism, but they are not equal in order.' },
  { kind: 'para', text: 'Reduce first, then assign — for three structural reasons. First, reduction can change the flip-flop count, and the flip-flop count fixes the maps’ variable set. The winner’s one-literal miracle $D_B = A\'$ is literally unwritable before the merge, because every map of the unreduced machine drags a third state variable along. A coding optimized there would spend its cleverness on maps the saved flip-flop is about to delete. Second, the assignment census itself moves. 6 states on 3 flip-flops offer 420 distinct assignments; the reduced machine offers exactly 3. So reducing first collapses the search 140-fold — small enough, here, to price exhaustively by hand. Third, reduction preserves only the terminal contract, certified by the 256-sequence census. So any coding of the reduced machine is a coding of the whole original behaviour, not of a fragment of it. Assign first, and you are optimizing a machine you are about to abandon.' },
  { kind: 'para', text: 'The winning price deserves to be seen from inside, not just announced. Assignment 2 differs from assignment 1 by a single trade — $p_3$ and $p_5$ exchange the codes 10 and 11 — and that one swap rewrites all three maps. Here is the derivation, walked cell by cell.' },
  { kind: 'example', title: 'Illustration 2. Price assignment 2: walk the three maps to the covers', steps: [
    'Take the coding: $p_0 = 00$, $p_1 = 01$, $p_3 = 11$, $p_5 = 10$, with $A$ the left bit, $B$ the right bit, and the input $x$ as the column variable — the swap against assignment 1 is exactly $p_3$ and $p_5$ trading the codes 10 and 11.',
    'So, translate the reduced table into code pairs: from 00 the next state is 01 on both inputs; from 01 it is 11 on both; from 11 it is 10 on both; from 10 it is 00 on $x = 0$ and 10 on $x = 1$. The output fires only from 11 with $x = 1$ and from 10 with $x = 0$.',
    'Now walk the $D_A$ map over $(A, B, x)$: the ones fill rows 01 and 11 completely plus the lone cell $(A, B, x) = 101$, so $D_A = \\Sigma m(2,3,5,6,7)$. Rows 01 and 11 pair into one four-cell block reading $B$; the leftover cell $m_5$ then joins the already-covered $m_7$ — overlapping groups are legal on maps — as the column pair $Ax$. Hence $D_A = B + Ax$: three literals.',
    'Now the $D_B$ map: the ones are exactly the $A = 0$ half — rows 00 and 01, both columns, $\\Sigma m(0,1,2,3)$ — and a single four-cell group covers the whole lot: $D_B = A\'$, one literal. The code structure does the entire job.',
    'Check the output map: $z = \\Sigma m(4,7)$, the cells 100 and 111. The two cells differ in both $B$ and $x$, so they are not adjacent — no pair exists, and each 1 stands alone: $z = ABx + AB\'x\'$, six literals.',
    'Hence the ledger: $3 + 1 + 6 = 10$ literals, against 15 for assignment 1 and 13 for assignment 3 — the same behaviour, a third of the wiring, bought by trading two codes.',
  ], answer: 'Assignment 2 prices at $D_A = B + Ax$ (3 literals), $D_B = A\'$ (1 literal) and $z = ABx + AB\'x\'$ (6 literals): 10 in total — the pinned winner.' },
  { kind: 'figure', caption: 'Assignment 2\'s three maps over $(A, B, x)$, rows in Gray order 00, 01, 11, 10, tiny marks naming each cell\'s minterm. The blue block $B$ and the violet pair $Ax$ — overlapping at $m_7$, which is legal — cover $D_A$; the single green block $A\'$ covers $D_B$; the output $z$ fires only in the two isolated cells $m_4$ and $m_7$. Price: 3 + 1 + 6 = 10 literals.', svg: dld63AssignMapsSvg() },
  { kind: 'callout', tone: 'insight', title: 'The coding is logic', text: 'Under assignment 1 the same next-state function $D_B$ costs $B\' + Ax$ — three literals; under assignment 2 it costs $A\'$ — one. Nothing about the machine’s behaviour changed: both codings realize the same state table, the same external contract the 256-sequence census certifies. What changed is the NAME of each state — and the names are what the gates see. State assignment is not labelling. It is the last act of logic design.' },
  { kind: 'para', text: 'Now the honest part: no procedure is known that always finds the cheapest coding. For 4 states we exhausted the census — all 3 assignments priced, the 15/10/13 table on record. For 7 states on three flip-flops the census is 840 distinct assignments. Pricing them all is impractical, and for real controllers with dozens of states it is unimaginable. Practice falls back on guidelines — give states that share a next state adjacent codes; keep transition columns constant where you can — and then prices a shortlist on real maps. The guidelines carry good stories, not guarantees: the state-assignment problem has been studied since the early days of switching theory and remains heuristic in practice. What is guaranteed, and exam-grade, is the spread itself: same behaviour, wildly different bills.' },
  { kind: 'heading', text: 'The honest ledger' },
  { kind: 'para', text: 'State reduction makes exactly one promise and keeps it exactly: the reduced machine reproduces the original’s external input-output behaviour — every input stream, verified here by the 256-sequence brute force from $p_0$. From that promise the gains follow honestly: a smaller state table, fewer states to assign, and — when the class count crosses a power of two, as our 6 → 4 did — one flip-flop genuinely removed. It makes no other promises. It cannot remove a flip-flop when the count stays inside the same power of two: the classic 7 → 5 reduction still needs three flip-flops, before and after. And it cannot apply at all when the outputs are read straight off the register. A counter’s binary sequence is its output, so merging its states would merge away the very thing it sells. That is the scope law of the opening, now earned.' },
  { kind: 'para', text: 'State assignment promises nothing so clean. It changes no behaviour — every coding realizes one and the same state table — and it guarantees no price. No efficient algorithm is known that always finds the minimal coding, and the census grows brutally: 3 assignments at 4 states, 140 at 5, 420 at 6, 840 at 7. What assignment offers is opportunity: the 15 → 10 collapse of this lesson, bought by trading two codes. A literal saved is a gate input saved — the census currency of chapter 2.4 and the crosspoint bill of the PLA fabric in 5.4 — and opportunity is not a promise. The engineer’s posture is neither despair nor faith: generate a shortlist, price it honestly, and ship the winner with eyes open.' },
  { kind: 'para', text: 'The whole lesson compresses into one working ritual, which lesson 6.4 will run end to end on counters:' },
  { kind: 'list', marker: 'decimal', items: [
    'Find the equivalent states — identical rows first, then partition refinement until a round repeats; merge each class to a single state.',
    'Recount the register: the smallest $m$ with $2^m \\ge S$ — our 4 states fit 2 flip-flops.',
    'Choose codes: guidelines for the shortlist, then price the candidates on real maps — all 3 of them, when the census allows.',
    'Read the covers off the maps with the excitation family — and cash the don\'t-cares the spare codes offer.',
    'Audit the unused codes: extend the analysis to every row the register can spell and chase each spare code home — self-correcting, or not shipped.',
  ] },
  { kind: 'callout', tone: 'exam', title: 'The GATE lens: quick marks in this lesson', text: 'State reduction and state assignment are repeat visitors in the exam’s Digital Logic section. The fastest marks: (1) the assignment-count formula $\\frac{N!}{(N-S)!\\,2^m\\,m!}$ with $N = 2^m$ — memorize the census: 4 states on 2 flip-flops → 3, 5 states on 3 flip-flops → 140; (2) spotting equivalent states — scan for identical rows (our $p_1, p_2$) or rows equivalent given an earlier merge ($p_3, p_4$); (3) the fact that reduction preserves only input-output behaviour — the favourite trap is a machine whose outputs ARE the flip-flop contents, where the answer is "reduction does not apply". And know the excitation tables cold, X-cells included — flip-flop conversion and excitation questions are one-mark material.' },
  { kind: 'para', text: 'The chapter’s loop closes next. Lesson 6.1 built the flip-flop and its direct inputs. 6.2 taught analysis, including the audit we just formalized. This lesson taught the two cost levers. Lesson 6.4 assembles everything into the full design procedure and runs it on counters — from state diagram to excitation maps to a shipped, self-correcting circuit — and the unit review collects the census. Beyond the chapter the levers scale unchanged: the registers and the memory unit of chapter 7, the register-transfer machines of Computer Organization, and every controller ever synthesized has had its states reduced and its codes fought over. Two levers, one order, and the discipline to audit what the don’t-cares did — that is the whole cost craft of sequential design in one lesson.' },
  { kind: 'heading', text: 'Check yourself' },
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'The 6-state machine of this lesson reduces to 4 states. What happens to the flip-flop count?',
      options: [
        'Unchanged at 3 — removing states never removes hardware',
        'It falls to 1 — halving the states halves the flip-flops',
        'It stays at 3 — exactly as the classic 7 → 5 textbook reduction saves none',
        'It falls from 3 to 2 — six states needed $2^3 = 8$ codes, and four states fit in $2^2 = 4$',
        'It rises to 4 — each surviving state needs its own flip-flop',
      ],
      answer: 3,
      explain: 'Correct: 6 states need 3 flip-flops ($2^3 = 8 \\ge 6$) but 4 states fit on 2 ($2^2 = 4$). The reduction crosses a power of two, so a flip-flop is genuinely removed (the engine census: 3 → 2). Option 0 is wrong because flip-flops code states in powers of two — cross a boundary and hardware goes with it. Option 1 confuses states with codes: one flip-flop holds only 2 states, so 4 states cannot live on 1. Option 2 misapplies a true fact — the 7 → 5 classic does save none, because five states still need three flip-flops ($2^2 = 4 < 5$) — but our 6 → 4 crosses exactly the boundary $4 = 2^2$, so it saves one. Option 4 invents a one-flip-flop-per-state rule: binary coding shares flip-flops — 2 flip-flops name all 4 states.',
    },
    {
      q: 'How many essentially different state assignments exist for a 5-state machine on 3 flip-flops (codings that differ only by flip-flop relabelling or complementation counted once)?',
      options: [
        '$5 \\times 4 \\times 3 = 60$ — the states handed out in any order',
        '$8 \\times 7 \\times 6 \\times 5 \\times 4 = 6720$ — every injective placement of states on codes',
        '$140$ — the 6720 placements divided by the $2^3 \\cdot 3! = 48$ symmetries of complementing and relabelling',
        '$3$ — the same census as this lesson\'s 4-state machine',
        '$1$ — once the flip-flop count is fixed, the coding is forced',
      ],
      answer: 2,
      explain: 'Correct: $8!/(8-5)! = 6720$ ordered placements of 5 states on 8 codes. Each equivalence class holds $2^m \\cdot m! = 8 \\cdot 6 = 48$ members (complement any flip-flop’s output, or permute the flip-flops, and the machine realizes the same behaviour at the same cost), and $6720/48 = 140$ — the classic census, engine-pinned. Option 0 counts permutations of the states, not placements on the 8 codes, and forgets the symmetry division. Option 1 is the raw placement count — every member of every class counted separately, which is exactly what "essentially different" forbids. Option 3 borrows the 4-state/2-flip-flop answer (exactly 3); the census depends on both $S$ and $m$. Option 4 denies the very freedom that made this lesson’s pricing table possible — codings are choices, and their prices differ (15/10/13).',
    },
    {
      q: 'Under the winning assignment 2, the next-state function $D_B$ costs a single literal, $A\'$. What does that demonstrate?',
      options: [
        'Flip-flop B is barely used and could be deleted',
        'The D-flip-flop law $Q(t+1) = D$ must be wrong for this circuit',
        'Boolean algebra can always crush a next-state function to one literal',
        'Assignment 1\'s count of three literals for the same job was a miscount',
        'The coding itself is logic — trading the codes of $p_3$ and $p_5$ rewrote $D_B$ from $B\' + Ax$ to $A\'$ with the behaviour untouched',
      ],
      answer: 4,
      explain: 'Correct: assignment 1 prices the same next-state function at $D_B = B\' + Ax$ (three literals); swapping the codes 10 and 11 between $p_3$ and $p_5$ moves the ones into one four-cell half-map that covers as the single literal $A\'$. Same state table, same 256-sequence behaviour, and the total wiring drops from 15 literals to 10. The coding is a design act, not labelling. Option 0: flip-flop B is fully employed — its next-state map is simply structured, not redundant. Option 1: the D law is precisely why $D_B$ can be read straight off the next-state column — it is the pricing’s licence, not its victim. Option 2: no — the output $z$ still costs 6 literals and assignment 1’s $D_A$ costs 6; the one-literal gift is structure the right coding exposes, not a general law of algebra. Option 3: the 3-literal count is engine-pinned; nothing was miscounted — the same behaviour prices differently under different names.',
    },
    {
      q: 'A state bit must change from 1 to 0 at the next clock pulse. What does the T excitation table demand for that bit?',
      options: [
        '$T = 1$ — the bit must toggle',
        '$T = 0$ — hold, and let the clock do the clearing',
        '$T = X$ — the transition is forced, so any excitation works',
        '$T = 1$, but only if the other flip-flop toggles too',
        '$T = 0$ — a low excitation clears a T flip-flop',
      ],
      answer: 0,
      explain: 'Correct: the T law is $Q(t+1) = T \\oplus Q$, so a 1 becomes 0 only when $T = 1$ ($1 \\oplus 1 = 0$) — the excitation row for $1 \\to 0$ reads T = 1. Option 1: $T = 0$ holds — $1 \\oplus 0 = 1$, the bit stays set; the clock alone clears nothing. Option 2 confuses T with RS and JK, the families whose tables carry X-cells (RS X/0 on $1 \\to 1$, JK X/1 on $1 \\to 0$). The T table has no X anywhere — every transition demands a definite excitation, which is exactly why the JK’s don’t-cares are called the designer’s friend. Option 3 invents a coupling rule: excitations are decided bit by bit, independently — no flip-flop consults another. Option 4 misstates the element: a T flip-flop has no clearing excitation; T = 1 toggles in whichever direction the present bit points.',
    },
    {
      q: 'A machine has $S$ states assigned among $2^m$ codes with $S < 2^m$. What is the honest status of the spare codes?',
      options: [
        'Impossible — every code of the register must be a designed state',
        'Don\'t-cares for the synthesis, but the shipped circuit must still be audited for what the spare codes actually do',
        'Don\'t-cares, and the hardware guarantees they can never occur',
        'Wired to reset automatically by standard packages, so no audit is needed',
        'Illegal — the state table must be padded with duplicate states first',
      ],
      answer: 1,
      explain: 'Correct: rows the table never reaches are X for cover-finding — the ch. 3.4 craft, the same status 6.2 gave the unreachable state 10. But the register physically owns all $2^m$ states, and power-on or a glitch can land it in a spare. The covers we chose silently decide self-correction versus lockout, which is why 6.4 makes the audit a formal step (its counter: both unused codes re-enter the main cycle in one pulse; a careless cover closes them into each other forever). Option 0: spares are the norm, not an anomaly — 6 states on 3 flip-flops leave exactly 2. Option 2: hardware guarantees nothing of the sort — that certainty is precisely what the audit exists to earn. Option 3: no package wires don’t-cares for you — their resolution is your cover choice, unchecked until you analyse it. Option 4: padding is legal but spends real logic to forbid what don’t-cares give free; the audit, not duplication, is the honest fix.',
    },
  ] },
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      {
        q: 'The reduced machine under assignment 2 sits in $p_1 = 01$; on BOTH input values its next state is $p_3 = 11$. Write the excitation each family demands for the state bit $A$ (present 0, next 1) and the state bit $B$ (present 1, next 1), and name the friendliest family.',
        figures: [{ caption: 'The excitation family strip: RS, JK, D and T over the four transitions, X-cells tinted — the JK is the X-richest at 4 of 8 cells; D and T have none.', svg: dld63ExcitationFamilySvg() }],
        solution: [
          'Take the bit $A$ transition $0 \\to 1$: the family strip reads RS $1/0$, JK $1/X$, D $1$, T $1$ — set it, load it, or toggle it, but do not leave it alone.',
          'So, for the bit $B$ transition $1 \\to 1$: RS $X/0$, JK $X/0$, D $1$, T $0$ — hold.',
          'Now count the freedom: the JK carries an X in each case ($K$ free for $0 \\to 1$, $J$ free for $1 \\to 1$); RS has one X only in the hold row; D and T have none.',
          'Check the strip\'s census: JK is the X-richest family at 4 of 8 cells, RS holds 2 of 8, D and T none at all.',
          'Hence the JK is the friendliest here — one free input per row — while D demands both bits\' full next values and T demands a toggle exactly where a change occurs.',
        ],
        answer: 'Bit A (0→1): RS 1/0, JK 1/X, D 1, T 1. Bit B (1→1): RS X/0, JK X/0, D 1, T 0. Friendliest family: JK.',
      },
      {
        q: 'A colleague sees our reduction remove two states (6 → 4) and concludes two flip-flops were saved. Give the flip-flop census for 16, 9, 6, 5 and 4 states, and state exactly when a reduction removes a flip-flop.',
        solution: [
          'Take the law: $m$ flip-flops code $2^m$ states, so the register needs the smallest $m$ with $2^m \\ge S$.',
          'So, the census: 16 states → 4 ($2^4 = 16$); 9 → 4 ($2^3 = 8 < 9$); 6 → 3; 5 → 3 ($4 < 5$); 4 → 2.',
          'Now the removal law: a flip-flop disappears exactly when the state count crosses a power of two downward — the reduced count must reach $2^{m-1}$ or below.',
          'Check the honest contrast: our 6 → 4 crosses the boundary $4 = 2^2$ and saves one flip-flop (3 → 2); the classic 7 → 5 does not (both counts sit between 4 and 8), so it saves none — three flip-flops before and after.',
          'Hence the colleague\'s arithmetic is a category error: states map to codes, not to flip-flops, and codes come only in powers of two.',
        ],
        answer: '16→4, 9→4, 6→3, 5→3, 4→2 flip-flops; a flip-flop is saved exactly when the reduced count crosses a power of two downward.',
      },
    ] },
    { level: 'L2', questions: [
      {
        q: 'Run partition refinement on the six-state table and show the stable partition has 4 classes — hence exactly two merges and one flip-flop saved.',
        figures: [{ caption: 'The refinement rounds: round 1 splits by output signature into 3 blocks; round 2 splits by next-state classes into 4; round 3 repeats round 2 — stable, and the two non-singleton blocks are the two merges.', svg: dld63RefinementSvg() }],
        solution: [
          'Take the start — one block of all six states — and split by output signature: $\\{p_0,p_1,p_2\\}$ (outputs 0,0), $\\{p_3,p_4\\}$ (outputs 0,1) and $\\{p_5\\}$ (outputs 1,0): three blocks after round 1.',
          'So, round 2 splits by next-state classes: $p_0$ targets $p_1$ and $p_2$ (first block) while $p_1$ and $p_2$ both target $p_3$ and $p_4$ (second block), so the first block splits into $\\{p_0\\}$ and $\\{p_1,p_2\\}$; $p_3$ and $p_4$ both target $p_5$ twice, so their block holds; $p_5$ stays alone. Four classes: $\\{p_0\\}$, $\\{p_1,p_2\\}$, $\\{p_3,p_4\\}$, $\\{p_5\\}$.',
          'Now round 3: $p_1$ and $p_2$ agree on their class targets, and so do $p_3$ and $p_4$ — no block can split, so round 3 repeats round 2 and the partition is stable at 4 classes.',
          'Check the merges: each non-singleton block is one equivalence class — $p_2$ folds into $p_1$, $p_4$ into $p_3$ — leaving the survivors $\\{p_0, p_1, p_3, p_5\\}$.',
          'Hence 6 states become 4, and because $4 = 2^2$, the register shrinks from 3 flip-flops to 2 — the flip-flop actually saved.',
        ],
        answer: 'Stable at 4 classes {p0}, {p1,p2}, {p3,p4}, {p5}; two merges (p2→p1, p4→p3); 3 flip-flops → 2.',
      },
      {
        q: 'Verify the equivalence witness by hand: drive both the original six-state machine and the reduced four-state machine from $p_0$ with the input stream $0,1,0,0,1,1,0,1$ and confirm the two output streams.',
        figures: [{ caption: 'The witness trace aligned: over the input 0,1,0,0,1,1,0,1 both machines output 0,0,0,1,0,0,0,0; the state names differ only where the merged pairs walk (p2 → p1, p4 → p3).', svg: dld63WitnessTraceSvg() }],
        solution: [
          'Take the original machine row by row: the stream walks $p_0 \\to p_1 \\to p_4 \\to p_5 \\to p_0 \\to p_2 \\to p_4 \\to p_5 \\to p_5$, emitting $0,0,0,1,0,0,0,0$ — the lone 1 fires at pulse 4, leaving $p_5$ on $x = 0$.',
          'So, write the original’s entering-state row: $p_0, p_1, p_4, p_5, p_0, p_2, p_4, p_5$ — one state per pulse column.',
          'Now the reduced machine, with $p_2$ folded into $p_1$ and $p_4$ into $p_3$: the same inputs walk $p_0 \\to p_1 \\to p_3 \\to p_5 \\to p_0 \\to p_1 \\to p_3 \\to p_5 \\to p_5$, entering states $p_0, p_1, p_3, p_5, p_0, p_1, p_3, p_5$.',
          'Check the names against the behaviour: the state rows differ at pulses 3, 6 and 7 — $p_4$ versus $p_3$, $p_2$ versus $p_1$, $p_4$ versus $p_3$, exactly where the merged pairs walk — yet the output row reads $0,0,0,1,0,0,0,0$ again, pulse for pulse.',
          'Hence the terminals cannot tell the machines apart on this witness; the engine\'s brute force extends the agreement to all 256 length-8 input sequences from $p_0$ — the equivalence law\'s promise, delivered.',
        ],
        answer: 'Original outputs 0,0,0,1,0,0,0,0; reduced outputs 0,0,0,1,0,0,0,0 — identical (state names differ at pulses 3, 6, 7 only).',
      },
      {
        q: 'Assignment 2 codes $p_0 = 00$, $p_1 = 01$, $p_3 = 11$, $p_5 = 10$. Re-derive the three covers from the coded state table and confirm the 10-literal price.',
        solution: [
          'Take the coded table: row 00 carries next states (01, 01); row 01 carries (11, 11); row 11 carries (10, 10); row 10 carries (00, 10) for $x = 0, 1$; and $z = 1$ only from row 11 with $x = 1$ and row 10 with $x = 0$.',
          'So, $D_A$ collects ones at $\\Sigma m(2,3,5,6,7)$: rows 01 and 11 pair into the four-cell group $B$, and the leftover cell $m_5$ pairs with $m_7$ into $Ax$ — $D_A = B + Ax$, three literals.',
          'Now $D_B$: the ones are exactly the $A = 0$ half — $\\Sigma m(0,1,2,3)$ — one four-cell group, $D_B = A\'$, a single literal.',
          'Check $z$: $\\Sigma m(4,7)$; the cells 100 and 111 differ in both $B$ and $x$, so neither is adjacent to the other — two isolated terms, $z = ABx + AB\'x\'$, six literals.',
          'Hence $3 + 1 + 6 = 10$ literals — the engine-pinned verdict, against 15 for assignment 1 and 13 for assignment 3 on the same behaviour.',
        ],
        answer: 'D_A = B + Ax (3), D_B = A′ (1), z = ABx + AB′x′ (6) — total 10 literals, the pinned winner.',
      },
    ] },
    { level: 'L3', questions: [
      {
        q: 'Suppose the ORIGINAL six-state machine were built on 3 flip-flops with the natural coding $p_0..p_5 = 000..101$. Which codes are unused, what is their status during synthesis, and what are the two possible fates the shipped covers can give them? Illustrate each fate with lesson 6.4\'s pinned counter witnesses.',
        solution: [
          'Take the census: 3 flip-flops spell $2^3 = 8$ codes; six are spent on $p_0..p_5$, leaving exactly 2 unused — the codes 110 and 111.',
          'So, during synthesis those two rows never occur as present states: their map cells are don\'t-cares, free for the covers to absorb — the ch. 3.4 craft, the same licence 6.2 gave the unreachable state 10.',
          'Now fate 1, self-correction: if the chosen covers point the spare codes back into the designed set, a stray landing recovers on its own. Lesson 6.4’s shipped counter does exactly this, its unused codes 010 and 101 re-entering the main cycle in one pulse each (010 → 001, 101 → 111).',
          'Check fate 2, lockout: a cover that resolves the two don’t-cares into each other closes an invalid cycle. 6.4’s census pins the trap 010 → 101 → 010 — a closed invalid 2-cycle no input sequence can leave; only the direct clear rescues it.',
          'Hence the audit rule: after pricing the covers, extend the analysis to all 8 codes and chase every spare code home — and note that our REDUCED machine (4 states on $2^2 = 4$ codes) owes no such audit: the reduction removed the flip-flop together with its spare codes.',
        ],
        answer: 'Unused: 110 and 111 — don\'t-cares for synthesis; shipped fate: self-correction (spares walk home, as 010 → 001 in 6.4) or lockout (spares close on each other, as the 010 → 101 → 010 trap) — audit before shipping.',
      },
      {
        q: 'A designer plans to code the original six-state machine FIRST (three flip-flops), then reduce. Argue the pipeline should run the other way round, using this lesson\'s pinned numbers.',
        solution: [
          'Take the register census: 6 states need 3 flip-flops, but the reduction to 4 states needs only 2 — coding first means pricing maps in a variable set the merge is about to shrink, and every literal written on the third state variable dies with the saved flip-flop.',
          'So, count the search: 6 states on 3 flip-flops offer 420 distinct assignments; the reduced machine offers exactly 3 — reducing first collapses the race 140-fold, small enough to price exhaustively (the 15/10/13 table).',
          'Now the pricing anatomy: the winner\'s one-literal $D_B = A\'$ is a statement about a two-variable map — before the merge there is no two-variable map, so the best coding of the unreduced machine cannot even express the structure that wins.',
          'Check the scope caveat: reduction preserves only the terminal contract — the 256-sequence census — so it applies here because the outputs are judged at $z$; were the outputs read straight off the register (a counter), reduction would not apply at all, and coding first would be the only lever.',
          'Hence the order law: find the equivalent states, merge, recount the flip-flops, then code and price — exactly the procedure lesson 6.4 formalizes on counters.',
        ],
        answer: 'Reduce first: it deletes a map variable (3 FFs → 2), shrinks the assignment race 420 → 3, and lets the winning two-variable structure exist; code only after the merge.',
      },
    ] },
  ] },
]

// ---------------------------------------------------------------------------
// Lesson 6.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson63: Lesson = {
  id: 'dld-state-reduction-assignment',
  number: '6.3',
  title: 'State Reduction and Assignment',
  concepts: ['the two independent cost levers: fewer states and smarter codes', 'the equivalence law and the partition-refinement procedure', 'the 6-to-4 reduction flagship that actually removes a flip-flop', 'the excitation tables of the RS, JK, D and T families (the designer’s reverse gear)', 'the assignment-orbit census: 3, 140, 420, 840 distinct assignments', 'the 15/10/13 pricing table: the coding IS logic', 'unused codes after assignment as don’t-cares with an audit duty'],
  objectives: ['state the equivalence law and refine a partition until it is stable', 'merge equivalent states and verify the reduction on a witness input sequence', 'count the distinct assignments with N!/((N-S)!*2^m*m!)', 'price a reduced machine under D flip-flops for all canonical assignments and pick the winner', 'derive all four excitation tables from the characteristic tables', 'explain when unused codes are don’t-cares and what the audit must check'],
  prerequisites: ['dld-analysis-sequential-circuits', 'dld-map-method-two-three-vars', 'dld-dont-cares-tabulation-method'],
  sources: ['cs-dld-mano-ch6', 'cs-dld-nptel-seq'],
  blocks: [...blocks63a, ...blocks63b, ...blocks63c],
}

// ==================== seat 64 — part-dld64-a.ts ====================

// ---------------------------------------------------------------------------
// Seat 6.4 — part A (sections 1-3): design run backwards; the binary counter
// canon; the reflected-Gray flagship. CS RUN 29 swarm.
// ---------------------------------------------------------------------------

export function dld64GrayCycleSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const warn = '#d97706'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const f = (n: number) => (Math.round(n * 10) / 10).toString()
  const cx = 300, cy = 218, R = 118, r = 34
  const codes = ['000', '001', '011', '111', '110', '100']
  const pts = codes.map((_, i) => {
    const a = ((-90 + i * 60) * Math.PI) / 180
    return { x: cx + R * Math.cos(a), y: cy + R * Math.sin(a) }
  })
  const arrow = (ax: number, ay: number, bx: number, by: number, color: string, dashed: boolean) => {
    const dx = bx - ax, dy = by - ay
    const len = Math.hypot(dx, dy)
    const ux = dx / len, uy = dy / len
    const sx = ax + ux * (r + 4), sy = ay + uy * (r + 4)
    const basex = bx - ux * (r + 12), basey = by - uy * (r + 12)
    const tipx = bx - ux * (r + 4), tipy = by - uy * (r + 4)
    const px = -uy, py = ux
    return (
      `<line x1="${f(sx)}" y1="${f(sy)}" x2="${f(basex)}" y2="${f(basey)}" stroke="${color}" stroke-width="1.6"${dashed ? ' stroke-dasharray="6 4"' : ''}></line>` +
      `<polygon points="${f(tipx)},${f(tipy)} ${f(basex + px * 4.5)},${f(basey + py * 4.5)} ${f(basex - px * 4.5)},${f(basey - py * 4.5)}" fill="${color}"></polygon>`
    )
  }
  let s = ''
  s += `<svg viewBox="0 0 660 440" role="img" aria-label="Reflected-Gray counter state diagram: six states 000, 001, 011, 111, 110 and 100 on a ring, one count pulse per solid edge; the unused codes 010 and 101 sit outside the ring and return to it in one pulse along dashed edges">`
  // cycle edges: one count pulse each, all the way around the ring
  for (let i = 0; i < 6; i++) {
    const a = pts[i], b = pts[(i + 1) % 6]
    s += arrow(a.x, a.y, b.x, b.y, ink, false)
  }
  // the six cycle states
  pts.forEach((p, i) => {
    s += `<circle cx="${f(p.x)}" cy="${f(p.y)}" r="${r}" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.8"></circle>`
    s += `<text x="${f(p.x)}" y="${f(p.y + 4.5)}" text-anchor="middle" ${font} font-size="13" font-weight="600" fill="${ink}" ${halo}>${codes[i]}</text>`
  })
  // the two unused codes, outside the ring
  const unused = [
    { x: 515, y: 100, code: '010', capY: 56 },
    { x: 515, y: 340, code: '101', capY: 390 },
  ]
  for (const u of unused) {
    s += `<circle cx="${u.x}" cy="${u.y}" r="${r}" fill="${warn}" fill-opacity="0.08" stroke="${warn}" stroke-width="1.6"></circle>`
    s += `<text x="${u.x}" y="${f(u.y + 4.5)}" text-anchor="middle" ${font} font-size="13" font-weight="600" fill="${ink}" ${halo}>${u.code}</text>`
    s += `<text x="${u.x}" y="${u.capY}" text-anchor="middle" ${font} font-size="11" font-style="italic" fill="${muted}" ${halo}>unused</text>`
  }
  // dashed one-pulse correction edges: 010 -> 001 and 101 -> 111
  s += arrow(515, 100, pts[1].x, pts[1].y, warn, true)
  s += arrow(515, 340, pts[3].x, pts[3].y, warn, true)
  s += `<text x="514" y="149" text-anchor="middle" ${font} font-size="11" fill="${warn}" ${halo}>one pulse</text>`
  s += `<text x="420" y="366" text-anchor="middle" ${font} font-size="11" fill="${warn}" ${halo}>one pulse</text>`
  // legend
  s += `<text x="330" y="422" text-anchor="middle" ${font} font-size="11" fill="${muted}" ${halo}>solid = cycle edge (one count pulse) · dashed = one-pulse return from an unused code</text>`
  s += `</svg>`
  return s
}

export function dld64ExcitationSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const warn = '#d97706'
  const grid = '#94a3b8'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const x0 = 64, cw = 36, nCols = 12, rh = 24
  const tableW = nCols * cw
  const yTop = 36, ySub = 56, yData = 76, nRows = 8
  const yBot = yData + nRows * rh
  const f = (n: number) => (Math.round(n * 10) / 10).toString()
  const ccx = (c: number) => x0 + c * cw + cw / 2
  // [J2, K2, J1, K1, J0, K0] per cycle row, read from the JK excitation law
  const cycle: { pres: string; next: string; jk: string[] }[] = [
    { pres: '000', next: '001', jk: ['0', 'X', '0', 'X', '1', 'X'] },
    { pres: '001', next: '011', jk: ['0', 'X', '1', 'X', 'X', '0'] },
    { pres: '011', next: '111', jk: ['1', 'X', 'X', '0', 'X', '0'] },
    { pres: '111', next: '110', jk: ['X', '0', 'X', '0', 'X', '1'] },
    { pres: '110', next: '100', jk: ['X', '0', 'X', '1', '0', 'X'] },
    { pres: '100', next: '000', jk: ['X', '1', '0', 'X', '0', 'X'] },
  ]
  const unusedCodes = ['010', '101']
  let s = ''
  s += `<svg viewBox="0 0 560 312" role="img" aria-label="Excitation table of the reflected-Gray counter: six count rows with J and K input columns, plus two tinted don’t-care rows for the unused codes 010 and 101">`
  s += `<text x="280" y="22" text-anchor="middle" ${font} font-size="13" font-weight="600" fill="${ink}" ${halo}>Excitation table — the reflected-Gray counter (three JK flip-flops)</text>`
  // header band and don’t-care tint
  s += `<rect x="${x0}" y="${yTop}" width="${tableW}" height="${yData - yTop}" fill="${accent}" fill-opacity="0.07"></rect>`
  s += `<rect x="${x0}" y="${yData + 6 * rh}" width="${tableW}" height="${2 * rh}" fill="${accent2}" fill-opacity="0.08"></rect>`
  // group headers
  s += `<text x="${f(ccx(1))}" y="50" text-anchor="middle" ${font} font-size="12" font-weight="600" fill="${ink}" ${halo}>Present state</text>`
  s += `<text x="${f(ccx(4))}" y="50" text-anchor="middle" ${font} font-size="12" font-weight="600" fill="${ink}" ${halo}>Next state</text>`
  s += `<text x="${f(x0 + tableW - cw / 2 - 3 * cw / 2 - cw)}" y="50" text-anchor="middle" ${font} font-size="12" font-weight="600" fill="${ink}" ${halo}>Flip-flop inputs</text>`
  // sub-headers with subscripts
  const subs = ['Q|2', 'Q|1', 'Q|0', 'Q|2', 'Q|1', 'Q|0', 'J|2', 'K|2', 'J|1', 'K|1', 'J|0', 'K|0']
  subs.forEach((t, c) => {
    const [ltr, idx] = t.split('|')
    s += `<text x="${f(ccx(c))}" y="70" text-anchor="middle" ${font} font-size="12.5" fill="${ink}" ${halo}>${ltr}<tspan dy="3" font-size="9">${idx}</tspan></text>`
  })
  // vertical grid: heavier at group boundaries
  for (let k = 0; k <= nCols; k++) {
    const x = x0 + k * cw
    const heavy = k === 0 || k === 3 || k === 6 || k === nCols
    s += `<line x1="${x}" y1="${yTop}" x2="${x}" y2="${yBot}" stroke="${heavy ? ink : grid}" stroke-width="${heavy ? 1.2 : 0.8}"></line>`
  }
  // horizontal grid
  s += `<line x1="${x0}" y1="${yTop}" x2="${x0 + tableW}" y2="${yTop}" stroke="${ink}" stroke-width="1.2"></line>`
  s += `<line x1="${x0}" y1="${ySub}" x2="${x0 + tableW}" y2="${ySub}" stroke="${ink}" stroke-width="0.8"></line>`
  s += `<line x1="${x0}" y1="${yData}" x2="${x0 + tableW}" y2="${yData}" stroke="${ink}" stroke-width="1.2"></line>`
  for (let i = 1; i < nRows; i++) {
    const y = yData + i * rh
    s += `<line x1="${x0}" y1="${y}" x2="${x0 + tableW}" y2="${y}" stroke="${i === 6 ? ink : grid}" stroke-width="${i === 6 ? 1.2 : 0.8}"></line>`
  }
  s += `<line x1="${x0}" y1="${yBot}" x2="${x0 + tableW}" y2="${yBot}" stroke="${ink}" stroke-width="1.2"></line>`
  // cycle rows
  cycle.forEach((row, i) => {
    const y = yData + i * rh + 16
    row.pres.split('').forEach((d, c) => {
      s += `<text x="${f(ccx(c))}" y="${y}" text-anchor="middle" ${font} font-size="12.5" font-weight="600" fill="${ink}">${d}</text>`
    })
    row.next.split('').forEach((d, c) => {
      s += `<text x="${f(ccx(c + 3))}" y="${y}" text-anchor="middle" ${font} font-size="12.5" fill="${ink}">${d}</text>`
    })
    row.jk.forEach((d, c) => {
      s += `<text x="${f(ccx(c + 6))}" y="${y}" text-anchor="middle" ${font} font-size="12.5" font-weight="${d === 'X' ? '600' : '400'}" fill="${d === 'X' ? accent2 : ink}">${d}</text>`
    })
  })
  // don’t-care rows (the unused codes)
  unusedCodes.forEach((code, i) => {
    const y = yData + (6 + i) * rh + 16
    code.split('').forEach((d, c) => {
      s += `<text x="${f(ccx(c))}" y="${y}" text-anchor="middle" ${font} font-size="12.5" font-weight="600" fill="${warn}" ${halo}>${d}</text>`
    })
    for (let c = 3; c < 6; c++) {
      s += `<text x="${f(ccx(c))}" y="${y}" text-anchor="middle" ${font} font-size="12.5" fill="${muted}" ${halo}>—</text>`
    }
    for (let c = 6; c < 12; c++) {
      s += `<text x="${f(ccx(c))}" y="${y}" text-anchor="middle" ${font} font-size="12.5" font-weight="600" fill="${accent2}" ${halo}>X</text>`
    }
  })
  s += `<text x="280" y="292" text-anchor="middle" ${font} font-size="11" fill="${muted}" ${halo}>X = don’t care · tinted rows: the unused codes 010 and 101 (next state free)</text>`
  s += `</svg>`
  return s
}

export const blocks64a: Block[] = [
  { kind: 'heading', text: '6.4 The Counter Design Procedure' },
  { kind: 'para', text: 'Lesson 6.2 ran the arrow forward. Hand it a logic diagram, and it hands back the behaviour — state tables, state diagrams, state equations, input functions. This lesson runs the arrow backwards. We start from a specification: a sentence about what a machine must do. And we must end at a logic diagram — flip-flops, gates, wires. **Design is analysis run backwards**, and not as a slogan but as a working method. Every instrument of 6.2 reappears with its direction reversed. In five-year-old words: analysis watched the toy and wrote down what it does; design reads the notes and rebuilds the toy. The characteristic equation that predicted $Q(t+1)$ from the inputs becomes a demand — *which inputs force this required $Q(t+1)$?* — and a flip-flop’s characteristic table, read right-to-left, becomes the designer’s most-thumbed reference: the **excitation table**.' },
  { kind: 'para', text: 'Chapter 4 built the same reversal for machines without memory. 4.1’s six-step procedure walked a word description into a truth table, onto maps, and out to a gate diagram. Sequential design keeps that skeleton and grafts on two new organs. Memory: the machine now carries its state across pulses, and we must decide how many flip-flops hold it and of what kind. Time: the specification is a sequence of behaviours. The answer to the next pulse depends on what the last one did. Here is the whole craft as one numbered procedure — the sequential twin of 4.1’s discipline. Read it straight through once. Then the rest of this lesson walks it, step by numbered step, on two real machines.' },
  { kind: 'list', marker: 'decimal', items: [
    '**Word description → state diagram.** Translate the specification into states and labelled transitions. Design lives or dies at this step: a specification misread cannot be rescued by elegant minimization downstream.',
    '**State table.** Tabulate present state and inputs against next state and outputs. Reduce the table first when only the terminal behaviour matters — 6.3’s equivalence partitioning collapsed a 6-state machine to 4 states and saved a flip-flop outright.',
    '**Assign binary codes.** If the specification does not dictate the codes, choose them with 6.3’s pricing lesson in view: the same machine cost 15 literals under one assignment and 10 under another.',
    '**Choose the flip-flop type — and count them.** $N$ states need $m = \\lceil \\log_2 N \\rceil$ flip-flops, because $m$ bits own $2^m$ codes. The type — D, T, JK or SR — is a genuine design freedom, and it prices itself into the literal bill.',
    '**Excitation table.** For every transition of the reduced, coded state table, write the flip-flop inputs that force it. This is the characteristic table read backwards, row by row, and it is the design step proper.',
    '**Maps → input functions.** Simplify every flip-flop input function on Karnaugh maps, spending the don’t-cares that the excitation law and the unused codes supply (3.4’s discipline).',
    '**Logic diagram.** Flip-flops, gates, the clock rail: the deliverable.',
    '**Analyze the unused states.** If $2^m > N$, some codes never appear in the count — yet the chosen cover quietly assigns them successors anyway. Compute those successors. This step costs minutes; skipping it is how a counter that passes every bench test locks up on the bench’s bad days.',
  ] },
  { kind: 'callout', tone: 'definition', title: 'Counter', text: 'A sequential circuit that walks a prescribed sequence of states, one state per count pulse (the shared clock pulse), and then repeats the walk forever. In five-year-old words: it is a game of hopscotch — the machine hops from square to square, one hop per clap, and never leaves the path. No input alphabet beyond the pulse and no output equations: the flip-flop outputs are read directly as the count, so the states themselves are the outputs. A cycle of $N$ states is a **mod-$N$ counter**, and it requires $m = \\lceil \\log_2 N \\rceil$ flip-flops.' },
  { kind: 'para', text: 'Why counters make the perfect first design specimen: the specification collapses to its barest form. There are no Mealy input/output fractions on the edges of a counter’s state diagram. Every edge fires on the same event — the count pulse — and the states are read straight off the flip-flop pins. The count sequence alone is a complete specification. Write down the six codes in order, and you have said everything there is to say about the machine. The storage register of 1.6 — a row of bits kept for later — becomes a counter the moment you agree to update the row by a rule instead of loading it. Chapter 7 builds the whole register family out of that bargain (shift registers, ripple and synchronous counters). And Computer Organization and Architecture fetches every instruction with one of them: the program counter.' },
  { kind: 'callout', tone: 'insight', title: 'One table, two directions', text: 'Analysis asks: given the present state and the flip-flop inputs, what is $Q(t+1)$? Design asks: given $Q(t)$ and the required $Q(t+1)$, which inputs will force it? It is the same table read in opposite directions. That single reversal — characteristic table in, excitation table out — is the heart of this lesson; everything before it is specification, everything after it is chapter 3.' },
  { kind: 'terms', items: [
    { term: 'Count sequence', def: 'the ordered, cyclic list of states a counter walks; for a counter, this list alone is a complete specification.' },
    { term: 'Excitation table', def: 'the design-time inversion of the characteristic table: for each present-state-to-next-state move, the flip-flop input values required to force it. The JK law leaves one input free on every row.' },
    { term: 'Mod-N counter', def: 'a counter whose cycle visits exactly $N$ distinct states; it needs $m = \\lceil \\log_2 N \\rceil$ flip-flops and, when $N$ is not a power of two, leaves $2^m - N$ codes unused.' },
    { term: 'Unused state', def: 'a code the state assignment never visits — free to spend as a don’t-care during synthesis, but subject to the step-8 audit afterwards.' },
  ] },
  { kind: 'heading', text: 'The binary counter canon' },
  { kind: 'para', text: 'Before our own flagship, the canon — the machine every counter is measured against. The 4-bit binary counter, state code $A_3A_2A_1A_0$, walks $0000, 0001, 0010, \\ldots, 1111$, then wraps to $0000$: sixteen states, the numbers 0 through 15 in their native order. Which flip-flop belongs here? The T. Its characteristic law $Q(t+1) = T \\oplus Q$ says exactly what counting is — toggle when commanded, hold when not. A binary count is nothing but scheduled toggles. The unit bit $A_0$ flips on every pulse. The twos bit flips only when the unit bit falls from 1 to 0. In general, when the count increments, bit $k$ changes exactly when every lower bit was 1. That is what a carry is.' },
  { kind: 'derivation', title: 'The T law of the binary counter', statement: 'Adding 1 to a binary number flips bit $k$ exactly when all lower bits are 1 — the carry climbs through them and knocks bit $k$ over. The toggle input of bit $k$ must therefore fire on precisely that condition.', steps: [
    { label: 'Carry arrival', formula: 'A_k \\text{ changes} \\iff A_{k-1}A_{k-2}\\cdots A_0 = 1', explanation: 'incrementing turns a tail of 1s into 0s and hands one carry to the bit above the tail: bit $k$ changes iff every bit below it was 1 together.' },
    { label: 'Toggle demand', formula: 'T_{A_k} = A_{k-1}A_{k-2}\\cdots A_1A_0', explanation: 'the T flip-flop toggles iff $T = 1$, so the toggle input must equal the carry condition — the product of ALL lower bits.' },
    { label: 'Engine census', formula: 'T_{A_0}=1,\\; T_{A_1}=A_0,\\; T_{A_2}=A_1A_0,\\; T_{A_3}=A_2A_1A_0', explanation: 'verified mechanically on all 16 of the 16 transitions of the 4-bit cycle: every state, every successor, zero exceptions.' },
  ], result: '$T_{A_k} = A_{k-1}A_{k-2}\\cdots A_1A_0$ — bit $k$ of a binary counter toggles iff all lower bits are 1.' },
  { kind: 'formula', name: 'The T law of a binary counter', latex: 'T_{A_k} = A_{k-1} A_{k-2} \\cdots A_1 A_0', note: 'The canonical 4-bit set: $T_{A_0} = 1$, $T_{A_1} = A_0$, $T_{A_2} = A_1A_0$, $T_{A_3} = A_2A_1A_0$ — engine-verified on 16/16 transitions.' },
  { kind: 'para', text: 'The census of the canon is the carry chain made visible. $T_{A_0}$ is the constant 1 — tie the input to logic-1 and the unit bit dances on every pulse. $T_{A_1} = A_0$ is a single wire. $T_{A_2} = A_1A_0$ costs one 2-input AND, $T_{A_3} = A_2A_1A_0$ one 3-input AND: six literals in all ($0+1+2+3$), two gates. Each AND watches everything below its own bit and reports when a carry has climbed that far. Hardware counting is schoolchild column addition, one gate per column playing carry-the-one. The widest product, $T_{A_3}$, fires exactly twice per lap: at $0111 \\to 1000$ and at $1111 \\to 0000$ — the two moments when all three lower bits stand at 1.' },
  { kind: 'para', text: 'Why T specifically? Its excitation law matches the two things a bit ever does while counting — hold, or flip. Compare the alternatives. A D flip-flop would make us write the whole next-state bit ($D = Q(t+1)$): legal, but with no freedom at all. An SR flip-flop drags its illegal pair along for the ride. The JK is the T’s rich sibling: tie $J = K$ and, by 6.1’s conversion census, the pair obeys the T law exactly — so a JK-only parts bin builds the same counter with $J = K = T$. For counting, then, T (or JK tied) is the natural citizen. The specification it answers is minimal, and the excitation table it produces is don’t-care-rich precisely where counting doesn’t care. Chapter 7’s ripple and synchronous counters will wear this same law in timing-diagram costume. The program counter of Computer Organization and Architecture is this circuit with wider ANDs.' },
  { kind: 'callout', tone: 'exam', title: 'A repeat examination move', text: '“Design a 4-bit binary counter using T (or JK with $J=K$) flip-flops” is a classic ask, and the expected answer is the four equations $T_{A_0} = 1$, $T_{A_1} = A_0$, $T_{A_2} = A_1A_0$, $T_{A_3} = A_2A_1A_0$. But the marks live in the derivation — excitation table or the carry argument, maps, then equations — so learn the carry reasoning rather than the equations: the reasoning generalizes to any width, and examiners love to ask for bit 5, where memorization runs out.' },
  { kind: 'heading', text: 'The flagship: walking the reflected-Gray cycle' },
  { kind: 'para', text: 'Now our own machine, taken honestly down all eight steps. The word specification: *build a counter that walks the 3-bit reflected Gray code as a closed cycle — $000 \\to 001 \\to 011 \\to 111 \\to 110 \\to 100$, six states, and then the walk repeats forever.* Gray codes change exactly one bit per step, and this cycle honours the contract at every edge: $000 \\to 001$ moves $Q_0$; $001 \\to 011$ moves $Q_1$; $011 \\to 111$ moves $Q_2$; $111 \\to 110$ moves $Q_0$ again; $110 \\to 100$ moves $Q_1$; and $100 \\to 000$ closes the ring by moving $Q_2$. Systems that must be read while they move — shaft encoders are the classic — want exactly this one-flip-at-a-time behaviour. A code that changes several bits at once invites the reader to catch the intermediate garbage between the old code and the new.' },
  { kind: 'figure', caption: 'The reflected-Gray count cycle: six states on a ring, one count pulse per solid edge, each edge flipping exactly one bit. Outside the ring sit the two codes the cycle never visits — 010 and 101 — and the dashed edges record where the finished design sends them: back onto the ring in one pulse, $010 \\to 001$ and $101 \\to 111$. That is the step-8 audit, confirmed in advance and derived in the next section.', svg: dld64GrayCycleSvg() },
  { kind: 'para', text: 'Steps 1 through 4 fall out in four sentences. The state diagram is the ring itself — no edge labels, because the only input is the count pulse and the states are the outputs. The state table is the sequence read downward, and nothing in it can be reduced: a counter’s states are its own output alphabet, so all six are observable, and the six successors are six different states — no two rows offer 6.3’s identical-behaviour merger. The assignment is dictated by the specification: the states are named by their Gray codes from the start. And six states need $m = \\lceil \\log_2 6 \\rceil = 3$ flip-flops, since $2^2 = 4 < 6 \\le 8 = 2^3$. We choose JK — of the four types, its excitation law is the one that pays don’t-cares.' },
  { kind: 'para', text: 'Three flip-flops own eight codes; the cycle uses six. Exactly two codes — 010 and 101 — are never visited, and they now cast the shadow that step 8 must honour. Declared as don’t-cares, they will be spent on the maps in whichever way the groupings like best, and every way of spending them is a next-state assignment made in the dark. We will turn the lights on after the synthesis; first, the table.' },
  { kind: 'callout', tone: 'theorem', title: 'The JK excitation law', text: 'Read the JK characteristic table right-to-left and it becomes the designer’s lookup: a hold $0 \\to 0$ needs $J = 0$, $K = X$; a set $0 \\to 1$ needs $J = 1$, $K = X$; a reset $1 \\to 0$ needs $J = X$, $K = 1$; a hold $1 \\to 1$ needs $J = X$, $K = 0$. Six of the twelve slots are free — every transition leaves exactly one input unconstrained. That X-discount is the JK’s gift to synthesis, and the reason it won step 4.' },
  { kind: 'table', caption: 'The JK excitation law: the characteristic table of lesson 6.1, read right-to-left.', head: ['$Q(t)$', '$Q(t+1)$', '$J$', '$K$'], rows: [
    ['0', '0', '0', 'X'],
    ['0', '1', '1', 'X'],
    ['1', '0', 'X', '1'],
    ['1', '1', 'X', '0'],
  ] },
  { kind: 'para', text: 'Step 5 is the honest work: read every transition bit by bit and demand the inputs that force it. Take the first row slowly. Present state $000$ must become $001$. Bit 2 holds, $0 \\to 0$: $J_2 = 0$, $K_2 = X$ — a hold never listens to the clear input. Bit 1 holds, $0 \\to 0$: $J_1 = 0$, $K_1 = X$. Bit 0 must set, $0 \\to 1$: $J_0 = 1$, $K_0 = X$. One row down, three X’s earned. Now the row where a bit falls: $111$ must become $110$. Bit 2 holds, $1 \\to 1$: $J_2 = X$, $K_2 = 0$. Bit 1 holds, $1 \\to 1$: $J_1 = X$, $K_1 = 0$. Bit 0 must reset, $1 \\to 0$: $J_0 = X$, $K_0 = 1$. Six states at three bits each — eighteen (state, bit) pairs, each pair yielding exactly one forced input and one free X. The cycle rows are complete. The two unused codes join as pure don’t-care rows: present state 010 or 101, next state free, all six inputs X.' },
  { kind: 'figure', caption: 'The complete excitation table: six count rows plus the two tinted don’t-care rows (the unused codes 010 and 101). Every cycle row carries exactly three forced entries and three X’s — the JK law pays one X per bit — and the tinted rows are pure X: eighteen forced entries and thirty X’s in the forty-eight cells.', svg: dld64ExcitationSvg() },
  { kind: 'para', text: 'Step 6: six maps, one per input function, over the variables $Q_2Q_1Q_0$ in Gray order — rows $00, 01, 11, 10$; columns $Q_0 = 0$ and $Q_0 = 1$ (minterm shorthand as in 2.3, the reading law of 3.2, the don’t-care discipline of 3.4). Take the census before reading any group: every one of the six maps carries exactly one forced 1, two forced 0s, and five X’s — eighteen forced entries and thirty X’s across the six maps, the table’s census transposed. Each map is therefore a tiny puzzle: cover the single 1 with the largest legal group, spend the X’s that help, touch no forced 0. We read two of them all the way down to their groups.' },
  { kind: 'table', caption: 'The $J_2$ map: one forced 1 (at 011), two forced 0s (at 000, 001), five X’s.', head: ['$J_2$', '$Q_0 = 0$', '$Q_0 = 1$'], rows: [
    ['$Q_2Q_1 = 00$', '0', '0'],
    ['$Q_2Q_1 = 01$', 'X', '1'],
    ['$Q_2Q_1 = 11$', 'X', 'X'],
    ['$Q_2Q_1 = 10$', 'X', 'X'],
  ] },
  { kind: 'derivation', title: 'Reading the J2 map', statement: 'The lone 1 sits at 011 — the transition $011 \\to 111$, the only move in the cycle that demands $J_2 = 1$ (bit 2 must go from 0 to 1). Cover that 1, respect the 0s, spend X’s where they enlarge the group.', steps: [
    { label: 'Lay out the map', explanation: 'columns are $Q_0 = 0, 1$; rows are $Q_2Q_1 = 00, 01, 11, 10$ in Gray order. The forced 1 lives at 011; the forced 0s at 000 and 001; X everywhere else — five cells.' },
    { label: 'Take the pinned group', formula: '\\{011, 111\\} \\Rightarrow Q_1Q_0', explanation: 'the 1 at 011 pairs with the X at 111, the cell beside it in the $Q_0 = 1$ column. Inside the pair $Q_1 = 1$ and $Q_0 = 1$ while $Q_2$ varies, so $Q_2$ drops out of the reading. The X at 111 was earned on the cycle itself: the move $111 \\to 110$ holds bit 2 at 1, and a hold never constrains $J_2$.' },
    { label: 'Check the cover', explanation: 'the forced 0s at 000 and 001 carry $Q_1Q_0 = 00$ and $01$, so the product never fires there; no other 1 exists to cover, and the cover stands.' },
  ], result: '$J_2 = Q_1Q_0$ — two literals, one 2-input AND, exactly the pinned equation.' },
  { kind: 'table', caption: 'The $K_2$ map: one forced 1 (at 100), two forced 0s (at 111, 110), five X’s.', head: ['$K_2$', '$Q_0 = 0$', '$Q_0 = 1$'], rows: [
    ['$Q_2Q_1 = 00$', 'X', 'X'],
    ['$Q_2Q_1 = 01$', 'X', 'X'],
    ['$Q_2Q_1 = 11$', '0', '0'],
    ['$Q_2Q_1 = 10$', '1', 'X'],
  ] },
  { kind: 'derivation', title: 'Reading the K2 map', statement: 'The lone 1 sits at 100 — the transition $100 \\to 000$, the only move that demands $K_2 = 1$ (bit 2 must fall from 1 to 0). The pinned partner is a wrap-around cell.', steps: [
    { label: 'Lay out the map', explanation: 'one forced 1 at 100, forced 0s at 111 and 110, X’s at 000, 001, 011, 010 and 101.' },
    { label: 'Take the wrap-around pair', formula: "\\{000, 100\\} \\Rightarrow Q_1'Q_0'", explanation: "pair the 1 at 100 with the X at 000, vertically: the top and bottom cells of the $Q_0 = 0$ column are adjacent, because the map's row order wraps and the rows $00$ and $10$ differ in $Q_2$ alone. The pair reads $Q_1'Q_0'$ — clear bit 2 exactly when both lower bits are 0. Note where this X comes from: 000 is a cycle state, and its $K_2 = X$ is the excitation law's own gift (the hold $0 \\to 0$ never constrains the clear input) — no unused code is spent here at all." },
    { label: 'Check the cover', explanation: "the forced 0s at 111 and 110 carry $Q_1 = 1$, outside the group — untouched. An honest rival exists: pairing 100 with the X at 101 reads $Q_2Q_1'$, also two literals; the engine pinned the wrap-around pair, and the pin is our reference cover." },
  ], result: "$K_2 = Q_1'Q_0'$ — two literals, one 2-input AND." },
  { kind: 'para', text: 'A word of honesty before the sprint, because these maps are richer than the pinned equations let on. The X’s admit other legal spendings — the four-cell block $\\{010, 011, 110, 111\\}$ would read $J_2 = Q_1$ in a single literal — but every different way of spending an X quietly assigns a different successor to an unused code. And that assignment is exactly what step 8 audits. The engine-pinned groups above are the reference cover: their literal bill and their audit are the pinned ones, and the next section prices the trade honestly. Map reading with don’t-cares is never just algebra. It is a design decision made in the dark, on credit, to be redeemed at the audit.' },
  { kind: 'para', text: "The remaining four maps read the same way — one forced 1 each, the largest pinned group around it. $J_1$'s 1 at 001 sits in the $Q_0 = 1$ column, where 011, 101 and 111 all offer X: the whole column groups into a single product, $J_1 = Q_0$ — one literal, and no gate at all. $K_1$'s 1 at 110 pairs with the X at 010, our first spending of an unused code: $K_1 = Q_1Q_0'$. $J_0$'s 1 at 000 expands over both $Q_2 = 0$ rows, where 001, 010 and 011 donate X: $J_0 = Q_2'$, again one literal. $K_0$'s 1 at 111 takes the X at 110 beside it: $K_0 = Q_2Q_1$. Notice the spending pattern forming: the unused code 010 is spent by $K_1$ and $J_0$, the code 101 by $J_1$." },
  { kind: 'table', caption: 'The remaining four readings, each with its lone 1, its pinned group and its literal cost.', head: ['Input', 'Lone 1 at', 'Pinned group', 'Reads', 'Literals'], rows: [
    ['$J_1$', '001', '$\\{001, 011, 101, 111\\}$', '$Q_0$', '1'],
    ['$K_1$', '110', '$\\{010, 110\\}$', "$Q_1Q_0'$", '2'],
    ['$J_0$', '000', '$\\{000, 001, 010, 011\\}$', "$Q_2'$", '1'],
    ['$K_0$', '111', '$\\{110, 111\\}$', '$Q_2Q_1$', '2'],
  ] },
  { kind: 'para', text: "Assemble the six readings and the machine is designed: $J_2 = Q_1Q_0$, $K_2 = Q_1'Q_0'$, $J_1 = Q_0$, $K_1 = Q_1Q_0'$, $J_0 = Q_2'$, $K_0 = Q_2Q_1$. The verification is pure 6.2 — analysis run forwards on our own product: push each cycle state through the six equations and check the successor. The engine did exactly that, and this set walks $000 \\to 001 \\to 011 \\to 111 \\to 110 \\to 100 \\to 000$ on all 6 of 6 transitions. Design is analysis run backwards; verification is analysis run forwards again, on the very machine we just built. The loop of the chapter closes here." },
  { kind: 'formula', name: 'The reflected-Gray counter: input functions', latex: "J_2 = Q_1Q_0, \\quad K_2 = Q_1'Q_0', \\quad J_1 = Q_0, \\quad K_1 = Q_1Q_0', \\quad J_0 = Q_2', \\quad K_0 = Q_2Q_1", note: 'Engine-verified on the cycle: 6 of 6 transitions. Literal bill: $2 + 2 + 1 + 2 + 1 + 2 = 10$.' },
  { kind: 'para', text: "Step 7 is the drawing, and the census makes it almost embarrassingly easy: three JK flip-flops $Q_2Q_1Q_0$ on one count rail; four 2-input AND gates, one each for $J_2$, $K_2$, $K_1$ and $K_0$; two direct connections — $J_1$ wired straight to $Q_0$, and $J_0$ wired to $Q_2'$ taken from the flip-flop’s own complement pin. Total literal bill: 10. And every single input is a raw flip-flop output or its complement, so the design needs **zero external inverters** — price it the way 2.4’s gate census and 5.5’s package census taught you: a single quad two-input AND package houses all four gates, and the two wires are free. Ten of the thirty X’s were spent to buy this machine, and the two biggest spendings — the four-cell groups of $J_1$ and $J_0$ — are precisely the one-literal functions." },
  { kind: 'para', text: 'And the two unused codes? The covers spent them — 010 donated its X to the groups of $K_1$ and $J_0$, 101 to the group of $J_1$ — and a spent don’t-care is a next state chosen in the dark. Step 8 turns the lights on, and this design passes. Set the machine to 010 and pulse once: the equations answer 001, back on the ring. Set it to 101: they answer 111, also home in one pulse. Those dashed edges in the state diagram were drawn on credit, and the audit redeems them. But redemption is not automatic. The next section meets a cover that resolves the same two don’t-cares into each other, trapping its machine in a closed invalid cycle forever — the failure with a name, **lockout** — and learns the craft rule that prevents it.' },
  { kind: 'example', title: 'Illustration 1. The reflected-Gray counter in one breath', steps: [
    'Take the specification: walk $000 \\to 001 \\to 011 \\to 111 \\to 110 \\to 100$ and repeat — six states, one pulse per step.',
    'So, the state table is the cycle itself; no reduction applies (all six states are observable, all six successors distinct), the assignment is given, and $m = \\lceil \\log_2 6 \\rceil = 3$ JK flip-flops $Q_2Q_1Q_0$, leaving exactly two unused codes: 010 and 101.',
    'Now, read all eighteen (state, bit) pairs through the JK excitation law: eighteen forced inputs, eighteen X’s on the cycle rows, plus two pure-X rows for the unused codes.',
    'Check each map — one forced 1, two forced 0s, five X’s apiece — and take the pinned groups $\\{011, 111\\}$, $\\{000, 100\\}$, $\\{001, 011, 101, 111\\}$, $\\{010, 110\\}$, $\\{000, 001, 010, 011\\}$, $\\{110, 111\\}$.',
    "Hence $J_2 = Q_1Q_0$, $K_2 = Q_1'Q_0'$, $J_1 = Q_0$, $K_1 = Q_1Q_0'$, $J_0 = Q_2'$, $K_0 = Q_2Q_1$ — 10 literals, four 2-input ANDs, two wires, zero external inverters.",
    'Check, as the engine did: the cycle walks 6 of 6, and both unused codes re-enter the cycle in one pulse — $010 \\to 001$ and $101 \\to 111$.',
  ], answer: 'Six states, three JK flip-flops, ten literals, zero inverters: the reflected-Gray counter, designed, drawn and verified.' },
  { kind: 'para', text: 'The craft cycle has now closed once, end to end: specification → state diagram → state table → codes → flip-flop choice → excitation table → maps → input functions → logic diagram → audit. The next section slows down on the final arrow — the audit — because that is where honest designers earn their keep: the lockout witness, the census of all eight codes, and the belt-and-braces master-reset ritual. After that, the same cycle is designed again in D flip-flops, so we can see, with numbers, what the JK’s don’t-cares were worth all along.' },
]

// ==================== seat 64 — part-dld64-b.ts ====================

// ---------------------------------------------------------------------------
// Seat 6.4 — part B (sections 4-5): self-correction and lockout; the D-route.
// CS RUN 29 swarm.
// ---------------------------------------------------------------------------

// The K-map pair for the flagship's bit-2 inputs, J2 and K2, in the standard
// three-variable frame (columns Q1Q0 in Gray order, rows Q2), with the chosen
// pinned groups banded: J2 over {011, 111} and K2 over {000, 100}.
export function dld64KmapsSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const grid = '#94a3b8'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const f = (n: number) => (Math.round(n * 10) / 10).toString()
  const sub = (m: string, s: string) => `<tspan font-size="12">${m}</tspan><tspan dy="3" font-size="9">${s}</tspan>`
  const up = (m: string) => `<tspan dy="-3" font-size="12">${m}</tspan>`
  const cols = ['00', '01', '11', '10']
  const mids = [[0, 1, 3, 2], [4, 5, 7, 6]]
  const panel = (ox: number, title: string, cells: string[][], bandCol: number, note1: string, eq: string): string => {
    let p = ''
    p += `<text x="${ox + 96}" y="22" text-anchor="middle" ${font} font-size="13" font-weight="600" fill="${ink}" ${halo}>${title}</text>`
    p += `<text x="${ox + 96}" y="44" text-anchor="middle" ${font} font-size="12" font-style="italic" fill="${muted}" ${halo}>${sub('Q', '1')}${up('Q')}${sub('Q', '0')}</text>`
    for (let k = 0; k < 4; k++) {
      p += `<text x="${f(ox + 48 * k + 24)}" y="60" text-anchor="middle" ${font} font-size="12" fill="${ink}" ${halo}>${cols[k]}</text>`
    }
    p += `<text x="${ox - 10}" y="94" text-anchor="middle" ${font} font-size="12" fill="${ink}" ${halo}>0</text>`
    p += `<text x="${ox - 10}" y="138" text-anchor="middle" ${font} font-size="12" fill="${ink}" ${halo}>1</text>`
    p += `<text x="${ox - 34}" y="118" text-anchor="middle" ${font} font-size="12" font-style="italic" fill="${muted}" ${halo}>${sub('Q', '2')}</text>`
    p += `<rect x="${f(ox + 48 * bandCol - 2.5)}" y="65.5" width="53" height="93" rx="5" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.8"></rect>`
    p += `<rect x="${ox}" y="68" width="192" height="88" fill="none" stroke="${ink}" stroke-width="1.4"></rect>`
    for (let k = 1; k < 4; k++) {
      p += `<line x1="${ox + 48 * k}" y1="68" x2="${ox + 48 * k}" y2="156" stroke="${grid}" stroke-width="0.9"></line>`
    }
    p += `<line x1="${ox}" y1="112" x2="${ox + 192}" y2="112" stroke="${grid}" stroke-width="0.9"></line>`
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 4; c++) {
        const left = ox + 48 * c
        const top = 68 + 44 * r
        const v = cells[r][c]
        p += `<text x="${f(left + 5)}" y="${top + 11}" ${font} font-size="8" fill="${muted}">m${mids[r][c]}</text>`
        const fill = v === 'X' ? accent2 : ink
        const weight = v === '1' ? '700' : v === 'X' ? '600' : '400'
        p += `<text x="${f(left + 24)}" y="${top + 27}" text-anchor="middle" ${font} font-size="13.5" font-weight="${weight}" fill="${fill}" ${halo}>${v}</text>`
      }
    }
    p += `<text x="${ox + 96}" y="178" text-anchor="middle" ${font} font-size="11.5" fill="${ink}" ${halo}>${note1}</text>`
    p += `<text x="${ox + 96}" y="198" text-anchor="middle" ${font} font-size="12" font-weight="600" fill="${accent}" ${halo}>${eq}</text>`
    return p
  }
  const titleJ = `The ${sub('J', '2')}${up(' map')}`
  const titleK = `The ${sub('K', '2')}${up(' map')}`
  const eqJ = `${sub('J', '2')}${up(' = ')}${sub('Q', '1')}${up('Q')}${sub('Q', '0')}${up(' — two literals')}`
  const eqK = `${sub('K', '2')}${up(' = ')}${sub('Q', '1')}${up('′')}${sub('Q', '0')}${up('′ — two literals')}`
  const j2Cells = [['0', '0', '1', 'X'], ['X', 'X', 'X', 'X']]
  const k2Cells = [['X', 'X', 'X', 'X'], ['1', 'X', '0', '0']]
  let s = ''
  s += `<svg viewBox="0 0 660 240" role="img" aria-label="Two three-variable Karnaugh maps for the reflected-Gray counter's bit-2 inputs, columns Q1Q0 in Gray order 00, 01, 11, 10 and rows Q2: the J2 map with one forced 1 at 011, forced 0s at 000 and 001, five don't-care X's, and the chosen group cells 011 and 111 banded, reading J2 = Q1Q0; the K2 map with one forced 1 at 100, forced 0s at 110 and 111, five don't-cares, and the chosen group cells 000 and 100 banded, reading K2 = Q1'Q0'.">`
  s += panel(116, titleJ, j2Cells, 2, 'chosen group {011, 111} — a full column', eqJ)
  s += panel(366, titleK, k2Cells, 0, 'chosen group {000, 100} — a full column', eqK)
  s += `<text x="330" y="226" text-anchor="middle" ${font} font-size="11" fill="${muted}" ${halo}>1 = forced by the count · 0 = forbidden · X = spendable don’t-care · banded column = the chosen group</text>`
  s += `</svg>`
  return s
}

// The lockout panel: the closed invalid 2-cycle 010 -> 101 -> 010 that a bad
// don't-care resolution would trap, contrasted with the chosen cover's open
// one-pulse corrections 010 -> 001 and 101 -> 111 into the main cycle.
export function dld64LockoutSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const success = '#059669'
  const warn = '#d97706'
  const danger = '#dc2626'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const f = (n: number) => (Math.round(n * 10) / 10).toString()
  const state = (x: number, y: number, r: number, code: string, color: string) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" fill-opacity="0.10" stroke="${color}" stroke-width="1.8"></circle>` +
    `<text x="${x}" y="${f(y + 4.5)}" text-anchor="middle" ${font} font-size="13" font-weight="600" fill="${ink}" ${halo}>${code}</text>`
  const arrow = (ax: number, ay: number, bx: number, by: number, color: string) => {
    const dx = bx - ax
    const dy = by - ay
    const len = Math.hypot(dx, dy)
    const ux = dx / len
    const uy = dy / len
    const basex = bx - ux * 10
    const basey = by - uy * 10
    const px = -uy
    const py = ux
    return (
      `<line x1="${f(ax)}" y1="${f(ay)}" x2="${f(basex)}" y2="${f(basey)}" stroke="${color}" stroke-width="1.8"></line>` +
      `<polygon points="${f(bx)},${f(by)} ${f(basex + px * 4.5)},${f(basey + py * 4.5)} ${f(basex - px * 4.5)},${f(basey - py * 4.5)}" fill="${color}"></polygon>`
    )
  }
  const curved = (sx: number, sy: number, cx: number, cy: number, ex: number, ey: number, color: string) => {
    const tx = ex - cx
    const ty = ey - cy
    const len = Math.hypot(tx, ty)
    const ux = tx / len
    const uy = ty / len
    const basex = ex - ux * 10
    const basey = ey - uy * 10
    const px = -uy
    const py = ux
    return (
      `<path d="M ${f(sx)} ${f(sy)} Q ${f(cx)} ${f(cy)} ${f(ex)} ${f(ey)}" fill="none" stroke="${color}" stroke-width="1.8"></path>` +
      `<polygon points="${f(ex)},${f(ey)} ${f(basex + px * 4.5)},${f(basey + py * 4.5)} ${f(basex - px * 4.5)},${f(basey - py * 4.5)}" fill="${color}"></polygon>`
    )
  }
  let s = ''
  s += `<svg viewBox="0 0 680 328" role="img" aria-label="Lockout contrast: on the left, a bad don't-care resolution where the unused codes 010 and 101 swap into each other on every count pulse, a closed invalid two-cycle the machine can never leave; on the right, the chosen cover sends 010 to 001 and 101 to 111, both cycle states, in one pulse each, and the count sequence resumes.">`
  // left panel: the closed invalid 2-cycle
  s += `<text x="175" y="24" text-anchor="middle" ${font} font-size="13" font-weight="600" fill="${danger}" ${halo}>A bad resolution — lockout</text>`
  s += `<text x="175" y="52" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>every count pulse swaps the pair</text>`
  s += curved(199, 124, 240, 164, 199, 204, danger)
  s += curved(151, 204, 110, 164, 151, 124, danger)
  s += state(175, 100, 34, '010', danger)
  s += state(175, 228, 34, '101', danger)
  s += `<text x="175" y="168" text-anchor="middle" ${font} font-size="13" font-style="italic" font-weight="600" fill="${danger}" ${halo}>forever</text>`
  s += `<text x="175" y="292" text-anchor="middle" ${font} font-size="11" fill="${muted}" ${halo}>the two don’t-cares, resolved into each other:</text>`
  s += `<text x="175" y="308" text-anchor="middle" ${font} font-size="11" fill="${muted}" ${halo}>a closed invalid 2-cycle — the count never resumes</text>`
  // divider
  s += `<line x1="340" y1="40" x2="340" y2="300" stroke="${muted}" stroke-width="1" stroke-dasharray="4 4" opacity="0.6"></line>`
  // right panel: the chosen cover's open corrections
  s += `<text x="505" y="24" text-anchor="middle" ${font} font-size="13" font-weight="600" fill="${success}" ${halo}>The chosen cover — self-correction</text>`
  s += state(410, 96, 30, '010', warn)
  s += state(545, 96, 30, '001', accent)
  s += arrow(444, 96, 513, 96, success)
  s += `<text x="478" y="80" text-anchor="middle" ${font} font-size="11" fill="${success}" ${halo}>one pulse</text>`
  s += `<text x="410" y="142" text-anchor="middle" ${font} font-size="9.5" font-style="italic" fill="${muted}" ${halo}>unused</text>`
  s += `<text x="583" y="100" text-anchor="start" ${font} font-size="10.5" fill="${muted}" ${halo}>→ 011 → …</text>`
  s += state(410, 224, 30, '101', warn)
  s += state(545, 224, 30, '111', accent)
  s += arrow(444, 224, 513, 224, success)
  s += `<text x="478" y="208" text-anchor="middle" ${font} font-size="11" fill="${success}" ${halo}>one pulse</text>`
  s += `<text x="410" y="270" text-anchor="middle" ${font} font-size="9.5" font-style="italic" fill="${muted}" ${halo}>unused</text>`
  s += `<text x="583" y="228" text-anchor="start" ${font} font-size="10.5" fill="${muted}" ${halo}>→ 110 → …</text>`
  s += `<text x="505" y="292" text-anchor="middle" ${font} font-size="11" fill="${muted}" ${halo}>both unused codes reach a cycle state in one pulse</text>`
  s += `<text x="505" y="308" text-anchor="middle" ${font} font-size="11" fill="${muted}" ${halo}>001 then walks to 011, 111 to 110 — the count resumes</text>`
  s += `</svg>`
  return s
}

export const blocks64b: Block[] = [
  { kind: 'heading', text: 'The audit: self-correction and lockout' },
  { kind: 'para', text: 'Step 8 of the procedure is the one the shortcuts quietly drop, and the one this section exists to defend. Three flip-flops own eight codes, the cycle uses six, and the remaining two — 010 and 101 — were spent on the maps as don’t-cares. A spent don’t-care is a next state assigned in the dark: the synthesis never asked where 010 should go, it only asked which grouping was cheapest, and the grouping silently decided. Part A drew the two dashed correction edges of the state diagram on credit; the audit is the redemption, and its method is nothing new — it is 6.2’s analysis procedure run forwards on our own finished product. Evaluate the six input functions at a stray code, read each flip-flop’s move off the excitation law, and see where the machine actually steps. We will walk both strays by hand, take the full eight-code census, meet the cover that locks out, and adopt the two habits that make that failure impossible in practice.' },
  { kind: 'para', text: 'A spending census first, because not every map dipped into the unused codes. The two maps that command bit 2 spent none: the chosen group of $J_2$ is the pair $\\{011, 111\\}$ and the chosen group of $K_2$ the pair $\\{000, 100\\}$ — cycle states only, their X’s donated by the excitation law itself, since a hold never constrains one of a flip-flop’s two inputs. The unused codes were spent lower down: 010 donated its X to the groups of $K_1$ and $J_0$, and 101 to the group of $J_1$. The two bit-2 maps are laid out below in the standard three-variable frame — columns $Q_1Q_0$ in Gray order $00, 01, 11, 10$, rows $Q_2$ — with the chosen groups banded; they are the cleanest of the six maps, and the audit’s drama lives elsewhere.' },
  { kind: 'figure', caption: "The two bit-2 maps of the flagship in the standard three-variable frame: columns $Q_1Q_0$ in Gray order, rows $Q_2$. Each map carries one forced 1, two forced 0s and five X’s; the banded columns are the chosen groups — $\\{011, 111\\}$ reading $J_2 = Q_1Q_0$, and $\\{000, 100\\}$ reading $K_2 = Q_1'Q_0'$. Neither group spends an unused code: 111 and 000 are cycle states whose X’s were the excitation law’s own gift.", svg: dld64KmapsSvg() },
  { kind: 'example', title: 'Illustration 2. The unused-state audit: both codes walked', steps: [
    "Take the first unused code, $010$ — that is $Q_2 = 0$, $Q_1 = 1$, $Q_0 = 0$ — and ask the six pinned equations what they command there.",
    "So, bit 2 first: $J_2 = Q_1Q_0 = 1 \\cdot 0 = 0$ and $K_2 = Q_1'Q_0' = 0 \\cdot 1 = 0$ — a hold, $0 \\to 0$. Bit 2 stays low.",
    "Now, bit 1: $J_1 = Q_0 = 0$ and $K_1 = Q_1Q_0' = 1 \\cdot 1 = 1$ — a reset, $1 \\to 0$. And bit 0: $J_0 = Q_2' = 1$ and $K_0 = Q_2Q_1 = 0 \\cdot 1 = 0$ — a set, $0 \\to 1$.",
    "Hence $010 \\to 001$: the stray code steps onto the ring — landing, as it happens, on the cycle’s own first state — in one pulse.",
    "Take the second stray, $101$ ($Q_2 = 1$, $Q_1 = 0$, $Q_0 = 1$): $J_2 = Q_1Q_0 = 0 \\cdot 1 = 0$ and $K_2 = Q_1'Q_0' = 1 \\cdot 0 = 0$ — bit 2 holds at 1; $J_1 = Q_0 = 1$ and $K_1 = Q_1Q_0' = 0 \\cdot 0 = 0$ — a set, $0 \\to 1$; $J_0 = Q_2' = 0$ and $K_0 = Q_2Q_1 = 1 \\cdot 0 = 0$ — a hold at 1.",
    "Hence $101 \\to 111$: the second stray also reaches the ring in one pulse, stepping straight onto the cycle’s fourth state. Both dashed edges of the state diagram are now computed facts, not promises — the audit of the chosen cover passes.",
  ], answer: 'Under the chosen cover, 010 steps to 001 and 101 steps to 111 — one pulse each, and the count resumes from a cycle state.' },
  { kind: 'para', text: 'Both walks land home, and notice how cheap the ticket was: no gate changes, no extra input, no redesign — the same ten literals that walk the cycle also absorb the strays. That is what makes the census worth taking to all eight codes: behaviour off the cycle costs nothing to compute and everything to skip. Compile the successor of every code under the chosen equations and the state diagram closes its books. The six cycle states step along the ring by construction — the engine verified all 6 of 6 transitions — and the two strays step onto it, so every code the machine can ever hold, all eight of them, is inside the count sequence within one pulse.' },
  { kind: 'table', caption: "The successor census of the chosen cover: all eight codes, one pulse each — the engine’s lockout census, code by code.", head: ['Present code', 'Next code', 'Verdict'], rows: [
    ['000', '001', 'on the cycle'],
    ['001', '011', 'on the cycle'],
    ['011', '111', 'on the cycle'],
    ['111', '110', 'on the cycle'],
    ['110', '100', 'on the cycle'],
    ['100', '000', 'on the cycle'],
    ['010', '001', 'onto the cycle in one pulse'],
    ['101', '111', 'onto the cycle in one pulse'],
  ] },
  { kind: 'callout', tone: 'theorem', title: 'The lockout census', text: "All eight codes step into the six-state cycle within one pulse, and no closed loop exists outside the count sequence — the state diagram’s only cycle is the count itself. A machine with this property is **self-starting**: any code it can power up in begins counting within a pulse. It is simultaneously **self-correcting**: a noise hit that knocks it into any code whatever is healed by the very next pulse. The engine verified this census mechanically, code by code; the minutes the audit costs are the difference between a counter and a counter that recovers." },
  { kind: 'para', text: "Redemption, however, was never guaranteed, and the cheapest way to feel the danger is to build the trap honestly. The flagship’s maps offer a greedier reading than the one we pinned: enlarge every group to a half-map. Take $J_2 = Q_1$ over the four cells $\\{010, 011, 110, 111\\}$, $K_2 = Q_1'$ over $\\{000, 001, 100, 101\\}$, $K_1 = Q_0'$, $K_0 = Q_2$, and leave $J_1 = Q_0$ and $J_0 = Q_2'$ exactly as they were. Check the legality before flinching, because it passes: this twin cover respects every forced entry of the excitation table, walks the count sequence on all 6 of 6 transitions, and costs six literals — four fewer than ours. On the bench it is the better machine." },
  { kind: 'para', text: "Now audit the twin. At 010 it commands bit 2 to set ($J_2 = Q_1 = 1$), bit 1 to reset ($K_1 = Q_0' = 1$) and bit 0 to set ($J_0 = Q_2' = 1$): the code steps to 101. At 101 the commands turn over — bit 2 resets ($K_2 = Q_1' = 1$), bit 1 sets ($J_1 = Q_0 = 1$), bit 0 resets ($K_0 = Q_2 = 1$): the code steps back to 010. Each unused code resolves into the other — 010 → 101 → 010 → … — a closed invalid 2-cycle. Power the twin up in either stray code, or knock it into one with a glitch, and it will swap between the two dead codes on every pulse for as long as the clock runs; not one pulse in the machine’s remaining life reaches the count sequence. The failure is total, permanent and — this is the bitter part — invisible to every functional bench test, because the bench only ever visits the six states the specification names." },
  { kind: 'figure', caption: 'Left: the twin cover’s resolution — each unused code steps into the other, every count pulse swaps the pair, and the closed invalid 2-cycle has no edge leading out. Right: the chosen cover’s resolution — 010 steps to 001 and 101 to 111, both cycle states, in one pulse apiece; the count resumes, with 001 walking on to 011 and 111 on to 110.', svg: dld64LockoutSvg() },
  { kind: 'callout', tone: 'warn', title: 'The step designers skip', text: "A locked-out counter passes every functional test you can think to run, because the tests clock the machine through its count sequence — the six states the specification mentions. The two codes that kill it are exactly the two the specification never mentions. When a circuit works on the bench and dies in the field, an unaudited don’t-care is the post-mortem’s first suspect. The audit costs minutes; skipping it costs the machine." },
  { kind: 'terms', items: [
    { term: 'Lockout', def: 'the failure in which one or more unused codes form a closed cycle among themselves — reachable at power-up or after a disturbance, yet with no path to any valid state. The counter counts nothing, forever, while passing every test that only clocks the count sequence.' },
    { term: 'Self-starting', def: 'the property that every code the machine can hold at power-up reaches the count sequence — for the chosen cover, within one pulse.' },
    { term: 'Self-correcting', def: 'the property that any departure from the count sequence is healed by the next pulses — for the chosen cover, one pulse suffices from any of the eight codes.' },
    { term: 'Master reset', def: 'the ritual of asserting the asynchronous clear (or preset) before clocked operation, forcing a chosen starting state regardless of what the flip-flops happen to hold — belt-and-braces on top of self-correction.' },
  ] },
  { kind: 'para', text: "If an audit ever does find a lockout, the cure is to decline the gift — don’t-cares are a budget, not an obligation. Return to the excitation table and re-specify the offending rows. Write a valid cycle state into the next-state column of every unused code that would otherwise circulate among invalid states. The X’s in that row’s input cells turn into forced 0s and 1s, read off the excitation law from the transition you just demanded. The maps lose their freedom exactly there. The re-minimized cover may grow a literal or two dearer, and it can no longer lock out. Our flagship needed no repair — the pinned cover audits clean on the first pass — but the craft move belongs in the repertoire: specify a valid next state. Don’t hope for one." },
  { kind: 'algorithm', title: 'The unused-state audit, in full', lines: [
    { code: 'for each unused code u — every code the assignment never visits', note: 'the flagship: exactly 010 and 101' },
    { code: 'evaluate every flip-flop input function at u' },
    { code: "read each flip-flop’s move off the excitation law; assemble successor(u)" },
    { code: 'if successor(u) is again an unused code, follow the chain onward' },
    { code: 'a chain that closes among unused codes is a lockout' },
    { code: "cure it: demand a cycle successor for the offending codes, retire their X’s, re-minimize, re-audit" },
    { code: 'pass when every code reaches the count sequence' },
  ], note: 'The flagship’s verdict: 010 → 001 and 101 → 111, one pulse each; all eight codes pass, so no closed invalid loop exists.' },
  { kind: 'para', text: 'Belt-and-braces, finally: the master-reset ritual. Self-correction is a property of the cover. The ritual is a property of discipline, and 6.1 already stocked the parts — the asynchronous direct inputs that override the clocked world entirely. The engine’s census showed clear = 0 forcing $Q = 0$ on all eight (J, K, CP) combinations. Wire the three clear pins to one RESET line, pulse it low before clocked operation begins, and the machine stands at 000 — a cycle state, and the natural origin of the count. The ritual buys what self-correction cannot: a defined state at time zero, before the first pulse falls, so no consumer ever reads a stray code even once. And a clean, operator-commanded restart after maintenance or a fault. Notice the honest division of labour. The reset chooses where the machine starts; the cover chooses where it goes from wherever it finds itself. The locked-out twin has no second chance between resets. The audited cover never needed one.' },
  { kind: 'heading', text: 'The D-route: designing from state equations' },
  { kind: 'para', text: "Step 4 of the procedure called the flip-flop type a genuine design freedom, and the flagship has exercised it once — JK, chosen because its excitation law is the one that pays don’t-cares. Now exercise it the other way, on the very same cycle, because the comparison prices the freedom honestly. Of the four characteristic laws from 6.1, the D flip-flop’s is the bluntest: $Q(t+1) = D$, with no dependence on the present state at all. Read backwards — the designer’s direction — it says $D_i = Q_i(t+1)$: the input you must drive is the next state itself, written out in full. The excitation table therefore degenerates into a copy. Its D columns are the next-state columns, verbatim. The design collapses to two moves: write each next-state bit as a function of the present code, then minimize. 6.1’s conversion census whispered as much all along: $D = JQ' + K'Q$ is the JK’s own next state expressed in its inputs — the D-route simply asks for the next state directly and skips the middleman." },
  { kind: 'formula', name: 'The D excitation law, design form', latex: 'D_i = Q_i(t+1)', note: "The excitation table of a D design is the state table’s next-state columns copied verbatim — no lookup, and no X’s on any cycle row." },
  { kind: 'para', text: 'The state equations read straight off the cycle. $Q_2$ must stand at 1 after 011, after 111 and after 110 — the three states whose successors carry bit 2 high; $Q_1$ after 001, 011 and 111; $Q_0$ after 000, 001 and 011. In 2.3’s minterm shorthand: $Q_2(t+1) = \\Sigma m(3, 6, 7) + d(2, 5)$, $Q_1(t+1) = \\Sigma m(1, 3, 7) + d(2, 5)$, $Q_0(t+1) = \\Sigma m(0, 1, 3) + d(2, 5)$ — the d-list being the two unused codes, the same don’t-cares as before. And here the audit’s lesson is spent in advance: we already know which machine we want, the one whose successor census just passed all eight codes. So the X’s are resolved deliberately — 010 to 001 and 101 to 111, exactly as the JK cover resolves them — and the D machine will realize the same successor as the JK machine on every code. The price comparison at the end will therefore be honest: same behaviour, two pricings, the discipline 6.3 taught on state assignments.' },
  { kind: 'derivation', title: 'Reading the D2 map', statement: 'Cover the three cycle 1s of $Q_2(t+1)$ — at 011, 111 and 110 — without touching the forced 0s at 000, 001 and 100, resolving the two X’s exactly as the audit decided: 010 keeps bit 2 low on its way to 001, and 101 raises it on its way to 111.', steps: [
    { label: 'Lay out the map', explanation: 'columns $Q_1Q_0 = 00, 01, 11, 10$; rows $Q_2 = 0, 1$. With the resolutions in, every cell is fixed: 1s at 011, 101, 110 and 111; 0s at 000, 001, 010 and 100.' },
    { label: 'Pair the 1s through 111', formula: '\\{011,111\\},\\; \\{110,111\\},\\; \\{101,111\\}', explanation: 'cell 111 is adjacent to each of the other three 1s, and none of them has any other legal partner: 011 borders the 0s at 001 and 010; 110 borders 010 and 100; 101 borders 001 and 100. The three pairs are forced, not chosen.' },
    { label: 'Read the pairs', formula: 'Q_1Q_0,\\; Q_2Q_1,\\; Q_2Q_0', explanation: 'in $\\{011, 111\\}$, $Q_1 = Q_0 = 1$ while $Q_2$ varies, so $Q_2$ drops out of the reading; likewise $\\{110, 111\\}$ reads $Q_2Q_1$ and $\\{101, 111\\}$ reads $Q_2Q_0$.' },
    { label: 'Check the 0s', explanation: 'at 000, 001 and 100 at most one of the three bits stands at 1, so no product fires — the forced 0s are untouched, and the cover stands.' },
  ], result: "$D_2 = Q_2Q_1 + Q_2Q_0 + Q_1Q_0$ — the majority function: bit 2’s next value is 1 exactly when at least two of the three present bits are 1." },
  { kind: 'para', text: 'The middle map is the free gift of the design. With the resolutions in place, the 1s of $Q_1(t+1)$ sit exactly at 001, 011, 101 and 111 — the entire $Q_0 = 1$ column — and the 0s exactly at 000, 010, 100 and 110, the $Q_0 = 0$ column. The map is the function: $D_1 = Q_0$, one literal, no gate, nothing left to minimize. And read what it says: bit 1’s next value is bit 0’s present value — the register slides its low bit upward one place per pulse. That single equation is a shift, and a shift is the seed of chapter 7’s entire register family; hold the thought for the doorstep below.' },
  { kind: 'para', text: "The twist bit is the crowded corner. With the resolutions in, five of the eight cells carry a 1 — 000, 001, 010, 011 and 101, three forced by the cycle and two by the resolution — and the engine-pinned cover reads the map in three pairs, each leaning on a complemented literal: $D_0 = Q_1'Q_0 + Q_2'Q_1 + Q_2'Q_0'$. Verify rather than trust: at 000 the third product fires ($Q_2'Q_0'$), at 001 the first ($Q_1'Q_0$), at 011 the second ($Q_2'Q_1$), at 010 the second and third together, at 101 the first; at 100, 110 and 111 nothing fires, exactly the three states whose successors carry bit 0 low. The cover fits the cycle cell for cell — and note how 010’s X is spent twice, once in each of two pairs: an X may join as many groups as it likes." },
  { kind: 'formula', name: 'The reflected-Gray counter, D-route', latex: "D_2 = Q_2Q_1 + Q_2Q_0 + Q_1Q_0, \\quad D_1 = Q_0, \\quad D_0 = Q_1'Q_0 + Q_2'Q_1 + Q_2'Q_0'", note: "Engine-verified: the cycle walks 6 of 6, both unused codes re-enter in one pulse — 010 → 001 and 101 → 111, the same successors as the JK flagship. Literal bill: $6 + 1 + 6 = 13$." },
  { kind: 'derivation', title: 'The D-route audit at 101', statement: 'Push the worse of the two stray codes through the trio and see where it lands — the D-route owes the same audit as the JK route, and pays it in one derivation.', steps: [
    { label: 'Bit 2 holds', formula: "D_2 = 1\\cdot0 + 1\\cdot1 + 0\\cdot1 = 1", explanation: 'only the middle product fires at 101: $Q_2Q_0 = 1$ because the top and low bits stand at 1. The successor keeps bit 2 high, exactly as the audited JK machine demanded.' },
    { label: 'The low bits', formula: "D_1 = Q_0 = 1, \\quad D_0 = Q_1'Q_0 = 1", explanation: 'bit 1 copies bit 0 — the shift — and the first product of $D_0$ fires because $Q_1 = 0$ with $Q_0 = 1$.' },
    { label: 'Assemble the successor', formula: '(Q_2Q_1Q_0)(t+1) = 111', explanation: 'all three bits stand at 1: 101 steps to 111, a cycle state, in one pulse. The twin walk at 010 gives $D_2 = 0$, $D_1 = 0$, $D_0 = 1$ — the code 001, also home in one pulse.' },
  ], result: 'The D-route audit passes: 010 → 001 and 101 → 111 — the same one-pulse corrections as the JK flagship, because it is the same machine.' },
  { kind: 'para', text: "Now the bill, and the honest comparison. The D-route’s cover costs thirteen literals — $6 + 1 + 6$ across its three functions — against the JK’s ten: a three-literal premium for the same cycle, the same corrections, the same successor on all eight codes. The census explains the premium at its source, and the source is the excitation law. The JK’s law leaves one input free on every move: across the flagship’s eighteen cycle (state, bit) pairs — 6 states × 3 bits — it paid eighteen X’s, and the two pure-X unused rows added twelve more: thirty X’s over six maps, five to a map. The D’s law pays nothing on a cycle row — $D$ is the next state, no discount — so its three maps share only the unused rows’ six X’s: two to a map. Starved maps grow small groups, and small groups grow long sums. That is where the three literals went. The JK’s don’t-care-rich excitation table earned them." },
  { kind: 'table', caption: "The honest comparison: one machine — the same cycle, the same one-pulse corrections, the same successor on all eight codes — priced in two flip-flop technologies.", head: ['Census', 'The JK route', 'The D route'], rows: [
    ['Input functions', 'six — a $J$ and a $K$ per bit', 'three — one $D$ per bit'],
    ['Pinned cover', '10 literals', '13 literals ($6 + 1 + 6$)'],
    ['Gates beyond the flip-flops', 'four 2-input ANDs, two wires', 'six 2-input ANDs, two 3-input ORs, one wire'],
    ["X’s per map, of eight cells", 'five', 'two'],
    ['The count sequence', '6 of 6 transitions', '6 of 6 transitions'],
    ['Unused codes 010 and 101', '001 and 111 — one pulse each', '001 and 111 — one pulse each'],
  ] },
  { kind: 'callout', tone: 'insight', title: 'The same machine in two pricings', text: "The D trio and the JK cover realize the identical successor on all eight codes — which is why their audits agree edge for edge. The three-literal difference is a fact about excitation tables, not about behaviour: the JK’s law subsidizes its designer with thirty X’s, the D’s law with six. When the inputs are free, JK wins; when they are pinned, nothing wins. 6.3 found the same moral on state assignments — one machine, three codings, literal bills of 15, 10 and 13 — the freedom moves, the pricing discipline stays." },
  { kind: 'para', text: "When is the D-route preferred anyway? Three honest cases. First, when the specification arrives as state equations — implement these next-state functions, the ask says — the excitation table is busywork: $D_i$ is $Q_i(t+1)$ verbatim, and the design is a minimization exercise, exactly the shape of the work above. Second, when the machine is shift-register-like: our own $D_1 = Q_0$ is a shift, one bit sliding into the next each pulse. Machines dominated by copies and twists of their own bits are D machines by nature — chapter 7’s register family, shift registers first among them, is designed almost entirely this way, and the memory unit beyond it speaks D as its native dialect. Third, pragmatically: the flip-flop menu of a real cell library is mostly D parts, so in silicon the excitation-table route is a luxury of a full parts bin. The craft judgement underneath all three: count the don’t-cares before choosing the flip-flop. A rich excitation table pays for itself in literals; a poor one makes the choice for you." },
  { kind: 'callout', tone: 'exam', title: 'The flip-flop-menu variant', text: "“Repeat the design with D (or T, or SR) flip-flops” is a standard examination move on exactly this pattern, and the marks are distributed exactly as this lesson: the excitation table built from 6.1’s characteristic laws read backwards, the maps with every spent don’t-care stated, the input equations, and — the separator between grades — the unused-state audit. The conversion census of 6.1 is the toolkit: it already told you that $J = K = T$ turns a JK into a T, so a T-based re-design can reuse everything but the maps." },
  { kind: 'para', text: 'The craft cycle has now closed twice on one machine — specification to state table to excitation to maps to diagram to audit, once in JK and once in D — and the flip-flop freedom is priced: ten literals against thirteen for identical behaviour. One question of sizing remains before the lesson can close: how many flip-flops does a count of $N$ states oblige, and what ledger of unused codes does each choice leave open? That census — $m = \\lceil \\log_2 N \\rceil$, with the unused-state audit this section has armed you for — is the next stop.' },
]

// ==================== seat 64 — part-dld64-c.ts ====================

// ---------------------------------------------------------------------------
// Seat 6.4 — part C (sections 6-7): the mod-N census; the craft cycle, closed.
// CS RUN 29 swarm.
// ---------------------------------------------------------------------------

// The 4-bit T-carry chain: A0 tied to logic 1 (toggles every pulse), the wire
// T_A1 = A0, the 2-input AND T_A2 = A1A0 and the 3-input AND T_A3 = A2A1A0 —
// the AND ladder is the carry chain made visible, one gate per column.
export function dld64TChainSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const arrowR = (x: number, y: number, c: string) =>
    `<polygon points="${x},${y} ${x - 7},${y - 3.5} ${x - 7},${y + 3.5}" fill="${c}"></polygon>`
  const arrowD = (x: number, y: number, c: string) =>
    `<polygon points="${x},${y} ${x - 3.5},${y - 7} ${x + 3.5},${y - 7}" fill="${c}"></polygon>`
  const dot = (x: number, y: number) => `<circle cx="${x}" cy="${y}" r="2.5" fill="${ink}"></circle>`
  const wire = (x1: number, y1: number, x2: number, y2: number) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${ink}" stroke-width="1.4"></line>`
  let s = ''
  s += `<svg viewBox="0 0 720 330" role="img" aria-label="The 4-bit synchronous binary counter built from T flip-flops: one count-pulse rail clocks A0 through A3; T of A0 is tied to logic 1, T of A1 is the wire A0, T of A2 comes from a 2-input AND of A1 and A0, and T of A3 from a 3-input AND of A2, A1 and A0 — the AND ladder is the carry chain.">`
  s += `<text x="360" y="22" text-anchor="middle" ${font} font-size="12.5" fill="${ink}" ${halo}>the 4-bit T-carry chain — the AND ladder is the carry made visible</text>`
  // the count-pulse rail and its four drops
  s += `<line x1="64" y1="52" x2="696" y2="52" stroke="${accent}" stroke-width="1.8"></line>`
  s += `<text x="64" y="44" ${font} font-size="11" fill="${muted}" ${halo}>count pulse</text>`
  for (const x of [108, 278, 448, 618]) {
    s += `<line x1="${x}" y1="52" x2="${x}" y2="78" stroke="${accent}" stroke-width="1.6"></line>`
    s += arrowD(x, 84, accent)
  }
  // four T flip-flop boxes, A0 left to A3 right, with T and Q pin marks
  const subs = ['0', '1', '2', '3']
  ;[70, 240, 410, 580].forEach((bx, i) => {
    s += `<rect x="${bx}" y="84" width="76" height="64" rx="6" fill="${accent}" fill-opacity="0.07" stroke="${ink}" stroke-width="1.6"></rect>`
    s += `<text x="${bx + 38}" y="108" text-anchor="middle" ${font} font-size="14" font-weight="600" fill="${ink}">A<tspan dy="3" font-size="10">${subs[i]}</tspan></text>`
    s += `<text x="${bx + 12}" y="134" text-anchor="middle" ${font} font-size="9.5" fill="${muted}">T</text>`
    s += `<text x="${bx + 64}" y="134" text-anchor="middle" ${font} font-size="9.5" fill="${muted}">Q</text>`
  })
  // T of A0 tied to logic 1 — the unit bit toggles on every pulse
  s += `<text x="16" y="134" ${font} font-size="12" font-weight="600" fill="${ink}" ${halo}>1</text>`
  s += wire(28, 130, 70, 130) + arrowR(70, 130, ink)
  s += `<text x="24" y="156" ${font} font-size="10.5" fill="${ink}" ${halo}>T<tspan dy="3" font-size="8">A0</tspan><tspan dy="-3"> = 1</tspan></text>`
  // A0's output: the direct wire to T of A1, tapped by a junction dot below
  s += wire(146, 130, 240, 130) + arrowR(240, 130, ink) + dot(158, 130)
  s += `<text x="193" y="154" text-anchor="middle" ${font} font-size="10.5" fill="${ink}" ${halo}>T<tspan dy="3" font-size="8">A1</tspan><tspan dy="-3"> = A</tspan><tspan dy="3" font-size="8">0</tspan></text>`
  // A1's output: stub, tap, one branch to each AND
  s += wire(316, 130, 328, 130) + dot(328, 130)
  s += wire(328, 130, 328, 258) + dot(328, 215)
  s += wire(328, 215, 340, 215) + arrowR(340, 215, ink)
  s += wire(328, 258, 490, 258) + wire(490, 258, 490, 218) + wire(490, 218, 510, 218) + arrowR(510, 218, ink)
  // A2's output: stub, tap, down to the top input of the 3-input AND
  s += wire(486, 130, 498, 130) + dot(498, 130)
  s += wire(498, 130, 498, 206) + wire(498, 206, 510, 206) + arrowR(510, 206, ink)
  // A3's output: the top bit of the count
  s += wire(656, 130, 696, 130) + arrowR(696, 130, ink)
  s += `<text x="676" y="122" text-anchor="middle" ${font} font-size="10.5" fill="${muted}" ${halo}>A<tspan dy="3" font-size="8">3</tspan></text>`
  // A0's ladder branch: down, one leg into each AND
  s += wire(158, 130, 158, 290) + dot(158, 233)
  s += wire(158, 233, 340, 233) + arrowR(340, 233, ink)
  s += wire(158, 290, 504, 290) + wire(504, 290, 504, 230) + wire(504, 230, 510, 230) + arrowR(510, 230, ink)
  // the 2-input AND: T_A2 = A1A0
  s += `<path d="M340,206 L376,206 A18,18 0 0 1 376,242 L340,242 Z" fill="${accent2}" fill-opacity="0.08" stroke="${ink}" stroke-width="1.6"></path>`
  s += `<text x="360" y="228" text-anchor="middle" ${font} font-size="9.5" fill="${ink}" ${halo}>A<tspan dy="3" font-size="7.5">1</tspan><tspan dy="-3">A</tspan><tspan dy="3" font-size="7.5">0</tspan></text>`
  s += wire(394, 224, 394, 130) + wire(394, 130, 410, 130) + arrowR(410, 130, ink)
  s += `<text x="400" y="168" ${font} font-size="10.5" fill="${ink}" ${halo}>T<tspan dy="3" font-size="8">A2</tspan><tspan dy="-3"> = A</tspan><tspan dy="3" font-size="8">1</tspan><tspan dy="-3">A</tspan><tspan dy="3" font-size="8">0</tspan></text>`
  // the 3-input AND: T_A3 = A2A1A0
  s += `<path d="M510,196 L546,196 A22,22 0 0 1 546,240 L510,240 Z" fill="${accent2}" fill-opacity="0.08" stroke="${ink}" stroke-width="1.6"></path>`
  s += `<text x="540" y="222" text-anchor="middle" ${font} font-size="9.5" fill="${ink}" ${halo}>A<tspan dy="3" font-size="7.5">2</tspan><tspan dy="-3">A</tspan><tspan dy="3" font-size="7.5">1</tspan><tspan dy="-3">A</tspan><tspan dy="3" font-size="7.5">0</tspan></text>`
  s += wire(568, 218, 568, 130) + wire(568, 130, 580, 130) + arrowR(580, 130, ink)
  s += `<text x="576" y="168" ${font} font-size="10.5" fill="${ink}" ${halo}>T<tspan dy="3" font-size="8">A3</tspan><tspan dy="-3"> = A</tspan><tspan dy="3" font-size="8">2</tspan><tspan dy="-3">A</tspan><tspan dy="3" font-size="8">1</tspan><tspan dy="-3">A</tspan><tspan dy="3" font-size="8">0</tspan></text>`
  s += `<text x="360" y="314" text-anchor="middle" ${font} font-size="11" fill="${muted}" ${halo}>each AND watches all lower bits — A0 toggles on every pulse, the carry climbs the ladder</text>`
  s += `</svg>`
  return s
}

// The flagship wiring panel: three JK boxes Q2/Q1/Q0 on one count-pulse rail;
// four violet 2-input ANDs and two green direct wires deliver the six input
// functions, every input tapped from a Q or Q′ rail — zero external inverters.
export function dld64JkPanelSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const arrowL = (x: number, y: number, c: string) =>
    `<polygon points="${x},${y} ${x + 7},${y - 3.5} ${x + 7},${y + 3.5}" fill="${c}"></polygon>`
  const arrowR = (x: number, y: number, c: string) =>
    `<polygon points="${x},${y} ${x - 7},${y - 3.5} ${x - 7},${y + 3.5}" fill="${c}"></polygon>`
  const dot = (x: number, y: number) => `<circle cx="${x}" cy="${y}" r="2.5" fill="${ink}"></circle>`
  const wire = (x1: number, y1: number, x2: number, y2: number) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${ink}" stroke-width="1.4"></line>`
  const t2 = (t: string) => `<tspan dy="3" font-size="8">${t}</tspan>`
  const tm = (t: string) => `<tspan dy="-3">${t}</tspan>`
  let s = ''
  s += `<svg viewBox="0 0 760 482" role="img" aria-label="Wiring panel of the reflected-Gray counter: three JK flip-flops Q2, Q1, Q0 share one count-pulse rail; the input functions J2 = Q1Q0, K2 = Q1′Q0′, J1 = Q0, K1 = Q1Q0′, J0 = Q2′ and K0 = Q2Q1 are delivered by four 2-input AND gates and two direct wires, every input tapped from a flip-flop output or its complement — no external inverters.">`
  s += `<text x="380" y="23" text-anchor="middle" ${font} font-size="12.5" fill="${ink}" ${halo}>the flagship wiring panel — six input functions, zero inverters</text>`
  // the shared count-pulse rail on the left
  s += `<line x1="120" y1="64" x2="120" y2="400" stroke="${accent}" stroke-width="1.8"></line>`
  for (const y of [100, 224, 348]) {
    s += `<line x1="120" y1="${y}" x2="163" y2="${y}" stroke="${accent}" stroke-width="1.6"></line>`
    s += arrowR(170, y, accent)
  }
  s += `<text x="120" y="424" text-anchor="middle" ${font} font-size="10.5" fill="${muted}" ${halo}>count pulse</text>`
  // three JK boxes: pins Q, Q′, J, K on the right edge
  const ffs = [
    { y0: 52, sub: '2' },
    { y0: 176, sub: '1' },
    { y0: 300, sub: '0' },
  ]
  for (const ff of ffs) {
    s += `<rect x="170" y="${ff.y0}" width="140" height="96" rx="6" fill="${accent}" fill-opacity="0.07" stroke="${ink}" stroke-width="1.6"></rect>`
    s += `<text x="240" y="${ff.y0 + 50}" text-anchor="middle" ${font} font-size="14" font-weight="600" fill="${ink}">Q<tspan dy="3" font-size="10">${ff.sub}</tspan></text>`
    s += `<text x="298" y="${ff.y0 + 26}" text-anchor="end" ${font} font-size="10" fill="${ink}" ${halo}>Q</text>`
    s += `<text x="298" y="${ff.y0 + 46}" text-anchor="end" ${font} font-size="10" fill="${ink}" ${halo}>Q′</text>`
    s += `<text x="298" y="${ff.y0 + 68}" text-anchor="end" ${font} font-size="10" fill="${ink}" ${halo}>J</text>`
    s += `<text x="298" y="${ff.y0 + 86}" text-anchor="end" ${font} font-size="10" fill="${ink}" ${halo}>K</text>`
  }
  // six vertical source rails: Q2, Q2′, Q1, Q1′, Q0, Q0′
  const rails = [
    { x: 596, sub: '2', prime: false },
    { x: 622, sub: '2', prime: true },
    { x: 648, sub: '1', prime: false },
    { x: 672, sub: '1', prime: true },
    { x: 696, sub: '0', prime: false },
    { x: 726, sub: '0', prime: true },
  ]
  for (const r of rails) {
    s += `<line x1="${r.x}" y1="60" x2="${r.x}" y2="426" stroke="${muted}" stroke-width="1.3"></line>`
    s += `<text x="${r.x}" y="54" text-anchor="middle" ${font} font-size="9.5" fill="${ink}" ${halo}>Q<tspan dy="3" font-size="7.5">${r.sub}</tspan>${r.prime ? `<tspan dy="-3">′</tspan>` : ''}</text>`
  }
  // Q and Q′ stubs from the boxes out to their rails
  s += wire(310, 74, 596, 74) + dot(596, 74)
  s += wire(310, 94, 622, 94) + dot(622, 94)
  s += wire(310, 198, 648, 198) + dot(648, 198)
  s += wire(310, 218, 672, 218) + dot(672, 218)
  s += wire(310, 322, 696, 322) + dot(696, 322)
  s += wire(310, 342, 726, 342) + dot(726, 342)
  // six function chips: violet = one 2-input AND, green = direct wire
  const chips = [
    {
      y: 103, and: true,
      txt: `J${t2('2')}${tm(' = Q')}${t2('1')}${tm('·Q')}${t2('0')}`,
      feed: [[420, 116], [310, 116]],
      inputs: [[110, 648], [122, 696]],
    },
    {
      y: 145, and: true,
      txt: `K${t2('2')}${tm(' = Q')}${t2('1')}${tm('′·Q')}${t2('0')}${tm('′')}`,
      feed: [[420, 158], [404, 158], [404, 134], [310, 134]],
      inputs: [[152, 672], [164, 726]],
    },
    {
      y: 227, and: false,
      txt: `J${t2('1')}${tm(' = Q')}${t2('0')}`,
      feed: [[420, 240], [310, 240]],
      inputs: [[240, 696]],
    },
    {
      y: 269, and: true,
      txt: `K${t2('1')}${tm(' = Q')}${t2('1')}${tm('·Q')}${t2('0')}${tm('′')}`,
      feed: [[420, 282], [404, 282], [404, 258], [310, 258]],
      inputs: [[276, 648], [288, 726]],
    },
    {
      y: 351, and: false,
      txt: `J${t2('0')}${tm(' = Q')}${t2('2')}${tm('′')}`,
      feed: [[420, 364], [310, 364]],
      inputs: [[364, 622]],
    },
    {
      y: 393, and: true,
      txt: `K${t2('0')}${tm(' = Q')}${t2('2')}${tm('·Q')}${t2('1')}`,
      feed: [[420, 406], [404, 406], [404, 382], [310, 382]],
      inputs: [[400, 596], [412, 648]],
    },
  ]
  for (const c of chips) {
    const col = c.and ? accent2 : success
    s += `<rect x="420" y="${c.y}" width="128" height="26" rx="7" fill="${col}" fill-opacity="0.1" stroke="${col}" stroke-width="1.4"></rect>`
    s += `<text x="484" y="${c.y + 17.5}" text-anchor="middle" ${font} font-size="10.5" fill="${ink}" ${halo}>${c.txt}</text>`
    for (let i = 0; i < c.feed.length - 1; i++)
      s += wire(c.feed[i][0], c.feed[i][1], c.feed[i + 1][0], c.feed[i + 1][1])
    const end = c.feed[c.feed.length - 1]
    s += arrowL(end[0], end[1], ink)
    for (const inp of c.inputs) {
      s += wire(548, inp[0], inp[1], inp[0])
      s += dot(inp[1], inp[0])
    }
  }
  s += `<text x="380" y="446" text-anchor="middle" ${font} font-size="10.5" fill="${muted}" ${halo}>violet = one 2-input AND · green = direct wire (no gate)</text>`
  s += `<text x="380" y="464" text-anchor="middle" ${font} font-size="10.5" fill="${muted}" ${halo}>census: 4 ANDs + 2 wires = 10 literals · every input a raw flip-flop output or its complement — zero external inverters</text>`
  s += `</svg>`
  return s
}

// The D-route wiring panel: the same Gray cycle in D flip-flops —
// D2 = Q2Q1+Q2Q0+Q1Q0 and D0 = Q1′Q0+Q2′Q1+Q2′Q0′ as AND-OR networks,
// D1 = Q0 a single wire: the 13-literal bill against the JK's 10.
export function dld64DRouteSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const arrowL = (x: number, y: number, c: string) =>
    `<polygon points="${x},${y} ${x + 7},${y - 3.5} ${x + 7},${y + 3.5}" fill="${c}"></polygon>`
  const arrowR = (x: number, y: number, c: string) =>
    `<polygon points="${x},${y} ${x - 7},${y - 3.5} ${x - 7},${y + 3.5}" fill="${c}"></polygon>`
  const dot = (x: number, y: number) => `<circle cx="${x}" cy="${y}" r="2.5" fill="${ink}"></circle>`
  const wire = (x1: number, y1: number, x2: number, y2: number) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${ink}" stroke-width="1.4"></line>`
  const t2 = (t: string) => `<tspan dy="3" font-size="8">${t}</tspan>`
  const tm = (t: string) => `<tspan dy="-3">${t}</tspan>`
  let s = ''
  s += `<svg viewBox="0 0 760 482" role="img" aria-label="Wiring panel of the D-route design: three D flip-flops Q2, Q1, Q0 driven by D2 = Q2Q1 + Q2Q0 + Q1Q0, D1 = Q0 and D0 = Q1′Q0 + Q2′Q1 + Q2′Q0′ — thirteen literals against the JK route's ten.">`
  s += `<text x="380" y="23" text-anchor="middle" ${font} font-size="12.5" fill="${ink}" ${halo}>the D-route wiring panel — the same cycle at a thirteen-literal price</text>`
  // the shared count-pulse rail on the left
  s += `<line x1="120" y1="64" x2="120" y2="400" stroke="${accent}" stroke-width="1.8"></line>`
  for (const y of [100, 224, 348]) {
    s += `<line x1="120" y1="${y}" x2="163" y2="${y}" stroke="${accent}" stroke-width="1.6"></line>`
    s += arrowR(170, y, accent)
  }
  s += `<text x="120" y="424" text-anchor="middle" ${font} font-size="10.5" fill="${muted}" ${halo}>count pulse</text>`
  // three D boxes: pins Q, Q′, D on the right edge
  const ffs = [
    { y0: 52, sub: '2' },
    { y0: 176, sub: '1' },
    { y0: 300, sub: '0' },
  ]
  for (const ff of ffs) {
    s += `<rect x="170" y="${ff.y0}" width="140" height="96" rx="6" fill="${accent}" fill-opacity="0.07" stroke="${ink}" stroke-width="1.6"></rect>`
    s += `<text x="240" y="${ff.y0 + 50}" text-anchor="middle" ${font} font-size="14" font-weight="600" fill="${ink}">Q<tspan dy="3" font-size="10">${ff.sub}</tspan></text>`
    s += `<text x="298" y="${ff.y0 + 26}" text-anchor="end" ${font} font-size="10" fill="${ink}" ${halo}>Q</text>`
    s += `<text x="298" y="${ff.y0 + 46}" text-anchor="end" ${font} font-size="10" fill="${ink}" ${halo}>Q′</text>`
    s += `<text x="298" y="${ff.y0 + 76}" text-anchor="end" ${font} font-size="10" fill="${ink}" ${halo}>D</text>`
  }
  // six vertical source rails: Q2, Q2′, Q1, Q1′, Q0, Q0′
  const rails = [
    { x: 596, sub: '2', prime: false },
    { x: 622, sub: '2', prime: true },
    { x: 648, sub: '1', prime: false },
    { x: 672, sub: '1', prime: true },
    { x: 696, sub: '0', prime: false },
    { x: 726, sub: '0', prime: true },
  ]
  for (const r of rails) {
    s += `<line x1="${r.x}" y1="60" x2="${r.x}" y2="426" stroke="${muted}" stroke-width="1.3"></line>`
    s += `<text x="${r.x}" y="54" text-anchor="middle" ${font} font-size="9.5" fill="${ink}" ${halo}>Q<tspan dy="3" font-size="7.5">${r.sub}</tspan>${r.prime ? `<tspan dy="-3">′</tspan>` : ''}</text>`
  }
  // Q and Q′ stubs out to the rails
  s += wire(310, 74, 596, 74) + dot(596, 74)
  s += wire(310, 94, 622, 94) + dot(622, 94)
  s += wire(310, 198, 648, 198) + dot(648, 198)
  s += wire(310, 218, 672, 218) + dot(672, 218)
  s += wire(310, 322, 696, 322) + dot(696, 322)
  s += wire(310, 342, 726, 342) + dot(726, 342)
  // three D-input chips: violet = AND-OR network, green = direct wire
  const chips = [
    {
      y: 109, h: 30, and: true,
      txt: `D${t2('2')}${tm(' = Q')}${t2('2')}${tm('Q')}${t2('1')}${tm('+Q')}${t2('2')}${tm('Q')}${t2('0')}${tm('+Q')}${t2('1')}${tm('Q')}${t2('0')}`,
      feedY: 124,
      inputs: [[116, 596], [124, 648], [132, 696]],
    },
    {
      y: 237, h: 22, and: false,
      txt: `D${t2('1')}${tm(' = Q')}${t2('0')}`,
      feedY: 248,
      inputs: [[248, 696]],
    },
    {
      y: 349, h: 46, and: true,
      txt: `D${t2('0')}${tm(' = Q')}${t2('1')}${tm('′Q')}${t2('0')}${tm('+Q')}${t2('2')}${tm('′Q')}${t2('1')}${tm('+Q')}${t2('2')}${tm('′Q')}${t2('0')}${tm('′')}`,
      feedY: 372,
      inputs: [[356, 672], [364, 696], [372, 622], [380, 648], [388, 726]],
    },
  ]
  for (const c of chips) {
    const col = c.and ? accent2 : success
    s += `<rect x="420" y="${c.y}" width="160" height="${c.h}" rx="7" fill="${col}" fill-opacity="0.1" stroke="${col}" stroke-width="1.4"></rect>`
    s += `<text x="500" y="${c.y + c.h / 2 + 4}" text-anchor="middle" ${font} font-size="10" fill="${ink}" ${halo}>${c.txt}</text>`
    s += wire(420, c.feedY, 310, c.feedY)
    s += arrowL(310, c.feedY, ink)
    for (const inp of c.inputs) {
      s += wire(580, inp[0], inp[1], inp[0])
      s += dot(inp[1], inp[0])
    }
  }
  s += `<text x="380" y="446" text-anchor="middle" ${font} font-size="10.5" fill="${muted}" ${halo}>violet = three 2-input ANDs into one 3-input OR · green = direct wire (no gate)</text>`
  s += `<text x="380" y="464" text-anchor="middle" ${font} font-size="10.5" fill="${muted}" ${halo}>the honest bill: 6 + 1 + 6 = 13 literals against the JK route′s 10 — the don′t-care dividend</text>`
  s += `</svg>`
  return s
}

export const blocks64c: Block[] = [
  { kind: 'heading', text: 'The mod-N census: sizing the register, booking the ledger' },
  { kind: 'para', text: "Section 5 closed with two price tags on one machine — 10 literals in JK, 13 in D — and behind both sat the same purchase: three flip-flops, bought because six states demanded them. That purchase is the first cost question of every counter design, and it is asked in powers of two. A register of $m$ flip-flops owns exactly $2^m$ distinct codes — 1.6's storage register, no more and no less — so a cycle of $N$ states can live on it only when $2^m \\ge N$, and the smallest $m$ that qualifies is the ceiling $m = \\lceil \\log_2 N \\rceil$ of step 4. A mod-5 counter cannot squeeze onto two flip-flops, because $2^2 = 4 < 5$: the fifth state would be homeless, and a register cannot hold a state it has no code for. A mod-9 counter cannot squeeze onto three, because $2^3 = 8 < 9$. The engine pinned the census on four lines — $5 \\to 3$, $6 \\to 3$, $9 \\to 4$, $16 \\to 4$ — and the last line repays a second look. Mod-16 is the only one of the four where nothing is left over: sixteen states on sixteen codes, a register in full employment. It is no accident that this is also the binary canon." },
  { kind: 'formula', name: 'The mod-N flip-flop census', latex: 'm = \\lceil \\log_2 N \\rceil', note: "The smallest register owning $2^m \\ge N$ codes. Engine-pinned lines: $5 \\to 3$, $6 \\to 3$, $9 \\to 4$, $16 \\to 4$ — with the BCD decade's $10 \\to 4$ beside them." },
  { kind: 'table', caption: 'The mod-N census with its unused-state ledger: every line but the last leaves spare codes, and every spare code is a next state the covers will choose in the dark.', head: ['Counter', 'States $N$', 'Flip-flops $m$', 'Codes owned $2^m$', 'Spare codes $2^m - N$'], rows: [
    ['mod-5', '5', '3', '8', '3'],
    ['mod-6 — the Gray flagship', '6', '3', '8', '2 — the codes 010 and 101'],
    ['mod-9', '9', '4', '16', '7'],
    ['BCD decade', '10', '4', '16', '6 — the codes 1010 through 1111'],
    ['mod-16 binary — the canon', '16', '4', '16', '0 — the ledger is empty'],
  ] },
  { kind: 'para', text: "The rightmost column is the **unused-state ledger**, and section 4 has already taught you to read it as credit rather than as zeros. A spare code is a row the state table never mentions — yet the moment a map spends it as a don't-care, the shipped cover silently assigns it a successor. Our flagship's ledger held exactly two entries, 010 and 101, and you know their fates by heart: the chosen cover sent them to 001 and 111, one pulse each, so all 8 codes step into the cycle — self-starting and self-correcting, with no closed invalid loop anywhere in the code space. A mod-9 counter's ledger holds seven such entries, a decade's six. The bigger the ledger, the richer the maps and the longer the audit — and both grow together, code for code. Read the two columns as one decision. $m$ is the purchase order, and $2^m - N$ is the maintenance contract that comes with it." },
  { kind: 'callout', tone: 'insight', title: "Two don't-care accounts, one audit", text: "The X's on a counter's maps are paid from two different banks. The excitation law pays one X per bit per transition — the JK family's standing offer, eighteen X's across our six cycle rows. The state count pays the rest: each unused code donates a pure-X row, twelve more for our flagship's two spares. Thirty X's bought the 10-literal cover, and the audit is the receipt for both accounts at once. And when $N = 2^m$ — the canon's census line — the second bank is closed: the binary counter's T law was forced on every one of its 16 transitions, with no spare codes to spend and none to chase." },
  { kind: 'para', text: "Follow the census to its one fully employed line and you are back at the canon of section 2 — the 4-bit binary counter, sixteen states, sixteen codes, ledger empty. With nothing to spend and nothing to audit, the design was forced everywhere, and the T law settled it: $T_{A_0} = 1$, $T_{A_1} = A_0$, $T_{A_2} = A_1A_0$, $T_{A_3} = A_2A_1A_0$. The diagram below is that law wired. The unit bit's toggle input is tied to logic 1, so it dances on every pulse. Bit 1's input is a single wire from $A_0$. Bit 2's input is one 2-input AND. Bit 3's is one 3-input AND. The AND ladder is the carry chain made visible, each gate reporting that a carry has climbed through all the bits below it — $0+1+2+3$ is six literals and two gates, and a quiet lesson about width besides: the widest AND in a 16-bit machine would watch fifteen inputs, which is why very wide synchronous counters are built in stages." },
  { kind: 'figure', caption: "The 4-bit T-carry chain — the census's one fully employed line, wired. A single count-pulse rail clocks $A_0$ through $A_3$; $T_{A_0}$ is tied to logic 1, $T_{A_1}$ is the wire $A_0$, and the AND ladder delivers $T_{A_2} = A_1A_0$ and $T_{A_3} = A_2A_1A_0$. Each AND reports that a carry has climbed through all the bits below it.", svg: dld64TChainSvg() },
  { kind: 'para', text: "One census line deserves a name of its own, because it is the classic counter whose cycle is not a power of two: the **BCD counter** — the decade — the machine that counts decimal digits in binary costume. It walks $0000 \\to 0001 \\to \\cdots \\to 1001$ and wraps to $0000$: ten states, so $8 < 10 \\le 16$ forces $m = 4$ flip-flops, and the ledger reads $16 - 10 = 6$ unused codes, 1010 through 1111. Decades earn their keep wherever a machine must talk to a human in decimal — a display digit wants 0 through 9, not 0 through 15 — so every clock face, every meter and every pocket calculator owns a row of them. The decade is also the standard specimen for exactly the craft this lesson has drilled: a small ledger, a forced excitation table, and a six-entry audit. Chapter 7 builds it in timing-diagram costume; we census it here — $10 \\to 4$, with 6 unused — and design it there." },
  { kind: 'para', text: "Which leaves the question this lesson has deliberately left open, and honesty demands that the deferral be explicit. Every machine designed here is **synchronous**: one count-pulse rail drives every flip-flop's clock directly, all bits move on the same edge, and the input functions are the whole truth about behaviour. There is another family. Let the count **ripple**: clock bit $k$ from the output of bit $k-1$, and the AND ladder vanishes — a ripple counter is cheaper than its synchronous twin, wire for wire. But the bits settle in cascade: a ripple register leaving 0111 momentarily reads 0110, then 0100, then 0000, before arriving at 1000 — transient codes that a fast reader can catch between the cracks. The two families walk the same state sequence in the end; what differs is timing — when each bit settles, how fast the register may be pulsed, what a mid-flight reader sees. That is a timing question, not a logic question, and it belongs to chapter 7's timing diagrams; we flag it here so the deferral reads as a decision, not an omission. The eight-step procedure builds the synchronous machine, and it is the right default: predictable, analyzable, and the one the audit can vouch for." },
  { kind: 'terms', items: [
    { term: 'BCD (decade) counter', def: 'a mod-10 counter that walks the codes $0000$ through $1001$ and wraps to $0000$; ten states on four flip-flops leave six unused codes — the classic census line whose cycle is not a power of two.' },
    { term: 'Synchronous counter', def: 'a counter whose every flip-flop shares the one count-pulse rail, so all bits change on the same clock edge — the discipline the eight-step procedure produces.' },
    { term: 'Ripple (asynchronous) counter', def: 'a counter in which bit $k$ is clocked by the output of bit $k-1$: no AND ladder, but the count settles in cascade through transient codes — the timing comparison chapter 7 owes us.' },
  ] },
  { kind: 'heading', text: 'The craft cycle, closed' },
  { kind: 'para', text: "This lesson ran the full procedure twice on one machine, and the arrow deserves one slow pass before the chapter lets it go. It began with a specification that was already a state diagram — for a counter, the count sequence is the specification and the states are the outputs, so there were no edge labels to invent and no output equations to write. The state table was the sequence read downward, and 6.3's reduction machinery stood down: a counter's states are its terminals, all six observable, all six successors distinct — no two rows offer 6.3's identical-behaviour merger. The assignment was dictated by the Gray codes; had it been free, 6.3's pricing table — 15, 10 and 13 literals on the same behaviour — was the instrument. Then the two organs that make the design sequential. The flip-flop census, $m = \\lceil \\log_2 6 \\rceil = 3$, with a genuine type choice at the till. And the excitation table, the characteristic table read backwards, filled row by row until all 18 (state, bit) pairs had spoken and the two spare codes had paid their twelve X's. From there the work turned combinational again — six maps under 3.4's don't-care discipline, ten literals, four 2-input ANDs and two wires — and the audit turned analysis forwards on our own finished product." },
  { kind: 'table', caption: 'The craft cycle as this lesson walked it — each step, its instrument, and the witness the flagship left behind.', head: ['Step', 'Instrument', 'The flagship’s witness'], rows: [
    ['Specification → diagram', 'the count sequence is the spec', 'the six-code ring, one bit flipped per edge'],
    ['State table', 'no reduction applies — the states are the outputs', 'six rows, six distinct successors'],
    ['Codes and census', '$m = \\lceil \\log_2 N \\rceil$', '3 JK flip-flops; 2 spare codes — 010 and 101'],
    ['Excitation table', 'the characteristic table, read backwards', "18 forced entries, 30 X's in 48 cells"],
    ['Maps → functions', "Karnaugh maps, 3.4's don't-care discipline", "$J_2 = Q_1Q_0$, $K_2 = Q_1'Q_0'$, $J_1 = Q_0$, $K_1 = Q_1Q_0'$, $J_0 = Q_2'$, $K_0 = Q_2Q_1$"],
    ['Diagram', 'gates, wires, one clock rail', '4 ANDs + 2 wires = 10 literals, zero inverters'],
    ['Unused-state audit', 'analysis run forwards on the product', '$010 \\to 001$, $101 \\to 111$ — all 8 codes home in one pulse'],
  ] },
  { kind: 'para', text: "Run twice, the cycle also priced its own freedoms, and the panels are where the price shows. The JK route cost 10 literals — $2+2+1+2+1+2$ across its six functions, four ANDs and two wires, zero external inverters, with every complement taken from a flip-flop's own output pin. The D route cost 13 on the identical cycle — $6 + 1 + 6$ — and the three-literal gap is not a mystery but a bill: the cash value of the excitation don't-cares, paid to the JK family and denied to the D, whose law forces the full next state on every row. The same lever had a rhyme in 6.3, where the coding alone moved one machine between 15, 10 and 13 literals; here the flip-flop type moves one cycle between 10 and 13. Two design freedoms — how the states are named, and which flip-flop family is wired — and both are priced on maps, in literals, before any hardware is bought. Price the JK panel the way 2.4's gate census and 5.5's package census taught: one quad two-input AND package holds the entire excitation logic of a six-state counter." },
  { kind: 'figure', caption: "The step-7 deliverable, wired: three JK flip-flops on one count-pulse rail, four violet 2-input ANDs delivering $J_2 = Q_1Q_0$, $K_2 = Q_1'Q_0'$, $K_1 = Q_1Q_0'$ and $K_0 = Q_2Q_1$, and two green direct wires delivering $J_1 = Q_0$ and $J_0 = Q_2'$. Every input is a raw flip-flop output or its complement — zero external inverters.", svg: dld64JkPanelSvg() },
  { kind: 'para', text: "And the D route is nobody's consolation prize. When the specification arrives as state equations, its excitation table is a copy — $D_i = Q_i(t+1)$ verbatim — and the design collapses to two moves: write each next-state function, then minimize. When the machine is shift-register-like, the D route is the natural dialect — our own $D_1 = Q_0$ is a shift, one bit sliding into the next per pulse — and chapter 7's register family is designed almost entirely this way, with the memory unit beyond it speaking D natively. The craft judgement underneath both cases: price the don't-cares before choosing the flip-flop. A rich excitation table pays for itself in literals; a poor one makes the choice for you." },
  { kind: 'figure', caption: "The D-route wiring panel: the same Gray cycle in D flip-flops — $D_2 = Q_2Q_1 + Q_2Q_0 + Q_1Q_0$ and $D_0 = Q_1'Q_0 + Q_2'Q_1 + Q_2'Q_0'$ as three-term AND-OR networks, $D_1 = Q_0$ a single wire. The honest bill: $6 + 1 + 6 = 13$ literals against the JK panel's 10.", svg: dld64DRouteSvg() },
  { kind: 'para', text: "Chapter 7 gathers what this chapter built into working organs. The storage register of 1.6 grows a family: shift registers walking bits along the row, ripple and synchronous counters wearing the T law in timing-diagram costume — where the deferred question of the ripple family finally gets its hearing — registers with mode control that can load what they count, BCD decades, and the memory unit that scales the same ideas by the thousand. Computer Organization and Architecture fetches every instruction with one of them: the program counter is the binary canon widened, its AND ladder the incrementer, its load path the jump. The exercises below close on exactly that machine." },
  { kind: 'callout', tone: 'exam', title: 'The GATE lens: counters are repeat marks', text: "The Digital Logic section of the examination returns to counters in four costumes. (1) The census ask — how many flip-flops for a mod-$N$ counter — is a thirty-second mark: $m = \\lceil \\log_2 N \\rceil$, the spare count $2^m - N$, and the pinned lines $5 \\to 3$, $6 \\to 3$, $9 \\to 4$, $16 \\to 4$, with the BCD decade at $10 \\to 4$ leaving 6 unused. (2) The design ask — build a mod-$N$ counter in JK, T or D flip-flops — wants the eight steps with the excitation table visible; the marks live in the table and the maps, never in a remembered answer. (3) The audit ask — is the counter self-correcting? — wants every unused code chased home, and the favourite trap is the cover that closes the spares into each other, our $010 \\to 101 \\to 010$ witness. (4) The timing ask — ripple versus synchronous, transient codes, maximum counting speed — is chapter 7's costume; study it there, but expect its spirit here." },
  { kind: 'para', text: "The chapter's arc closes on this lesson. 6.1 built the bit-storage cell and taught it to trigger; 6.2 ran machines forwards — tables, diagrams, equations, the audit; 6.3 found the levers that shrink a machine before it is built; and this lesson ran the whole arrow backwards, from a sentence about a count to a shipped, audited circuit. Behind it stand the memoryless chapters — the minterms of 2.3, the map readings of 3.2, the don't-cares of 3.4, the procedure of 4.1, the logic-as-memory of 5.4 — every one re-employed here with time added. Ahead stand registers, the memory unit, and machines that count instructions. And the whole procedure compresses to one line worth saying aloud: specification → table → excitation → maps → diagram → audit. Design is analysis run backwards; the audit is what makes it honest." },
  { kind: 'heading', text: 'Check yourself' },
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'A counter must walk a cycle of 9 states. What does the flip-flop census demand?',
      options: [
        '4 flip-flops — $2^3 = 8 < 9 \\le 16 = 2^4$, so the ceiling lands on four',
        '3 flip-flops — nine states nearly fit the eight codes three flip-flops offer',
        '9 flip-flops — binary coding spends one flip-flop per state',
        '4 with JK, but 5 with D — the D route pays a flip-flop for its higher literal bill',
        '5 flip-flops — four to hold the count and a fifth to force the wrap at nine',
      ],
      answer: 0,
      explain: "Correct: $m$ flip-flops own $2^m$ codes, so nine states demand the smallest $m$ with $2^m \\ge 9$ — and $2^3 = 8$ falls one code short, so $m = 4$: the census line $9 \\to 4$, pinned beside $5 \\to 3$, $6 \\to 3$ and $16 \\to 4$. Option 1 is the near miss — eight codes cannot name nine states; the ninth would be homeless, and a register cannot hold a state it has no code for. Option 2 is unary thinking: binary coding shares flip-flops across states, which is the census's whole point — sixteen states live on four. Option 3 confuses literals with flip-flops — the 13-versus-10 bill prices a design's wiring, never its register, and both routes use exactly $m$ flip-flops. Option 4 invents a wrap-around flip-flop — the wrap at nine is enforced by the input functions on the existing bits, exactly what the excitation maps did for the Gray ring.",
    },
    {
      q: 'A BCD decade counter walks $0000$ through $1001$ and wraps to $0000$. What does its unused-state ledger read, and what is the status of the entries?',
      options: [
        'Zero unused codes — the decade employs all sixteen codes of its four flip-flops',
        'Six unused codes — mandatory states the excitation table must force to $0000$',
        'Four unused codes — one per flip-flop not fully used',
        'Ten unused codes — one per decimal digit counted',
        "Six unused codes — don't-cares on the maps, then successors the shipped covers assign silently and the audit must chase home",
      ],
      answer: 4,
      explain: "Correct: ten states on four flip-flops — $8 < 10 \\le 16$ — leave $16 - 10 = 6$ unused codes, 1010 through 1111. On the maps they are don't-cares exactly like our flagship's 010 and 101; but a spent don't-care is a successor chosen in the dark, and the audit must chase all six codes home before the decade ships. Option 0 describes the mod-16 binary counter — the one census line with full employment and an empty ledger, not the decade. Option 1 has the count but the wrong status: forcing the spares to $0000$ is one possible spending of the don't-cares, a design choice among others — not a requirement of the excitation table. Option 2 mistakes the flip-flop count for the spare count — four is $m$, the register width. Option 3 transposes the two numbers of the line — ten is the state count $N$, six the spare count $2^m - N$ — a transposition the examination loves to test.",
    },
    {
      q: 'In the 4-bit binary canon, the toggle input of the most significant bit must be:',
      options: [
        'the constant 1 — every bit of a binary counter toggles on every pulse',
        '$A_2$ alone — the carry into bit 3 needs only the neighbouring bit',
        '$A_2A_1A_0$ — bit 3 toggles exactly when ALL three lower bits are 1',
        '$A_2 + A_1 + A_0$ — any lower 1 hands a carry upward',
        '$A_2 \\oplus A_1 \\oplus A_0$ — the parity of the lower bits',
      ],
      answer: 2,
      explain: "Correct: the T law $T_{A_k} = A_{k-1}A_{k-2}\\cdots A_1A_0$ — bit $k$ toggles exactly when every lower bit is 1, because adding 1 flips bit $k$ only when the carry has climbed through the whole tail of 1s below it; engine-verified on 16 of 16 transitions, and for bit 3 the product is $A_2A_1A_0$. Option 0 states the law of the unit bit alone, $T_{A_0} = 1$ — the only bit that toggles unconditionally. Option 1 copies the bit-1 pattern one level up and forgets that the carry must climb through ALL lower bits: at the count 0100 the bit $A_2$ is 1, yet bit 3 must hold through $0100 \\to 0101$. Option 3 picks OR where the law is AND — OR fires far too eagerly, toggling bit 3 at every count that holds any lower 1. Option 4 substitutes parity: XOR is the T flip-flop's characteristic operator, $Q(t+1) = T \\oplus Q$, describing what toggling does once commanded — not the carry condition that commands it.",
    },
    {
      q: "The flagship's two unused codes were spent as don't-cares by the chosen cover. What does the shipped design actually do with them?",
      options: [
        'Trades them forever: $010 \\to 101$ and $101 \\to 010$, a closed invalid cycle no pulse can leave',
        'Holds them: no count pulse moves the machine off 010 or 101',
        'Sends them to $000$ and $110$ — the nearest ring states by code distance',
        'Sends them home in one pulse: $010 \\to 001$ and $101 \\to 111$, so all 8 codes step into the cycle',
        "Nothing — a don't-care has no successor until the master clear is pressed",
      ],
      answer: 3,
      explain: "Correct: substituting each spare code into the six pinned functions gives $010 \\to 001$ and $101 \\to 111$ — both re-enter the ring in one pulse — so with the six cycle states the census reads: all 8 codes step into the cycle within one pulse, self-starting and self-correcting. Option 0 is the lockout witness — a different cover that resolved the two don't-cares into each other would trap its machine in exactly that closed invalid 2-cycle forever; ours does not, which is what the audit earned. Option 1 invents a hold — the covers assign definite successors to every code, and holding is one possible spending that ours did not take. Option 2 offers plausible-looking but invented numbers — the audit is a computation (substitute and read off), never a guess from code distance. Option 4 confuses the belt with the braces — the master-clear direct input is the last-resort ritual, but the covers' own arithmetic already fixed the successors; the audit merely reads what was chosen in the dark.",
    },
    {
      q: 'The same Gray cycle costs 13 literals in D flip-flops and cost 10 in JK. What is the honest reading of the three-literal gap?',
      options: [
        'The D design must be wrong — both machines walk the same cycle, so the bills must match',
        "It is the cash value of the excitation don't-cares: the JK's X-cells buy cheaper covers, while the D — every row a forced value — pays full price",
        'The JK maps were misread — a better D cover would also reach 10',
        'No meaning at all — literal counts are a matter of style, not price',
        'The gap buys the D machine speed — three literals pay for a faster clock',
      ],
      answer: 1,
      explain: "Correct: the D law $Q(t+1) = D$ forces the full next-state value on every row — no X anywhere in its excitation table — so every D map covers its forced 1s at full price; the JK law frees one input per transition, thirty X's to the JK against six to the D, and those X's enlarged the JK groups into the 10-literal set. Both machines walk the identical cycle on 6 of 6 transitions and self-correct identically — equal behaviour, unequal price, the difference being precisely the don't-care dividend. Option 0 is backwards — equal behaviour with unequal bills is the lesson, not a contradiction; the price depends on the flip-flop family's freedom. Option 2 denies the pin: 13 and 10 are the honest minimal bills for the two routes. Option 3 dismisses the currency 2.4's gate census taught — literals are gates and wires, the realest price there is. Option 4 invents a timing claim — speed is a question of triggering and propagation, not of cover size.",
    },
  ] },
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      {
        q: 'Run the mod-N census for four counters — mod-5, mod-6, mod-9 and mod-16. For each, give the flip-flop count and the unused-code count, and say which of the four owes no unused-state audit at all.',
        solution: [
          'Take the law: $m$ flip-flops own $2^m$ codes, so a cycle of $N$ states needs the smallest $m$ with $2^m \\ge N$ — that is $m = \\lceil \\log_2 N \\rceil$.',
          'So, mod-5: $2^2 = 4 < 5 \\le 8 = 2^3$, hence $m = 3$ — eight codes bought, five spent, three unused.',
          'Now, mod-6: $m = 3$ again ($4 < 6 \\le 8$), and the ledger reads $8 - 6 = 2$ unused codes — exactly our reflected-Gray flagship, whose spares were 010 and 101.',
          'Check mod-9: $2^3 = 8 < 9 \\le 16 = 2^4$, hence $m = 4$ — sixteen codes, seven unused; and mod-16: $m = 4$ with $16 = 2^4$, so every code is a state and the ledger is empty.',
          'Hence mod-16 alone owes no unused-state audit: no spare codes for the covers to spend, no next states chosen in the dark, nothing to redeem — the one census line where the register is fully employed.',
        ],
        answer: 'mod-5: 3 flip-flops, 3 unused · mod-6: 3, 2 unused (010, 101) · mod-9: 4, 7 unused · mod-16: 4, 0 unused — only mod-16 owes no audit.',
      },
      {
        q: 'Write the four toggle equations of the 4-bit binary counter, and verify the widest of them on the two transitions of the sixteen that fire it.',
        figures: [{ caption: "The 4-bit T-carry chain for this exercise: $T_{A_0} = 1$ wired to logic 1, the direct wire $T_{A_1} = A_0$, the 2-input AND $T_{A_2} = A_1A_0$ and the 3-input AND $T_{A_3} = A_2A_1A_0$ — read each AND as one column of the addition.", svg: dld64TChainSvg() }],
        solution: [
          'Take the law of the canon: bit $k$ of a binary counter toggles exactly when every lower bit is 1 — $T_{A_k} = A_{k-1}\\cdots A_1A_0$, engine-verified on all 16 of 16 transitions.',
          'So, the canonical set reads: $T_{A_0} = 1$ (the unit bit toggles on every pulse), $T_{A_1} = A_0$ (a single wire), $T_{A_2} = A_1A_0$ (one 2-input AND), $T_{A_3} = A_2A_1A_0$ (one 3-input AND).',
          'Now, verify the widest product on its first firing: at $0111 \\to 1000$ the count goes $7 + 1 = 8$, so bit 3 must flip, and indeed $A_2A_1A_0 = 111 = 1$ — the carry has climbed through all three lower bits.',
          'Check the second firing: at $1111 \\to 0000$ the count $15 + 1$ overflows through all four bits, $A_2A_1A_0 = 111 = 1$ again, and bit 3 toggles $1 \\to 0$.',
          'Hence the census holds on the wide gate: $T_{A_3}$ fires exactly twice per sixteen transitions — at precisely the two counts whose lower tail is all ones. The carry ladder, in action.',
        ],
        answer: '$T_{A_0} = 1$, $T_{A_1} = A_0$, $T_{A_2} = A_1A_0$, $T_{A_3} = A_2A_1A_0$; the 3-input AND fires at $0111 \\to 1000$ and $1111 \\to 0000$ — twice per lap.',
      },
    ] },
    { level: 'L2', questions: [
      {
        q: 'Price the finished flagship as hardware: list the six input functions, sort them into gates and wires, count the literals, and audit the inverter bill.',
        figures: [{ caption: "The flagship wiring panel as priced in this solution: four violet 2-input ANDs ($J_2 = Q_1Q_0$, $K_2 = Q_1'Q_0'$, $K_1 = Q_1Q_0'$, $K_0 = Q_2Q_1$) and two green direct wires ($J_1 = Q_0$, $J_0 = Q_2'$) — every input tapped from a flip-flop output or its complement.", svg: dld64JkPanelSvg() }],
        solution: [
          "Take the six pinned equations: $J_2 = Q_1Q_0$, $K_2 = Q_1'Q_0'$, $J_1 = Q_0$, $K_1 = Q_1Q_0'$, $J_0 = Q_2'$, $K_0 = Q_2Q_1$.",
          "So, sort them by hardware: four are 2-input products — $J_2$, $K_2$, $K_1$, $K_0$ — one AND gate each; two are single literals — $J_1 = Q_0$ and $J_0 = Q_2'$ — plain wires, no gate at all.",
          'Now, the literal census: $2 + 2 + 1 + 2 + 1 + 2 = 10$ literals — the engine-pinned bill.',
          "Check the inverter audit: every input of every function is a raw flip-flop output or its complement — $Q_2'$ comes from the flip-flop's own complement pin — so the design needs zero external inverters.",
          "Hence price it the way 2.4's gate census and 5.5's package census taught: the four 2-input ANDs fit one quad two-input AND package, the two wires are free, and the entire excitation logic of a six-state counter ships in a single package beside three flip-flops.",
        ],
        answer: 'Four 2-input ANDs + two direct wires = 10 literals, zero external inverters — one quad AND package holds the whole excitation logic.',
      },
      {
        q: "The same reflected-Gray cycle in D flip-flops pins $D_2 = Q_2Q_1 + Q_2Q_0 + Q_1Q_0$, $D_1 = Q_0$, $D_0 = Q_1'Q_0 + Q_2'Q_1 + Q_2'Q_0'$. Count the bill, verify the walk, and state honestly what the JK route's three-literal win was worth.",
        figures: [{ caption: "The D-route wiring panel as priced in this solution: $D_2$ and $D_0$ each cost a three-term AND-OR network (violet), $D_1 = Q_0$ is a single wire (green) — the honest bill is 13 literals against the JK panel's 10.", svg: dld64DRouteSvg() }],
        solution: [
          'Take the D law: $Q(t+1) = D$, so each input function must equal the full next state of its bit — the input equations are the state equations themselves.',
          'So, count: $D_2$ costs three 2-input products into one 3-input OR — six literals; $D_1$ costs one — a wire; $D_0$ costs three products — six literals again. Total $6 + 1 + 6 = 13$.',
          'Now, verify the walk: the engine pushed all six cycle states through the trio and it walks $000 \\to 001 \\to 011 \\to 111 \\to 110 \\to 100 \\to 000$ on 6 of 6 — and both unused codes come home in one pulse, $010 \\to 001$ and $101 \\to 111$, the same audit verdict as the JK route.',
          "Check the comparison: the JK route delivered the identical behaviour in 10 literals with zero inverters, and the gap of three is exactly the cash value of the excitation don't-cares — the JK table's thirty X's against the D's six, its every excitation row being a forced value.",
          "Hence the D route is not wrong — it is honest at a price; and it wins anyway when the state equations arrive ready-made or the machine is shift-register-like, the register family of chapter 7.",
        ],
        answer: "13 literals ($6 + 1 + 6$) against the JK route's 10 — a three-literal don't-care dividend; same cycle 6 of 6, same one-pulse self-correction.",
      },
      {
        q: 'Run the unused-state audit by hand on the shipped JK cover: compute the successors of 010 and 101, and state the census over all eight codes.',
        solution: [
          "Take the first unused code, $010$ — that is $Q_2 = 0$, $Q_1 = 1$, $Q_0 = 0$ — and substitute into the six equations: $J_2 = Q_1Q_0 = 1 \\cdot 0 = 0$ and $K_2 = Q_1'Q_0' = 0 \\cdot 1 = 0$ — bit 2 holds; $J_1 = Q_0 = 0$ and $K_1 = Q_1Q_0' = 1 \\cdot 1 = 1$ — bit 1 resets; $J_0 = Q_2' = 1$ and $K_0 = Q_2Q_1 = 0 \\cdot 1 = 0$ — bit 0 sets.",
          'So, the successor of 010 is $001$ — an unused code stepping straight onto the ring in one pulse.',
          "Now, the second stray, $101$ ($Q_2 = 1$, $Q_1 = 0$, $Q_0 = 1$): $J_2 = 0 \\cdot 1 = 0$ and $K_2 = 1 \\cdot 0 = 0$ — bit 2 holds at 1; $J_1 = Q_0 = 1$ and $K_1 = 0 \\cdot 0 = 0$ — bit 1 sets; $J_0 = Q_2' = 0$ and $K_0 = 1 \\cdot 0 = 0$ — bit 0 holds at 1.",
          'Check: the successor of 101 is $111$ — also home in one pulse. Neither stray holds, and neither wanders: both are pinned to ring states by the very covers the maps chose.',
          'Hence the census: the six cycle states step along the ring by construction, and the two strays step onto it — all 8 codes reach the cycle within one pulse. The machine is self-starting and self-correcting, and the engine’s lockout census confirms no closed invalid loop exists anywhere in the code space.',
        ],
        answer: '010 → 001 and 101 → 111; all 8 codes step into the cycle within one pulse — self-starting and self-correcting.',
      },
    ] },
    { level: 'L3', questions: [
      {
        q: 'Exhibit the lockout trap on the same two spare codes: write the excitation demands of the transitions $010 \\to 101$ and $101 \\to 010$, argue that the excitation table’s freedom allows a cover to satisfy both, and state the consequence for a machine that passes every cycle test.',
        solution: [
          'Take the demand of $010 \\to 101$: bit 2 must set ($0 \\to 1$), which asks $J_2 = 1$, $K_2 = X$; bit 1 must reset ($1 \\to 0$): $J_1 = X$, $K_1 = 1$; bit 0 must set ($0 \\to 1$): $J_0 = 1$, $K_0 = X$.',
          'So, the demand of $101 \\to 010$ is the mirror: bit 2 resets ($J_2 = X$, $K_2 = 1$), bit 1 sets ($J_1 = 1$, $K_1 = X$), bit 0 resets ($J_0 = X$, $K_0 = 1$).',
          "Now, the freedom: both rows are pure don't-care rows — every one of the six cells is X on each — so the map groupings may place exactly these 1s without touching any forced cycle entry; a cover that does so still walks the ring on all 6 of 6 transitions.",
          'Check the consequence: power the machine up in 010 — or knock it there with a glitch — and it answers 101; from 101 it answers 010. A closed invalid 2-cycle, $010 \\to 101 \\to 010$, that no count pulse can leave, because the pulse is the machine’s only input and the pulse only says next.',
          "Hence the craft rule: a counter is not finished when the cycle works — it is finished when every code the register can spell has been chased home. Specify a valid next state for any unused state that would otherwise circulate among invalid states, and keep the master-clear direct input as the belt-and-braces.",
        ],
        answer: 'The trap demands $J_2 = K_1 = J_0 = 1$ from 010 and $K_2 = J_1 = K_0 = 1$ from 101 — all X-cells, so a legal cover exists that closes $010 \\to 101 \\to 010$ forever: lockout, invisible to any cycle-only bench test.',
      },
      {
        q: "The program counter of a stored-program machine is a binary counter that can also be loaded. Using the T law of this lesson's canon, explain how the PC increments, why the AND ladder is the incrementer, and what extra path a jump instruction must add.",
        solution: [
          'Take the PC as the canon widened: a register of bits $P_{w-1} \\cdots P_1P_0$ holding the address of the next instruction, stepping $+1$ at the end of every fetch — the state sequence is the binary count itself, and for a counter the states are the outputs.',
          'So, the increment follows the T law: $T_{P_0} = 1$ (the low address bit flips on every fetch), $T_{P_1} = P_0$, and in general $T_{P_k} = P_{k-1} \\cdots P_1P_0$ — each AND of the ladder reports that a carry has climbed through all lower address bits, schoolchild column addition at one gate per column.',
          'Now, the jump: an instruction that transfers control — a jump, a branch, a call — cannot get there by $+1$ steps; it must overwrite the count with a target address. That is the storage register of 1.6, a row of bits updated by loading instead of by the counting rule.',
          'Check the synthesis shape: the T functions above implement the count mode; the load mode multiplexes each flip-flop’s excitation between the count logic and the target bits under a mode control — the register with mode control that chapter 7 builds formally.',
          'Hence the honest scope line: our eight-step procedure designed the counting mode of the PC; chapter 7’s register family and the register-transfer view of Computer Organization and Architecture add the load path and the instruction semantics on top. The program counter is a counter first.',
        ],
        answer: 'PC increment = the T law widened ($T_{P_k} = P_{k-1} \\cdots P_0$, one AND per column); a jump adds a parallel-load path that overrides the count — chapter 7’s register with mode control.',
      },
    ] },
  ] },
]

// ---------------------------------------------------------------------------
// Lesson 6.4 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson64: Lesson = {
  id: 'dld-counter-design-procedure',
  number: '6.4',
  title: 'The Counter Design Procedure',
  concepts: ['the condensed design procedure as the sequential twin of 4.1’s six-step discipline', 'the 4-bit binary counter canon and the T law TAk = product of all lower bits (16/16)', 'the reflected-Gray 6-state counter flagship with JK flip-flops', 'the six winning equations J2=Q1Q0, K2=Q1′Q0′, J1=Q0, K1=Q1Q0′, J0=Q2′, K0=Q2Q1 (10 literals, zero inverters)', 'self-correction and lockout: the one-pulse witnesses 010->001 and 101->111', 'the D-route trio and the honest 13-vs-10 comparison', 'the mod-N flip-flop census m = ceil(log2 N)'],
  objectives: ['run the full procedure from word specification to logic diagram', 'derive the T law and verify it on all 16 transitions of a 4-bit counter', 'build the excitation table of the reflected-Gray counter and read the six maps to the winning equations', 'audit the unused states of any chosen cover and redesign if lockout appears', 'compare the JK and D routes honestly by literal count', 'size a mod-N counter with m = ceil(log2 N) and book its unused-state ledger'],
  prerequisites: ['dld-state-reduction-assignment', 'dld-design-procedure-discipline', 'dld-dont-cares-tabulation-method'],
  sources: ['cs-dld-mano-ch6', 'cs-dld-nptel-seq'],
  blocks: [...blocks64a, ...blocks64b, ...blocks64c],
}

// ==================== seat 6R — part-dld6R-a.ts ====================

// ---------------------------------------------------------------------------
// Seat 6.R — part A (sections 1-2): the unit census; the concept map.
// CS RUN 29 swarm.
// ---------------------------------------------------------------------------

export function dld6RConceptMapSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const f = (n: number) => (Math.round(n * 10) / 10).toString()

  const arrow = (x1: number, y1: number, x2: number, y2: number, color: string, dashed: boolean) => {
    const dx = x2 - x1
    const dy = y2 - y1
    const len = Math.hypot(dx, dy)
    const ux = dx / len
    const uy = dy / len
    const px = -uy
    const py = ux
    const bx = x2 - 9 * ux
    const by = y2 - 9 * uy
    const lx = x2 - 13 * ux
    const ly = y2 - 13 * uy
    return (
      `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(lx)}" y2="${f(ly)}" stroke="${color}" stroke-width="1.6"${dashed ? ' stroke-dasharray="6 4"' : ''}></line>` +
      `<polygon points="${f(x2)},${f(y2)} ${f(bx + px * 4.2)},${f(by + py * 4.2)} ${f(bx - px * 4.2)},${f(by - py * 4.2)}" fill="${color}"></polygon>`
    )
  }

  const box = (x: number, y: number, w: number, h: number, color: string, dashed: boolean) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${color}" fill-opacity="0.07" stroke="${color}" stroke-width="1.6"${dashed ? ' stroke-dasharray="5 3"' : ''}></rect>`

  const txt = (x: number, y: number, size: number, fill: string, weight: number, str: string, anchor = 'middle') =>
    `<text x="${f(x)}" y="${f(y)}" text-anchor="${anchor}" ${font} font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${str}</text>`

  let s = `<svg viewBox="0 0 1000 712" role="img" aria-label="Unit 6 concept map: the five seats 6.1 to 6.R as nodes, heritage nodes from chapters 3 and 4, and every pedagogical edge labelled">`

  // ---- seat nodes -------------------------------------------------------
  s += box(60, 120, 200, 75, accent, false)
  s += txt(160, 144, 13, accent, 700, '6.1')
  s += txt(160, 161, 11, ink, 400, 'Flip-Flops and')
  s += txt(160, 177, 11, ink, 400, 'Their Triggering')

  s += box(640, 120, 230, 75, accent, false)
  s += txt(755, 144, 13, accent, 700, '6.2')
  s += txt(755, 161, 11, ink, 400, 'Analysis of Clocked')
  s += txt(755, 177, 11, ink, 400, 'Sequential Circuits')

  s += box(60, 380, 230, 75, accent, false)
  s += txt(175, 404, 13, accent, 700, '6.3')
  s += txt(175, 421, 11, ink, 400, 'State Reduction')
  s += txt(175, 437, 11, ink, 400, 'and Assignment')

  s += box(640, 380, 240, 75, accent, false)
  s += txt(760, 404, 13, accent, 700, '6.4')
  s += txt(760, 421, 11, ink, 400, 'The Counter Design')
  s += txt(760, 437, 11, ink, 400, 'Procedure')

  s += box(280, 620, 280, 70, accent2, false)
  s += txt(420, 647, 13, accent2, 700, '6.R')
  s += txt(420, 666, 11.5, ink, 400, 'Unit 6 Completion Review')

  s += box(640, 620, 300, 70, success, true)
  s += txt(790, 647, 11.5, success, 700, 'Chapter 7 — the doorstep')
  s += txt(790, 666, 10.5, ink, 400, 'the register family: banks of flip-flops')

  // ---- heritage nodes ---------------------------------------------------
  s += box(20, 300, 160, 56, muted, true)
  s += txt(100, 323, 10.5, muted, 700, 'ch.4 · 4.5')
  s += txt(100, 340, 10, muted, 400, 'the XOR census')

  s += box(20, 560, 160, 56, muted, true)
  s += txt(100, 583, 10.5, muted, 700, 'ch.3 · 3.4')
  s += txt(100, 600, 10, muted, 400, 'the don’t-cares')

  // ---- seat-flow edges ---------------------------------------------------
  // 6.1 -> 6.2: characteristic equation -> state equation
  s += arrow(266, 157, 634, 157, ink, false)
  s += txt(447, 138, 10.5, ink, 600, 'characteristic equation → state equation')
  s += txt(447, 182, 10, muted, 400, 'by substituting the input functions')

  // 6.2 self-loop: three costumes, one machine
  s += `<path d="M 700 118 C 700 76, 810 76, 810 112" fill="none" stroke="${ink}" stroke-width="1.6"></path>`
  s += `<polygon points="810,120 804.5,110 815.5,110" fill="${ink}"></polygon>`
  s += txt(755, 52, 10.5, ink, 600, 'state table → state diagram → state equations')
  s += txt(755, 68, 10, muted, 400, 'three costumes, one machine')

  // 6.2 -> 6.3: the pipeline head (reduction, assignment)
  s += arrow(720, 201, 262, 378, ink, false)
  s += txt(480, 358, 10.5, ink, 600, 'state table → state reduction')
  s += txt(480, 374, 10, ink, 600, '→ state assignment (codes)')

  // 6.3 -> 6.4: the pipeline tail (excitation, maps, diagram)
  s += arrow(296, 410, 634, 410, ink, false)
  s += txt(465, 391, 10.5, ink, 600, 'codes → excitation table → maps → logic diagram')

  // 6.4 -> 6.R and 6.4 -> ch.7, 6.R -> ch.7
  s += arrow(665, 461, 549, 618, muted, false)
  s += txt(668, 528, 10, muted, 400, 'the review')
  s += txt(668, 544, 10, muted, 400, 'recites the unit')
  s += arrow(760, 461, 760, 618, muted, false)
  s += txt(845, 524, 10, muted, 400, 'the counter:')
  s += txt(845, 540, 10, muted, 400, 'the register family’s firstborn')
  s += arrow(566, 655, 634, 655, success, false)
  s += txt(600, 638, 10.5, success, 600, 'the doorstep')

  // ---- the XOR bloodline (dashed violet) --------------------------------
  s += arrow(180, 328, 662, 197, accent2, true)
  s += txt(370, 250, 10, accent2, 600, 'the XOR bloodline')
  s += arrow(845, 201, 845, 377, accent2, true)
  s += txt(920, 272, 10, accent2, 600, '6.2’s checkerboard')
  s += txt(920, 288, 10, accent2, 600, '→ 6.4’s Gray cycle')

  // ---- the don't-care craft (dashed blue) -------------------------------
  s += arrow(114, 556, 141, 458, accent, true)
  s += txt(168, 510, 10, accent, 600, 'the don’t-care craft', 'start')
  s += arrow(296, 438, 634, 438, accent, true)
  s += txt(465, 463, 10, accent, 600, 'unused codes → unused states')

  // ---- legend -------------------------------------------------------------
  s += `<line x1="30" y1="660" x2="58" y2="660" stroke="${ink}" stroke-width="1.6"></line>`
  s += txt(66, 664, 9.5, muted, 400, 'the seat flow', 'start')
  s += `<line x1="30" y1="678" x2="58" y2="678" stroke="${accent2}" stroke-width="1.6" stroke-dasharray="6 4"></line>`
  s += txt(66, 682, 9.5, muted, 400, 'the XOR bloodline (4.5 → 6.2 → 6.4)', 'start')
  s += `<line x1="30" y1="696" x2="58" y2="696" stroke="${accent}" stroke-width="1.6" stroke-dasharray="6 4"></line>`
  s += txt(66, 700, 9.5, muted, 400, 'the don’t-care craft (3.4 → 6.3 → 6.4)', 'start')

  s += `</svg>`
  return s
}

export function dld6RCensusStripSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const warn = '#d97706'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const f = (n: number) => (Math.round(n * 10) / 10).toString()

  const txt = (x: number, y: number, size: number, fill: string, weight: number, str: string, anchor = 'middle') =>
    `<text x="${f(x)}" y="${f(y)}" text-anchor="${anchor}" ${font} font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${str}</text>`

  const arrow = (x1: number, y1: number, x2: number, y2: number, color: string) => {
    const dx = x2 - x1
    const dy = y2 - y1
    const len = Math.hypot(dx, dy)
    const ux = dx / len
    const uy = dy / len
    const px = -uy
    const py = ux
    const bx = x2 - 7 * ux
    const by = y2 - 7 * uy
    const lx = x2 - 10 * ux
    const ly = y2 - 10 * uy
    return (
      `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(lx)}" y2="${f(ly)}" stroke="${color}" stroke-width="1.4"></line>` +
      `<polygon points="${f(x2)},${f(y2)} ${f(bx + px * 3.2)},${f(by + py * 3.2)} ${f(bx - px * 3.2)},${f(by - py * 3.2)}" fill="${color}"></polygon>`
    )
  }

  const px = [13, 219, 425, 631, 837]
  const PW = 190
  const titles = [
    '6.1 · the latch laws',
    '6.2 · the double-1 detector',
    '6.3 · the 6 → 4 reduction',
    '6.4 · the Gray-code counter',
    '6.3 · the pricing table',
  ]
  const chip1 = [
    'engine: 4/4 latch rows',
    'engine: 8/8 state rows',
    'engine: 4 classes, stable',
    'engine: 6/6 walk · 10 literals',
    'engine: 10 vs 15 and 13',
  ]
  const chip2 = [
    '8/8 conversion routes',
    'run law: 16/16 inputs',
    'a flip-flop actually saved',
    'zero inverters · self-correcting',
    'the coding is the logic',
  ]

  let s = `<svg viewBox="0 0 1040 268" role="img" aria-label="The unit census strip: five flagship panels — the latch laws, the double-1 detector, the 6 to 4 reduction, the Gray-code counter and the pricing table — each with its engine verdict">`

  for (let i = 0; i < 5; i++) {
    const x = px[i]
    s += `<rect x="${x}" y="14" width="${PW}" height="240" rx="9" fill="${ink}" fill-opacity="0.04" stroke="${ink}" stroke-width="1.4"></rect>`
    s += txt(x + 95, 36, 10, ink, 700, titles[i])
    s += `<line x1="${x + 12}" y1="58" x2="${x + 178}" y2="58" stroke="${muted}" stroke-width="0.8"></line>`
    // verdict chip
    s += `<rect x="${x + 12}" y="198" width="166" height="36" rx="7" fill="${success}" fill-opacity="0.08" stroke="${success}" stroke-width="1.2"></rect>`
    s += txt(x + 95, 212, 9, success, 700, chip1[i])
    s += txt(x + 95, 225, 9, success, 400, chip2[i])
  }

  // ---- panel 1: the latch laws -------------------------------------------
  const t1 = { x0: 29, x1: 59, x2: 89, x3: 187, yTop: 66, yHead: 85, yBot: 149 }
  for (const gx of [t1.x0, t1.x1, t1.x2, t1.x3]) {
    const heavy = gx === t1.x0 || gx === t1.x3
    s += `<line x1="${gx}" y1="${t1.yTop}" x2="${gx}" y2="${t1.yBot}" stroke="${heavy ? ink : muted}" stroke-width="${heavy ? 1.0 : 0.7}"></line>`
  }
  for (const gy of [66, 85, 101, 117, 133, 149]) {
    const heavy = gy === 66 || gy === 149
    s += `<line x1="${t1.x0}" y1="${gy}" x2="${t1.x3}" y2="${gy}" stroke="${heavy ? ink : muted}" stroke-width="${heavy ? 1.0 : 0.7}"></line>`
  }
  s += txt(44, 78, 10, ink, 700, 'S')
  s += txt(74, 78, 10, ink, 700, 'R')
  s += txt(138, 78, 9.5, ink, 700, 'Q — NOR latch')
  s += txt(44, 97, 10, ink, 400, '1') + txt(74, 97, 10, ink, 400, '0') + txt(138, 97, 9.5, ink, 400, '1 — set')
  s += txt(44, 113, 10, ink, 400, '0') + txt(74, 113, 10, ink, 400, '1') + txt(138, 113, 9.5, ink, 400, '0 — clear')
  s += txt(44, 129, 10, ink, 400, '0') + txt(74, 129, 10, ink, 400, '0') + txt(138, 129, 9.5, ink, 400, 'hold — the bit kept')
  s += txt(44, 145, 10, ink, 400, '1') + txt(74, 145, 10, ink, 400, '1') + txt(138, 145, 9.5, warn, 400, 'invalid — both 0')
  s += txt(108, 164, 9.5, ink, 400, 'RS: Q(t+1) = S + R′Q · SR = 0')
  s += txt(108, 177, 9.5, ink, 400, 'JK: Q(t+1) = JQ′ + K′Q — 8/8')
  s += txt(108, 190, 9, ink, 400, 'D: Q(t+1) = D · T: Q(t+1) = T ⊕ Q')

  // ---- panel 2: the double-1 detector -------------------------------------
  const cA = { x: 259, y: 114 }
  const cB = { x: 314, y: 114 }
  const cC = { x: 369, y: 114 }
  for (const c of [cA, cB, cC]) {
    s += `<circle cx="${c.x}" cy="${c.y}" r="15" fill="${ink}" fill-opacity="0.05" stroke="${ink}" stroke-width="1.4"></circle>`
  }
  s += txt(cA.x, 118, 10, ink, 600, '00')
  s += txt(cB.x, 118, 10, ink, 600, '01')
  s += txt(cC.x, 118, 10, ink, 600, '11')
  s += arrow(276, 114, 299, 114, ink)
  s += txt(287, 101, 9.5, ink, 600, '1/0')
  s += arrow(331, 114, 350, 114, ink)
  s += txt(340, 101, 9.5, ink, 600, '1/1')
  s += `<path d="M 363 97 C 363 76, 377 76, 377 90" fill="none" stroke="${ink}" stroke-width="1.4"></path>`
  s += `<polygon points="377,99 371.5,90.5 382.5,90.5" fill="${ink}"></polygon>`
  s += txt(370, 73, 9.5, ink, 600, '1/1')
  s += `<path d="M 369 129 C 369 150, 259 150, 259 131" fill="none" stroke="${ink}" stroke-width="1.4"></path>`
  s += `<polygon points="259,129 254.5,137.5 263.5,137.5" fill="${ink}"></polygon>`
  s += txt(314, 163, 9.5, ink, 600, 'x = 0 · any state')
  s += `<text x="314" y="178" text-anchor="middle" ${font} font-size="9.5" font-weight="400" fill="${ink}" ${halo}>D<tspan dy="2.5" font-size="7">A</tspan><tspan dy="-2.5" font-size="9.5"> = xB · D</tspan><tspan dy="2.5" font-size="7">B</tspan><tspan dy="-2.5" font-size="9.5"> = x · y = x</tspan><tspan dy="2.5" font-size="7">B</tspan></text>`
  s += txt(314, 190, 9, ink, 400, 'y fires on runs of length ≥ 2')

  // ---- panel 3: the 6 -> 4 reduction --------------------------------------
  for (let i = 0; i < 6; i++) {
    const cx = 444 + i * 26
    s += `<rect x="${cx}" y="72" width="22" height="20" rx="4" fill="${muted}" fill-opacity="0.06" stroke="${muted}" stroke-width="0.9"></rect>`
    s += txt(cx + 11, 85, 8.5, muted, 600, 'p' + i)
  }
  s += arrow(520, 98, 520, 127, ink)
  s += txt(530, 116, 9.5, ink, 600, 'equivalence', 'start')
  const kept = ['p0', 'p1', 'p3', 'p5']
  for (let i = 0; i < 4; i++) {
    const cx = 459 + i * 32
    s += `<rect x="${cx}" y="130" width="26" height="20" rx="4" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="0.9"></rect>`
    s += txt(cx + 13, 143, 9, ink, 600, kept[i])
  }
  s += txt(520, 167, 9, ink, 400, '6 states / 3 FFs → 4 states / 2 FFs')
  s += txt(520, 181, 9, muted, 400, 'identical outputs on 256/256 runs')

  // ---- panel 4: the reflected-Gray cycle ----------------------------------
  const gx = 726
  const gy = 128
  const R = 42
  const r = 12
  const codes4 = ['000', '001', '011', '111', '110', '100']
  const C4 = codes4.map((_, i) => {
    const a = ((-90 + i * 60) * Math.PI) / 180
    return { x: gx + R * Math.cos(a), y: gy + R * Math.sin(a) }
  })
  for (const c of C4) {
    s += `<circle cx="${f(c.x)}" cy="${f(c.y)}" r="${r}" fill="${accent2}" fill-opacity="0.08" stroke="${accent2}" stroke-width="1.3"></circle>`
  }
  codes4.forEach((code, i) => {
    s += txt(C4[i].x, C4[i].y + 3, 8, ink, 600, code)
  })
  for (let i = 0; i < 6; i++) {
    const a = C4[i]
    const b = C4[(i + 1) % 6]
    const dx = b.x - a.x
    const dy = b.y - a.y
    const len = Math.hypot(dx, dy)
    const ux = dx / len
    const uy = dy / len
    const pxp = -uy
    const pyp = ux
    const sx = a.x + ux * 16
    const sy = a.y + uy * 16
    const lx = b.x - ux * 19
    const ly = b.y - uy * 19
    const tx = b.x - ux * 13
    const ty = b.y - uy * 13
    s += `<line x1="${f(sx)}" y1="${f(sy)}" x2="${f(lx)}" y2="${f(ly)}" stroke="${ink}" stroke-width="1.4"></line>`
    s += `<polygon points="${f(tx)},${f(ty)} ${f(lx + pxp * 3.2)},${f(ly + pyp * 3.2)} ${f(lx - pxp * 3.2)},${f(ly - pyp * 3.2)}" fill="${ink}"></polygon>`
  }
  s += txt(726, 132, 8, muted, 400, 'one bit flips per step')

  // ---- panel 5: the pricing table -----------------------------------------
  const t5 = { x0: 853, x1: 899, x2: 961, x3: 1011, yTop: 66, yHead: 85, yBot: 139 }
  s += `<rect x="853" y="103" width="158" height="18" fill="${success}" fill-opacity="0.10"></rect>`
  for (const gxv of [t5.x0, t5.x1, t5.x2, t5.x3]) {
    const heavy = gxv === t5.x0 || gxv === t5.x3
    s += `<line x1="${gxv}" y1="${t5.yTop}" x2="${gxv}" y2="${t5.yBot}" stroke="${heavy ? ink : muted}" stroke-width="${heavy ? 1.0 : 0.7}"></line>`
  }
  for (const gyv of [66, 85, 103, 121, 139]) {
    const heavy = gyv === 66 || gyv === 139
    s += `<line x1="${t5.x0}" y1="${gyv}" x2="${t5.x3}" y2="${gyv}" stroke="${heavy ? ink : muted}" stroke-width="${heavy ? 1.0 : 0.7}"></line>`
  }
  s += txt(876, 78, 9.5, ink, 700, 'assign')
  s += `<text x="930" y="78" text-anchor="middle" ${font} font-size="9" font-weight="700" fill="${ink}" ${halo}>D<tspan dy="2.5" font-size="6.5">A</tspan><tspan dy="-2.5" font-size="9"> · D</tspan><tspan dy="2.5" font-size="6.5">B</tspan><tspan dy="-2.5" font-size="9"> · z</tspan></text>`
  s += txt(986, 78, 9.5, ink, 700, 'total')
  s += txt(876, 99, 10, ink, 400, '1') + txt(930, 99, 10, ink, 400, '6 · 3 · 6') + txt(986, 99, 10, ink, 700, '15')
  s += txt(876, 117, 10, ink, 400, '2') + txt(930, 117, 10, ink, 400, '3 · 1 · 6') + txt(986, 117, 10, success, 700, '10')
  s += txt(876, 135, 10, ink, 400, '3') + txt(930, 135, 10, ink, 400, '3 · 4 · 6') + txt(986, 135, 10, ink, 700, '13')
  s += txt(930, 155, 9.5, ink, 400, 'assignment 2 wins at 10 literals')
  s += txt(930, 168, 9, ink, 400, 'same machine — a third of the logic')
  s += txt(930, 181, 9, ink, 400, 'orbit census: 3 · 140 · 420 · 840')

  s += `</svg>`
  return s
}

export const blocks6Ra: Block[] = [
  { kind: 'heading', text: '6.R Unit 6 Completion Review' },
  { kind: 'para', text: 'Chapter 6 promised the combinational machines of chapters 1 through 5 a past — and it kept the promise in four seated movements plus this one. Seat 6.1 built the atom of memory: the cross-coupled **latch** (two gates holding one bit by arguing), its clock discipline, the four **flip-flop** elements (a flip-flop is a latch that answers only on the clock’s pulse — you will meet that law properly in a moment), and the conversions that turn any one of them into any other. Seat 6.2 ran analysis forwards. Hand it a logic diagram, and it returns the behaviour as a state table, a state diagram and state equations. Three costumes, one machine. Seat 6.3 made the machine economical. It collapsed redundant states by equivalence, then priced the codings. Seat 6.4 closed the craft by running 6.2 backwards: from a word specification all the way to a wired, audited counter. This completion review counts the unit’s holdings and connects them into a single map. Then, in the sections that follow, it hands you a self-test ladder, a spaced-repetition schedule, and the doorstep to chapter 7.' },
  { kind: 'para', text: 'One honesty rule carried the whole unit, and it deserves a paragraph of its own before any recitation. Nothing in this chapter is a claim — every number is a receipt. Each flagship was pushed through a verification engine, transition by transition, before it was allowed onto the page. Think of the engine as the referee of the whole unit. It checked every row before the words were typeset. The latch rows. The detector traces. The equivalence partitions. The counter walks. The literal bills. All of them. The engine’s final line reads ALL GREEN. The census below recites exactly what was checked, seat by seat. Your revision stands on audited ground, not on an author’s assurance. And you can re-derive any line of it yourself.' },
  { kind: 'heading', text: 'The unit census — five flagships, five verdicts' },
  { kind: 'para', text: 'A census is stricter than a summary. It counts. It names. It delivers verdicts. The strip below lays the unit’s five engine-verified flagships in one row: the latch laws of 6.1, the double-1 detector of 6.2, the 6 → 4 reduction of 6.3, the reflected-Gray counter of 6.4, and the 15/10/13 pricing table — seat 6.3’s second flagship. Each flagship carries its verdict in the green chip beneath. Read the strip once, left to right. Take it slowly — every green chip is a promise the engine kept. The paragraphs then walk the seats in order, and the table at the end recites the whole census in one breath.' },
  { kind: 'figure', caption: 'The census strip: five flagship panels in one row. The 6.1 latch laws. The 6.2 double-1 detector (its three reachable states; state 10 is unreachable and spent as a don’t-care). The 6.3 6 → 4 reduction. The 6.4 Gray-code cycle. The 6.3 pricing table. Each panel carries its engine verdict in the green chip. Two of the five flagships belong to seat 6.3: reduction and pricing are one seat’s two hands.', svg: dld6RCensusStripSvg() },
  { kind: 'para', text: 'Seat 6.1 — Flip-Flops and Their Triggering — holds the atom, and its census line starts with the raw latch. The NOR $SR$ pair obeys a four-row law exactly. Inputs $(1,0)$ set $Q$ to 1. Inputs $(0,1)$ clear it to 0. Inputs $(0,0)$ hold the bit from either start. And $(1,1)$ are the invalid pair that drives both outputs to 0. The NAND mirror runs active-low: $(0,1)$ sets, $(1,0)$ clears, $(1,1)$ holds, and the forbidden $(0,0)$ drives both outputs to 1. Underneath both sits the memory law that justifies the whole chapter. Set with $S = 1$, return $S$ to 0, and the bit stays put. It is held by pure feedback: two gates arguing their way into a stable stalemate, no clock required.' },
  { kind: 'para', text: "Discipline the latch with a clock and tabulate, and the four elements yield the four **characteristic equations** — the unit’s first formula card, and the one to recite cold. The RS law $Q(t+1) = S + R'Q$ holds on all 6/6 legal rows, under the constraint $SR = 0$. Exactly 2 of the 8 input rows are the indeterminate pair — that is why RS is taught first and trusted least. The JK law $Q(t+1) = JQ' + K'Q$ holds on 8/8 rows. Its refinement $S = JQ'$, $R = KQ$ is wired inside the SR skeleton, and it removes the illegal pair outright. That refinement is itself engine-verified. The D law $Q(t+1) = D$ holds on 4/4 rows and ignores the present state entirely. The T law $Q(t+1) = T \\oplus Q$ holds on 4/4 and knows nothing but the toggle." },
  { kind: 'formula', name: 'The four characteristic equations', latex: "RS:\\ Q(t+1) = S + R'Q \\ (SR = 0) \\qquad JK:\\ Q(t+1) = JQ' + K'Q \\qquad D:\\ Q(t+1) = D \\qquad T:\\ Q(t+1) = T \\oplus Q", note: 'Engine verdicts: RS 6/6 legal rows (the pair $S = R = 1$ is the indeterminate one — exactly 2 rows), JK 8/8, D 4/4, T 4/4.' },
  { kind: 'para', text: "The seat’s second act wired every element to every other and counted the routes: eight. SR to D by $S = D$, $R = D'$. SR to T by $S = TQ'$, $R = TQ$. SR to JK by $S = JQ'$, $R = KQ$. JK to D by $J = D$, $K = D'$. JK to T by $J = K = T$. D to T by $D = T \\oplus Q$. D back to JK by $D = JQ' + K'Q$. And T back to JK by $T = JQ' + KQ$. The engine verified all 8 of 8. The census reads as one idea: gate the inputs by $Q$, or feed the XOR, and any element impersonates any other. These conversions are the GATE examination’s most reliable sequential-logic ask — and the census above is the complete answer key." },
  { kind: 'para', text: "Then the seat’s cautionary tale, and its two cures. A level-triggered JK held at $J = K = 1$ while the clock stays high races around: $Q$ ripples $1,0,1,0,1$ across the first five propagation deltas. The final value is hostage to how long the clock was held — a machine answering a question nobody asked. Cure one, the master–slave pair: the master samples at the positive edge, and the slave copies at the negative edge. The pinned timeline for clock, master and slave reads $000 \\to 110 \\to 110 \\to 011 \\to 011$ — one clean output transition per pulse. Cure two, edge triggering itself: listen only at the edge, never for an interval. The asynchronous inputs complete the census. A direct clear held at 0 forces $Q = 0$ on all 8 combinations of $J$, $K$ and clock. A direct preset at 0 forces $Q = 1$ on the same 8. Initialization outranks the clock entirely." },
  { kind: 'para', text: "Seat 6.2 — Analysis of Clocked Sequential Circuits — ran the arrow forwards and left two machines on the bench. The flagship is the double-1 detector, wired with D flip-flops as $D_A = xB$, $D_B = x$, output $y = xB$. Its state table holds on 8/8 rows. $x = 0$ returns every state to 00 with $y = 0$. With $x = 1$, the machine walks $00 \\to 01$ with $y = 0$, $01 \\to 11$ with $y = 1$, $10 \\to 01$ with $y = 0$, and $11 \\to 11$ with $y = 1$. State 10 is unreachable from reset — dead weight, the engine confirmed, and a synthesis don’t-care whenever reset is guaranteed. Now the trace witness: input $0,1,1,0,1,1,1$ from 00 visits $00, 00, 01, 11, 00, 01, 11, 11$ and emits $0,0,1,0,0,1,1$. So $y$ fires exactly on the second and later pulses of every run of 1s — a law the engine confirmed on all 16 length-4 inputs. Clever wiring, honestly counted. The algebra is compact: $A(t+1) = xB = \\Sigma m(3,7)$ over $(A,B,x)$, and $B(t+1) = x = \\Sigma m(1,3,5,7)$ — a one-literal next-state function. And $y = xB = \\Sigma m(3,7)$: the very same function feeds $D_A$ and the output. One gate doing two jobs." },
  { kind: 'para', text: "The second machine is the XOR pair $J_A = K_A = x$, $J_B = K_B = A$. Its table gives $A(t+1) = x \\oplus A$ — the checkerboard pattern $\\Sigma m(1,3,4,6)$ — and $B(t+1) = A \\oplus B = \\Sigma m(2,3,4,5)$. Hold $x = 1$ and the machine walks the closed 4-cycle $00 \\to 10 \\to 01 \\to 11 \\to 00$, itself a reflected order. Hold $x = 0$ and the graph splits: self-loops on 00 and 01, and the exchanging pair $10 \\leftrightarrow 11$. And here is the seat’s honesty lesson, the Mealy–Moore shift. The Mealy output $y = xB$ fires during the pulse — on the witness string it reads $0,0,1,0,0,1,1$. The honest Moore re-encoding — three states $S_0, S_1, S_2$ with $y = AB$ declared on $S_2$ — fires the same pattern exactly one clock later: $0,0,0,1,0,0,1$. Same detector semantics, one pulse of latency. That is the price of making the output a property of the state alone." },
  { kind: 'para', text: "Seat 6.3 — State Reduction and Assignment — bought economy, twice. First the reduction. In the six-state specimen, the rows for $p_1$ and $p_2$ are identical, so $p_2$ merges into $p_1$. The rows for $p_3$ and $p_4$ are identical, so $p_4$ merges into $p_3$. And the refinement rounds — grouping first by output signature, then by next-state classes — settle at $\\{p_0\\}\\ \\{p_1,p_2\\}\\ \\{p_3,p_4\\}\\ \\{p_5\\}$: stable at 4 classes. The reduced machine keeps $\\{p_0, p_1, p_3, p_5\\}$: six states down to four. And here is the census that matters. Six states need 3 flip-flops ($2^3 = 8$), but four need only 2 ($2^2 = 4$) — so this reduction removes a flip-flop outright. The behaviour is untouched. The witness input $0,1,0,0,1,1,0,1$ produces identical outputs $[0,0,0,1,0,0,0,0]$ from the original and the reduced machine. And the engine brute-forced all 256 length-8 input sequences with the same verdict — equivalence, not approximation. Same behaviour, smaller machine: that is the whole trade." },
  { kind: 'derivation', title: 'Counting the orbits', statement: 'How many essentially different codings can $S$ states wear on $m$ flip-flops? Two codings drive the same machine if they differ only by complementing flip-flop outputs, or by permuting the flip-flops. Each such equivalence class of codings is an **orbit**.', steps: [
    { label: 'Count ordered codings', formula: '\\frac{N!}{(N-S)!}', explanation: 'Say $N = 2^m$ codes are available. An assignment is an ordered choice of $S$ distinct codes: $N$ options for the first state, $N-1$ for the next, and so on down the line.' },
    { label: 'Divide out the symmetries', formula: '\\frac{N!}{(N-S)!\\; 2^m\\; m!}', explanation: 'Each orbit contains $2^m$ complement patterns and $m!$ flip-flop permutations of one coding. So the count of distinct assignments is the ordered count divided by $2^m m!$.' },
    { label: 'Check against the brute force', formula: '\\frac{4!}{0! \\cdot 4 \\cdot 2} = 3, \\qquad \\frac{8!}{3! \\cdot 8 \\cdot 6} = 140', explanation: 'Four states on two flip-flops give exactly 3 orbits. Five states on three give the classic 140. Both match the engine’s brute-force counts. Six states give 420, and seven give 840.' },
  ], result: 'The orbit formula $\\frac{N!}{(N-S)!\\,2^m\\,m!}$, with $N = 2^m$ codes and $S$ states: 3, 140, 420, 840 across the census.' },
  { kind: 'formula', name: 'The assignment-orbit count', latex: '\\frac{N!}{(N-S)!\\; 2^m\\; m!}', note: 'With $N = 2^m$ codes and $S$ states: four states on two flip-flops own 3 distinct assignments. Five on three own 140. Six own 420. Seven own 840.' },
  { kind: 'para', text: "Then the second purchase: the pricing table — the seat’s second flagship and the unit’s sharpest lesson. The reduced machine admits exactly 3 orbits, so price all three. Coding $p_0, p_1, p_3, p_5$ as $00, 01, 10, 11$ costs 15 literals ($D_A$ at 6, $D_B$ at 3, $z$ at 6). The swap $p_3 = 11$, $p_5 = 10$ drops $D_B$ to the single literal $A'$ and $D_A$ to $B + Ax$: a bill of 10. A third coding costs 13. Same machine, same behaviour on every one of the 256 input runs. Three prices: 15, 10, 13. The verdict: the coding is the logic. A third of the gates in the first design existed only because of the names the states were given." },
  { kind: 'table', caption: 'The pricing table: one reduced machine, three codings — the three orbits — with literal bills 15, 10 and 13. Assignment 2 wins outright.', head: ['Assignment', 'Codes', '$D_A$', '$D_B$', '$z$', 'Total'], rows: [
    ['1', '$p_0{=}00,\\ p_1{=}01,\\ p_3{=}10,\\ p_5{=}11$', '6', '3', '6', '15'],
    ['2 — wins', 'the swap $p_3{=}11,\\ p_5{=}10$', '3 — $B + Ax$', "$1$ — $A'$", '6', '10'],
    ['3', 'the swap $p_1{=}11,\\ p_3{=}01$', '3', '4', '6', '13'],
  ] },
  { kind: 'para', text: "Seat 6.4 — The Counter Design Procedure — closed the craft by running 6.2 backwards, and it did so on two machines. The canon first. The 4-bit binary counter obeys the T law $T_{A_k} = A_{k-1}A_{k-2} \\cdots A_0$: bit $k$ toggles exactly when every lower bit is 1 — which is what a carry is. It is engine-verified on 16/16 transitions, with the canonical set $T_{A_0} = 1$, $T_{A_1} = A_0$, $T_{A_2} = A_1A_0$, $T_{A_3} = A_2A_1A_0$. The mod-$N$ census rides along: $m = \\lceil \\log_2 N \\rceil$ flip-flops. So 5 states need 3, 6 need 3, 9 need 4, and 16 need 4. And a six-state counter in three flip-flops leaves exactly 2 unused codes for the audit to mind." },
  { kind: 'para', text: "The flagship is the reflected-Gray counter: walk $000 \\to 001 \\to 011 \\to 111 \\to 110 \\to 100$ and home, one bit flipping per step. Synthesized in JK flip-flops it costs six input functions — $J_2 = Q_1Q_0$, $K_2 = Q_1'Q_0'$, $J_1 = Q_0$, $K_1 = Q_1Q_0'$, $J_0 = Q_2'$, $K_0 = Q_2Q_1$ — and the engine’s verdict is a full audit. The walk covers 6/6 transitions. The literal bill is 10 ($2+2+1+2+1+2$), with every input a raw flip-flop output or its complement — hence zero external inverters. The excitation census was derived row by row for all 18 (state, bit) pairs of the cycle. And both unused codes re-enter the cycle in one pulse: $010 \\to 001$ and $101 \\to 111$. The lockout census confirms all 8 codes step into the cycle within one pulse — no closed invalid loop exists. The honest comparison: the same cycle in D flip-flops — $D_2 = Q_2Q_1 + Q_2Q_0 + Q_1Q_0$, $D_1 = Q_0$, $D_0 = Q_1'Q_0 + Q_2'Q_1 + Q_2'Q_0'$ — walks identically and self-corrects identically, but costs 13 literals ($6+1+6$). The JK’s don’t-cares are worth exactly three literals. And now you can price them. Price, then choose — that is design." },
  { kind: 'table', caption: 'The unit census, recited: each seat’s flagship beside its engine verdict.', head: ['Seat', 'Flagship', 'Engine verdict'], rows: [
    ['6.1', 'the latch laws; the four characteristic tables; the 8-route conversion census; the race-around', 'latch 4/4 · RS 6/6 · JK 8/8 · D 4/4 · T 4/4 · conversions 8/8'],
    ['6.2', 'the double-1 detector $D_A = xB$, $D_B = x$, $y = xB$; the XOR machine $A(t+1) = x \\oplus A$', 'state table 8/8 · run law on 16/16 inputs · checkerboard 8/8'],
    ['6.3', 'the 6 → 4 reduction; the orbit census 3, 140, 420, 840; the 15/10/13 pricing', '4 stable classes · 256/256 identical · assignment 2 wins at 10'],
    ['6.4', 'the 16/16 T law; the reflected-Gray counter with one-pulse self-correction', '6/6 walk · 10 literals · zero inverters · $010 \\to 001$, $101 \\to 111$'],
    ['6.R', 'this census and the map that follows', 'every ch.6 pin engine-verified — ALL GREEN'],
  ] },
  { kind: 'example', title: 'Illustration 1. The census walkthrough — each flagship to its verdict', steps: [
    'Take the first panel, the latch. The engine pressed all four input pairs through the NOR pair: $(1,0)$ sets to 1, $(0,1)$ clears to 0, $(0,0)$ holds from both starts, $(1,1)$ is invalid with both outputs 0. The four characteristic equations held on 6/6, 8/8, 4/4 and 4/4 rows respectively, and the 8 conversion routes verified route by route.',
    'So, the verdict chip reads: latch 4/4, conversions 8/8. And the memory law underneath — set, release, and the bit stays — is the receipt for the entire chapter.',
    'Now, the detector: all 8 state-table rows reproduce $D_A = xB$, $D_B = x$, $y = xB$. The trace input $0,1,1,0,1,1,1$ walks $00, 00, 01, 11, 00, 01, 11, 11$ and emits $0,0,1,0,0,1,1$. And the run-of-1s law is confirmed on all 16 length-4 inputs.',
    'Check the middle panels. The equivalence partition stabilizes at 4 classes. The reduced machine matches the original on 256 of 256 length-8 input sequences. And the pricing table’s winner costs 10 literals against 15 and 13 — the coding is the logic.',
    'Hence the last panel. The Gray cycle walks 6 of 6 transitions on 10 literals with zero inverters. And both stray codes re-enter the cycle in one pulse: $010 \\to 001$ and $101 \\to 111$.',
  ], answer: 'Five flagships, five green verdicts: the census is complete, and every number in the unit stands on an engine check.' },
  { kind: 'heading', text: 'The concept map — every edge walked' },
  { kind: 'para', text: 'A list of five seats is a table of contents. A concept map is a machine. Redraw the unit with the seats as nodes and the pedagogical debts as directed edges, and the structure shows through. Memory flows left to right along the top. The design pipeline descends the middle. Two heritage edges reach in from chapters 3 and 4. One bloodline and one craft thread cross the whole map. And a single doorstep edge carries everything out to chapter 7. The figure below is that map; the paragraphs that follow walk every edge in turn. Can you already say two or three of the edges from memory? Try it now — the paragraphs will fill in the rest. Each edge is a sentence you should eventually be able to say aloud without the book. That is what it means to own a unit.' },
  { kind: 'figure', caption: 'The unit concept map: seats 6.1 through 6.4 along the flow, the review 6.R below, and chapter 7 at the door. Labelled edges: the characteristic-to-state-equation substitution (6.1 → 6.2); the three costumes of one machine (the loop on 6.2); the design pipeline, state table → reduction → assignment (6.2 → 6.3) then codes → excitation → maps → diagram (6.3 → 6.4); the XOR bloodline (dashed violet, 4.5 → 6.2 → 6.4); the don’t-care craft (dashed blue, 3.4 → 6.3 → 6.4); and the doorstep into chapter 7.', svg: dld6RConceptMapSvg() },
  { kind: 'para', text: "Begin at the left edge, where the map leaves 6.1: the latch becomes a characteristic table the moment a clock disciplines it. A raw latch answers its inputs whenever they wiggle. Gate those inputs with a clock, and the same cross-coupled pair answers only on the pulse. That is a flip-flop, and its four-row law compresses to one line of algebra per element — the characteristic equation. Then follow the first labelled edge into 6.2. It is the unit’s cheapest and most-used trick: substitution. The detector wires $D_A = xB$, so its state equation is $A(t+1) = D_A = xB = \\Sigma m(3,7)$. The wiring $D_B = x$ gives $B(t+1) = x$, a one-literal next-state function. Analysis is exactly this move: write each element’s characteristic equation, replace every input by its wiring function, and read off the state equations. Design runs the same edge in reverse — the state equation you demand becomes the input functions you must wire. Same edge, two directions: that is why the map draws it once." },
  { kind: 'callout', tone: 'insight', title: 'Three costumes, one machine', text: "The state table, the state diagram and the state equations are three costumes for one machine. The detector’s table lists 8 rows. Its diagram draws three reachable circles with $x/y$ edges. Its equations compress to $\\Sigma m(3,7)$ and $\\Sigma m(1,3,5,7)$. Analysis produces whichever costume the question wants, and design consumes whichever it is given. Convert fluently in both directions: the table is the source of truth, the diagram is for the eye, the equations are for the algebra. In five-year-old words: it is one toy, shown three ways — a list of what it does, a picture of where it goes, and a rule for how it moves." },
  { kind: 'para', text: "Now the spine: the design pipeline — state table → reduction → assignment → excitation table → maps → logic diagram. Walk it on our own machines. Can you say each station’s job in one breath? By the end of the map walk, you will. The pipeline’s raw material is the state table — the detector’s 8 rows, for instance. Reduction asks which states no input sequence can tell apart: 6.3’s partition stabilized at 4 classes and removed a flip-flop outright. Assignment asks which codes the survivors should wear: 3 orbits for the reduced machine, priced 15/10/13 — the winner saving a third of the logic by naming alone. The excitation table then reverses 6.1. For every (state, bit) pair of the coded table — 18 of them for the Gray cycle — it demands the inputs that force the required move. That is the map’s twin edge: the excitation table is the characteristic table read backwards, analysis’s twin. The JK law pays one X per bit, which is why the maps that follow come out cheap. The maps spend the don’t-cares (chapter 3’s craft, arriving below), and the logic diagram is gates and wires. One more arrow completes the pipeline as a loop: after the drawing, audit the unused states. That is the step that redeemed $010 \\to 001$ and $101 \\to 111$. And it is the step whose absence lets counters pass every bench test yet still lock up on the bench’s bad days." },
  { kind: 'para', text: "Follow the dashed violet thread: the **XOR bloodline**. It enters the unit from lesson 4.5, where chapter 4’s XOR census first counted the exclusive-OR among the primitives and catalogued what it is — the difference detector, 1 exactly when its inputs differ. In 6.2 the bloodline surfaces as the checkerboard machine. Wire $J_A = K_A = x$ and the state equation becomes $A(t+1) = x \\oplus A$, whose map is the checkerboard $\\Sigma m(1,3,4,6)$ — every other cell. Its $x = 1$ behaviour is the closed 4-cycle $00 \\to 10 \\to 01 \\to 11 \\to 00$, itself a reflected order. In 6.4 the same gate builds the flagship: a reflected-Gray counter flips exactly one bit per step, and one-bit-flipping is precisely what $\\oplus$ does. Three appearances across two chapters, one citizen. When chapter 7 hands it more work, you will already know its manners." },
  { kind: 'para', text: "The dashed blue thread is older: it enters from 3.4, where the map method taught that an **X** in a cell is a freedom, not an unknown — spend it where the groupings like. The unit gave that X three jobs. Job one, in 6.3’s assignment step: when $S$ states ride $2^m$ codes, the leftover codes are unconstrained — unused codes, free to whatever the synthesis finds cheap. Job two, in 6.4’s counter: the two states the Gray cycle never visits entered the excitation table as pure X rows and were spent on the maps. $K_1$ and $J_0$ took 010’s cells, and $J_1$ took 101’s. The audit then revealed what the spending had silently chosen: both strays re-enter the cycle in one pulse. Job three, from analysis: 6.2’s unreachable state 10 is a synthesis don’t-care — dead weight the design may spend however it likes. The cautionary twin of the craft is the engine’s **lockout** witness: a cover that resolves the two strays into each other, $010 \\to 101 \\to 010$, traps the machine in a closed invalid cycle forever. The same X, three jobs, one rule. Every spending is a promise, and the audit is where you redeem it." },
  { kind: 'para', text: "And the exit edge: the doorstep. Everything this unit built is one clocked flip-flop, or a bank of them sharing an update rule — and that sentence is chapter 7’s opening line. The **register** is a bank of flip-flops (1.6’s storage-register idea, now with teeth): load it, shift it, count it. The counter you designed in 6.4 is the register family’s firstborn. The 16/16 T law is a program counter waiting to be widened, and Computer Organization and Architecture will fetch every instruction with one. Chapter 7 assembles the whole family — shift registers, ripple against synchronous counters, the memory unit — and hands the finished machine upward to register-transfer level. What no such machine can do, at any width, is a question Theory of Computation will ask later. For now, the doorstep is far enough." },
  { kind: 'callout', tone: 'exam', title: 'What the GATE exam reuses from this unit', text: "Flip-flop conversions (the 8-route census — expect to convert a D circuit to JK, or an SR to T), state reduction and assignment (the equivalence partition and the orbit count), and counter design with the self-correction audit (design a mod-$N$ counter, then check the unused states) are repeat marks in the examination’s Digital Logic section. The census above is the arsenal. Every equation, count and witness in it is engine-verified — so reciting it is revision with receipts." },
  { kind: 'terms', items: [
    { term: 'Characteristic equation', def: "the one-line algebra of one flip-flop element: $Q(t+1)$ written from its inputs and the present state — RS $S + R'Q$ with $SR = 0$, JK $JQ' + K'Q$, D $D$, T $T \\oplus Q$." },
    { term: 'State equation', def: 'the next-state algebra for the whole machine: substitute each wiring function into its flip-flop’s characteristic equation — $A(t+1) = D_A = xB$ in the detector.' },
    { term: 'Excitation table', def: 'the characteristic table read right-to-left. For each present-state-to-next-state move, it lists the inputs that force the move. The JK law leaves one input free on every row — one X per bit.' },
    { term: 'Equivalence (reduction)', def: 'two states that no input sequence can tell apart. Merge them, and the machine shrinks. The unit’s specimen stabilized at 4 classes and saved a flip-flop outright.' },
    { term: 'Assignment orbit', def: 'a family of codings that differ only by complementing or permuting flip-flops, counted by $\\frac{N!}{(N-S)!\\,2^m\\,m!}$ — 3 orbits for four states on two flip-flops, 140 for five on three.' },
    { term: 'Lockout', def: 'the failure where a cover of the unused states closes an invalid cycle among them — the engine witness $010 \\to 101 \\to 010$ — so the machine never finds its way back to its count. The audit step exists to catch it.' },
    { term: 'Mod-N counter', def: 'a counter that walks $N$ distinct states. It needs $m = \\lceil \\log_2 N \\rceil$ flip-flops, and when $N$ is not a power of two it leaves unused states for the audit.' },
  ] },
]

// ==================== seat 6R — part-dld6R-b.ts ====================

// ---------------------------------------------------------------------------
// Seat 6.R — part B (sections 3-4): the self-test ladder; the spaced-repetition
// schedule. CS RUN 29 swarm.
// ---------------------------------------------------------------------------

// The conversion-census wheel: SR, D, JK and T as four nodes on a hub, the
// eight engine-verified conversion routes as directed edges — six rim arcs
// between neighbouring types and two crossed spokes for the long routes —
// every edge labelled with its wiring law.
export function dld6RConversionWheelSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const warn = '#d97706'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const cx = 340
  const cy = 310
  const f = (n: number) => (Math.round(n * 10) / 10).toString()
  const rad = (deg: number) => (deg * Math.PI) / 180
  const pt = (r: number, deg: number) => ({
    x: cx + r * Math.cos(rad(deg)),
    y: cy + r * Math.sin(rad(deg)),
  })

  // A directed arc of radius r centred on the hub, from screen angle a1 to a2
  // (0 = east, 90 = south). a2 > a1 travels clockwise (sweep 1). The
  // arrowhead sits at a2, pointing along the direction of travel.
  const arc = (r: number, a1: number, a2: number, color: string) => {
    const p1 = pt(r, a1)
    const p2 = pt(r, a2)
    const sweep = a2 > a1 ? 1 : 0
    const t =
      a2 > a1
        ? { x: -Math.sin(rad(a2)), y: Math.cos(rad(a2)) }
        : { x: Math.sin(rad(a2)), y: -Math.cos(rad(a2)) }
    const back = { x: p2.x - t.x * 8, y: p2.y - t.y * 8 }
    const n = { x: -t.y, y: t.x }
    return (
      `<path d="M ${f(p1.x)} ${f(p1.y)} A ${r} ${r} 0 0 ${sweep} ${f(p2.x)} ${f(p2.y)}" fill="none" stroke="${color}" stroke-width="1.6"></path>` +
      `<polygon points="${f(p2.x)},${f(p2.y)} ${f(back.x + n.x * 4)},${f(back.y + n.y * 4)} ${f(back.x - n.x * 4)},${f(back.y - n.y * 4)}" fill="${color}"></polygon>`
    )
  }

  // A straight directed spoke, arrowhead at the (x2, y2) end.
  const spoke = (x1: number, y1: number, x2: number, y2: number, color: string) => {
    const dx = x2 - x1
    const dy = y2 - y1
    const len = Math.hypot(dx, dy)
    const u = { x: dx / len, y: dy / len }
    const back = { x: x2 - u.x * 9, y: y2 - u.y * 9 }
    const n = { x: -u.y, y: u.x }
    return (
      `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(back.x)}" y2="${f(back.y)}" stroke="${color}" stroke-width="1.6"></line>` +
      `<polygon points="${f(x2)},${f(y2)} ${f(back.x + n.x * 4.5)},${f(back.y + n.y * 4.5)} ${f(back.x - n.x * 4.5)},${f(back.y - n.y * 4.5)}" fill="${color}"></polygon>`
    )
  }

  // A two-line route label: route name above, wiring law below. Each label
  // sits near the arrowhead end of its own edge.
  const route = (x: number, y: number, name: string, law: string, anchor: string, nameColor: string) =>
    `<text x="${f(x)}" y="${f(y)}" text-anchor="${anchor}" ${font} font-size="12.5" font-weight="600" fill="${nameColor}" ${halo}>${name}</text>` +
    `<text x="${f(x)}" y="${f(y + 16)}" text-anchor="${anchor}" ${font} font-size="12" fill="${ink}" ${halo}>${law}</text>`

  let s = ''
  s += `<svg viewBox="0 0 680 552" role="img" aria-label="The conversion-census wheel: the flip-flop types SR, D, JK and T as four nodes, with the eight engine-verified conversion routes as directed edges, each labelled with its wiring law">`
  s += `<text x="340" y="30" text-anchor="middle" ${font} font-size="13" font-weight="700" fill="${ink}" ${halo}>The conversion-census wheel — four types, eight engine-verified routes</text>`

  // six rim arcs: conversions between neighbouring types (accent)
  s += arc(150, -72, -18, accent) // SR -> D, arrow at the D end
  s += arc(150, -108, -162, accent) // SR -> T, arrow at the T end
  s += arc(140, 15, 75, accent) // D -> JK, inner arc, arrow at the JK end
  s += arc(165, 75, 15, accent) // JK -> D, outer arc, arrow at the D end
  s += arc(140, 105, 165, accent) // JK -> T, inner arc, arrow at the T end
  s += arc(165, 165, 105, accent) // T -> JK, outer arc, arrow at the JK end

  // the two crossed spokes: the long routes (accent2)
  s += spoke(340, 192, 340, 426, accent2) // SR -> JK
  s += spoke(458, 310, 224, 310, accent2) // D -> T

  // the four type nodes
  const nodes = [
    { x: 340, y: 160, label: 'SR', tone: accent },
    { x: 490, y: 310, label: 'D', tone: success },
    { x: 340, y: 460, label: 'JK', tone: accent2 },
    { x: 190, y: 310, label: 'T', tone: warn },
  ]
  for (const nd of nodes) {
    s += `<circle cx="${nd.x}" cy="${nd.y}" r="26" fill="${nd.tone}" fill-opacity="0.12" stroke="${nd.tone}" stroke-width="2"></circle>`
    s += `<text x="${nd.x}" y="${nd.y + 5}" text-anchor="middle" ${font} font-size="14" font-weight="600" fill="${ink}" ${halo}>${nd.label}</text>`
  }

  // rim labels — each beside the arrowhead end of its arc
  s += route(514, 198, 'SR → D', 'S = D, R = D′', 'middle', accent)
  s += route(166, 198, 'SR → T', 'S = TQ′, R = TQ', 'middle', accent)
  s += route(540, 414, 'JK → D', 'J = D, K = D′', 'middle', accent)
  s += route(440, 496, 'D → JK', 'D = JQ′ + K′Q', 'middle', accent)
  s += route(148, 414, 'JK → T', 'J = K = T', 'middle', accent)
  s += route(240, 496, 'T → JK', 'T = JQ′ + KQ', 'middle', accent)
  // spoke labels — beside the hub, clear of both spoke lines
  s += route(350, 280, 'SR → JK', 'S = JQ′, R = KQ', 'start', accent2)
  s += route(328, 330, 'D → T', 'D = T ⊕ Q', 'end', accent2)

  s += `<text x="340" y="538" text-anchor="middle" ${font} font-size="11" fill="${muted}" ${halo}>every edge label: route name above, wiring law below · the two spokes are the long routes</text>`
  s += `</svg>`
  return s
}

export const blocks6Rb: Block[] = [
  { kind: 'heading', text: 'The self-test ladder' },
  { kind: 'para', text: "A review can go two ways. It can be a slideshow of what you have already read — pleasant, passive, and gone by Friday. Or it can be a paper you sit, honestly, under the conditions where knowledge has to perform. This lesson chooses the second way. The census and the concept map above told you what the unit contains. The ladder below tests what you can do with it. Close the rest of the chapter. Take a blank sheet. Climb one rung at a time. The rungs are levels of ownership: **recall** (can you reproduce the unit’s fixed points from memory?), **combine** (can you weld two of them into one working move?), and **synthesize** (can you take a sentence of plain English all the way to a logic diagram?). The ladder is deliberately steep in that order. Each rung assumes everything below it, and adds one degree of freedom." },
  { kind: 'para', text: "The ten questions below are pinned across the three rungs — four at recall, four at combine, two at synthesize. Every number in every marking scheme is one the engine behind this chapter verified before a word of this book was typeset. They are our own exam-style items, composed for this review and labelled with the rung each serves. None is a lifted past-paper question. Work each one in writing, not in your head. Paper does not flatter you; that is exactly why it helps. The paper’s purpose is to find the exact rung where your grip fails — and an answer rehearsed mentally hides that rung from you. Grade yourself with the schemes printed in full beneath each question. An answer that is “almost right” is a rung missed. A missed rung is a lesson to reopen — 6.1 for equations and conversions, 6.2 for the detector, 6.3 for reduction and pricing, 6.4 for the counter pipeline — not a paragraph to memorise here." },
  { kind: 'callout', tone: 'exam', title: 'How to sit this paper honestly', text: "Closed book. Written answers. About sixty minutes for all ten. That is how the real bench will treat you — so practice it kindly. The GATE examination’s Digital Logic section returns to flip-flop conversions, state reduction and counter design as repeat marks — rungs L1 and L2 are exactly that market, and rung L3 is the one the project bench and the design laboratory ask. Record three scores: recall (Q1–Q4), combine (Q5–Q8), synthesize (Q9–Q10). The lowest of the three names the lesson to reopen. And section 4 below turns your misses into next week’s drill schedule." },
  { kind: 'table', caption: 'The ten questions at a glance — the paper, before the marking schemes', head: ['No.', 'Rung', 'The task, in one line'], rows: [
    ['Q1', 'L1 · recall', 'Write the four characteristic equations, each with its engine verdict in rows.'],
    ['Q2', 'L1 · recall', 'Derive the excitation rows for the four transitions of one flip-flop.'],
    ['Q3', 'L1 · recall', 'State the assignment-census formula and evaluate it for 4, 5, 6 and 7 states.'],
    ['Q4', 'L1 · recall', 'Write the four T inputs of a 4-bit binary up-counter and the general law.'],
    ['Q5', 'L2 · combine', 'Derive the SR → JK and JK → D routes — the gate-by-Q family.'],
    ['Q6', 'L2 · combine', 'Derive the D → T and T → JK routes — the feed-the-XOR family.'],
    ['Q7', 'L2 · combine', 'Explain the 15/10/13 pricing verdict and the lesson it teaches.'],
    ['Q8', 'L2 · combine', 'Rebuild the double-1 detector: full table, unreachable state, run law.'],
    ['Q9', 'L3 · synthesize', 'Word specification to logic diagram: the run-of-1s detector, end to end.'],
    ['Q10', 'L3 · synthesize', 'Word specification to logic diagram: the reflected-Gray counter, end to end.'],
  ] },
  { kind: 'para', text: "**Rung L1 — recall.** Recall is the floor: the unit’s fixed points, reproducible cold. The four characteristic equations. The excitation rows read backwards from them. The assignment-census formula. The binary counter’s T law. These are the multiplication tables of chapter 6, and every rung above leans on all of them. You learned each one once; recall just keeps it warm. Recall items are also the fairest examination currency. That is why each marking scheme below restates the row count the engine verified: that count is the difference between a law you own and a formula you half-remember. Here is the card to reproduce. Q1 checks that you can." },
  { kind: 'formula', name: 'The four characteristic equations', latex: "RS:\\; S + R'Q \\;\\;(SR = 0) \\qquad JK:\\; JQ' + K'Q \\qquad D:\\; D \\qquad T:\\; T \\oplus Q", note: "Engine verdicts, row by row: the RS law holds on all 6/6 legal rows (the pair $SR = 11$ is the indeterminate one), the JK law on all 8/8 rows, the D and T laws on 4/4 rows each." },
  { kind: 'example', title: "Self-test Q1 (L1 · recall). From memory: the four characteristic equations, the constraint on the RS pair, and what becomes of that constraint in the JK refinement.", steps: [
    "Take the skeleton first. The SR pair obeys $Q(t+1) = S + R'Q$, and the law holds on all 6/6 legal rows. Legal because exactly 2 of the 8 input combinations carry $S = R = 1$ — the indeterminate pair the equation does not describe.",
    "So, state the refinement: gate the skeleton by the present state. Wire $S = JQ'$ and $R = KQ$. Now $S = R = 1$ would need $Q$ and $Q'$ high at once — impossible. The illegal pair is structurally removed, all 8/8 rows become legal, and the law reads $Q(t+1) = JQ' + K'Q$.",
    "Now the two clean bodies. The D flip-flop is the pure delay $Q(t+1) = D$, verified on 4/4 $(Q, D)$ rows and independent of the present state. The T flip-flop is the pure toggle $Q(t+1) = T \\oplus Q$, also on 4/4 rows.",
    "Check the family resemblance. The T law is the JK law with $J = K = T$ folded into a single XOR. The D law is the JK law with $J = D$, $K = D'$ — the conversions of rung L2, glimpsed early as a bloodline.",
    "Hence the family tree in one breath: SR the skeleton, JK the skeleton refined, D the delay, T the toggle. Four laws, one bloodline, each one engine-checked row by row.",
  ], answer: "$Q(t+1) = S + R'Q$ with $SR = 0$ (6/6 legal rows), $Q(t+1) = JQ' + K'Q$ (8/8 rows), $Q(t+1) = D$ (4/4 rows), $Q(t+1) = T \\oplus Q$ (4/4 rows)." },
  { kind: 'example', title: "Self-test Q2 (L1 · recall). For each transition of one flip-flop — $0 \\to 0$, $0 \\to 1$, $1 \\to 0$, $1 \\to 1$ — write the inputs each type demands, and say where the X’s come from.", steps: [
    "Take the flip up, $0 \\to 1$. The SR pair must set: $S = 1$, $R = 0$. The JK pair sets with a free clear: $J = 1$, $K = X$. The D input must carry the whole answer: $D = 1$. And the T input must toggle: $T = 1$.",
    "So, the flip down, $1 \\to 0$: $S = 0$, $R = 1$; $J = X$, $K = 1$; $D = 0$; and again $T = 1$. The toggle demand is the same whether the bit rises or falls.",
    "Now the holds: $0 \\to 0$ gives $S = 0$, $R = X$, $J = 0$, $K = X$, $D = 0$, $T = 0$. And $1 \\to 1$ gives $S = X$, $R = 0$, $J = X$, $K = 0$, $D = 1$, $T = 0$.",
    "Check the pattern in the X’s. Each X sits exactly where the input could not change the outcome — a hold never listens to the input that would drive it the other way. That is why a JK excitation row always carries one forced input and one X. The engine confirmed that census over all 18 (state, bit) pairs of the Gray counter.",
    "Hence the excitation card is the characteristic table read backwards — the twin that analysis and design share. It is the fuel for every map in the design pipeline.",
  ], answer: "The full card is tabulated just below: four transitions, one column pair per type, X exactly where the input is free." },
  { kind: 'table', caption: 'The excitation card — what each flip-flop type demands to force each transition (the characteristic tables read backwards)', head: ['Transition $Q \\to Q(t+1)$', '$S$ $R$', '$J$ $K$', '$D$', '$T$'], rows: [
    ['$0 \\to 0$', '0 X', '0 X', '0', '0'],
    ['$0 \\to 1$', '1 0', '1 X', '1', '1'],
    ['$1 \\to 0$', '0 1', 'X 1', '0', '1'],
    ['$1 \\to 1$', 'X 0', 'X 0', '1', '0'],
  ] },
  { kind: 'example', title: "Self-test Q3 (L1 · recall). State the assignment-census formula, evaluate it for 4 states in 2 flip-flops, 5 states in 3, 6 in 3 and 7 in 3, and name the two symmetries the formula divides out.", steps: [
    "Take the formula: $\\frac{N!}{(N-S)!\\,2^m\\,m!}$. Here $m$ flip-flops offer $N = 2^m$ codes, and $S$ states must be seated.",
    "So, 4 states in 2 flip-flops: $N = 2^2 = 4$, and $\\frac{4!}{0!\\,2^2\\,2!} = \\frac{24}{8} = 3$ distinct assignments.",
    "Now, 5 states in 3 flip-flops: $N = 2^3 = 8$, and $\\frac{8!}{3!\\,2^3\\,3!} = \\frac{40320}{288} = 140$ — the classic census number.",
    "Check the last two rungs of the ladder: 6 states in 3 flip-flops gives $\\frac{8!}{2!\\,2^3\\,3!} = \\frac{40320}{96} = 420$, and 7 states in 3 gives $\\frac{8!}{1!\\,2^3\\,3!} = \\frac{40320}{48} = 840$.",
    "Hence the two divisions. $m!$ quotients out permuting the flip-flops — which physical chip gets called $A$. $2^m$ quotients out complementing — reading the $\\bar{Q}$ pin instead of the $Q$ pin on any subset. Both relabellings leave every gate, wire and literal untouched, so neither is a new assignment.",
  ], answer: "3, 140, 420, 840. Exhaustive pricing dies almost immediately — which is why assignment is a genuine optimisation problem, not bookkeeping." },
  { kind: 'example', title: "Self-test Q4 (L1 · recall). A 4-bit binary up-counter is built from T flip-flops. Write all four T inputs from memory and state the law that generates them.", steps: [
    "Take bit 0. It flips on every count pulse, so $T_{A0} = 1$ — the toggle input is simply tied high.",
    "So, bit 1: it flips only when bit 0 is about to roll over from 1 to 0, so $T_{A1} = A_0$.",
    "Now, bit 2: it flips only when both lower bits are 1, so $T_{A2} = A_1A_0$. And bit 3 likewise: $T_{A3} = A_2A_1A_0$.",
    "Check the general law: bit $k$ toggles if and only if every lower bit is 1 — $T_{Ak} = A_{k-1} \\cdots A_1A_0$ — verified by the engine on all 16/16 transitions of the 4-bit count.",
    "Hence the shape: each T input is the AND of all lower outputs — the binary carry chain reborn as wiring. Chapter 7 will show this exact chain rippling through a register of flip-flops. And the package census of 5.5 already tells you how many AND gates to order.",
  ], answer: "$T_{A0} = 1$, $T_{A1} = A_0$, $T_{A2} = A_1A_0$, $T_{A3} = A_2A_1A_0$ — bit $k$ toggles iff all lower bits are 1 (16/16 transitions)." },
  { kind: 'para', text: "**Rung L2 — combine.** Recall gives you fixed points; combination welds two of them into one working move. The unit’s combinable pairs concentrate in two places. The conversion census — all eight routes among SR, D, JK and T — collapses into one idea once you see the two families of answer. And the pricing table’s 15/10/13 spread collapses into one lesson: the coding IS the logic. Both collapses are what this rung tests. Not whether you can recite eight wirings, but whether you could regenerate any one of them in thirty seconds at a bench. And whether you can say in one sentence why the same machine cost 15 literals under one coding and 10 under another. One idea, owned, beats eight wirings memorized." },
  { kind: 'figure', caption: "The conversion-census wheel: SR, D, JK and T as four nodes, with the eight engine-verified routes as directed edges — six rim arcs between neighbours and the two crossed spokes for the long routes SR → JK and D → T — every edge labelled with its wiring law.", svg: dld6RConversionWheelSvg() },
  { kind: 'para', text: "Read the wheel by families, not by routes. When the body you own is an SR or JK skeleton, you gate its inputs using the present state. The SR → JK route wires $S = JQ'$, $R = KQ$ — the refinement law itself, run as a conversion. The SR → T route gates by the opposite half: $S = TQ'$, $R = TQ$. The SR → D and JK → D routes drive the skeleton with a complementary pair: $S = D$, $R = D'$ and $J = D$, $K = D'$. And JK → T is the free one: $J = K = T$. When the body you own is a D or T — a body that must look one move ahead — you feed it the XOR. D → T wires $D = T \\oplus Q$. D → JK wires $D = JQ' + K'Q$. T → JK wires $T = JQ' + KQ$, toggling exactly when the target would change. Two families, eight routes, zero mystery — and the wheel is the whole census on one face." },
  { kind: 'example', title: "Self-test Q5 (L2 · combine). Derive, without notes, the SR → JK and the JK → D routes, and name the family each belongs to.", steps: [
    "Take the skeleton’s law $Q(t+1) = S + R'Q$ and demand the JK law $JQ' + K'Q$ for every $(J, K, Q)$ combination.",
    "So, split the target by present state. When $Q = 0$, the JK law reduces to $J$, so the set term must be $JQ'$ — inert whenever $Q = 1$. When $Q = 1$, it reduces to $K'$, so the hold term must be $K'Q$ — inert whenever $Q = 0$.",
    "Now match terms: $S = JQ'$ supplies exactly the set term, and $R = KQ$ makes $R'Q = K'Q$ exactly. Hence the route: $S = JQ'$, $R = KQ$, engine-verified on 8/8 rows.",
    "Check the forbidden pair. $S = R = 1$ would require $JQ' = KQ = 1$ simultaneously — impossible, since $Q$ and $Q'$ cannot both be 1. The illegal pair cannot be asked for, which is the JK refinement law read as a wiring.",
    "Hence the second route in the same spirit: JK → D wants $Q(t+1) = D$, and the complementary pair $J = D$, $K = D'$ delivers $DQ' + DQ = D$ on 4/4 rows. Family: gate by $Q$ — or drive with the complement — so the skeleton is never asked to set and clear at once.",
  ], answer: "SR → JK: $S = JQ'$, $R = KQ$ (8/8 rows). JK → D: $J = D$, $K = D'$ (4/4 rows)." },
  { kind: 'example', title: "Self-test Q6 (L2 · combine). Derive the D → T and T → JK routes, and explain why both wirings must “look one move ahead”.", steps: [
    "Take the D body. Its law is the pure delay $Q(t+1) = D$. But the target must obey the toggle law $Q(t+1) = T \\oplus Q$.",
    "So, solve for the wiring: choose $D = T \\oplus Q$. Then $Q(t+1) = T \\oplus Q$ on 4/4 rows. The D input must hold the future — when $T = 1$ it must already carry the opposite of the present state, one move ahead of the flip it is about to cause.",
    "Now the reverse direction. The T body obeys $Q(t+1) = T \\oplus Q$, but the target must obey the JK law $JQ' + K'Q$. A toggle fires exactly on a change of state. And the JK law changes state in exactly two cases: set from 0 ($JQ'$), or reset from 1 ($KQ$).",
    "Check the wiring: $T = JQ' + KQ$ makes $Q(t+1) = (JQ' + KQ) \\oplus Q$, which reproduces the JK law on all 8/8 rows. Sanity-check the corners: $J = K = 1$ gives $T = Q' + Q = 1$, the pure toggle. $J = K = 0$ gives $T = 0$, the pure hold.",
    "Hence the family name: feed the XOR. The owned body computes the target’s next state — or its change — through the present state. The same bloodline ran through 6.2’s checkerboard machine, $A(t+1) = x \\oplus A$, and returns in 6.4’s Gray cycle.",
  ], answer: "D → T: $D = T \\oplus Q$ (4/4 rows). T → JK: $T = JQ' + KQ$ (8/8 rows)." },
  { kind: 'example', title: "Self-test Q7 (L2 · combine). The reduced four-state machine $\\{p_0, p_1, p_3, p_5\\}$ of lesson 6.3 was built in D flip-flops and priced under every distinct assignment; the bills came to 15, 10 and 13 literals. Which assignment wins, what single accident produced the win, and what is the general lesson?", steps: [
    "Take the three bills in order. Assignment 1 ($p_0 = 00$, $p_1 = 01$, $p_3 = 10$, $p_5 = 11$): $D_A = A'B + AB' + Ax$ at 6 literals, $D_B = B' + Ax$ at 3, and $z = AB'x + ABx'$ at 6 — a total of 15.",
    "So, the winner: assignment 2 swaps the two senior states to $p_3 = 11$, $p_5 = 10$. Now the $D_B$ map collapses to the single literal $A'$, $D_A$ drops to $B + Ax$ at 3, and with $z$ unchanged at 6 the total is 10.",
    "Now the third orbit for contrast: assignment 3 ($p_1 = 11$, $p_3 = 01$) bills $D_A = A' + B'x$ at 3, $D_B = A'B' + AB$ at 4, $z$ at 6 — a total of 13. Same machine, same behaviour, three different price tags.",
    "Check the accident behind the win. The coding placed every map cell that demands $B(t+1) = 1$ on codes sharing the code-half $A = 0$, so the whole requirement folded into one literal: $A'$. No gate could do that. Only the adjacency of cells on the map could — and adjacency is decided by the coding alone.",
    "Hence the lesson: the coding IS the logic. Assignment is not bookkeeping after the design — it is part of the design, and the 10-versus-15 spread is a third of the logic saved on coding alone. And because 4 states in 2 flip-flops admit exactly 3 distinct assignments, the price of 10 is not the best we found. It is the best there is.",
  ], answer: "Assignment 2 wins at 10 literals against 13 and 15; the coding folded $D_B$’s whole requirement onto one code-half, giving $D_B = A'$ in a single literal." },
  { kind: 'example', title: "Self-test Q8 (L2 · combine). The double-1 detector is wired $D_A = xB$, $D_B = x$, $y = xB$. Rebuild its complete state table, name the unreachable state, and state the behavioural law.", steps: [
    "Take the mechanics one line at a time: $A(t+1) = xB$, $B(t+1) = x$, and the Mealy output $y = xB$. The same product that drives $D_A$ also IS the output — one gate with two jobs.",
    "So, the $x = 0$ half of the table writes itself. $A(t+1) = 0$ and $B(t+1) = 0$ from every present state — four rows, next state $00$, output $0$. A single 0 resets everything.",
    "Now, the $x = 1$ half. From $00$: $D_A = 0$, $D_B = 1$, so next state $01$ with $y = 0$. From $01$: $D_A = D_B = 1$, so next state $11$ with $y = 1$. From $10$: $D_A = 0$, $D_B = 1$, so next state $01$ with $y = 0$. And from $11$: next state $11$ again, with $y = 1$.",
    "Check reachability from reset. $00$ reaches $01$ and $11$, and no row anywhere points into $10$. The reachable set is $\\{00, 01, 11\\}$ — so state $10$ is a synthesis don’t-care, the X-craft of 3.4 returning inside analysis.",
    "Hence the law, engine-checked on all 16 length-4 input sequences: $y = 1$ exactly when the current run of consecutive 1s has length at least 2. In 2.3’s minterm language: $A(t+1) = xB = \\Sigma m(3,7)$ over $(A, B, x)$, and $B(t+1) = x = \\Sigma m(1,3,5,7)$ — a one-literal next-state function. And $y = \\Sigma m(3,7)$, the very same cells as $D_A$.",
  ], answer: "Eight rows: $x = 0$ sends every state to $00$ with $y = 0$; $x = 1$ sends $00 \\to 01/0$, $01 \\to 11/1$, $10 \\to 01/0$, $11 \\to 11/1$; state $10$ is unreachable; the run-of-1s law holds on 16/16 test inputs." },
  { kind: 'para', text: "**Rung L3 — synthesize.** Synthesis is the unit’s summit: a paragraph of English in, a logic diagram out. This is the rung where you build something real. Chapter 4.1 taught the six-step combinational procedure. Chapter 6 grew it into the sequential pipeline — word specification, state diagram, state table, then reduction and assignment (6.3), the excitation table, the maps (3.1 and 3.2’s reading craft), the equations, the diagram — closed by the audit that 6.2’s analysis performs on the machine the design just built. The two questions below each run that whole pipeline on one flagship. Neither can be passed by recall. Each ends at a diagram that must work — and a diagram that works is one whose unused states you have audited." },
  { kind: 'example', title: "Self-test Q9 (L3 · synthesize). Word specification to logic diagram, end to end: “One input line x, one output y; y must be 1 during a pulse exactly when that pulse carries the second or a later 1 of a run of consecutive 1s; any 0 resets the run. Build it as a synchronous Mealy circuit in D flip-flops.”", steps: [
    "Take the specification and ask what the machine must remember: nothing useful seen (call it $S_0$), exactly one 1 just seen ($S_1$), two or more 1s seen ($S_2$). Three states, so two D flip-flops suffice — $2^2 = 4$ codes for 3 states, codes to spare.",
    "So, draw the transitions straight from the words. On a 1, $S_0 \\to S_1$ with output 0 (the first 1 is not the second). On a 1, $S_1 \\to S_2$ with output 1 (this pulse completes a pair). On a 1, $S_2 \\to S_2$ with output 1 (once detected, always detected). On a 0, every state returns to $S_0$ with output 0.",
    "Now assign the natural codes $S_0 = 00$, $S_1 = 01$, $S_2 = 11$, leaving code $10$ unused, and read the requirements off the table. $B$ must go to 1 exactly when $x = 1$ — all three 1-transitions agree — so $D_B = x$. $A$ must go to 1 exactly when $x = 1$ and the machine is already armed: states $01$ and $11$, that is $B = 1$, so $D_A = xB$. And the output must fire on precisely that condition: $y = xB$.",
    "Check the landing in 2.3’s language: $D_A = xB$ reads as $\\Sigma m(3,7)$ over $(A, B, x)$ and $D_B = x$ as $\\Sigma m(1,3,5,7)$ — both minimal. The unused code $10$ costs nothing, because it is unreachable from reset — exactly as in 6.2.",
    "Hence the diagram: two D flip-flops on one clock, one 2-input AND gate computing $xB$ wired to both $D_A$ and $y$, and one wire from $x$ to $D_B$ — one gate, two jobs. The honest Moore re-encoding (three states $S_0, S_1, S_2$ with the output read as $AB$ on $S_2$) fires the same pattern one clock later.",
    "Now verify as 6.2 taught. The witness input $0,1,1,0,1,1,1$ from reset walks the states $00, 00, 01, 11, 00, 01, 11, 11$ and emits $0,0,1,0,0,1,1$ — firing exactly on the second and later pulses of each run. Specification, table, equations and diagram all say the same thing.",
  ], answer: "$D_A = xB$, $D_B = x$, $y = xB$ — two D flip-flops, one AND gate, one wire; verified on the witness trace $0,1,1,0,1,1,1 \\to 0,0,1,0,0,1,1$." },
  { kind: 'example', title: "Self-test Q10 (L3 · synthesize). Word specification to logic diagram, end to end: “A synchronous counter walks the reflected-Gray code cycle 000 → 001 → 011 → 111 → 110 → 100 → 000, one step per count pulse, in JK flip-flops; from any state outside the cycle the machine must re-enter the cycle within one pulse.”", steps: [
    "Take the state count first: six states, so $m = \\lceil \\log_2 6 \\rceil = 3$ JK flip-flops (the mod-N census: 5 → 3, 6 → 3, 9 → 4, 16 → 4). That leaves exactly two unused codes, $010$ and $101$, which enter the maps as synthesis don’t-cares — 3.4’s craft, one chapter later.",
    "So, build the excitation table on the cycle’s six transitions — 18 (state, bit) pairs, each demanding one forced input and gifting one X by the JK law. Then add the two unused codes as full-X rows and read the six maps.",
    "Now the readings: $J_2 = Q_1Q_0$, $K_2 = Q_1'Q_0'$, $J_1 = Q_0$, $K_1 = Q_1Q_0'$, $J_0 = Q_2'$, $K_0 = Q_2Q_1$ — a bill of 10 literals ($2 + 2 + 1 + 2 + 1 + 2$), every input a raw flip-flop output or its complement. So the diagram needs zero external inverters: three JK flip-flops on one count rail, four 2-input AND gates, two wires.",
    "Check the cycle and the audit. The engine walked all six transitions — $000 \\to 001 \\to 011 \\to 111 \\to 110 \\to 100 \\to 000$, 6/6. And the specification’s demand gets paid here: unused state $010$ goes to $001$, and unused state $101$ goes to $111$ — each re-entering the cycle in one pulse. The lockout census confirms all 8 states step into the cycle within one pulse; no closed invalid loop anywhere. A careless cover that resolved $010 \\to 101 \\to 010$ would have trapped the machine forever. Spending a don’t-care is a design decision, and the audit is where it is audited.",
    "Hence the honest price comparison: the same cycle in D flip-flops bills 13 literals ($D_2 = Q_2Q_1 + Q_2Q_0 + Q_1Q_0$, $D_1 = Q_0$, $D_0 = Q_1'Q_0 + Q_2'Q_1 + Q_2'Q_0'$). The JK excitation don’t-cares earn a three-literal win — and that comparison, not either bare number, is the answer a bench engineer gives.",
  ], answer: "$J_2 = Q_1Q_0$, $K_2 = Q_1'Q_0'$, $J_1 = Q_0$, $K_1 = Q_1Q_0'$, $J_0 = Q_2'$, $K_0 = Q_2Q_1$ — 10 literals, zero external inverters, self-correcting from both unused states in one pulse." },
  { kind: 'para', text: "Now convert the paper into a verdict. Count recall out of four (Q1–Q4), combine out of four (Q5–Q8), synthesize out of two (Q9–Q10). The pattern of the misses matters more than the total. A missed recall rung undermines everything above it, because you cannot combine what you cannot reproduce. A missed combine rung points straight at the two families and the pricing paragraph of this review. A missed synthesis rung points at the pipeline itself, and the doorstep to chapter 7 will feel exactly that much steeper. Whatever the verdict, one property of it is certain: a score, unlike an ability, decays within a week unless you schedule its upkeep. That is the whole subject of the next section. This is not pessimism; it is scheduling." },
  { kind: 'heading', text: 'The spaced-repetition schedule' },
  { kind: 'para', text: "Honesty first: you will not keep this whole unit at full strength, and you should not want to. Memory research is blunt about unaided recall. It decays on the scale of days, and the only reliable maintenance is retrieval at increasing intervals: once tomorrow, once at three days, once at a week. Spacing works because each retrieval costs a little effort — and effort spent at the moment of near-forgetting buys the most retention. What the research does not decide for you is what to keep at full strength. That is an engineering judgement, and this unit happens to split its cargo into two sharply different kinds." },
  { kind: 'para', text: "The two forgettables are the 8-route conversion census and the 15/10/13 pricing table. They are dense, numeric and — the honest part — look-up-able. A working engineer who needs the SR → JK wiring does not recite it from a card. She re-derives it in thirty seconds from the two families (gate by $Q$, or feed the XOR), or she opens a reference. So drill them lightly, by re-derivation rather than recitation. Tomorrow: re-derive two routes and one pricing row from the family idea alone. At three days: the same again, with two different routes. At a week: two routes chosen at random, plus the reason 10 beats 15 and 13. Three light passes, a few minutes each. Then the census stops being a list that can be forgotten and becomes a skill that regenerates itself on demand." },
  { kind: 'para', text: "The two keepers are the double-1 detector table and the reflected-Gray cycle, and they earn different treatment: quiz yourself cold on them in a week. No drill before. One honest attempt. Everything written from memory. For the detector: the eight rows from three input functions, the unreachable state, the run-of-1s law. For the cycle: the six JK equations, the 10-literal bill with zero inverters, and both one-pulse corrections $010 \\to 001$ and $101 \\to 111$. Keepers are few, so the cold quiz stays short. Short, because honesty works best when it is quick. If it fails, the item demotes itself to a forgettable for one more round — drill it tomorrow and at three days, then face the week cold again." },
  { kind: 'callout', tone: 'insight', title: 'The honest reason for the split', text: "The census and the pricing are reference craft — dense, factual, legitimately look-up-able in professional life. No career has ever turned on reciting eight wirings, because one idea regenerates all eight. The detector and the cycle are structural thinking — the moves that took a paragraph of English to a working machine: choosing states, exploiting an unreachable code, spending don’t-cares and then auditing the spending. Reference craft regenerates from one idea. Structural thinking does not regenerate; it must be owned — and that ownership is this unit’s real gain. Review accordingly: drill the craft lightly, keep the thinking cold, and spend your minutes where the payoff lives. In five-year-old words: one is a recipe card you may look up again; the other is riding a bike — nobody can look that up for you." },
  { kind: 'table', caption: "The unit’s upkeep card — two forgettables drilled by re-derivation, two keepers quizzed cold", head: ['Memory item', 'Kind', 'Tomorrow', 'Day 3', 'Day 7'], rows: [
    ['The 8-route conversion census', 'reference craft', 're-derive two routes', 're-derive two more routes', 'two random routes, cold'],
    ['The 15/10/13 pricing table', 'reference craft', 're-derive one pricing row', 're-derive another row', 'one row, plus why 10 wins'],
    ['The double-1 detector table', 'structural thinking', '—', '—', 'cold quiz: 8 rows + run law'],
    ['The reflected-Gray cycle', 'structural thinking', '—', '—', 'cold quiz: 6 equations + both corrections'],
  ] },
  { kind: 'para', text: "With the paper marked and the upkeep scheduled, this review has done its work. What remains of the lesson is the doorstep itself. Chapter 7 scales the flip-flop into the register family — shift registers, ripple and synchronous counters, the memory unit — and hands the machine onward to Computer Organization and Architecture at register-transfer level. Circuits that remember are now yours, one flip-flop at a time. The next question is what to build with a bank of them." },
]

// ==================== seat 6R — part-dld6R-c.ts ====================

// seat 6.R part C (sections 5-6): the doorstep; the close.

export function dld6RPipelineSvg(): string {
  const steps: Array<[string, string]> = [
    ['1 · Specification', 'the word statement of the machine'],
    ['2 · State diagram', 'states and labelled transitions'],
    ['3 · State table', 'present · next · output rows'],
    ['4 · Excitation table', 'the characteristic table, read backwards'],
    ['5 · K-maps', 'unused states enter as X'],
    ['6 · Logic diagram', 'draw gates and flip-flops'],
  ]
  const bx = 50
  const bw = 250
  const bh = 54
  const gap = 38
  let body = ''
  steps.forEach((step, i) => {
    const y = 44 + i * (bh + gap)
    body += `  <rect x="${bx}" y="${y}" width="${bw}" height="${bh}" rx="8" fill="#2563eb" fill-opacity="0.1" stroke="#2563eb" stroke-width="1.5"/>\n`
    body += `  <text x="${bx + bw / 2}" y="${y + 21}" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-opacity="0.9">${step[0]}</text>\n`
    body += `  <text x="${bx + bw / 2}" y="${y + 40}" text-anchor="middle" font-size="11" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-opacity="0.9">${step[1]}</text>\n`
    if (i < steps.length - 1) {
      body += `  <line x1="175" y1="${y + bh + 4}" x2="175" y2="${y + bh + gap - 6}" stroke="#1e293b" stroke-width="1.5" marker-end="url(#dld6rpa)"/>\n`
    }
  })
  return `<svg viewBox="0 0 580 622" role="img" aria-label="Flow diagram of the counter-design pipeline: specification, state diagram, state table, excitation table, K-maps, logic diagram, then an audit arrow from the drawn circuit to the unused-state analysis, with a dashed return to the maps if a closed invalid loop is found." font-family="ui-sans-serif, system-ui, sans-serif" xmlns="http://www.w3.org/2000/svg">
<defs>
  <marker id="dld6rpa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#1e293b"/></marker>
  <marker id="dld6rpb" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#d97706"/></marker>
</defs>
  <text x="290" y="20" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">The design pipeline — the 6.4 procedure with its audit loop</text>
${body}  <line x1="300" y1="511" x2="366" y2="511" stroke="#1e293b" stroke-width="1.5" marker-end="url(#dld6rpa)"/>
  <text x="333" y="503" text-anchor="middle" font-size="11" fill="#64748b">audit</text>
  <rect x="370" y="476" width="180" height="70" rx="8" fill="#d97706" fill-opacity="0.1" stroke="#d97706" stroke-width="1.5"/>
  <text x="460" y="502" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-opacity="0.9">Analyze unused states</text>
  <text x="460" y="522" text-anchor="middle" font-size="11" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-opacity="0.9">hunt closed invalid loops</text>
  <path d="M 460 476 L 460 439 L 306 439" fill="none" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#dld6rpb)"/>
  <text x="383" y="428" text-anchor="middle" font-size="11" fill="#d97706">if lockout — re-cover</text>
  <text x="460" y="586" text-anchor="middle" font-size="12" font-weight="600" fill="#059669">010→001 · 101→111</text>
  <text x="460" y="604" text-anchor="middle" font-size="11" fill="#64748b">both re-enter in one pulse</text>
</svg>`
}

export function dld6RScheduleSvg(): string {
  const colX = (d: number): number => 249 + (d - 1) * 57
  const tracks: Array<{ label: string; y: number; days: number[]; color: string }> = [
    { label: '8-route conversion census', y: 118, days: [1, 3, 7], color: '#d97706' },
    { label: 'pricing table (15/10/13)', y: 146, days: [1, 3, 7], color: '#d97706' },
    { label: 'double-1 detector table', y: 206, days: [7], color: '#059669' },
    { label: 'reflected-Gray cycle', y: 234, days: [7], color: '#059669' },
  ]
  let grid = ''
  for (let d = 1; d <= 7; d++) {
    grid += `  <line x1="${colX(d)}" y1="106" x2="${colX(d)}" y2="246" stroke="#64748b" stroke-width="1" stroke-opacity="0.25"/>\n`
    grid += `  <text x="${colX(d)}" y="100" text-anchor="middle" font-size="12" fill="#1e293b">day ${d}</text>\n`
  }
  let lanes = ''
  tracks.forEach((t) => {
    lanes += `  <line x1="${colX(1)}" y1="${t.y}" x2="${colX(7)}" y2="${t.y}" stroke="#64748b" stroke-width="1.2" stroke-opacity="0.5"/>\n`
    lanes += `  <text x="192" y="${t.y + 4}" text-anchor="end" font-size="12" fill="#1e293b">${t.label}</text>\n`
    t.days.forEach((d) => {
      lanes += `  <circle cx="${colX(d)}" cy="${t.y}" r="7" fill="${t.color}" fill-opacity="0.18" stroke="${t.color}" stroke-width="1.8"/>\n`
    })
  })
  return `<svg viewBox="0 0 640 310" role="img" aria-label="Retention schedule card over seven days: the conversion census and the pricing table are drilled on days one, three and seven; the double-1 detector table and the reflected-Gray cycle get one cold test on day seven." font-family="ui-sans-serif, system-ui, sans-serif" xmlns="http://www.w3.org/2000/svg">
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">The week after Unit 6 — the retention schedule card</text>
  <text x="320" y="40" text-anchor="middle" font-size="11" fill="#64748b">forgettables drilled on days 1 · 3 · 7 — keepers tested cold once on day 7</text>
  <rect x="12" y="56" width="616" height="196" rx="10" fill="none" stroke="#64748b" stroke-width="1" stroke-opacity="0.35"/>
  <text x="220" y="78" text-anchor="start" font-size="12" font-weight="600" fill="#d97706">forgettables — drill on days 1 · 3 · 7</text>
${grid}  <text x="220" y="182" text-anchor="start" font-size="12" font-weight="600" fill="#059669">keepers — one cold test on day 7</text>
${lanes}  <circle cx="206" cy="268" r="5" fill="#d97706" fill-opacity="0.18" stroke="#d97706" stroke-width="1.8"/>
  <text x="218" y="272" text-anchor="start" font-size="11" fill="#1e293b">drill — re-derive two routes and one pricing row, from scratch</text>
  <circle cx="206" cy="288" r="5" fill="#059669" fill-opacity="0.18" stroke="#059669" stroke-width="1.8"/>
  <text x="218" y="292" text-anchor="start" font-size="11" fill="#1e293b">cold test — quiz yourself from memory once, at the week mark</text>
</svg>`
}

export const blocks6Rc: Block[] = [
  { kind: 'heading', text: "The doorstep: what you now own, and where it goes" },
  {
    kind: 'para',
    text: "When Unit 6 opened, every machine in this book was a snapshot. A combinational circuit — a stack of minterms from 2.3, a map reading from 3.1, a full adder from 4.2, the ROM and PLA of 5.4 — computed a truth about the inputs now present, and forgot it the moment they changed. Unit 6 gave those machines a past. That past is what makes a machine able to count. The cross-coupled latch's fixed point, disciplined by a clock, became the flip-flop. Four characteristic equations became its working alphabet: $Q(t+1) = S + R'Q$ on the 6/6 legal rows, $Q(t+1) = JQ' + K'Q$ on all 8/8, and $Q(t+1) = D$ and $Q(t+1) = T \\oplus Q$ on 4/4 each. And the 8-route conversion census made the four alphabets interchangeable. The race-around witness and its two cures settled when the outputs may be believed. Analysis, reduction, assignment, and counter design settled how to build with what may be believed.",
  },
  {
    kind: 'para',
    text: "Chapter 7 does not introduce a new atom; it scales the one you own. A shift register is a row of D flip-flops sharing one clock, each $Q$ feeding the next $D$. The D law $Q(t+1) = D$ is the entire wiring argument, repeated $n$ times over. A counter is the T law $TA_k = A_{k-1}\\cdots A_0$ given hardware form — in two wirings with one honest trade. The ripple wiring clocks bit $k$ from bit $k-1$'s edge, so the toggle condition holds by construction. But the delay accumulates down the chain: the asynchronous grandchild of the race-around lesson. The synchronous wiring drives every clock from one line and buys the products explicitly. The canonical set $TA_0 = 1$, $TA_1 = A_0$, $TA_2 = A_1A_0$, $TA_3 = A_2A_1A_0$, verified on 16/16 transitions, is precisely the gate bill the synchronous design pays for simultaneity. And the memory unit — the register family drawn to its conclusion — is a bank of flip-flops behind an address decoder: 1.6's storage-register idea and Chapter 5's decoder craft meeting on one chip. None of this is new knowledge. It is your knowledge, wired $n$ deep.",
  },
  {
    kind: 'para',
    text: "The handoff upward has two addresses. Computer Organization and Architecture will re-see this machine at register-transfer level — registers as named state, operations as guarded transfers. What Unit 6 called a state equation arrives there in working clothes: $A(t+1) = xB$ reads as load A with the AND of x and B on the next clock, and $y = xB$ is a combinational function of register contents. The controller/datapath split you will meet there is the Mealy/Moore distinction scaled up. Its synchronization discipline is the one-clock-later honesty of the Moore re-encode — $0,0,0,1,0,0,1$ against the Mealy's $0,0,1,0,0,1,1$ — generalized into a rule about when a transfer may be observed. Theory of Computation, later still, asks the question no circuit in this book can answer: what can no such machine do at all? Every machine we built has a fixed state budget — $k$ flip-flops buy at most $2^k$ states. And the detector family already shows the strain: the run-of-1s job needed 3 Moore states, because a run of length at least 2 must be counted to 2. A detector for runs of length at least $n$ needs $n$ states. No fixed budget matches an unbounded count. That pigeonhole seed is where Theory of Computation will grow the pumping argument. What you carry across the doorstep is not the answer. It is that you now own enough machine to ask the question precisely.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: "The honest position statement",
    text: "The claim is not that you have memorized Chapter 6. The claim is narrower and checkable. Before this unit you could not do the things below. Now, with a blank page and a clock, you can. Anything on the list that wobbles is not a verdict on you. It is a pointer into the week's schedule at the close of this lesson.",
  },
  {
    kind: 'list',
    items: [
      "Take a word specification to a working logic diagram end-to-end — specification, state diagram, state table, excitation table, maps, gates — with the audit loop closed. The reflected-Gray counter self-corrects from both unused states, $010 \\to 001$ and $101 \\to 111$, in one pulse each.",
      "Analyze a clocked circuit backwards to its state equations, table, and diagram. The double-1 detector $D_A = xB$, $D_B = x$, $y = xB$ holds on 8/8 rows, with $y$ firing exactly on the second and later pulses of every run of 1s.",
      "Convert any flip-flop type into any other — the 8-route census. Every route is one of two moves: gate the SR skeleton by $Q$, or feed the XOR into D.",
      "Reduce a state table by equivalence until the partition is stable — the $6 \\to 4$ reduction that actually returns a flip-flop, 3 → 2. Then price the assignments before drawing: 15/10/13, because the coding IS logic.",
      "Choose the honest flip-flop for the job and state its price. On the same six-state cycle, the JK don't-cares buy a 10-literal set with zero external inverters, while the D route matches the behavior at 13 literals.",
      "Read one don't-care as three jobs — the map entries of 3.4, the unused codes of 6.3, the unused states of 6.4. The same X: first a convenience, then a coding choice, then a lockout decision.",
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: "The GATE radar",
    text: "Flip-flop conversions, state reduction and assignment, and synchronous counter design are repeat marks in the GATE exam's Digital Logic section — this unit's census results live on that radar. Note the honest split. The conversion census and the pricing table are exactly the two reference facts scheduled for drilling below. The detector and the Gray cycle are the two structures scheduled for keeping. The examination tests both kinds of knowing, and so does this lesson's close.",
  },
  { kind: 'heading', text: "The close: the self-test key and the week ahead" },
  {
    kind: 'para',
    text: "If you worked the self-test ladder cold, score it here — one pinned answer per rung: five rungs of recall, three of combination, two of synthesis. The key is not a grade. It is a map of what to re-read. A missed rung is a pointer: it names the seat to re-read and the drill to schedule. That is exactly what the card below is for. And the ladder was built honestly. Every answer is one of the unit's engine-verified pins, so a wrong answer never means opinion differs. It means: re-derive this one.",
  },
  {
    kind: 'table',
    caption: "The Unit 6 self-test key — ten rungs, one pinned answer each.",
    head: ["Rung", "The pinned answer"],
    rows: [
      ["L1 · RS law", "$Q(t+1) = S + R'Q$, honest on the 6/6 rows with $SR = 0$; exactly 2 of the 8 rows have $S = R = 1$ and stay indeterminate"],
      ["L1 · JK law", "$Q(t+1) = JQ' + K'Q$ on 8/8 rows — the refinement gates $S = JQ'$, $R = KQ$ inside the SR skeleton and removes the illegal pair"],
      ["L1 · D and T", "$Q(t+1) = D$ (never consulting the present state) and $Q(t+1) = T \\oplus Q$, each on 4/4 rows"],
      ["L1 · excitation rows", "read the characteristic table backwards: $0 \\to 1$ needs $J = 1$ with $K = X$; $1 \\to 0$ needs $K = 1$ with $J = X$; $0 \\to 0$ needs $J = 0$; $1 \\to 1$ needs $K = 0$"],
      ["L1 · orbit formula", "$\\frac{N!}{(N-S)!\\,2^m\\,m!}$ with $N = 2^m$ codes: 3 assignments for 4 states in 2 flip-flops, 140 for 5 in 3, 420 for 6, 840 for 7"],
      ["L2 · conversions as one idea", "two moves cover all 8/8 routes — gate by $Q$ ($S = TQ'$, $R = TQ$ makes T; $S = JQ'$, $R = KQ$ makes JK) or feed the XOR ($D = T \\oplus Q$ makes T; $D = JQ' + K'Q$ makes JK)"],
      ["L2 · pricing as one lesson", "the coding IS logic: swapping $p_3 = 11$, $p_5 = 10$ drops $D_B$ to the single literal $A'$ and wins at 10 literals against 15 and 13 — same machine, same behavior"],
      ["L2 · the Mealy/Moore shift", "the honest Moore re-encode (3 states, $y = AB$ on $S_2$) fires the same pattern one clock later: $0,0,0,1,0,0,1$ against the Mealy's $0,0,1,0,0,1,1$"],
      ["L3 · end-to-end design", "the 6.4 procedure with its audit loop: the T law $TA_k = A_{k-1}\\cdots A_0$ verified 16/16; the Gray flagship's six JK equations at 10 literals, zero external inverters, self-correcting $010 \\to 001$ and $101 \\to 111$ in one pulse each"],
      ["L3 · the reduction that pays", "partition refinement stabilizes at $\\{p_0\\}\\{p_1,p_2\\}\\{p_3,p_4\\}\\{p_5\\}$: $6 \\to 4$ states, 3 → 2 flip-flops — the flip-flop is actually saved, and all 256 length-8 input sequences agree"],
    ],
  },
  {
    kind: 'para',
    text: "Knowledge you do not schedule is knowledge you are planning to lose. And the unit's material splits honestly into two kinds — the split, not preference, sets the schedule. The 8-route conversion census and the 15/10/13 pricing table are reference craft: fixed results, look-up-able, re-derivable in minutes from two moves, and cheap to lose precisely because they are cheap to rebuild. They are the forgettables, and they are drilled. Re-derive two conversion routes and one pricing row at day 1, again at day 3, once more at day 7. The double-1 detector table and the reflected-Gray cycle are structural thinking. They carry the unit's real gains: a state equation is a register transfer, and a don't-care is a lockout decision. They are the keepers, and keepers are not drilled. They are tested cold, once, at day 7. The drill would contaminate the test — rehearsing a memory is not the same as having it. A cold test is honest; a warm drill only proves you warmed it.",
  },
  {
    kind: 'figure',
    caption: "The week's schedule card for Unit 6: the two forgettables — the 8-route conversion census and the 15/10/13 pricing table — drilled at the day-1, day-3 and day-7 marks; the two keepers — the double-1 detector table and the reflected-Gray cycle — cold-tested once, at day 7.",
    svg: dld6RScheduleSvg(),
  },
  {
    kind: 'para',
    text: "Five seats, one idea. A latch held a bit by argument. A clock disciplined the argument into a flip-flop. Equations turned the flip-flop into machines you can analyze backwards, reduce, re-code, re-price, and design forwards to the gate level — with the honesty to audit your own don't-cares for lockout before calling the drawing done. That is the machine Computer Organization and Architecture will drive at register-transfer level, and the machine Theory of Computation will test at its limit. The door to Chapter 7 stands open. On the other side, the register family is your flip-flop wired $n$ deep and waiting. Well walked — see you on the other side.",
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: "Which pairing of a Unit 6 seat with its engine-verified flagship is the correct one?",
        options: [
          "6.1 — the 15/10/13 assignment pricing table",
          "6.2 — the 16/16 binary T-counter law",
          "6.4 — the master-slave timeline",
          "6.R — the double-1 detector",
          "6.3 — the 6→4 state reduction that actually saves a flip-flop",
        ],
        answer: 4,
        explain: "The reduction is seat 6.3's verdict. Partition refinement stabilizes at the four classes $\\{p_0\\}\\{p_1,p_2\\}\\{p_3,p_4\\}\\{p_5\\}$, the 6-state table collapses to 4 states, and because 4 states fit in $2^2 = 4$ codes, the flip-flop count really drops from 3 to 2. The pricing table also belongs to 6.3, not 6.1 — that seat owns the latches, the four characteristic equations, and the race-around cures. The 16/16 T law belongs to 6.4, the counter-design seat — not 6.2. The master-slave timeline ($000 \\to 110 \\to 110 \\to 011 \\to 011$) is 6.1's race-around cure, not 6.4's. And the double-1 detector ($D_A = xB$, $D_B = x$, $y = xB$) is 6.2's analysis flagship. The review seat owns no flagship of its own — only the census of all five.",
      },
      {
        q: "Which characteristic equation belongs to the RS flip-flop, and on which rows is it honest?",
        options: [
          "$Q(t+1) = JQ' + K'Q$ — honest on all 8/8 rows",
          "$Q(t+1) = T \\oplus Q$ — honest on 4/4 rows",
          "$Q(t+1) = S + R'Q$ — honest on the 6/6 legal rows, with $SR = 0$",
          "$Q(t+1) = D$ — honest on 4/4 rows",
          "$Q(t+1) = R + S'Q$ — honest on the 6/6 legal rows",
        ],
        answer: 2,
        explain: "The RS skeleton is set-dominant. With $S = 1$, the $S$ term drives the bit to 1. With $R = 1$, the hold term $R'Q$ collapses and the bit clears. With $S = R = 0$, the bit holds. So $Q(t+1) = S + R'Q$, honest on the 6/6 legal rows, since exactly 2 of the 8 rows have $S = R = 1$ and are excluded as indeterminate. The first option is the JK refinement — the gating $S = JQ'$, $R = KQ$ is precisely what removes the illegal pair, which is why JK is honest on 8/8. $T \\oplus Q$ is the T law, and $D$ the D law, which never consults the present state. The last option swaps the roles of S and R: on the set row $S = 1$, $R = 0$ it would predict $Q(t+1) = 0 + 0 \\cdot Q = 0$ — a latch that clears when told to set.",
      },
      {
        q: "A circuit with 5 states is to be coded in 3 flip-flops. What does the orbit formula $\\frac{N!}{(N-S)!\\,2^m\\,m!}$ count for it, with $N = 2^m$ the number of available codes?",
        options: [
          "140",
          "3",
          "420",
          "840",
          "120",
        ],
        answer: 0,
        explain: "With $m = 3$ flip-flops there are $N = 2^3 = 8$ codes for $S = 5$ states, so $\\frac{8!}{(8-5)! \\cdot 2^3 \\cdot 3!} = \\frac{40320}{6 \\cdot 8 \\cdot 6} = 140$ distinct assignments — the classic count. The 3 is what the same formula gives for 4 states in 2 flip-flops ($\\frac{24}{4 \\cdot 2} = 3$). The 420 and the 840 are the 6-state and 7-state counts in 3 flip-flops. And 120 is $5!$ — the answer you get by forgetting that the 8 codes, not the 5 states, are what get assigned, and that the $2^m m!$ division removes the flip-flop relabelings.",
      },
      {
        q: "A 4-bit binary counter is built from T flip-flops. Which expression drives bit 2, the third bit, so that it toggles exactly when it should?",
        options: [
          "$TA_2 = 1$",
          "$TA_2 = A_1A_0$",
          "$TA_2 = A_0$",
          "$TA_2 = A_2A_1A_0$",
          "$TA_2 = Q_2'$",
        ],
        answer: 1,
        explain: "The 16/16 census says bit $k$ toggles exactly when every lower bit is 1 — the law $TA_k = A_{k-1}\\cdots A_0$ — so bit 2 waits for bits 1 and 0: $TA_2 = A_1A_0$. $TA_2 = 1$ is bit 0's law, which toggles on every pulse. $TA_2 = A_0$ is bit 1's law, which toggles every second pulse. $TA_2 = A_2A_1A_0$ is bit 3's law, which waits for all three lower bits. And $Q_2'$ is $J_0$ of the reflected-Gray machine — a different counter entirely, where the lowest pair is $J_0 = Q_2'$, $K_0 = Q_2Q_1$, not a T law at all.",
      },
      {
        q: "Chapter 7 picks up exactly where this unit ends. What does it do with the flip-flop you now own?",
        options: [
          "Retires it — larger combinational blocks make state-holding gates obsolete",
          "Proves it equivalent to a ROM, so memory chips replace it",
          "Hides it inside the ALU — arithmetic only, never memory",
          "Scales it into the register family — shift registers, ripple versus synchronous counters, the memory unit — and hands the machine to Computer Organization at register-transfer level",
          "Replaces it with a software timing loop on the host processor",
        ],
        answer: 3,
        explain: "Chapter 7's move is scale, not substitution. It banks the flip-flop into the register family: a shift register is a chain of D flip-flops, each $Q$ feeding the next $D$, the D law wired $n$ deep. Counters come in both wirings — ripple (bit $k-1$'s edge clocks bit $k$, the toggle condition holding by construction) and synchronous (the $A_{k-1}\\cdots A_0$ products drive the T inputs on one clock). And the memory unit is the family drawn to its conclusion. The machine is then handed to Computer Organization and Architecture at register-transfer level. The first option is backwards — combinational blocks have no past, which is exactly why Unit 6 existed. A ROM (5.4's logic-as-memory idea) holds a fixed truth table written at manufacture, while a register is rewritten by the circuit at run time — the second option confuses the two. The third undersells: registers are the substrate of the whole datapath, not an ALU-internal detail. And a software loop cannot substitute for hardware state at clock speed — the last option confuses the machine with its simulator.",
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
            q: "From memory, write the four characteristic equations of the clocked flip-flops, then verify the JK law by hand on the row $J = 1$, $K = 1$, $Q = 0$.",
            solution: [
              "Take: the four laws. RS: $Q(t+1) = S + R'Q$, honest on the 6/6 rows with $SR = 0$. JK: $Q(t+1) = JQ' + K'Q$ on 8/8. D: $Q(t+1) = D$ on 4/4. T: $Q(t+1) = T \\oplus Q$ on 4/4.",
              "So, substitute the row: $JQ' + K'Q = 1 \\cdot 1 + 0 \\cdot 0 = 1$ — the law predicts $Q(t+1) = 1$, the complement of the present bit.",
              "Now, read the same row as a toggle: with $J = K = 1$ the JK pair behaves as $T = 1$, and $T \\oplus Q = 1 \\oplus 0 = 1$ — both readings agree.",
              "Check: the equation is a per-pulse promise. The level-JK race-around witness — $J = K = 1$ with the clock held high — produced $1,0,1,0,1$ across 1…5 propagation deltas. That is why the two cures exist, master–slave and the edge trigger: one pulse, one evaluation.",
              "Hence: on this row the flip-flop toggles to 1. The refinement gates $S = JQ'$, $R = KQ$ are what let the JK skeleton carry this row at all — they make the illegal pair unreachable.",
            ],
            answer: "$Q(t+1) = 1$ on the row $(J,K,Q) = (1,1,0)$ — the flip-flop toggles.",
          },
          {
            q: "Derive two routes of the 8-route conversion census from the SR skeleton: the route from SR to T, and the route from SR to JK. State each wiring law.",
            solution: [
              "Take: the SR skeleton law $Q(t+1) = S + R'Q$, and the two targets. T wants $T \\oplus Q = T'Q + TQ'$. JK wants $JQ' + K'Q$.",
              "So, for the T route propose $S = TQ'$ and $R = TQ$, and let De Morgan finish: $S + R'Q = TQ' + (TQ)'Q = TQ' + (T' + Q')Q = TQ' + T'Q$ — exactly the T law, verified on 4/4 rows.",
              "Now, for the JK route gate the skeleton by the present bit: $S = JQ'$ and $R = KQ$, so $S + R'Q = JQ' + (KQ)'Q = JQ' + (K' + Q')Q = JQ' + K'Q$ — the JK law on 8/8 rows.",
              "Check: in both routes $S = R = 1$ is unreachable, since each wiring would demand $Q$ and $Q'$ at once. The illegal pair is removed by construction — that is the JK refinement law.",
              "Hence: the census's two moves in action — gate by $Q$ (these two routes), or feed the XOR (as in $D = T \\oplus Q$). All 8/8 routes engine-verified.",
            ],
            answer: "SR→T: $S = TQ'$, $R = TQ$; SR→JK: $S = JQ'$, $R = KQ$.",
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: "Use the orbit formula to count distinct state assignments for (a) 4 states in 2 flip-flops and (b) 5 states in 3 flip-flops, then state the counts the same formula gives for 6 and for 7 states in 3 flip-flops.",
            solution: [
              "Take: the formula $\\frac{N!}{(N-S)!\\,2^m\\,m!}$. Here $N = 2^m$ is the number of available codes, $S$ the states used, $m$ the flip-flops.",
              "So, (a): $N = 4$, $S = 4$, $m = 2$: $\\frac{4!}{0! \\cdot 2^2 \\cdot 2!} = \\frac{24}{8} = 3$ distinct assignments.",
              "Now, (b): $N = 8$, $S = 5$, $m = 3$: $\\frac{8!}{3! \\cdot 2^3 \\cdot 3!} = \\frac{40320}{288} = 140$ — the classic 140.",
              "Then, keeping $m = 3$: 6 states give $\\frac{8!}{2! \\cdot 8 \\cdot 6} = \\frac{40320}{96} = 420$, and 7 states give $\\frac{8!}{1! \\cdot 8 \\cdot 6} = 840$.",
              "Check: the divisions earn their keep. $m!$ removes the flip-flop relabelings, $2^m$ the bit complementations, $(N-S)!$ the unused codes. Assignments in one orbit are one machine with renamed pins.",
              "Hence: 3, 140, 420, 840 — and the reason 6.3 sampled three assignments by hand instead of pricing all of them.",
            ],
            answer: "3, 140, 420, 840 for the four cases in order.",
          },
          {
            q: "The 6.3 pricing table lists three assignments of the reduced 4-state machine at 15, 10 and 13 literals. Explain what the winning assignment changed, and state the verdict in one sentence.",
            solution: [
              "Take: the reduced machine — states $p_0, p_1, p_3, p_5$ in 2 flip-flops — priced under three codings. The literal count is 2.4's gate census, repriced.",
              "So, assignment 1 ($p_0 = 00$, $p_1 = 01$, $p_3 = 10$, $p_5 = 11$) costs $D_A = 6$, $D_B = 3$, $z = 6$ — a total of 15 literals.",
              "Now, assignment 2 swaps $p_3 = 11$ and $p_5 = 10$: $D_B$ collapses to the single literal $A'$ and $D_A$ drops to 3 literals ($B + Ax$) — a total of 10.",
              "Then, assignment 3 ($p_1 = 11$, $p_3 = 01$) prices at $D_A = 3$, $D_B = 4$, $z = 6$ — a total of 13.",
              "Check: all three assignments implement the same reduced state table — the behavior is fixed. The only variable in the three rows is the coding, and the wiring cost swings from 15 to 10 to 13 on that variable alone.",
              "Hence: the verdict — assignment 2 wins at 10 against 15 and 13: same machine, same behavior, a third of the logic saved by the coding alone. The coding IS logic.",
            ],
            answer: "The $p_3 = 11$, $p_5 = 10$ swap wins at 10 literals — the coding IS logic.",
          },
          {
            q: "Walk the double-1 detector $D_A = xB$, $D_B = x$, $y = xB$ from reset $(A,B) = 00$ through the input $0,1,1,0,1,1,1$. Give every state and every output, and state the run-of-1s law the walk witnesses.",
            solution: [
              "Take: the state equations $A(t+1) = xB$ and $B(t+1) = x$, the output $y = xB$, and the start 00.",
              "So, pulse 1 ($x = 0$): $A(t+1) = 0 \\cdot B = 0$, $B(t+1) = 0$, $y = 0$ — hold at 00.",
              "Now, pulses 2 and 3 ($x = 1$, then $x = 1$): from 00, $A(t+1) = 1 \\cdot 0 = 0$ and $B(t+1) = 1$ — state 01, $y = 1 \\cdot 0 = 0$. Then from 01, $A(t+1) = 1 \\cdot 1 = 1$ and $B(t+1) = 1$ — state 11, $y = 1 \\cdot 1 = 1$: the run's second pulse fires.",
              "Then, pulse 4 ($x = 0$): from 11, both next-state functions fall to 0 — state 00, $y = 0$.",
              "Now, pulses 5 to 7 ($x = 1,1,1$): 00 → 01 with $y = 0$; 01 → 11 with $y = 1$; 11 → 11 with $y = 1$ — the machine parks at 11 for as long as the run lasts.",
              "Check: the pinned witness — states 00 00 01 11 00 01 11 11, outputs $0,0,1,0,0,1,1$ — and the law: $y = 1$ exactly when the current run of consecutive 1s has length at least 2, verified on all 16 length-4 inputs.",
              "Hence: $y = xB = \\Sigma m(3,7)$ over $(A,B,x)$ — the same function feeds D of A and the output: one gate, two jobs.",
            ],
            answer: "States 00 00 01 11 00 01 11 11; outputs $0,0,1,0,0,1,1$; $y$ fires on the second and later pulses of every run of 1s.",
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: "From this word specification — a 3-bit counter that walks the reflected-Gray sequence 000→001→011→111→110→100→000 and recovers from any hang within one pulse, built in JK flip-flops — carry the design through the pipeline to its equation set, audit the unused states, and price the result against the D route.",
            solution: [
              "Take: the specification names 6 states, so $m = \\lceil \\log_2 6 \\rceil = 3$ flip-flops (the mod-N census: 5→3, 6→3, 9→4, 16→4), leaving exactly 2 unused codes — 010 and 101 — as synthesis don't-cares. This pipeline is 4.1's combinational procedure with two sequential rungs added: the state diagram up front, the audit loop at the back.",
              "So, draw the state diagram — the six-state cycle 000→001→011→111→110→100→000 — and copy it into the state table. The excitation table then reads the JK characteristic table backwards: all 18 (state, bit) pairs of the cycle, entries 0/1/X per the JK excitation law.",
              "Now, the maps, with 010 and 101 entered as X, yield the six equations: $J_2 = Q_1Q_0$, $K_2 = Q_1'Q_0'$, $J_1 = Q_0$, $K_1 = Q_1Q_0'$, $J_0 = Q_2'$, $K_0 = Q_2Q_1$.",
              "Check: walk the start — from 000, $J_0 = Q_2' = 1$ and $K_0 = Q_2Q_1 = 0$ flip Q0 while all higher bits hold — 001; the engine confirms the full 6/6 walk around the cycle.",
              "Now, audit the unused states. From 010: $J_0 = 1$ flips Q0 and $K_1 = Q_1Q_0' = 1$ clears Q1 — 010 → 001. From 101: $J_1 = Q_0 = 1$ sets Q1 — 101 → 111. Both re-enter the main cycle in one pulse, and the lockout census confirms all 8 states step into the cycle within one pulse: no closed invalid loop exists.",
              "Then, price it: the six functions cost 10 literals ($J_2$: 2, $K_2$: 2, $J_1$: 1, $K_1$: 2, $J_0$: 1, $K_0$: 2) and every input is a raw flip-flop output or its complement — zero external inverters.",
              "Hence: the JK don't-cares earn their keep — the D route ($D_2 = Q_2Q_1 + Q_2Q_0 + Q_1Q_0$, $D_1 = Q_0$, $D_0 = Q_1'Q_0 + Q_2'Q_1 + Q_2'Q_0'$) walks the same cycle and self-corrects identically but costs 13 literals: a three-literal win for JK, the honest comparison rather than a superstition.",
            ],
            answer: "The six JK equations above — 10 literals, zero external inverters, self-correcting from both unused states in one pulse; the D route matches the behavior at 13.",
            figures: [
              {
                caption: "The design pipeline as this solution walked it: specification → state diagram → state table → excitation table → maps → logic diagram, with the audit arrow from the drawn circuit back to the unused states — and the dashed return to the maps if the audit finds a closed invalid loop.",
                svg: dld6RPipelineSvg(),
              },
            ],
          },
          {
            q: "Retention engineering. The unit's schedule rates the 8-route conversion census and the 15/10/13 pricing table as forgettables, and the double-1 detector table and the reflected-Gray cycle as keepers. Justify each rating, then design the seven-day schedule that keeps all four alive.",
            solution: [
              "Take: the rating question is not difficulty. It is what re-learning costs, and what losing it costs. Conversions and pricing are reference craft: fixed, look-up-able results, re-derivable in minutes from the census's two moves (gate by $Q$, feed the XOR), or from simply trying the codes and counting literals.",
              "So, the forgettables are drilled, not trusted: re-derive two conversion routes and one pricing row at day 1, again at day 3, and once more at day 7 — three drillings spaced across the week.",
              "Now, the detector table and the Gray cycle are structural thinking. They carry the unit's real gains: a state equation is a register transfer wearing a state-table costume, and a don't-care is a lockout decision. The trap cover 010 → 101 → 010 proves it — the machine that resolves its two don't-cares into each other traps itself in a closed invalid 2-cycle forever.",
              "Check: keepers are not drilled; they are tested cold, once, at day 7 — from a blank page. Walk the detector through the input $0,1,1,0,1,1,1$ and expect states 00 00 01 11 00 01 11 11 with outputs $0,0,1,0,0,1,1$. Walk the cycle 000→001→011→111→110→100→000 and expect the one-pulse corrections 010→001 and 101→111.",
              "Hence: a failed cold test demotes the keeper — move it into the day-1/3/7 drill rotation and re-test it a week later. The card below is the whole policy: two forgettables drilled at days 1, 3 and 7; two keepers cold-tested once at day 7.",
            ],
            answer: "Drill the census and the pricing table on days 1, 3 and 7; cold-test the detector and the cycle once on day 7; demote any keeper that fails the cold test.",
            figures: [
              {
                caption: "The retention schedule card as designed in this solution: the conversion census and the pricing table drilled at the day-1, day-3 and day-7 marks; the detector table and the reflected-Gray cycle cold-tested once, at day 7.",
                svg: dld6RScheduleSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson 6.R export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson6R: Lesson = {
  id: 'dld-unit-6-completion-review',
  number: '6.R',
  title: 'Unit 6 Completion Review',
  concepts: ['the unit census: five seats, five engine-verified flagships', 'the concept map: latch to characteristic table to state equation to design pipeline', 'the XOR bloodline from 4.5 through the checkerboard to the reflected-Gray cycle', 'the don′t-care craft across 3.4, unused codes and unused states', 'the self-test ladder: L1 recall, L2 combine, L3 synthesize', 'the spaced-repetition schedule: two forgettables against two keepers', 'the doorstep to registers, counters and the memory unit'],
  objectives: ['say the unit census from memory and match each flagship to its engine verdict', 'walk the concept map edge by edge and name what each edge carries', 'take the ten-question self-test cold and grade yourself against the pinned witnesses', 'schedule the week: drill the conversion census and the pricing table, keep the detector and the Gray cycle'],
  prerequisites: ['dld-flip-flops-triggering', 'dld-analysis-sequential-circuits', 'dld-state-reduction-assignment', 'dld-counter-design-procedure'],
  sources: ['cs-dld-mano-ch6', 'cs-dld-nptel-seq'],
  blocks: [...blocks6Ra, ...blocks6Rb, ...blocks6Rc],
}

export const chapter6: Chapter = {
  number: 6,
  slug: 'sequential-logic',
  title: 'Sequential Logic',
  summary:
    'Now the circuits learn to remember. Flip-flops are the little boxes that hold one bit (SR, JK, D, T — and the clock edge that keeps them honest). Analysis reads a machine forwards; state reduction shrinks it; state assignment names its states cheaply. Then the whole arrow runs backwards: excitation tables, six maps, and a counter that hops its ring one pulse at a time — with the unused-state audit that keeps it from ever getting lost.',
  status: 'complete',
  lessons: [
    lesson61,
  lesson62,
  lesson63,
  lesson64,
  lesson6R,
  ],
  plannedLessons: [],
}

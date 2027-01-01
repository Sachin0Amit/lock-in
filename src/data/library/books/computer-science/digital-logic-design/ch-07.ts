import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Digital Logic Design - chapter 7 "Registers, Counters and the Memory
 * Unit" (whole-chapter 6-of-6: CS RUN 30, 2026-12-08 - opened at lesson 1
 * and closed in one run by the single-part swarm: eighteen part files
 * landed in waves 1-4, with two gateway-timeout seats re-launched clean
 * (7.1-a's file landed before its report timed out; 7.2-b re-authored
 * whole). The pins engine ALL GREEN first (scripts/pins_dld7.py ->
 * pins-dld7.txt): the 32-row parallel-load mux census, the shift-register
 * witness 1011 (0000->1000->1100->0110->1011), the circulation law and the
 * serial-transfer traces, the 64-row universal-register census, the serial
 * adder (0111+0011=1010, carries 1,1,1,0) with the overflow witness
 * 1011+0110=10001, the ripple 16/16 census with the four-fall witness
 * 0111->1000, the 200-vs-70 ns timing law, the BCD ripple walk with the
 * 1010 transient, the synchronous T law, the up-down censuses, the BCD
 * synchronous D-quartet (D0=Q0', D1=Q3'(Q1 XOR Q0), D2=Q2 XOR (Q1Q0),
 * D3=Q3Q0'+Q2Q1Q0) with the two-pulse self-correction, the load/RCO
 * witness, the RAM-cell 8-row census, the 4x3 write/read witness, the
 * 2^k and 2^k.k laws, the 8-chip 16Kx8 expansion (14=12+2, 131,072 bits),
 * the coincident-current law, the four-shift distinction on 1011, the
 * 2's-complement route, the doubling program with the truncation witness,
 * the ring/orbit census 1,1,2,4,4,4, the Johnson 8-state walk and two-orbit
 * census, the boundary decode table with the uniform-state honesty, the
 * 3-bit mod-6 Johnson with the 010<->101 trap and forced reset, the duty
 * and frequency-division censuses. Chapter 7 COMPLETE: 7.1, 7.2, 7.3, 7.4,
 * 7.5, 7.R = 41 lessons in the book. Chapter 8 "Asynchronous and
 * Pulse-Mode Circuits" is next per the CS pointer.
 *
 * PROVENANCE: ground = cs-dld-mano-ch7 (Mano, Digital Logic and Computer
 * Design, ch.7 'Registers, Counters, and the Memory Unit' - Drive cs-14,
 * real book; extract docs/research/dld-ch07-wip/mano-ch7-ref.txt, PDF
 * pp.242-285 = book pp.229-270, 3,403 lines) and cs-dld-nptel-seq (NPTEL
 * 'Digital Circuits and Systems', Prof. S. Srinivasan, IIT Madras, course
 * 117106086, the banked sequential census incl. L27-L29 up/down counters
 * and shift registers - internet, logged in SOURCE_LOG.md) - both logged in
 * docs/project/SOURCE_LOG.md. STUDY-NEVER-REPRODUCE absolute: every
 * roster, figure, quiz item and exercise below is OUR OWN, engine-pinned
 * in scripts/pins_dld7.py and closed per-lesson by the Z census
 * (verify-cs-dld-ch07.ts).
 */
// ==================== seat 71 — part-dld71-a.ts ====================

// ---------------------------------------------------------------------------
// Seat 7.1 — part A (sections 1-2 + the bridge into the shift): from atoms
// to banks; the parallel-load law; a first look at the other entrance.
// CS RUN 30 swarm. Carries the two part-A SVG builders:
//   dld71ParallelLoadSvg — the 4-bit mux-guarded register panel (placed in
//     section 2 of this part);
//   dld71ShiftChainSvg — the cascade chain + the witness-walk timeline
//     (placed at the shift bridge that closes this part).
// Parts b/c import nothing from here; they only CALL these builders.
// ---------------------------------------------------------------------------

export function dld71ParallelLoadSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const warn = '#d97706'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 560 546" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="A 4-bit parallel-load register drawn as four rows, one per bit. In each row the input bit I with its value reaches a 2-to-1 multiplexer on the blue load path, the flip-flop's own Q feeds back into the same mux on the green hold path, one violet select line L equals 1 drives all four muxes, and the amber master clock CP reaches every flip-flop undelayed through its own stub. The register currently holds 0110, the input bus offers 1011, so with L = 1 the next pulse loads 1011. A legend at the bottom gives the colour coding and the dot and crossing conventions.">`
  s += `<text x="280" y="30" text-anchor="middle" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>the parallel-load law, wired — a 2-to-1 mux guards every D</text>`
  const rows = [
    { y: 118, i: '3', iv: '1', qv: '0' },
    { y: 218, i: '2', iv: '0', qv: '1' },
    { y: 318, i: '1', iv: '1', qv: '1' },
    { y: 418, i: '0', iv: '1', qv: '0' },
  ]
  for (const r of rows) {
    const y = r.y
    // load path (blue): the offered input bit into the mux's top input
    s += `<text x="98" y="${y - 7}" text-anchor="end" font-size="12" fill="${ink}" ${halo}>I<tspan dy="3" font-size="9">${r.i}</tspan><tspan dy="-3" font-size="12"> = ${r.iv}</tspan></text>`
    s += `<line x1="104" y1="${y - 11}" x2="150" y2="${y - 11}" stroke="${accent}" stroke-width="1.8"></line>`
    // the 2-to-1 mux, drawn as the standard trapezoid
    s += `<path d="M 150 ${y - 22} L 200 ${y - 12} L 200 ${y + 12} L 150 ${y + 22} Z" fill="${accent2}" fill-opacity="0.06" stroke="${ink}" stroke-width="1.6"></path>`
    s += `<text x="175" y="${y + 4}" text-anchor="middle" font-size="10.5" fill="${muted}" ${halo}>mux</text>`
    s += `<line x1="200" y1="${y}" x2="250" y2="${y}" stroke="${ink}" stroke-width="1.6"></line>`
    // the flip-flop
    s += `<rect x="250" y="${y - 27}" width="78" height="54" fill="${accent}" fill-opacity="0.06" stroke="${ink}" stroke-width="1.8"></rect>`
    s += `<text x="264" y="${y + 4}" font-size="12" fill="${ink}" ${halo}>D</text>`
    s += `<text x="316" y="${y + 4}" font-size="12" fill="${ink}" ${halo}>Q</text>`
    // clock wedge on the right edge (CP arrives here, above the Q pin)
    s += `<path d="M 328 ${y - 22} L 328 ${y - 12} L 319 ${y - 17} Z" fill="${warn}"></path>`
    // Q output with the feedback branch dot
    s += `<line x1="328" y1="${y}" x2="384" y2="${y}" stroke="${ink}" stroke-width="1.6"></line>`
    s += `<circle cx="356" cy="${y}" r="3" fill="${ink}"></circle>`
    s += `<text x="394" y="${y + 4}" font-size="12" fill="${ink}" ${halo}>Q<tspan dy="3" font-size="9">${r.i}</tspan><tspan dy="-3" font-size="12"> = ${r.qv}</tspan></text>`
    // hold path (green): Q loops back into the mux's bottom input
    s += `<path d="M 356 ${y} V ${y + 48} H 166 V ${y + 19}" fill="none" stroke="${success}" stroke-width="1.8"></path>`
    // L select jog (violet): from the rail down into the mux's top slant
    s += `<path d="M 462 ${y - 38} H 158 V ${y - 20}" fill="none" stroke="${accent2}" stroke-width="1.6"></path>`
    // CP stub (amber): across to the clock wedge, from the master rail
    s += `<line x1="328" y1="${y - 17}" x2="502" y2="${y - 17}" stroke="${warn}" stroke-width="1.6"></line>`
  }
  // the violet L rail: one control line, wired to all four muxes
  s += `<line x1="462" y1="80" x2="462" y2="380" stroke="${accent2}" stroke-width="1.6"></line>`
  s += `<circle cx="462" cy="180" r="3" fill="${accent2}"></circle>`
  s += `<circle cx="462" cy="280" r="3" fill="${accent2}"></circle>`
  s += `<text x="462" y="66" text-anchor="middle" font-size="12.5" font-weight="600" fill="${accent2}" ${halo}>L = 1</text>`
  // the amber CP rail: the master clock, raw at every stage
  s += `<line x1="502" y1="101" x2="502" y2="401" stroke="${warn}" stroke-width="1.6"></line>`
  s += `<text x="502" y="90" text-anchor="middle" font-size="12" font-weight="600" fill="${warn}" ${halo}>CP</text>`
  // legend
  s += `<line x1="40" y1="490" x2="58" y2="490" stroke="${accent}" stroke-width="2.4"></line>`
  s += `<text x="64" y="494" font-size="10.5" fill="${ink}" ${halo}>load path — the input bus into the mux</text>`
  s += `<line x1="280" y1="490" x2="298" y2="490" stroke="${success}" stroke-width="2.4"></line>`
  s += `<text x="304" y="494" font-size="10.5" fill="${ink}" ${halo}>hold path — Q fed back into the mux</text>`
  s += `<line x1="40" y1="514" x2="58" y2="514" stroke="${accent2}" stroke-width="2.4"></line>`
  s += `<text x="64" y="518" font-size="10.5" fill="${ink}" ${halo}>L — one select line for all four muxes</text>`
  s += `<line x1="280" y1="514" x2="298" y2="514" stroke="${warn}" stroke-width="2.4"></line>`
  s += `<text x="304" y="518" font-size="10.5" fill="${ink}" ${halo}>CP — the master clock, never gated</text>`
  s += `<text x="280" y="534" text-anchor="middle" font-size="10" font-style="italic" fill="${muted}" ${halo}>dot = connection · plain crossing = no connection</text>`
  s += `</svg>`
  return s
}

export function dld71ShiftChainSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const success = '#059669'
  const warn = '#d97706'
  const grid = '#94a3b8'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 680 348" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="Two panels about the shift register. Top panel: the 4-stage cascade — the serial input SI enters the leftmost MSB stage, each stage's Q feeds the next stage's D through a right-pointing arrow, the bits march toward the serial output SO on the right, and one CP rail pulses every stage. Bottom panel: the witness walk — five register boxes labelled start, pulse 1, pulse 2, pulse 3, pulse 4 holding 0000, 1000, 1100, 0110 and 1011; each transition arrow is marked with the serial input bit 1, 1, 0, 1 and the serial output 0; the freshly written leftmost cell is tinted and the final box carries the note that the word 1011 has arrived.">`
  // ---------- panel A: the cascade chain ----------
  s += `<text x="30" y="28" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>the cascade — each Q feeds the next stage's D</text>`
  const stageX = [150, 272, 394, 516]
  const bitNames = ['3', '2', '1', '0']
  for (let k = 0; k < 4; k++) {
    const x = stageX[k]
    s += `<text x="${x + 42}" y="60" text-anchor="middle" font-size="11" fill="${ink}" ${halo}>FF<tspan dy="3" font-size="8.5">${bitNames[k]}</tspan><tspan dy="-3" font-size="11"> · Q</tspan><tspan dy="3" font-size="8.5">${bitNames[k]}</tspan></text>`
    s += `<rect x="${x}" y="70" width="84" height="44" fill="${accent}" fill-opacity="0.06" stroke="${ink}" stroke-width="1.6"></rect>`
    s += `<text x="${x + 12}" y="96" font-size="11.5" fill="${ink}" ${halo}>D</text>`
    s += `<text x="${x + 72}" y="96" font-size="11.5" fill="${ink}" ${halo}>Q</text>`
    s += `<path d="M ${x + 42} 114 L ${x + 37.5} 121 L ${x + 46.5} 121 Z" fill="${warn}"></path>`
    s += `<line x1="${x + 42}" y1="121" x2="${x + 42}" y2="140" stroke="${warn}" stroke-width="1.6"></line>`
  }
  s += `<text x="48" y="96" text-anchor="middle" font-size="12" font-weight="600" fill="${ink}" ${halo}>SI</text>`
  s += `<line x1="60" y1="92" x2="140" y2="92" stroke="${ink}" stroke-width="1.8"></line>`
  s += `<path d="M 149 92 L 140 87.5 L 140 96.5 Z" fill="${ink}"></path>`
  for (let k = 0; k < 3; k++) {
    const x0 = stageX[k] + 84
    const x1 = stageX[k + 1]
    s += `<line x1="${x0}" y1="92" x2="${x1 - 10}" y2="92" stroke="${ink}" stroke-width="1.8"></line>`
    s += `<path d="M ${x1 - 1} 92 L ${x1 - 10} 87.5 L ${x1 - 10} 96.5 Z" fill="${ink}"></path>`
  }
  s += `<line x1="600" y1="92" x2="629" y2="92" stroke="${ink}" stroke-width="1.8"></line>`
  s += `<path d="M 637 92 L 628 87.5 L 628 96.5 Z" fill="${ink}"></path>`
  s += `<text x="648" y="96" text-anchor="middle" font-size="12" font-weight="600" fill="${ink}" ${halo}>SO</text>`
  s += `<line x1="150" y1="140" x2="558" y2="140" stroke="${warn}" stroke-width="1.6"></line>`
  s += `<text x="134" y="144" text-anchor="end" font-size="11.5" font-weight="600" fill="${warn}" ${halo}>CP</text>`
  s += `<text x="375" y="168" text-anchor="middle" font-size="10.5" font-style="italic" fill="${muted}" ${halo}>SI enters at the MSB end · one pulse moves every bit one place · the tail bit leaves at SO</text>`
  s += `<line x1="30" y1="186" x2="650" y2="186" stroke="${muted}" stroke-width="1" stroke-dasharray="4 4"></line>`
  // ---------- panel B: the witness walk ----------
  s += `<text x="30" y="208" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>the witness walk — the word 1011 fed LSB-first over SI: pulses 1, 1, 0, 1</text>`
  for (let j = 0; j < 4; j++) {
    s += `<text x="${40.5 + 21 * j}" y="234" text-anchor="middle" font-size="9.5" fill="${muted}" ${halo}>Q<tspan dy="2.5" font-size="7.5">${bitNames[j]}</tspan></text>`
  }
  const words = [
    { vals: ['0', '0', '0', '0'], label: 'start' },
    { vals: ['1', '0', '0', '0'], label: 'pulse 1' },
    { vals: ['1', '1', '0', '0'], label: 'pulse 2' },
    { vals: ['0', '1', '1', '0'], label: 'pulse 3' },
    { vals: ['1', '0', '1', '1'], label: 'pulse 4' },
  ]
  const si = ['1', '1', '0', '1']
  const so = ['0', '0', '0', '0']
  for (let b = 0; b < 5; b++) {
    const x = 30 + 130 * b
    const isLast = b === 4
    if (b > 0) s += `<rect x="${x}" y="242" width="21" height="32" fill="${accent}" fill-opacity="0.10"></rect>`
    s += `<rect x="${x}" y="242" width="84" height="32" fill="none" stroke="${isLast ? success : ink}" stroke-width="${isLast ? 1.8 : 1.4}"></rect>`
    for (let j = 1; j < 4; j++) {
      s += `<line x1="${x + 21 * j}" y1="242" x2="${x + 21 * j}" y2="274" stroke="${grid}" stroke-width="0.8"></line>`
    }
    for (let j = 0; j < 4; j++) {
      const cx = x + 10.5 + 21 * j
      const col = b === 0 ? muted : j === 0 ? accent : ink
      s += `<text x="${cx}" y="262" text-anchor="middle" font-size="13" font-weight="700" fill="${col}" ${halo}>${words[b].vals[j]}</text>`
    }
    s += `<text x="${x + 42}" y="294" text-anchor="middle" font-size="10.5" fill="${muted}" ${halo}>${words[b].label}</text>`
    if (b < 4) {
      const gx = x + 84
      s += `<line x1="${gx + 4}" y1="260" x2="${gx + 32}" y2="260" stroke="${ink}" stroke-width="1.6"></line>`
      s += `<path d="M ${gx + 38} 260 L ${gx + 29} 255.5 L ${gx + 29} 264.5 Z" fill="${ink}"></path>`
      s += `<text x="${gx + 23}" y="249" text-anchor="middle" font-size="10" font-weight="700" fill="${accent}" ${halo}>SI = ${si[b]}</text>`
      s += `<text x="${gx + 23}" y="277" text-anchor="middle" font-size="10" fill="${muted}" ${halo}>SO = ${so[b]}</text>`
    }
  }
  s += `<text x="592" y="313" text-anchor="middle" font-size="10.5" font-weight="600" fill="${success}" ${halo}>1011 — the word is in</text>`
  s += `<text x="348" y="336" text-anchor="middle" font-size="11" font-style="italic" fill="${muted}" ${halo}>one wire, one bit per pulse — four pulses carried the whole word in</text>`
  s += `</svg>`
  return s
}

export const blocks71a: Block[] = [
  { kind: 'heading', text: '7.1 The Register Family and Shift Registers' },
  { kind: 'para', text: "Chapter 6 built the atom of storage. A flip-flop holds exactly one bit. It presents that bit on Q, with its complement on Q′. It samples its D input at a clock transition, and it holds what it sampled until the next transition permits a change. One atom holds one bit — but machines think in words. A processor must carry an instruction and a data word at once. The serial adder at the end of this lesson walks two numbers through one-bit slices. The memory unit of lesson 7.3 banks words by the thousand. So the first move of chapter 7 is to scale the atom up. And the scaling deserves a precise definition: a register is a group of $n$ flip-flops, together with the combinational gates that effect their transition. The trailing clause is the load-bearing wall. The flip-flops hold; the gates decide — when new information may enter, and in what pattern. In five-year-old words: the flip-flops are little boxes that each hold one bit, and the gates are the rule-keeper at the door who says when a new bit may hop in. Keep the definition deliberately broad, because the chapter's whole architecture lives inside it. Wire a 2-to-1 multiplexer in front of every D and you have the parallel-load register of this lesson. Wire each Q into the next D and you have the shift register. Wire in toggle logic and you have the counter of lesson 7.2. Same atoms, different gating laws. Section 1.6 promised exactly this when it forecast storage registers as banks of binary cells. The promissory note is now payable, and the rest of the book spends it." },
  { kind: 'para', text: "Every family needs a family photo, and this chapter keeps one. It is a three-way classification that organises the entire chapter. It comes straight from the packaging census of section 5.5: at medium scale of integration the canonical parts are registers, counters, and random-access memory. What is each cousin for? A register's business is the custody of a word — take it in, hold it under a control law, hand it back unchanged or transformed. A counter's business is time: it is a register wired so that each clock pulse advances it to the next code of a fixed sequence. A memory unit's business is capacity: registers by the thousand with an address decoder — the very decoder craft of section 5.3 — in front, so that any one word can be summoned by its number. Three families, one science: flip-flops banked behind three kinds of gating. The chapter walks that ladder in order — registers in 7.1, counters in 7.2, the memory unit in 7.3. Then lesson 7.4 steps back and names what all three do in a single register-transfer language. Hold the classification loosely rather than as a taxonomy of packages: it is a census of functions. One physical part can serve in several roles — a shift register wired in a loop IS a counter, as the ring counter of lesson 7.5 will demonstrate." },
  { kind: 'para', text: "One distinction must be drawn honestly before a single register is wired, because the field's everyday vocabulary blurs it. A latch is pulse-DURATION sensitive. That means: it is transparent for as long as its enabling level is held. What it stores is whatever its data happened to be at the moment the level fell. A register, in the strict sense this book keeps, is pulse-TRANSITION sensitive. Its flip-flops are edge-triggered or master–slave. They take exactly one sample per clock pulse — at the transition, not during the level. Chapter 6's triggering census showed why the difference is engineering rather than etiquette. The level-sensitive cell raced while CP stayed high. The master–slave pair cured the race by sampling on the rise and copying on the fall. The edge-triggered cell compressed the whole event into the transition itself. So the practical rules follow directly. Latches are temporary storage — catching a bus value mid-cycle and holding it just long enough. And they must never sit inside a feedback path. Why? A transparent cell in a loop is the race-around hazard again, wearing a new label. Registers, being transition-sensitive, may sit in feedback paths. That is precisely what the shift register below is: a register feeding itself its own bits. When a datasheet says latch, read duration. When it says register or flip-flop, read transition. The register family of this chapter is built from transition-sensitive cells throughout." },
  { kind: 'terms', items: [
    { term: 'Register', def: "a group of $n$ flip-flops plus the combinational gates that effect their transition — the broadest definition of the chapter. In five-year-old words: the flip-flops are little boxes that hold the bits, and the gates are the rule-keeper who says when and how new information enters." },
    { term: 'Latch', def: 'a pulse-duration-sensitive cell — transparent while its enabling level is held, like a door held open. Fit for temporary storage, never for a feedback path.' },
    { term: 'Parallel load', def: "the control law that writes all $n$ bits of a new word into a register in a single clock pulse. A 2-to-1 mux stands before every D input, and one line $L$ selects them all at once." },
    { term: 'Shift register', def: "a register whose gating wires each stage's $Q$ into the next stage's D, so that every pulse moves each bit one seat along the chain, like a line of children shuffling one desk over. New bits enter at the serial input SI; old bits leave at SO." },
    { term: 'Clock skew', def: 'the defect in which flip-flops that should sample together see the same clock edge at slightly different instants, like runners who hear one whistle at different moments. It is the reason a clock is never gated in place of data-path gating.' },
    { term: 'MSI circuit', def: "medium-scale integration — the package class of section 5.5's census. Registers, counters and memory units are its canonical parts." },
  ] },
  { kind: 'heading', text: 'The parallel-load law' },
  { kind: 'para', text: "State the requirement honestly before choosing a circuit. An $n$-bit register must accept a new word on command. And it must refuse every other offer the outside world makes — the bus may carry anything at all between loads, and none of it may stick. A first design suggests itself immediately: pulse the clock only when a new word is offered, and hold the clock still otherwise. Nothing moves without a pulse, so nothing unwanted can be written. Clever, yes? But before this section ends we will see that this design is an anti-pattern — the clock must never be gated. It is still worth building the alternative first, because the alternative IS the law. Run the clock freely. Put a 2-to-1 multiplexer in front of every D input. The mux's top input is the external bit $I_i$. Its bottom input is the flip-flop's own output $Q_i$, fed back around the outside. Its select is a single control line $L$, wired to all $n$ muxes at once. When $L = 1$, every D sees its input bit, and one pulse writes the whole word. When $L = 0$, every D sees its own $Q$. And here is the heart of the design: holding is not the absence of a write. It is a write of the register's own word back into itself. The register never idles; every pulse performs a load. The only question the mux answers is whose word gets loaded." },
  { kind: 'figure', caption: "A 4-bit register with a 2-to-1 mux guarding every D input. The blue load path carries the offered bit $I_i$ into each mux. The green hold path feeds each flip-flop's own $Q_i$ back into the same mux. The single violet line $L$ selects for all four stages at once. Here is the pinned witness, frozen mid-story: the register holds 0110, the bus offers 1011 and $L = 1$ — so the next pulse writes 1011, whereas $L = 0$ would leave 0110 standing. The amber CP line reaches every stage undelayed: the muxes gate the data, never the clock.", svg: dld71ParallelLoadSvg() },
  { kind: 'equation', latex: "d_i = L \\cdot I_i + L' \\cdot Q_i", note: "The parallel-load law, one mux per bit. Set $L = 1$ and the mux picks the offered word ($d_i = I_i$); set $L = 0$ and the mux picks the held word ($d_i = Q_i$). One line $L$ wires to all $n$ muxes." },
  { kind: 'derivation', title: 'Reading the law off the mux', statement: "Show that the per-bit next-state equation of the guarded register is exactly the canonical sum of a 2-to-1 multiplexer — with select $L$, top input $I_i$, and bottom input $Q_i$.", steps: [
    { label: 'The mux identity', formula: "y = L \\cdot a + L' \\cdot b", explanation: "A 2-to-1 multiplexer passes its top input when the select is 1, and its bottom input when the select is 0. That is the canonical sum of two one-literal products — the same two-minterm craft that built the data selectors of chapter 5." },
    { label: "Substitute the register wiring", formula: "d_i = L \\cdot I_i + L' \\cdot Q_i", explanation: "The external bit $I_i$ sits on the top input. The flip-flop's own $Q_i$ sits on the bottom. So the D pin sees exactly one of the two words, chosen by $L$ — never both, never neither." },
    { label: 'Split by the select', formula: "L = 1: d_i = I_i; L = 0: d_i = Q_i", explanation: "With $L = 1$ both products collapse to the first. Every D sees its input bit, and the pulse writes the offered word. With $L = 0$ they collapse to the second. Every D sees its own bit, and the pulse rewrites the held word in place." },
  ], result: "Load and hold are not two mechanisms but two settings of one. The law $d_i = L \\cdot I_i + L' \\cdot Q_i$ makes holding an explicit self-rewrite — which is why the design never races and never needs the clock touched." },
  { kind: 'para', text: "Before trusting a law, count with it. The engine built the full census on the smallest honest case, a 2-bit register. Every present state (four of them) crossed with every value of $L$ (two) and every offered input word (four) gives $4 \\times 2 \\times 4 = 32$ rows, and each row predicts the complete next state of both bits. All 32 rows obey the same one-line rule — *next state = Load ? Input : State* — and the count is worth pausing on for what it does not contain. There are no exceptions. And, unlike the don't-care craft of section 3.4, there are no don't-cares at all. Every input combination is a legal command, because a multiplexer is a total function. The census is boring in the best possible way. Can you see the trick behind that? You can check a law exhaustively at $n = 2$ and then believe it at $n = 32$, or at any width a machine needs. The register does not grow more interesting as it grows — bit 31's mux is bit 0's mux, repeated. That repetition is the engineering glory of the register family: the design of one bit-slice IS the design of the machine." },
  { kind: 'para', text: "The pinned witnesses bring the census to life at $n = 4$. First witness: the register holds $0110$ while the outside world presents $1011$ on the input bus, and $L = 1$. At the next pulse the register holds $1011$ — every bit taken from the bus, the old word gone without a trace. Second witness: restore the register to $0110$. Keep that very same $1011$ sitting on the bus. Drive $L = 0$, and pulse. The register still holds $0110$; the hold path won. Read the pair closely, because the two runs differ in exactly one variable. In both, the input word was present at the pins. In both, the clock pulsed. The only difference was $L$. The input bus is an offer, not a command. The register never even sees the bus — it sees the mux outputs, and the muxes see $L$. This is data-path control in miniature, and its division of labour is worth memorising whole. The clock decides WHEN anything at all may be written. The control line decides WHAT gets written. The data itself decides nothing. Every register in the rest of this book — the counter's mode inputs, the memory unit's write enable — reuses that exact division." },
  { kind: 'callout', tone: 'warn', title: 'Never gate the clock — gate what the clock samples', text: "The tempting alternative to $n$ muxes is to gate the clock: AND the master clock with a load strobe, so the flip-flops receive pulses only when a load is intended. It looks cheaper. It is a defect. Here is why, in a picture. The gating gate adds its own delay to the clock branch, and different branches acquire different delays. So flip-flops that should sample as one end up sampling at slightly different instants — clock skew. A skewed register can tear a word: some bits capture the new value while others, a fraction of an edge later, still capture the old. The mux design keeps the master clock raw and identical at every flip-flop, and moves the choosing into the data path, where the mux settles long before the active edge arrives. The commandment holds for the whole book: the clock reaches every flip-flop undelayed; all gating happens in front of D." },
  { kind: 'para', text: "The right mental picture is a pump. The master clock is its beat: CP runs to every flip-flop in the machine, raw, undelayed, indifferent. It never slows down, never pauses, never takes instructions. At each beat, every flip-flop samples whatever its D pin happens to hold. The beat itself decides nothing except that NOW is a permissible instant. The mux in front of each D is the valve: it decides what this beat will swallow — the new bit from the bus, or the held bit fed back around the loop. Nothing is ever done to the clock; everything is done to the data. This is why the synchronous machines of chapter 6 scaled at all. It is why the registers of this chapter will scale into the thousand-banked memory unit of lesson 7.3: a thousand valves may hang off one pump, each with its own control law, and the timing discipline stays exactly the one chapter 6 built. When the counter of lesson 7.2 and the RAM of 7.3 arrive, they arrive as more valves on the same pump — never as new pumps." },
  { kind: 'callout', tone: 'insight', title: 'One atom, three machines', text: "Bank the chapter 6 flip-flop behind three different gating laws and you get the three MSI families of section 5.5's census. A mux before every D gives the parallel-load register — this lesson. A wire from each Q to the next D gives the shift register — also this lesson. Toggle gates in front of the D pins give the counter — lesson 7.2. The flip-flop never changes; only the gates that effect its transition do. That is why the definition of a register carries its gating clause so seriously." },
  { kind: 'heading', text: 'The other entrance: the shift, one bit at a time' },
  { kind: 'para', text: "The parallel-load law lets a whole word in through $n$ wires at once. The family's other entrance is stingier — and, for exactly that reason, more interesting: one wire, one bit per pulse. Change the gating law in front of the D pins from a mux to a plain cascade. Wire the $Q$ of each stage into the D of its right-hand neighbour, so that $d_i = Q_{i+1}$. Let a single serial input, SI, drive the head stage at the MSB end, with the serial output SO at the tail. Now each pulse moves every bit one place along the chain. Whatever enters at SI stands at the head after this pulse. It stands one place further along after the next. And so on down the line, until the oldest bit falls out of the tail. To load the word $1011$ this way, offer its bits least-significant first — the pulse train $1, 1, 0, 1$. Why that order? Because the first bit offered travels furthest: it will be shifted right three more times before coming to rest at the tail $Q_0$. The last bit offered stops at the head $Q_3$. Four pulses later the whole word sits in the register, and it arrived over a single wire." },
  { kind: 'figure', caption: "Top: the cascade — SI enters at the MSB end, each stage's Q feeds the next stage's D, and every CP pulse moves every bit one place toward SO. Bottom: the witness walk — the SI train 1, 1, 0, 1 (the word 1011 fed LSB-first) drives $0000 \\to 1000 \\to 1100 \\to 0110 \\to 1011$. The tinted cell is the bit SI just wrote, and only 0s ever fall out at SO.", svg: dld71ShiftChainSvg() },
  { kind: 'example', title: 'Illustration 1. The witness-word shift walk, pulse by pulse', steps: [
    "Take a zeroed 4-bit register — the word $0000$ — and the word $1011$ that must arrive over one wire. So the serial input must offer the bits least-significant first: the pulse train $1, 1, 0, 1$.",
    "Now the first pulse, with SI = 1. The head stage takes the new bit. Every stored bit steps one place right. The register reads $0000 \\to 1000$ — the entered 1 sits at $Q_3$, and a 0 fell out at SO.",
    "So the second pulse, SI = 1 again. The stored 1 steps right to $Q_2$, the new 1 takes the head, and the register reads $1000 \\to 1100$.",
    "Now the third pulse, SI = 0. Both stored 1s step right once more while a 0 enters the head — $1100 \\to 0110$. Check the exit ledger: SO has delivered a 0 each time, so nothing of value has been lost yet.",
    "Hence the fourth pulse, SI = 1: $0110 \\to 1011$. The first-offered bit has travelled furthest and rests at $Q_0$. The last-offered bit stopped at the head $Q_3$. The register holds the whole word $1011$.",
  ], answer: "Four pulses, one wire: $0000 \\to 1000 \\to 1100 \\to 0110 \\to 1011$ — the word arrives intact, because only 0s ever fell out at SO." },
  { kind: 'para', text: "That walk — one wire, four pulses, not a bit lost — is the serial economy in miniature, and it opens the rest of the lesson. The next sections widen the entrance census. Which of the two port kinds, serial and parallel, does a given register actually expose? That is the SISO, SIPO, PISO and PIPO quartet. Then comes the serial transfer of a whole word between two registers — with the rotation law that brings the sender's word home after $n$ pulses. Then the universal register, which packs hold, shift-right, shift-left and parallel load behind two select lines and a 64-row mode census. The lesson then builds its flagship, the serial adder: one full adder and one carry flip-flop performing the section 4.3 shift-and-add discipline one bit at a time. Beyond the lesson the ladder keeps climbing. Lesson 7.2 wires registers into counters. Lesson 7.3 banks them into the memory unit. Lesson 7.4 names their manoeuvres in a register-transfer language, and Computer Organization and Architecture will read these same registers as a machine's register file. For the GATE examination, shift-register traces and mode tables are reliable, quick marks — and you have now walked the trace from first principles." },
]

// ==================== seat 71 — part-dld71-b.ts ====================

// ---------------------------------------------------------------------------
// Seat 7.1 — part B (lesson sections 3-5): the shift register and the cascade
// chain, the witness word 1011 LSB-first, the four-port census; serial
// transfer and the rotation law (A circulates, B receives, one word time);
// the universal register — two select lines, four modes, the 64-row census
// and the pinned mixed-mode witness. CS RUN 30 swarm.
// ---------------------------------------------------------------------------

// The serial-transfer twin-register panel: register A (1011) circulates — its
// SO loops back to its own SI — while the same serial line feeds B's SI, both
// registers sharing one CP; the numbered arrows trace one pulse's journey,
// and the strip walks all four pulses for both registers.
export function dld71SerialTransferSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const tipR = (x: number, y: number, c: string): string =>
    `<polygon points="${x},${y} ${x - 8},${y - 4} ${x - 8},${y + 4}" fill="${c}"></polygon>`
  const arrowH = (x1: number, x2: number, y: number, c: string): string =>
    `<line x1="${x1}" y1="${y}" x2="${x2 - 8}" y2="${y}" stroke="${c}" stroke-width="1.6"></line>` + tipR(x2, y, c)
  const reg = (x0: number, y0: number, tag: string, vals: string, vColor: string, gapColor: string): string => {
    let r = ''
    for (let i = 0; i < 4; i++) {
      const cx = x0 + i * 120
      r += `<rect x="${cx}" y="${y0}" width="100" height="50" rx="4" fill="${ink}" fill-opacity="0.05" stroke="${ink}" stroke-width="1.5"></rect>`
      r += `<text x="${cx + 7}" y="${y0 + 16}" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>${tag}${3 - i}</text>`
      r += `<text x="${cx + 50}" y="${y0 + 38}" text-anchor="middle" ${font} font-size="16" font-weight="700" fill="${vColor}" ${halo}>${vals[i]}</text>`
      if (i < 3) r += arrowH(cx + 102, cx + 118, y0 + 25, gapColor)
    }
    return r
  }
  const badge = (x: number, y: number, n: number): string =>
    `<circle cx="${x}" cy="${y}" r="9" fill="${accent}" fill-opacity="0.15" stroke="${accent}" stroke-width="1.4"></circle>` +
    `<text x="${x}" y="${y + 4}" text-anchor="middle" ${font} font-size="11" font-weight="700" fill="${accent}" ${halo}>${n}</text>`
  const strip = (y: number, vals: string[], arrowColor: string): string => {
    let t = ''
    for (let i = 0; i < 5; i++) {
      const x = 60 + i * 145
      const last = i === 4
      t += `<rect x="${x}" y="${y}" width="100" height="28" rx="4" fill="${last ? success : muted}" fill-opacity="${last ? 0.08 : 0.05}" stroke="${last ? success : muted}" stroke-width="${last ? 1.6 : 1.2}"></rect>`
      t += `<text x="${x + 50}" y="${y + 19}" text-anchor="middle" ${font} font-size="13" font-weight="700" fill="${last ? success : ink}" ${halo}>${vals[i]}</text>`
      if (i < 4) t += arrowH(x + 103, x + 141, y + 14, arrowColor)
    }
    return t
  }
  let s = ''
  s += `<svg viewBox="0 0 780 470" role="img" aria-label="Serial transfer with circulation: register A holds 1011 and its serial output loops back to its own serial input, while the same serial line feeds register B, which starts at 0000; both share one clock. The numbered arrows trace one pulse, and a strip shows A rotating 1011, 1101, 1110, 0111 back to 1011 while B fills 0000, 1000, 1100, 0110, 1011 over four shared pulses.">`
  s += `<text x="390" y="24" text-anchor="middle" ${font} font-size="13" font-weight="600" fill="${ink}" ${halo}>Serial transfer with circulation — A keeps its word, B receives it</text>`
  // the serial line: A's SO loops around to A's SI and drops down to B's SI
  s += `<path d="M 610 105 H 655 V 48 H 95 V 275" fill="none" stroke="${accent}" stroke-width="1.8"></path>`
  s += arrowH(95, 148, 105, accent)
  s += arrowH(95, 148, 275, accent)
  s += `<circle cx="95" cy="105" r="3.5" fill="${accent}"></circle>`
  s += `<text x="375" y="63" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>the circulation loop: A’s SO returns to A’s SI</text>`
  s += `<text x="88" y="205" text-anchor="end" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>B receives</text>`
  // the two registers, A = 1011, B = 0000
  s += reg(150, 80, 'A', '1011', ink, accent)
  s += reg(150, 250, 'B', '0000', muted, accent2)
  // port labels and B's unconnected serial output
  s += `<text x="632" y="123" text-anchor="middle" ${font} font-size="11" font-weight="600" fill="${ink}" ${halo}>SO</text>`
  s += `<line x1="610" y1="275" x2="648" y2="275" stroke="${muted}" stroke-width="1.4"></line>`
  s += `<text x="630" y="292" text-anchor="middle" ${font} font-size="10.5" fill="${muted}" ${halo}>SO</text>`
  s += `<text x="121" y="123" text-anchor="middle" ${font} font-size="11" font-weight="600" fill="${ink}" ${halo}>SI</text>`
  s += `<text x="121" y="293" text-anchor="middle" ${font} font-size="11" font-weight="600" fill="${ink}" ${halo}>SI</text>`
  // one pulse, three numbered stops: leaves A0, re-enters A at SI, lands in B at SI
  s += badge(630, 88, 1)
  s += badge(121, 88, 2)
  s += badge(121, 258, 3)
  // the shared clock, drawn as an edge wedge on each register's bottom edge
  s += `<polygon points="164,130 176,130 170,122" fill="${muted}"></polygon>`
  s += `<text x="170" y="147" text-anchor="middle" ${font} font-size="10.5" fill="${muted}" ${halo}>CP</text>`
  s += `<polygon points="164,300 176,300 170,292" fill="${muted}"></polygon>`
  s += `<text x="170" y="317" text-anchor="middle" ${font} font-size="10.5" fill="${muted}" ${halo}>CP</text>`
  // the four-pulse trace strip for both registers
  for (let i = 0; i < 4; i++) {
    const gx = 60 + i * 145 + 122
    s += `<text x="${gx}" y="341" text-anchor="middle" ${font} font-size="10.5" fill="${muted}" ${halo}>pulse ${i + 1}</text>`
  }
  s += `<text x="40" y="371" text-anchor="middle" ${font} font-size="12" font-weight="700" fill="${ink}" ${halo}>A</text>`
  s += `<text x="40" y="421" text-anchor="middle" ${font} font-size="12" font-weight="700" fill="${ink}" ${halo}>B</text>`
  s += strip(352, ['1011', '1101', '1110', '0111', '1011'], accent)
  s += strip(402, ['0000', '1000', '1100', '0110', '1011'], accent2)
  s += `<text x="680" y="447" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>A home · B holds the copy</text>`
  s += `</svg>`
  return s
}

// The universal-register mode map: one bit-slice's 4-to-1 mode mux feeding the
// flip-flop's D input, its four inputs colour-matched to the four modes the
// 2-to-4 decode of s1s0 issues; below, the pinned mixed-mode witness
// 0110 -> 1011 -> 0110 -> 0110 -> 1001 as a four-pulse strip.
export function dld71UniversalSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const tipR = (x: number, y: number, c: string): string =>
    `<polygon points="${x},${y} ${x - 8},${y - 4} ${x - 8},${y + 4}" fill="${c}"></polygon>`
  const arrowH = (x1: number, x2: number, y: number, c: string): string =>
    `<line x1="${x1}" y1="${y}" x2="${x2 - 8}" y2="${y}" stroke="${c}" stroke-width="1.6"></line>` + tipR(x2, y, c)
  let s = ''
  s += `<svg viewBox="0 0 800 650" role="img" aria-label="The universal register: one bit slice shows a 4-to-1 mode mux feeding the D input of flip-flop Qi, with four inputs — Qi held, the right neighbour Q(i+1), the left neighbour Q(i−1) and the parallel bit I(i) — colour-matched to the four modes a 2-to-4 decode of s1s0 issues: 00 hold, 01 shift-right, 10 shift-left, 11 parallel load. A strip walks the pinned witness: 0110 shifts right to 1011, shifts left back to 0110, holds, then loads 1001.">`
  s += `<text x="400" y="26" text-anchor="middle" ${font} font-size="13" font-weight="600" fill="${ink}" ${halo}>The universal register — one 4-to-1 mux per bit, two select lines</text>`
  // the per-bit mode mux
  s += `<rect x="470" y="55" width="120" height="190" rx="6" fill="${accent}" fill-opacity="0.06" stroke="${ink}" stroke-width="1.6"></rect>`
  s += `<text x="530" y="85" text-anchor="middle" ${font} font-size="13" font-weight="700" fill="${ink}" ${halo}>4-to-1</text>`
  s += `<text x="530" y="103" text-anchor="middle" ${font} font-size="11" font-style="italic" fill="${muted}" ${halo}>mode mux (bit i)</text>`
  // the four data inputs, colour-matched to the four modes
  const ins = [
    { y: 140, c: muted, l: 'Q(i) — hold this bit' },
    { y: 170, c: accent, l: 'Q(i+1) — right neighbour' },
    { y: 200, c: accent2, l: 'Q(i−1) — left neighbour' },
    { y: 230, c: success, l: 'I(i) — parallel input bit' },
  ]
  for (const d of ins) {
    s += `<circle cx="250" cy="${d.y}" r="3.5" fill="none" stroke="${d.c}" stroke-width="1.4"></circle>`
    s += `<line x1="254" y1="${d.y}" x2="462" y2="${d.y}" stroke="${d.c}" stroke-width="1.7"></line>`
    s += tipR(470, d.y, d.c)
    s += `<text x="358" y="${d.y - 9}" text-anchor="middle" ${font} font-size="12" font-weight="600" fill="${d.c}" ${halo}>${d.l}</text>`
  }
  // the two select pins
  s += `<polygon points="500,246 496,254 504,254" fill="${ink}"></polygon>`
  s += `<line x1="500" y1="254" x2="500" y2="278" stroke="${ink}" stroke-width="1.6"></line>`
  s += `<polygon points="540,246 536,254 544,254" fill="${ink}"></polygon>`
  s += `<line x1="540" y1="254" x2="540" y2="278" stroke="${ink}" stroke-width="1.6"></line>`
  s += `<text x="500" y="294" text-anchor="middle" ${font} font-size="12" font-weight="700" fill="${ink}" ${halo}>s1</text>`
  s += `<text x="540" y="294" text-anchor="middle" ${font} font-size="12" font-weight="700" fill="${ink}" ${halo}>s0</text>`
  // mux output into the flip-flop
  s += `<line x1="590" y1="150" x2="642" y2="150" stroke="${ink}" stroke-width="1.7"></line>`
  s += tipR(650, 150, ink)
  s += `<text x="618" y="140" text-anchor="middle" ${font} font-size="11.5" fill="${muted}" ${halo}>D(i)</text>`
  s += `<rect x="650" y="120" width="80" height="60" rx="4" fill="${ink}" fill-opacity="0.04" stroke="${ink}" stroke-width="1.6"></rect>`
  s += `<text x="663" y="156" ${font} font-size="13" font-weight="700" fill="${ink}" ${halo}>D</text>`
  s += `<text x="717" y="156" text-anchor="end" ${font} font-size="13" font-weight="700" fill="${ink}" ${halo}>Q</text>`
  s += `<polygon points="664,180 676,180 670,172" fill="${muted}"></polygon>`
  s += `<text x="670" y="197" text-anchor="middle" ${font} font-size="10.5" fill="${muted}" ${halo}>CP</text>`
  s += `<line x1="730" y1="150" x2="775" y2="150" stroke="${ink}" stroke-width="1.7"></line>`
  s += `<text x="753" y="140" text-anchor="middle" ${font} font-size="11.5" fill="${muted}" ${halo}>Q(i)</text>`
  // the 2-to-4 mode decode of s1 s0
  s += `<rect x="60" y="285" width="180" height="230" rx="6" fill="${accent2}" fill-opacity="0.06" stroke="${ink}" stroke-width="1.6"></rect>`
  s += `<text x="150" y="313" text-anchor="middle" ${font} font-size="12.5" font-weight="700" fill="${ink}" ${halo}>2-to-4</text>`
  s += `<text x="150" y="331" text-anchor="middle" ${font} font-size="11" font-style="italic" fill="${muted}" ${halo}>decode</text>`
  s += `<line x1="28" y1="360" x2="53" y2="360" stroke="${ink}" stroke-width="1.6"></line>`
  s += tipR(61, 360, ink)
  s += `<line x1="28" y1="395" x2="53" y2="395" stroke="${ink}" stroke-width="1.6"></line>`
  s += tipR(61, 395, ink)
  s += `<text x="12" y="364" ${font} font-size="12" font-weight="700" fill="${ink}" ${halo}>s1</text>`
  s += `<text x="12" y="399" ${font} font-size="12" font-weight="700" fill="${ink}" ${halo}>s0</text>`
  const outs = [
    { y: 415, c: muted, l: '00 hold' },
    { y: 445, c: accent, l: '01 shift-right' },
    { y: 475, c: accent2, l: '10 shift-left' },
    { y: 505, c: success, l: '11 parallel load' },
  ]
  for (const o of outs) {
    s += `<line x1="240" y1="${o.y}" x2="314" y2="${o.y}" stroke="${o.c}" stroke-width="1.7"></line>`
    s += tipR(322, o.y, o.c)
    s += `<text x="246" y="${o.y - 9}" ${font} font-size="11.5" font-weight="600" fill="${o.c}" ${halo}>${o.l}</text>`
  }
  // the end-seat honesty (two short lines, kept clear of every wire)
  s += `<text x="260" y="317" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>at the end seats: bit 3 takes SI<tspan dy="3" font-size="8.5">R</tspan><tspan dy="-3"> where the law writes Q(i+1);</tspan></text>`
  s += `<text x="260" y="333" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>bit 0 takes SI<tspan dy="3" font-size="8.5">L</tspan><tspan dy="-3"> where it writes Q(i−1)</tspan></text>`
  // the pinned mixed-mode witness
  s += `<text x="40" y="543" ${font} font-size="11" font-weight="600" fill="${ink}" ${halo}>the pinned mixed-mode witness — each arrow is one clock pulse</text>`
  const steps = [
    { x: 40, v: '0110', c: ink },
    { x: 200, v: '1011', c: accent },
    { x: 360, v: '0110', c: accent2 },
    { x: 520, v: '0110', c: muted },
    { x: 680, v: '1001', c: success },
  ]
  for (const b of steps) {
    s += `<rect x="${b.x}" y="580" width="90" height="30" rx="4" fill="${b.c}" fill-opacity="0.06" stroke="${b.c}" stroke-width="1.6"></rect>`
    s += `<text x="${b.x + 45}" y="600" text-anchor="middle" ${font} font-size="13" font-weight="700" fill="${b.c}" ${halo}>${b.v}</text>`
  }
  const modes = [
    { cx: 165, c: accent, txt: 's = 01 · SI<tspan dy="3" font-size="8.5">R</tspan><tspan dy="-3"> = 1</tspan>' },
    { cx: 325, c: accent2, txt: 's = 10 · SI<tspan dy="3" font-size="8.5">L</tspan><tspan dy="-3"> = 0</tspan>' },
    { cx: 485, c: muted, txt: 's = 00 · hold' },
    { cx: 645, c: success, txt: 's = 11 · load 1001' },
  ]
  for (const m of modes) {
    s += `<text x="${m.cx}" y="567" text-anchor="middle" ${font} font-size="10.5" font-weight="600" fill="${m.c}" ${halo}>${m.txt}</text>`
  }
  s += arrowH(134, 196, 595, accent)
  s += arrowH(294, 356, 595, accent2)
  s += arrowH(454, 516, 595, muted)
  s += arrowH(614, 676, 595, success)
  s += `</svg>`
  return s
}

export const blocks71b: Block[] = [
  { kind: 'heading', text: 'The shift register: bits marching in a line' },
  { kind: 'para', text: 'A shift register is a bank of flip-flops with a new ambition: to move information through *space* as well as time. The wiring is the simplest cascade in this book. The $Q$ output of each stage feeds the $D$ input of the next. One clock line is shared by every stage, so a single pulse tells the whole row to copy its neighbour at once. Picture a line of children, each copying the paper of the child beside them — that is the whole machine. A bit entered at one end walks one seat per pulse. After enough pulses it walks out the other end. The register now remembers not just a word but the *order of arrival*. Nothing else is needed — no mux, no load control, not a gate in the chain. The storage register of 1.6 and the D flip-flop of 6.1, plus a chain of wires, are what made 4.3’s shift-and-add multiplier a row of one-bit slices. The same economy is about to become this chapter’s moving parts.' },
  { kind: 'para', text: 'Fix the convention once and draw it honestly. Our registers are drawn $[Q_3\\ Q_2\\ Q_1\\ Q_0]$ with the MSB on the left — the reading order of every trace in this book. A **right shift** moves each bit one seat toward the LSB end of the drawing. The value in $Q_3$ lands in $Q_2$. Then $Q_2$ lands in $Q_1$, and $Q_1$ lands in $Q_0$. The old value in $Q_0$ is pushed off the end entirely — out of the register at the **serial output** SO. Who refills the empty MSB seat? The **serial input** SI does. That is why every register diagram in this house draws SI entering at the left end and SO leaving at the right. That is also why the drawing law for register diagrams insists that arrows point in the shift direction: the picture and the algebra agree, seat by seat, left to right.' },
  { kind: 'equation', latex: 'Q_k^{+} = Q_{k+1} \\;\\; (k = 0, 1, 2), \\qquad Q_3^{+} = SI, \\qquad SO = Q_0', note: 'The right-shift law for the drawn register $[Q_3\\ Q_2\\ Q_1\\ Q_0]$, where $+$ reads as “the state after the pulse”. Each bit slides one seat toward the LSB end. SI refills the MSB seat. And the oldest bit — the one that has been in the register longest — exits at SO.' },
  { kind: 'para', text: 'Now feed it a word and watch, pulse by pulse. The witness word is 1011, and the honest way to deliver it is **LSB-first**: hold SI at 1 for the first pulse, 1 again for the second, 0 for the third, 1 for the fourth — the SI sequence 1, 1, 0, 1 — into a register cleared to 0000. The four pictures are pinned: $0000 \\to 1000 \\to 1100 \\to 0110 \\to 1011$. Notice the geometry of the arrival, because it never changes: **the first bit in travels farthest**. The first 1 — the LSB — crosses the entire register and comes to rest at $Q_0$. The last bit in — the MSB — arrives last and lands at $Q_3$ without ever having moved. After exactly four pulses, one per bit, the register reads 1011 left to right. The word sits correctly in its seats precisely because the feeding order was chosen to match the seats.' },
  { kind: 'para', text: 'Here is an honesty that diagrams hide and examiners love: *right* and *left* are statements about the drawing, not about the silicon. Walk around the board and look at this same register from the other side. SI now enters at what you would call the right end, and the bits march toward what you would call the left end. The machine has become a left-shift register — without one wire being moved. What is invariant is the structure: SI enters at one end, every bit walks one seat per pulse toward the other end, and SO exits there. This mirror ambiguity is exactly why the universal register of Section 5 names its serial inputs after their *ends* — $SI_R$ and $SI_L$ — rather than after compass directions. It is also why 7.4’s register-transfer language pins its shift verbs to the drawn word, not to the room.' },
  { kind: 'para', text: 'A register, then, has four possible doors. A **serial input** and a **serial output** — one bit per pulse, at the two ends. And a **parallel input** and a **parallel output** — all $n$ bits at once, as in the load register of Section 2 and every storage register since 1.6. Which doors a part wires to its pins decides what the part is *for*. The census of useful combinations is four rows long:' },
  { kind: 'table', caption: 'The four-port census — which doors each register type wires out. A door marked (✓) exists on the die but is not part of the type’s definition. Section 5’s universal register wires out every door at once.', head: ['Type', 'Serial in', 'Serial out', 'Parallel in', 'Parallel out', 'The job it does'], rows: [
    ['**SISO**', '✓', '✓', '—', '—', 'a delay line: $n$ pulses in, the same bits out one word time later'],
    ['**SIPO**', '✓', '(✓)', '—', '✓', 'the receiving end: a word arrives bit by bit, then stands presented all at once'],
    ['**PISO**', '—', '✓', '✓', '—', 'the transmitting end: load the whole word, then send it out bit by bit'],
    ['**PIPO**', '—', '—', '✓', '✓', 'pure storage: the all-at-once register of Section 2'],
  ] },
  { kind: 'para', text: 'Two footnotes keep that census honest. First, every shift register *has* a last stage, and its $Q$ pin exists on the die whether or not it is advertised. Wire it out and a SIPO gains a serial output for free — which is exactly how the transfer of the next section can chain a receiving register onward to a further one. The census lists the doors a part advertises, not the doors the silicon contains. Second — and this is the point the census is quietly making — the four types are not four machines but four *export policies* for one machine. Any shift register that also has Section 2’s parallel-load mux already contains a PIPO, a SIPO and a PISO, with the control lines deciding which role it plays on each pulse. A part that wired out every door and chose its role per pulse would be universal. Section 5 builds exactly that.' },
  { kind: 'para', text: 'Why move bits one seat at a time when Section 2 moved all four in one pulse? Because wires, pins and patience are priced differently in different places. A serial link between two boards spends one data wire instead of $n$ — and 5.5’s package census counted what pins cost. But it pays for the saving in time, as the next section prices exactly: one word costs $n$ pulses to send. Inside one machine, a SISO chain of $n$ stages is a delay line. A bit that enters now walks out $n$ pulses later, in exactly the order bits arrived. That is the physical meaning of first-in-first-out at the bit level. And it is the reason a serial receiver, a digital filter and the pipeline stages of Computer Organization and Architecture all begin life as shift registers.' },
  { kind: 'heading', text: 'Serial transfer: the rotation law' },
  { kind: 'para', text: 'The classic two-register transfer shows the whole idea in one figure. Register A holds the word to be moved. Register B is cleared to receive it. Both are shift-right registers, and both share one clock line, so both shift one seat on the same edge. The economy is in the wiring. A’s SO is connected to *two* destinations at once. It loops back into A’s own SI, so that A circulates its word instead of losing it. And it runs forward into B’s SI, so that B receives a copy of whatever A emits. One serial line, one shared clock. The numbered arrows in the figure trace a single pulse: the bit leaving A0 is duplicated at the junction — one copy re-enters A at A3, the other lands in B at B3.' },
  { kind: 'figure', caption: 'Serial transfer with circulation. Register A (holding 1011) rotates — its SO loops back to its own SI — while the same serial line feeds B’s SI; both registers share one CP. The numbered arrows trace one pulse: the bit leaving A0 (1) is duplicated onto the serial line, re-entering A at SI (2) and landing in B at SI (3). The strip walks all four pulses. A rotates 1011 → 1101 → 1110 → 0111 → 1011 — home again. And B fills 0000 → 1000 → 1100 → 0110 → 1011, ending with A’s original word.', svg: dld71SerialTransferSvg() },
  { kind: 'para', text: 'Follow A alone and ignore B entirely. From 1011 the pinned trace is $1011 \\to 1101 \\to 1110 \\to 0111 \\to 1011$: each pulse performs a rotate-right. Why? Because the bit that falls off the LSB end is wired straight back in at the MSB end — nothing is lost, ever. Four pulses, one per bit, and the word is home. That is the **rotation law**. State the law with its honesty intact: $n$ pulses always restore an $n$-bit word, and *at most* $n$ are needed. A word like 1011, whose three other rotations 1101, 1110 and 0111 are all distinct from it, uses all four. But 7.5’s orbit census will meet words that come home sooner. While you are watching, check the conservation: every state of that trace holds exactly three 1s. Rotation is a permutation of seats, and a permutation cannot change how many seats are occupied. It is the same orbit thinking 6.3 used to group assignment states — here running in hardware.' },
  { kind: 'callout', tone: 'insight', title: 'The rotation law — nothing is lost', text: 'Wire a shift register’s SO back to its own SI and the machine stops being a conveyor and becomes a carousel. In five-year-old words: the bit that tumbles off one end of the merry-go-round climbs back on at the other end, so the ride never loses a rider. The bit that falls off the LSB end is the very bit re-inserted at the MSB end, so an $n$-bit word is always home within $n$ pulses — our 1011 needs all four, because its three other rotations, 1101, 1110 and 0111, are all different from it. The closed loop is why a serial transfer can leave its source intact: A can lend its word to B indefinitely without ever spending it, so the transfer is a copy, not a move. Load the same loop with a single 1 and it is the ring counter of 7.5. Rewire it switch-tail and it is the Johnson counter. One wire of feedback turns storage into sequencing.' },
  { kind: 'para', text: 'Now follow B alone. B starts cleared at 0000 and shifts in whatever the serial line presents. And the line presents A’s SO bit: 1, then 1, then 0, then 1 — A’s word 1011 emitted LSB-first, the very sequence 1, 1, 0, 1 that loaded the witness register of Section 3. So B’s four pictures are not merely similar to Section 3’s; they *are* Section 3’s pictures: $0000 \\to 1000 \\to 1100 \\to 0110 \\to 1011$. The order is not a convention anyone chose — it is forced by the wiring. Whichever bit A ejects first travels farthest inside B, and the farthest seat in a shift register is the LSB. So the first bit out of A is necessarily the first bit deep into B, landing at B’s LSB. Serial transfer between right-shifters is LSB-first because the deep end of one register is the deep end of the other.' },
  { kind: 'example', title: 'Illustration 2. The serial-transfer walk, narrated pulse by pulse', steps: [
    'Take the wiring of the figure. A and B are four-bit shift-right registers sharing one CP, and A’s SO feeds two destinations — A’s own SI (the circulation loop) and B’s SI (the transfer line). A starts holding 1011; B starts cleared at 0000.',
    'So, pulse 1: A’s oldest bit — the LSB, $A_0 = 1$ — leaves at SO and is duplicated onto the serial line. One copy re-enters A at SI; the other lands in B at SI. A becomes 1101; B becomes 1000.',
    'Now, pulse 2: A holds 1101, so its next emitted bit is again 1 — the old $A_0$. A becomes 1110; B becomes 1100. Watch the pattern repeat itself.',
    'Now, pulse 3: A holds 1110 and emits 0. A becomes 0111; B becomes 0110. The 0 crosses the line exactly as the 1s did — a wire carries whatever bit it is handed, meaning or no meaning.',
    'Now, pulse 4: A holds 0111 and emits 1. A becomes 1011 — home, the rotation law verified on the spot: four pulses, four seats, no bit lost. B becomes 1011. Can you see that the two registers now match?',
    'Check the receiving order: B’s SI sequence was 1, 1, 0, 1 — A’s word emitted LSB-first — which is exactly the feeding sequence of Section 3’s witness. So B’s four pictures are those same pictures: $0000 \\to 1000 \\to 1100 \\to 0110 \\to 1011$.',
    'Hence after $n = 4$ pulses A is restored to 1011 and B holds a faithful copy of A’s original word. The transfer is complete, and it was a copy all along: A was never emptied.',
  ], answer: 'A ends at 1011, restored by rotation; B ends at 1011, A’s original word received LSB-first; the transfer cost 4 pulses — one full word time.' },
  { kind: 'para', text: 'Price the transfer honestly and a law falls out. Four bits moved on one wire took four pulses. An $n$-bit word on a serial link takes $n$ pulses — one **word time** — no matter how clever the register is. That is the standing bargain of serial economy: wires and pins traded for clock cycles. The parallel route of Section 2 moves the same $n$ bits in a single pulse, but it spends $n$ data lines and a load control to do it. The serial route spends one line and patience. Neither side of the bargain is free — 5.5’s package census prices the pins, and 7.5’s timing sequences will price the pulses, where word times are generated on purpose by a counter and a decoder. Keep the number visible: one serial transfer of an $n$-bit word costs $n$ pulses. GATE questions have been known to consist of exactly that sentence with a number attached.' },
  { kind: 'heading', text: 'The universal register: one mux, four modes' },
  { kind: 'para', text: 'Section 2 gave each bit a two-way choice — load the new input, or hold the old value — and spent one control line and one 2-to-1 mux per bit to buy it. The engine verified that little law on a 32-row census. Now grow the mux two sizes, and the whole family of this lesson collapses into one part: a 4-to-1 mux before every $D$ input, steered by two select lines $s_1 s_0$ and decoded exactly as 5.3’s decoder atom decodes any two-bit code. Four modes come out, no more and no fewer. Is that completeness luck? No — it is the census argument at the end of this section:' },
  { kind: 'list', items: [
    '**00 · hold.** Every bit keeps its seat: the pulse arrives and nothing moves. Section 2’s hold path, standing alone.',
    '**01 · shift right.** $SI_R$ enters at the MSB end, every bit slides one seat toward the LSB end, and the old LSB leaves at SO. Section 3’s machine, just as we drew it.',
    '**10 · shift left.** $SI_L$ enters at the LSB end, every bit slides one seat toward the MSB end, and the old MSB leaves at SO. Section 3’s machine seen from the other side of the board.',
    '**11 · parallel load.** All $n$ input bits enter at once — Section 2’s load path, standing alone.',
  ] },
  { kind: 'para', text: 'Written as one line per bit, the law is Section 2’s mux law four times over — four product terms, one per mode, each term the select code ANDed with its data source:' },
  { kind: 'equation', latex: "D_i = s_1'\\,s_0'\\,Q_i + s_1'\\,s_0\\,Q_{i+1} + s_1\\,s_0'\\,Q_{i-1} + s_1\\,s_0\\,I_i", note: 'The per-bit law of the universal register: four product terms, one per mode — Section 2’s load-or-hold mux law grown two sizes wider. At the end seats the neighbour is replaced by the serial input: bit 3 takes $SI_R$ where the law writes $Q_{i+1}$, and bit 0 takes $SI_L$ where it writes $Q_{i-1}$. One line per bit, four doors.' },
  { kind: 'para', text: 'The engine walks the full census — all sixteen 4-bit states under all four modes, 64 rows. The table is boring in the best possible way. Every row obeys one of the four laws. Every mode does something definite with every state. And not one don’t-care remains. That last clause deserves a pause, because it inverts 3.4’s habit. There, don’t-cares were *savings* — input combinations the specification let us ignore. Here the two select lines are fully decoded on purpose, so there is no unspecified input to save on. A universal register has no don’t-care rows because a data path cannot afford an instruction that does nothing in particular.' },
  { kind: 'para', text: 'Numbers beat adjectives, so walk the pinned mixed-mode witness — four pulses, four different modes, one register. The register starts at 0110. Pulse 1, $s_1s_0 = 01$ with $SI_R = 1$: shift right. The 1 enters at bit 3, everything slides down one seat, and 0110 becomes 1011. Pulse 2, $s_1s_0 = 10$ with $SI_L = 0$: shift left. A 0 enters at bit 0 and 1011 becomes 0110. Pulse 3, $s_1s_0 = 00$: hold. The pulse arrives and nothing moves — 0110 stays 0110. Pulse 4, $s_1s_0 = 11$ with parallel input 1001: load. 0110 becomes 1001, all four bits in one pulse. The four pictures $0110 \\to 1011 \\to 0110 \\to 0110 \\to 1001$ are pinned, and the middle holds a small honesty. The right-then-left pair returns to 0110 only because the serial inputs happened to match the bits pushed out. The 0 that fell off the right end was replaced by $SI_L = 0$, and the 1 that entered at bit 3 fell back out at the top. Undo-by-accident is a property of this trace. The guaranteed round trip is circulation, which needs the loop closed.' },
  { kind: 'figure', caption: 'The universal register as a wiring diagram. One bit-slice: a 4-to-1 mode mux feeds $D_i$ of flip-flop $Q_i$, with its four inputs colour-matched to the four modes the $s_1s_0$ decode issues — $Q_i$ (00, hold), the right neighbour $Q_{i+1}$ (01, shift-right), the left neighbour $Q_{i-1}$ (10, shift-left), the parallel bit $I_i$ (11, load). At the end seats, bit 3 takes $SI_R$ and bit 0 takes $SI_L$. The strip runs the pinned mixed-mode witness: 0110 shifts right to 1011, shifts left back to 0110, holds, then loads 1001.', svg: dld71UniversalSvg() },
  { kind: 'para', text: 'Why call it universal? Because every row of the four-port census is a standing configuration of this one part, and so is every manoeuvre of this lesson. Park the select lines at 00 between loads, and it is a PIPO storage register. Load 11 once, then read all four Q’s after four 01 pulses, and it is a SIPO receiver — Section 3’s witness, played on a different instrument. Load 11 once, then pulse 10 four times, and it is a PISO transmitter. Wire its SO back to its SI as in Section 4, and mode 01 becomes rotate-right — the rotation law is the universal register with one feedback wire. And because the mode is chosen *per pulse*, manoeuvres compose into programs: copy, rotate, serialize, deserialize, exchange two words through a third. Each is a short sequence of four-symbol instructions. That is exactly the register-transfer idea that 7.4 formalises into a language, that Computer Organization and Architecture banks as the register file, and that chapter 9 will type as HDL shift operators. The price of the quartet is one 4-to-1 mux per bit — a modest gate bill by 2.4’s census — and it buys every data-path verb the machine has.' },
  { kind: 'callout', tone: 'warn', title: 'Two ends, two serial inputs — do not swap them', text: 'The universal register has a serial input at each end: $SI_R$ enters at the MSB side and belongs to shift-right; $SI_L$ enters at the LSB side and belongs to shift-left. Feed your line into the wrong end and every word arrives mirrored — a 1011 delivered LSB-first to the wrong end is read out as 1101, its left-to-right reversal. The same discipline governs the select lines: $s_1 s_0$ must be stable at the clock edge, exactly the setup requirement of 6.1’s triggering census. A mode changed mid-pulse is a race between gates, and a race is won by whichever wire happens to be shortest. The exam habit is worth forming now: before touching any register problem, write down which end is which.' },
  { kind: 'para', text: 'One more habit before the flagship, and it is the one this section has been quietly teaching. Read a mode table by asking what the *select lines* do, never what the register wants — the register is always willing; the select lines decide. The next section exercises that habit at speed. It wires one full adder of 4.2 and one carry flip-flop of 6.1 between two shifting registers, and lets the machine add serially — one bit, one carry, one pulse at a time. That is 4.3’s shift-and-add discipline compressed into a single bit-slice, with an overflow witness that shows where the fifth bit goes when four seats are full.' },
]

// ==================== seat 71 — part-dld71-c.ts ====================

// ---------------------------------------------------------------------------
// Seat 7.1 — part C (sections 6-7 + quiz + exercises): the serial-adder
// flagship and the close. CS RUN 30 swarm. Carries Illustration 3 (the
// 0111 + 0011 walk with every carry narrated), the two assigned solution
// figures (the serial-adder bit-slice and the four-port family strip),
// quiz V-DLD71 (pinned key [1, 3, 0, 4, 2]) and the lesson exercises.
// ---------------------------------------------------------------------------

export function dld71SerialAdderSvg(aWord = '0111', bWord = '0011'): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const warn = '#d97706'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const arrR = (x: number, y: number, c: string) =>
    `<path d="M ${x - 7} ${y - 4} L ${x} ${y} L ${x - 7} ${y + 4} Z" fill="${c}"></path>`
  const arrD = (x: number, y: number, c: string) =>
    `<path d="M ${x - 4} ${y - 7} L ${x} ${y} L ${x + 4} ${y - 7} Z" fill="${c}"></path>`
  const arrU = (x: number, y: number, c: string) =>
    `<path d="M ${x - 4} ${y + 7} L ${x} ${y} L ${x + 4} ${y + 7} Z" fill="${c}"></path>`
  const cpTri = (x: number, y: number) =>
    `<path d="M ${x - 6} ${y} L ${x} ${y - 8} L ${x + 6} ${y} Z" fill="${muted}"></path>`
  // one 4-bit right-shift register: LSB cell tinted (it feeds the adder),
  // position labels below, the drawn word inside, MSB on the left
  const register = (x0: number, y0: number, positions: string[], vals: string[], label: string) => {
    let r = ''
    r += `<rect x="${x0 + 180}" y="${y0}" width="60" height="36" fill="${accent}" fill-opacity="0.12"></rect>`
    r += `<rect x="${x0}" y="${y0}" width="240" height="36" fill="none" stroke="${ink}" stroke-width="1.4"></rect>`
    for (let i = 1; i <= 3; i++)
      r += `<path d="M ${x0 + 60 * i} ${y0} V ${y0 + 36}" stroke="${muted}" stroke-width="1"></path>`
    for (let i = 0; i < 4; i++) {
      r += `<text x="${x0 + 30 + 60 * i}" y="${y0 + 23}" text-anchor="middle" font-size="14" fill="${ink}" ${halo}>${vals[i]}</text>`
      r += `<text x="${x0 + 30 + 60 * i}" y="${y0 + 50}" text-anchor="middle" font-size="10" fill="${muted}">${positions[i]}</text>`
    }
    r += `<text x="${x0}" y="${y0 - 8}" font-size="10.5" fill="${muted}">${label}</text>`
    return r
  }
  const av = aWord.split('')
  const bv = bWord.split('')
  let s = ''
  s += `<svg viewBox="0 0 700 330" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="The serial-adder bit-slice: two shift registers A and B present their least significant bits to a single full adder; the sum bit S loops back into register A at its most significant bit while a carry D flip-flop banks each carry-out and feeds it back as the next carry-in.">`
  s += `<text x="350" y="22" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>the serial adder — one full adder, one carry D flip-flop</text>`
  // ---- the sum-bit feedback: FA output S → top rail → serial-in of A (MSB side)
  s += `<path d="M 590 104 H 660 V 44 H 36 V 82 H 65" fill="none" stroke="${success}" stroke-width="1.8"></path>`
  s += arrR(72, 82, success)
  s += `<text x="354" y="37" text-anchor="middle" font-size="10" fill="${muted}" ${halo}>the sum bit S loops back into A at A4 (MSB side)</text>`
  s += `<text x="40" y="75" font-size="9.5" fill="${muted}" ${halo}>SI</text>`
  // ---- the two operand registers (MSB left, LSB right, shift right = SO side right)
  s += register(72, 64, ['A4', 'A3', 'A2', 'A1'], av, 'register A — the sum rebuilds it at A4')
  s += register(72, 148, ['B4', 'B3', 'B2', 'B1'], bv, 'register B — drains as it feeds')
  s += `<path d="M 24 166 H 65" fill="none" stroke="${muted}" stroke-width="1.6"></path>`
  s += arrR(72, 166, muted)
  s += `<text x="26" y="158" font-size="9.5" fill="${muted}" ${halo}>SI = 0</text>`
  // ---- SO wires: LSB of each register feeds the full adder
  s += `<path d="M 312 82 H 430 V 108 H 466" fill="none" stroke="${accent}" stroke-width="1.8"></path>`
  s += arrR(470, 108, accent)
  s += `<text x="318" y="76" font-size="9.5" fill="${muted}" ${halo}>SO</text>`
  s += `<path d="M 312 166 H 466" fill="none" stroke="${accent2}" stroke-width="1.8"></path>`
  s += arrR(470, 166, accent2)
  s += `<text x="318" y="160" font-size="9.5" fill="${muted}" ${halo}>SO</text>`
  // ---- shared CP: clock triangles on all three boxes
  s += cpTri(302, 100)
  s += `<text x="316" y="104" font-size="9.5" fill="${muted}" ${halo}>CP</text>`
  s += cpTri(302, 184)
  s += `<text x="316" y="188" font-size="9.5" fill="${muted}" ${halo}>CP</text>`
  // ---- the full adder
  s += `<rect x="470" y="84" width="120" height="112" fill="${accent2}" fill-opacity="0.08" stroke="${accent2}" stroke-width="1.5"></rect>`
  s += `<text x="530" y="136" text-anchor="middle" font-size="15" font-weight="600" fill="${ink}" ${halo}>FA</text>`
  s += `<text x="530" y="154" text-anchor="middle" font-size="9.5" fill="${muted}" ${halo}>full adder</text>`
  s += `<text x="478" y="103" font-size="10.5" fill="${ink}" ${halo}>x</text>`
  s += `<text x="478" y="161" font-size="10.5" fill="${ink}" ${halo}>y</text>`
  s += `<text x="580" y="99" text-anchor="end" font-size="10.5" fill="${ink}" ${halo}>S</text>`
  s += `<text x="528" y="191" text-anchor="end" font-size="9.5" fill="${muted}" ${halo}>Cout</text>`
  // ---- the carry D flip-flop: Cout → D, Q → Cin, one pulse of memory
  s += `<path d="M 530 196 V 248" fill="none" stroke="${warn}" stroke-width="1.8"></path>`
  s += arrD(530, 252, warn)
  s += `<text x="518" y="249" text-anchor="end" font-size="10" fill="${ink}" ${halo}>D</text>`
  s += `<rect x="440" y="252" width="170" height="44" fill="${warn}" fill-opacity="0.10" stroke="${warn}" stroke-width="1.5"></rect>`
  s += `<text x="525" y="268" text-anchor="middle" font-size="10.5" fill="${ink}" ${halo}>carry D flip-flop</text>`
  s += `<text x="525" y="286" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>Q = 0</text>`
  s += `<path d="M 440 274 H 424 V 216 H 494 V 200" fill="none" stroke="${warn}" stroke-width="1.8"></path>`
  s += arrU(494, 196, warn)
  s += `<text x="418" y="278" text-anchor="end" font-size="10.5" fill="${ink}" ${halo}>Q</text>`
  s += `<text x="506" y="212" font-size="10" fill="${muted}" ${halo}>Cin</text>`
  s += cpTri(598, 296)
  s += `<text x="592" y="312" font-size="9.5" fill="${muted}" ${halo}>CP</text>`
  s += `</svg>`
  return s
}

export function dld71FamilyStripSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const arrR = (x: number, y: number) =>
    `<path d="M ${x - 7} ${y - 4} L ${x} ${y} L ${x - 7} ${y + 4} Z" fill="${accent}"></path>`
  const arrD = (x: number, y: number) =>
    `<path d="M ${x - 4} ${y - 7} L ${x} ${y} L ${x + 4} ${y - 7} Z" fill="${accent}"></path>`
  const ok = '<tspan fill="#059669">✓</tspan>'
  const no = '<tspan fill="#64748b">✗</tspan>'
  const word = ['1', '0', '1', '1']
  const panels = [
    { x0: 20, name: 'SISO', tag: 'serial in · serial out', si: true, so: true, pi: false, po: false },
    { x0: 205, name: 'SIPO', tag: 'serial in · parallel out', si: true, so: false, pi: false, po: true },
    { x0: 390, name: 'PISO', tag: 'parallel in · serial out', si: false, so: true, pi: true, po: false },
    { x0: 575, name: 'PIPO', tag: 'parallel in · parallel out', si: false, so: false, pi: true, po: true },
  ]
  let s = ''
  s += `<svg viewBox="0 0 760 184" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="The four-port register family: four panels SISO, SIPO, PISO and PIPO, each register holding the word 1011, with arrows marking which ports exist — a serial or parallel input, a serial or parallel output — and a port census line under each panel.">`
  s += `<text x="380" y="17" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>the four-port family — the witness word 1011 through each door</text>`
  for (const sep of [195, 380, 565])
    s += `<path d="M ${sep} 26 V 168" stroke="${muted}" stroke-width="1" opacity="0.25"></path>`
  for (const p of panels) {
    const cx = p.x0 + 82.5
    const bx = p.x0 + 26.5
    s += `<text x="${cx}" y="44" text-anchor="middle" font-size="13" font-weight="600" fill="${ink}" ${halo}>${p.name}</text>`
    s += `<text x="${cx}" y="57" text-anchor="middle" font-size="8.5" fill="${muted}">${p.tag}</text>`
    s += `<rect x="${bx}" y="86" width="112" height="28" fill="${accent}" fill-opacity="0.07" stroke="${ink}" stroke-width="1.2"></rect>`
    for (let i = 1; i <= 3; i++)
      s += `<path d="M ${bx + 28 * i} 86 V 114" stroke="${muted}" stroke-width="1"></path>`
    for (let i = 0; i < 4; i++)
      s += `<text x="${bx + 14 + 28 * i}" y="105" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>${word[i]}</text>`
    if (p.si) {
      s += `<path d="M ${p.x0 + 6} 100 H ${bx - 1}" fill="none" stroke="${accent}" stroke-width="1.8"></path>`
      s += arrR(bx, 100)
      s += `<text x="${p.x0 + 2}" y="93" font-size="9.5" fill="${muted}" ${halo}>SI</text>`
    }
    if (p.so) {
      s += `<path d="M ${bx + 112} 100 H ${p.x0 + 152}" fill="none" stroke="${accent}" stroke-width="1.8"></path>`
      s += arrR(p.x0 + 159, 100)
      s += `<text x="${p.x0 + 139.5}" y="123" font-size="9.5" fill="${muted}" ${halo}>SO</text>`
    }
    if (p.pi) {
      for (let i = 0; i < 4; i++) {
        s += `<path d="M ${bx + 14 + 28 * i} 72 V 85" fill="none" stroke="${accent}" stroke-width="1.8"></path>`
        s += arrD(bx + 14 + 28 * i, 86)
      }
      s += `<text x="${p.x0 + 8}" y="69" font-size="9.5" fill="${muted}" ${halo}>PI</text>`
    }
    if (p.po) {
      for (let i = 0; i < 4; i++) {
        s += `<path d="M ${bx + 14 + 28 * i} 114 V 127" fill="none" stroke="${accent}" stroke-width="1.8"></path>`
        s += arrD(bx + 14 + 28 * i, 128)
      }
      s += `<text x="${p.x0 + 8}" y="127" font-size="9.5" fill="${muted}" ${halo}>PO</text>`
    }
    s += `<text x="${cx}" y="156" text-anchor="middle" font-size="10" fill="${ink}">SI ${p.si ? ok : no} · SO ${p.so ? ok : no} · PI ${p.pi ? ok : no} · PO ${p.po ? ok : no}</text>`
  }
  s += `</svg>`
  return s
}

export const blocks71c: Block[] = [
  // ------------------------------------------------------------- section 6
  { kind: 'heading', text: 'Serial addition — the flagship' },
  { kind: 'para', text: 'Chapter 4 built the full adder and then chased speed: 4.2 chained one adder per bit position into the parallel ripple, and 4.3 showed a column-at-a-time walk through the shift-and-add discipline. The serial adder takes the second road to its end. It is the flagship application of this whole lesson — the construction the exam returns to year after year. The machine has exactly two parts: ONE full adder and ONE carry D flip-flop. Two shift registers hold the operands, A and B. Both shift right one position per pulse, so the least significant bits present themselves to the single full adder first. As A spends each bit at its LSB end, the freshly computed sum bit re-enters at the MSB end of A. The first operand is consumed from the bottom while the answer is built from the top. When the walk ends, A holds the sum where its first operand used to live.' },
  { kind: 'para', text: 'The single flip-flop is the whole trick, so be precise about what it must remember. A carry-out belongs to the NEXT column of the addition. But in a serial machine the next column does not exist yet — it arrives one pulse later. So the carry-out is banked in a D flip-flop whose Q output feeds straight back as the carry-in: the debt owed to the coming column is held for exactly one pulse. On every pulse the bit-slice evaluates the two equations of 4.2 — $S = x \\oplus y \\oplus C_{in}$ and $C_{out} = xy + xC_{in} + yC_{in}$ — on whatever bits the registers happen to be presenting. Then one clock edge does three things at once. A and B shift. The sum bit slides into the top of A. The flip-flop loads the new carry. That shared edge is not a convenience — it is the machine\'s correctness, and the exercises will put it on trial.' },
  { kind: 'formula', name: 'The serial-adder step law', latex: 'S_i = x_i \\oplus y_i \\oplus c_i, \\qquad c_{i+1} = x_i y_i + x_i c_i + y_i c_i', note: 'One column of the addition per pulse. The carry flip-flop banks each carry-out and hands it back as the very next pulse\'s carry-in — one pulse of memory, spent again and again.' },
  { kind: 'para', text: 'Now walk the pinned flagship with the ledger open. A starts at 0111 (7), B at 0011 (3), and the carry flip-flop is cleared to 0. Four pulses later A holds the sum. Read the "A after" column of the table and watch the answer assemble itself from the top down, one bit per pulse. Notice especially pulse 2, where three ones meet at once: both operand bits and the banked carry in a single column.' },
  { kind: 'table', caption: 'The pinned serial-adder walk — 0111 + 0011, four pulses, every bit and every carry on show.', head: ['Pulse', 'A before', 'B before', 'Carry in', 'Sum bit S', 'Carry out', 'A after'], rows: [
    ['1', '$0111$', '$0011$', '0', '$0$', '$1$', '$0011$'],
    ['2', '$0011$', '$0001$', '1', '$1$', '$1$', '$1001$'],
    ['3', '$1001$', '$0000$', '1', '$0$', '$1$', '$0100$'],
    ['4', '$0100$', '$0000$', '1', '$1$', '$0$', '$1010$'],
  ] },
  { kind: 'example', title: 'Illustration 3. The serial-adder walk 0111 + 0011 = 1010 — every carry narrated', steps: [
    'Take the starting position: A = 0111, B = 0011, carry flip-flop 0 — and the LSBs face the adder first: a 1 from A and a 1 from B.',
    'So, pulse 1: $1 + 1 + 0 = 10$ — sum bit 0, carry-out 1. The 0 slides into A4 while A\'s own bits step down. A = 0011, B = 0001, and the flip-flop now holds 1.',
    'Now, pulse 2: $1 + 1 + 1 = 11$ — sum bit 1, carry-out 1. Three ones at once: the column overflows, and the flip-flop\'s banked carry is the third input. A = 1001, B = 0000. See how the debt came back just when it was needed?',
    'Now, pulse 3: $1 + 0 + 1 = 10$ — sum bit 0, carry-out 1. B has drained to zero, so the addition continues on A\'s remaining bits and the carried debt alone. A = 0100.',
    'Check pulse 4: $0 + 0 + 1 = 1$ — sum bit 1, carry-out 0. The debt is paid. The last column leaves nothing to bank, and the flip-flop ends at 0.',
    'Hence the sum bits arrived LSB-first as 0, 1, 0, 1 and landed top-down in A, so A ends holding $1010 = 10$ with the carry flip-flop reading 0. The machine computed 7 + 3 = 10 and stopped clean.',
  ], answer: 'A ends holding 1010 = 10 with the carry flip-flop at 0; the sum bits were 0, 1, 0, 1 LSB-first and the carries-out 1, 1, 1, 0.' },
  { kind: 'para', text: 'Now make the answer too big for the register and watch the machine stay honest. Take A = 1011 (11) and B = 0110 (6). The true sum is 17, and 17 in binary is 10001 — five bits, one too many for a four-bit register. The same four pulses run as before. The sum bits come out LSB-first as 1, 0, 0, 0 with carries-out 0, 1, 1, 1, so A ends holding 0001 — and the final carry-out, a 1, stands in the carry flip-flop. Nothing was truncated. The register holds the low four bits and the flip-flop holds the fifth, and read together they spell 10001 = 17. An examiner\'s favourite question — where did the overflow go? — is answered in advance. The serial adder never loses the fifth bit, because after the last pulse the carry flip-flop IS the fifth bit.' },
  { kind: 'para', text: 'The lineage deserves one paragraph of precision. From 4.2 comes the bit-slice itself — the full adder, pins unchanged: x and y from the two registers, the carry-in from the flip-flop, the sum back into A. From 4.3 comes the discipline: shift-and-add processed one column per step with a running result held in a register, and the serial adder is that discipline compressed into one bit-slice. Addition is the shift-and-add walk with the running result arriving bit by bit at the top of A. The parallel ripple and this machine compute the same ledger, column by column. The difference is where each carry travels. The ripple chains its carries through space — one full adder per column, carry wires between them. The serial adder chains its carries through time — one adder, each carry parked in a flip-flop for exactly one pulse. That is the whole trade: hardware for clock cycles, four full adders against four pulses, and the word time of section 4 returning as the rent.' },
  { kind: 'callout', tone: 'exam', title: 'The serial adder — the exam repeat', text: 'This machine is a GATE favourite because one small diagram carries three testable ideas. First the composition: one full adder plus one carry D flip-flop — know it cold, and know WHY one adder suffices (only one column exists per pulse). Second the walk: rehearse 0111 + 0011 until the ledger is reflex — sum bits 0, 1, 0, 1 LSB-first, carries-out 1, 1, 1, 0, A ending at 1010 with the flip-flop at 0. Third the overflow reading: for 1011 + 0110 = 10001 the register ends at 0001 and the carry flip-flop holds the fifth bit — the answer is split, not lost, and the option claiming the register itself holds 10001 is the planted trap. Practise drawing the block diagram from memory: two right-shifting registers, the full adder, the carry loop, the sum line back into A at the MSB.' },
  // ------------------------------------------------------------- section 7
  { kind: 'heading', text: 'The close: registers are the working memory' },
  { kind: 'para', text: 'Step back and the whole lesson is one idea wearing six costumes. A register is n flip-flops plus the gates that decide when and how new information enters — the atoms of 6.1 banked into words. The parallel-load law $d_i = L \\cdot I_i + L\' \\cdot Q_i$ is the door policy: a mux stands in front of every D pin, so the clock alone never decides anything. The shift chain is motion. Fed the witness word 1011 LSB-first, the zeroed register walked 0000 → 1000 → 1100 → 0110 → 1011. Serial transfer is motion between machines. A circulated 1011 home in four pulses — the rotation law, n pulses restore the word — while B received it bit by bit. The universal register bundled every maneuver onto two select lines, and the serial adder put the family to work on arithmetic. Together they are the working memory of a machine: what is being computed right now lives in registers — small, fast, and few. Six costumes, one costume-maker.' },
  { kind: 'para', text: 'The next lessons bank this working memory into ever larger machines. Lesson 7.2 wires registers to walk their own code — a counter is a register whose next state is computed from its present one, the design pipeline of 6.4 turned into silicon. Lesson 7.3 multiplies registers by the thousand and addresses them. The memory unit is the parallel-load law at scale, selected by the decoders of 5.3, granting the read-only fabrics of 5.4 the write line they always lacked. Lesson 7.4 names the moves in a register-transfer language. The loads, shifts and adds of this lesson become the operators of a notation that every later machine speaks. Computer Organization and Architecture then photographs the same family from the programmer\'s side as the register file. Beyond, chapter 8 removes the clock and asks what survives, and chapter 9 writes it all in HDL — the shift register is the first RTL module every FPGA engineer meets. The atoms became machines in this chapter; the machines become a memory next.' },
  { kind: 'callout', tone: 'exam', title: 'The GATE lens', text: 'Shift-register traces and mode tables are among the fastest marks in the Digital Logic section — recall speed, not invention. So drill four things until they are reflex. The witness feed: SI pulses 1, 1, 0, 1 on a zeroed register must produce 0000 → 1000 → 1100 → 0110 → 1011 without a pause. The mode table: $s_1s_0$ = 00 hold, 01 shift-right, 10 shift-left, 11 load — translate on sight, and remember that the serial input enters at the end opposite the leaving bit. The serial-adder pair of witnesses: the clean walk 0111 + 0011 ending 1010 with carry 0, and the overflow 1011 + 0110 ending 0001 with the fifth bit in the flip-flop. And the four-port census: SISO, SIPO, PISO, PIPO — name the two ports of each, in order. Every one of these is a table you already own.' },
  // ------------------------------------------------------------------- quiz
  { kind: 'heading', text: 'Check yourself' },
  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'A four-bit register holds 0110 while its parallel input bus carries 1011. The control line reads Load = 1, and one clock pulse arrives. What does the register hold afterwards?', options: [
      '0110 — the hold path wins whenever an input word is present',
      '1011 — with Load = 1 the mux before each D pin steers the input bit onto the data path',
      '0011 — the register XORs the input word onto its contents',
      '1011, but only after a second pulse — the mux needs one pulse to notice L',
      'undefined — asserting Load with an input present is a conflict the register cannot resolve',
    ], answer: 1, explain: 'The parallel-load law is $d_i = L \\cdot I_i + L\' \\cdot Q_i$. With $L = 1$ every mux output equals its input bit, so the pulse writes 1011 — the engine\'s first witness, option 1. Option 0 inverts the control sense: the hold path wins when $L = 0$, which is the engine\'s second witness (input 1011 present, register still 0110). Option 2 invents an XOR the wiring does not contain — the mux selects, it never combines. Option 3 mistakes the mux for a clocked element: it is combinational, so L acts on the very pulse it is present for. Option 4 imagines a conflict. The law resolves every case, and that exhaustiveness is exactly why the 32-row census closes green.' },
    { q: 'A display driver must catch a word that arrives one bit per pulse down a single wire, then show all four bits at once. Which register type is the job, and how long does the capture take?', options: [
      'SISO — it can hold the word, but the display would still read one bit at a time',
      'PISO — it loads a word in one pulse, but its output door is serial, so the display still reads bit by bit',
      'PIPO — its outputs are parallel, but it has no serial input door for the arriving wire',
      'SIPO — the word enters bit by bit, and after 4 pulses all four bits stand on the parallel outputs together',
      'SISO with a decoder on its serial output — the decoder rebuilds the four bits in a single pulse',
    ], answer: 3, explain: 'The census names each type by its two ports, in order: SIPO is serial-in, parallel-out — the serial-to-parallel converter the job asks for — and a four-bit word takes 4 pulses to enter, the word time: option 3. Option 0: SISO stores the word, but its only door out is SO, so the display could never see all four bits at once. Option 1 names the opposite converter — PISO turns a parallel word into a serial stream, which serves the transmitter, not the receiver. Option 2 fails on the input side: PIPO loads all bits at once, which a single serial wire cannot deliver. Option 4 confuses space with time: a decoder selects among wires that all carry values NOW, while a serial stream\'s bits exist at different times. No combinational circuit can gather them, and that gathering is precisely the register\'s four pulses. (The universal register of section 5 contains an SIPO among its modes — the census type is the dedicated, pure form.)' },
    { q: 'The serial adder of the flagship walk is built from —', options: [
      'one full adder and one carry D flip-flop',
      'four full adders and no flip-flops',
      'one half adder and one carry D flip-flop',
      'one full adder and four carry flip-flops',
      'two shift registers alone — the carries need no memory',
    ], answer: 0, explain: 'Because the operands present one bit position per pulse, a single full adder serves every column in turn. And because each carry-out must survive exactly one pulse to meet the next column, one D flip-flop — D wired to the carry-out, Q wired back as the carry-in — is the entire carry memory: option 0. Option 1 is chapter 4.2\'s parallel ripple, all columns at once — the very hardware the serial machine exists to avoid. Option 2\'s half adder has no carry-in pin, so the banked carry could never re-enter the addition. Option 3 keeps the parallel mindset: the same flip-flop is reused every pulse — time is doing the work that four flip-flops would do in space. Option 4 deletes the memory and with it the addition: without carries the machine computes $0111 \\oplus 0011 = 0100 = 4$, not $1010 = 10$.' },
    { q: 'The machine runs 1011 (11) + 0110 (6). After the fourth pulse, register A and the carry flip-flop read —', options: [
      'A = 10001 — the register grew a fifth cell for the answer',
      'A = 0001 with the carry flip-flop at 0 — seventeen fits in four bits',
      'A = 0000 with the carry flip-flop at 1 — seventeen wraps to zero, the carry flagging it',
      'A = 1010 with the carry flip-flop at 1 — the first walk\'s answer with a stray carry',
      'A = 0001 with the carry flip-flop at 1 — together they spell 10001 = 17, the fifth bit kept',
    ], answer: 4, explain: 'The columns run 1 + 0 + 0 = 1, then 1 + 1 + 0 = 10, then 0 + 1 + 1 = 10, then 1 + 0 + 1 = 10: sum bits LSB-first 1, 0, 0, 0 and carries-out 0, 1, 1, 1 — so A ends at 0001 and the last carry-out stands in the flip-flop: option 4, the pinned overflow witness. Option 0 asks silicon to stretch: four cells hold four bits, always. Option 1 quietly loses the fifth bit and would read the answer as 1. Option 2 describes a modulo-16 counter, not an adder — the register-plus-carry pair keeps all of 17; nothing wrapped. Option 3 splices the two pinned walks together: 1010 with carry 0 was the 7 + 3 result, while this walk\'s register genuinely ends at 0001 with a genuine 1 in the flip-flop. Keep the fifth bit, and the answer stays whole.' },
    { q: 'A four-bit universal register holds 0110. Four pulses arrive: $s_1s_0$ = 01 with $SI_R$ = 1, then $s_1s_0$ = 10 with $SI_L$ = 0, then $s_1s_0$ = 00, then $s_1s_0$ = 11 with parallel input 1001. The contents trace —', options: [
      '0110 → 0011 → 0110 → 0110 → 1001',
      '0110 → 1011 → 0111 → 0110 → 1001',
      '0110 → 1011 → 0110 → 0110 → 1001',
      '0110 → 1011 → 0110 → 1011 → 1001',
      '0110 → 1110 → 0110 → 0110 → 1001',
    ], answer: 2, explain: 'Translate each pulse by the mode table: 01 shift-right with $SI_R = 1$ puts the 1 into the MSB and steps the rest down — 0110 → 1011; 10 shift-left with $SI_L = 0$ drops the leading 1 and slides 0 in at the bottom — 1011 → 0110; 00 holds — 0110; 11 loads — 1001: option 2, the pinned witness. Option 0\'s first step rotates instead of shifting — the fallen LSB wrapped round into the MSB while the given $SI_R = 1$ was ignored (0011 is exactly rotate-right of 0110). Option 1\'s second step rotates too: 0111 is rotate-left of 1011, the departing MSB sneaking in at the bottom instead of the given $SI_L = 0$. Option 3\'s third step shifts again under a hold code — 00 must preserve 0110 exactly; the census is a commitment, not a suggestion. Option 4\'s first step never shifts at all: 1110 is 0110 with $SI_R$ merely OR-ed into the MSB — the cascade connection is what moves the other three bits.' },
  ] },
  // -------------------------------------------------------------- exercises
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Run the flagship on paper. The serial adder starts with A = 0111 (7), B = 0011 (3), and the carry flip-flop cleared. (a) For each of the four pulses, write the two operand bits, the carry-in, the sum bit and the carry-out. (b) What do A and the carry flip-flop hold after the fourth pulse? (c) Where has B gone, and why?', solution: [
        'Take the starting ledger: A = 0111, B = 0011, carry flip-flop 0. The registers present LSBs first, so pulse 1 adds A\'s 1 to B\'s 1 with carry-in 0.',
        'So, run the columns: pulse 1 computes $1 + 1 + 0 = 10$ — sum 0, carry-out 1. Pulse 2 computes $1 + 1 + 1 = 11$ — sum 1, carry-out 1. Pulse 3 computes $1 + 0 + 1 = 10$ — sum 0, carry-out 1. Pulse 4 computes $0 + 0 + 1 = 1$ — sum 1, carry-out 0.',
        'Now, follow register A as the sum bits re-enter at A4. The trace is 0111 → 0011 → 1001 → 0100 → 1010, while B drains 0011 → 0001 → 0000 → 0000 as zeros fill in behind it.',
        'Check the assembly order: the sum bits were computed LSB-first as 0, 1, 0, 1 and they landed top-down in A, so A\'s final word reads 1010 — with the carry flip-flop left holding the final carry-out, 0. Nothing fell off the bottom unaccounted.',
        'Hence (a) the four columns above — sum bits 0, 1, 0, 1 with carries-out 1, 1, 1, 0; (b) A = 1010 = 10 and the carry flip-flop reads 0, the machine having computed 7 + 3 = 10; (c) B has drained to 0000 — it was consumed one bit per pulse from the LSB end, every bit of it having passed through the full adder.',
      ], answer: 'A ends at 1010 = 10 with the carry flip-flop at 0; the sum bits arrived LSB-first as 0, 1, 0, 1 with carries-out 1, 1, 1, 0, and B drained to 0000.', figures: [
        { caption: 'The bit-slice at the start of the walk: A = 0111 and B = 0011 present their LSBs — 1 and 1 — to the single full adder, while the cleared carry flip-flop supplies 0. The sum line S loops back into A at A4.', svg: dld71SerialAdderSvg() },
      ] },
      { q: 'The four-port census, both directions. (a) Which register type turns a serial stream into a parallel word, and which does the reverse? (b) A PISO register is parallel-loaded with 1011 in one pulse, then clocked four times with 0 entering behind. List the bits that leave SO in order, and the register\'s contents after each pulse. (c) What does the SISO type buy, given that it has neither parallel door?', solution: [
        'Take the census literally — each type is named by its ports, in order. SIPO is serial-in, parallel-out, the serial-to-parallel door. PISO is parallel-in, serial-out, the reverse.',
        'So, load the PISO: one pulse writes 1011 into the four cells — the parallel-load law doing in one pulse what the shift chain did in four in section 3. One big gulp instead of four sips.',
        'Now, drain it: SO serves the LSB first, so the bits leave in the order 1, 1, 0, 1 — the same LSB-first order in which the witness word entered the shift register — and the register walks 1011 → 0101 → 0010 → 0001 → 0000. It empties politely, one bit per pulse.',
        'Check the census line for the SISO: neither parallel port exists, so the word must leave the way it came — but the register stores it meanwhile, and its pin bill is one SI, one SO and the clock. That is the cheapest bill in the family.',
        'Hence (a) SIPO and PISO; (b) SO emits 1, 1, 0, 1 LSB-first and the register drains 1011 → 0101 → 0010 → 0001 → 0000; (c) the SISO buys the serial economy at its purest — storage for the minimum of wires, the same trade section 4 priced as fewer wires, more time.',
      ], answer: '(a) SIPO converts serial to parallel, PISO the reverse; (b) SO emits 1, 1, 0, 1 LSB-first and the register drains to 0000; (c) storage with the fewest pins — the serial economy in its purest form.', figures: [
        { caption: 'The four-port family strip: the witness word 1011 held in each of SISO, SIPO, PISO and PIPO, the existing ports drawn as arrows, and the port census line — SI, SO, PI, PO — beneath each panel. Count the doors, and you know the part.', svg: dld71FamilyStripSvg() },
      ] },
    ] },
    { level: 'L2', questions: [
      { q: 'The overflow witness. Run the serial adder on A = 1011 (11) and B = 0110 (6), carry flip-flop cleared. (a) Write each column — operand bits, carry-in, sum bit, carry-out. (b) What do A and the carry flip-flop hold after pulse 4? (c) Read the machine\'s complete answer and say why nothing was lost.', solution: [
        'Take the ledger: A = 1011, B = 0110, carry flip-flop 0 — the LSBs 1 and 0 meet first.',
        'So, the columns: pulse 1 computes $1 + 0 + 0 = 1$ — sum 1, carry-out 0. Pulse 2 computes $1 + 1 + 0 = 10$ — sum 0, carry-out 1. Pulse 3 computes $0 + 1 + 1 = 10$ — sum 0, carry-out 1. Pulse 4 computes $1 + 0 + 1 = 10$ — sum 0, carry-out 1.',
        'Now, assemble: the sum bits arrived LSB-first as 1, 0, 0, 0, so A ends holding 0001 — while the fourth carry-out, a 1, stands in the carry flip-flop with no column left to serve. It waits there, patiently.',
        'Check against arithmetic: 11 + 6 = 17 = 10001, a five-bit answer — and the machine holds precisely that: 0001 in the register and the leading 1 in the flip-flop. Split the answer in two, and you have read it whole.',
        'Hence (a) sum bits 1, 0, 0, 0 with carries-out 0, 1, 1, 1; (b) A = 0001 and the carry flip-flop reads 1; (c) the full answer is 10001 = 17 — the fifth bit was never at risk, because the carry flip-flop is a standing home for it: the serial adder overflows loudly, not silently.',
      ], answer: 'A = 0001 with the carry flip-flop at 1 — together 10001 = 17; the sum bits were 1, 0, 0, 0 LSB-first with carries-out 0, 1, 1, 1.', figures: [
        { caption: 'The same bit-slice under the overflow walk: the LSBs 1 and 0 meet at the full adder on pulse 1, and four pulses later the register holds 0001 while the carry flip-flop keeps the leading 1 of 10001.', svg: dld71SerialAdderSvg('1011', '0110') },
      ] },
      { q: 'The universal register, audited pulse by pulse (exam style). The register holds 0110. Four pulses arrive: (1) $s_1s_0$ = 01 with $SI_R$ = 1; (2) $s_1s_0$ = 10 with $SI_L$ = 0; (3) $s_1s_0$ = 00; (4) $s_1s_0$ = 11 with parallel input 1001. (a) Write the register\'s contents after each pulse. (b) Name each pulse\'s mode. (c) Argue that hold, shift-right, shift-left and parallel load form a complete set — what would a "rotate" mode add?', solution: [
        'Take the mode table as the law: 00 holds, 01 shifts right with $SI_R$ entering at the MSB, 10 shifts left with $SI_L$ entering at the LSB, and 11 loads the parallel word in one pulse.',
        'So, pulse 1: the word steps right and the given 1 lands at the MSB — 0110 → 1011. Pulse 2: the word steps left, the leading 1 falls off the top and the given 0 enters at the bottom — 1011 → 0110. Pulse 3: hold — 0110 stays 0110. Pulse 4: load — the register takes 1001, all four seats refilled at once.',
        'Now, read the trace as one sentence: 0110 → 1011 → 0110 → 0110 → 1001 — four different verbs on one piece of hardware, the pinned witness exactly.',
        'Check completeness: any maneuver on a stored word keeps it (hold), moves it (either direction), or replaces it (load) — and the maneuver that seems missing, rotate, is a shift with the serial output wired back to the serial input: the circulation law of section 4 is exactly that feedback. Even the serial adder is shift-right with a bit-slice inserted in the loop. Four verbs, and the whole dance follows.',
        'Hence (a) 0110 → 1011 → 0110 → 0110 → 1001; (b) shift-right, shift-left, hold, parallel load; (c) nothing is missing — rotate is shift plus feedback, so the quartet already covers it.',
      ], answer: 'The trace is 0110 → 1011 → 0110 → 0110 → 1001 under shift-right, shift-left, hold, parallel load; rotate needs no mode — it is a shift with the output fed back.' },
    ] },
    { level: 'L3', questions: [
      { q: 'The carry flip-flop on trial. (a) Suppose the serial adder\'s carry flip-flop were removed and the full adder\'s carry-in tied to 0. What would the machine compute on A = 0111, B = 0011? (b) Write the characteristic the carry memory must satisfy, and name the cell that satisfies it natively. (c) The carry flip-flop must move on the same clock edge as the two registers — what exactly goes wrong if it is clocked half a pulse late?', solution: [
        'Take the crippled machine: with carry-in pinned at 0, each column computes only $x + y$. Pulse 1: $1 + 1 = 10$, sum 0, carry discarded. Pulse 2: $1 + 1 = 10$, sum 0. Pulse 3: $1 + 0 = 1$, sum 1. Pulse 4: $0 + 0 = 0$, sum 0. Every carry is thrown away the moment it is born.',
        'So, the sum bits arrive LSB-first as 0, 0, 1, 0 and A ends holding 0100 = 4 — which is exactly $0111 \\oplus 0011$: without carry memory the machine is an XOR device, not an adder.',
        'Now, the requirement: the memory must hold this column\'s carry-out and present it as the next column\'s carry-in — $Q(t+1) = C_{out}(t)$ — and that is verbatim the D law $Q(t+1) = D$ with the D pin wired to the full adder\'s carry-out. The D cell satisfies it natively, like a glove cut for that hand. An SR would need the conversion craft of 6.1, and a T would toggle on a signal that must sometimes hold.',
        'Check the timing: on the shared edge, the registers shift — presenting column k + 1\'s bits — at the same instant the flip-flop loads column k\'s carry: one consistent snapshot. If the carry is latched half a pulse late, column k + 1\'s bits meet the OLD carry: pulse 2 would compute $1 + 1 + 0 = 10$ instead of $1 + 1 + 1 = 11$, and every sum bit after the first would be wrong.',
        'Hence (a) the machine computes $0111 \\oplus 0011 = 0100 = 4$, not 1010 = 10; (b) the carry needs $Q(t+1) = C_{out}$ — the D law, one wire; (c) a late carry makes column k + 1 read column k\'s carry-in, corrupting the walk from the second sum bit on.',
      ], answer: '(a) $0111 \\oplus 0011 = 0100 = 4$ — an XOR machine, not an adder; (b) $Q(t+1) = C_{out}$, the D law natively; (c) the new bit pair would meet the stale carry, and the walk derails from the second sum bit on.' },
      { q: 'The economy audit. (a) Count the adder hardware in the serial machine for four-bit words, and count the pulses one addition takes. (b) Chapter 4.2\'s parallel route adds the same words in one pass — count its full adders. (c) State the trade in one sentence, and name the situation in which the serial machine wins.', solution: [
        'Take the bill of materials: one full adder, one carry D flip-flop, and the two operand registers. The arithmetic hardware is one bit wide, whatever the word length is. Small, isn\'t it?',
        'So, count the time: the operands meet one column per pulse, LSB first, so a four-bit addition takes 4 pulses — the word time again, the price section 4 attached to every serial economy. Patience is the currency here.',
        'Now, the parallel route: 4.2\'s ripple stacks one full adder per column — four of them for four-bit words — with the carry wired straight from each adder to the next, and the answer settles in one pass.',
        'Check that both machines deliver the same mathematics: both compute 0111 + 0011 = 1010, and both expose the fifth bit of 1011 + 0110 = 10001 — the serial one keeping it in the carry flip-flop — so nothing computational is at stake, only the rent.',
        'Hence (a) one full adder and one carry D flip-flop, 4 pulses per addition; (b) 4 full adders; (c) the trade is space for time — and the serial machine wins when wires, pins and silicon are scarcer than clock cycles: long words, slow clocks, and the shift-and-add discipline of 4.3 compressed into one reusable bit-slice.',
      ], answer: '(a) One full adder plus one carry D flip-flop, and 4 pulses per addition; (b) 4 full adders; (c) space traded for time — serial wins where pins and silicon are scarcer than clock cycles.' },
    ] },
  ] },
]

// ---------------------------------------------------------------------------
// Lesson 7.1 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson71: Lesson = {
  id: 'dld-register-family-shift-registers',
  number: '7.1',
  title: 'The Register Family and Shift Registers',
  concepts: ['the register as a bank of flip-flops plus the gates that effect their transition', 'the latch-versus-register honesty: pulse duration versus pulse transition', 'the parallel-load mux law $d = L \\cdot I + L′ \\cdot Q$ on the 32-row census', 'the shift-register chain and the witness word 1011 fed LSB-first', 'serial transfer with the circulation law: the sender rotates home after n pulses', 'the universal register: hold, shift-right, shift-left, parallel load behind two select lines', 'the serial adder flagship: one full adder plus one carry flip-flop'],
  objectives: ['state the broadest register definition, and tell a latch from a register at sight', 'derive the parallel-load mux law and verify it on the 32-row census', 'trace the witness word 1011 through a zeroed shift register pulse by pulse', 'narrate a serial transfer and prove the circulation law brings the sender home', 'run the universal register through all four modes on the pinned witness trace', 'walk the serial adder on 0111+0011 and read the overflow witness on 1011+0110'],
  prerequisites: ['dld-flip-flops-triggering', 'dld-gate-census-ic-families', 'dld-binary-codes-and-storage-registers'],
  sources: ['cs-dld-mano-ch7', 'cs-dld-nptel-seq'],
  blocks: [...blocks71a, ...blocks71b, ...blocks71c],
}

// ==================== seat 72 — part-dld72-a.ts ====================

// ---------------------------------------------------------------------------
// Seat 7.2 — part A (sections 1-2): the counter defined, the two families;
// the binary ripple counter — toggle law, 16/16 census, the four-fall
// witness 0111 -> 1000, the ripple timing law (200 ns vs 70 ns).
// CS RUN 30 swarm.
// ---------------------------------------------------------------------------

// The ripple chain panel: four complementing T flip-flops A1..A4 chained
// output-to-clock (negative-edge), the four-fall witness annotated on the
// wires — the pulse drops A1, and each neighbour's 1->0 fall toggles the
// next stage at 50 ns intervals up the chain.
export function dld72RippleChainSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const warn = '#d97706'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const f = (n: number) => (Math.round(n * 10) / 10).toString()
  const bx = [140, 324, 508, 692]
  const bw = 104, bh = 96, by = 100, cy = 164
  const names = ['A1', 'A2', 'A3', 'A4']
  const vals = ['1', '1', '1', '0'] // the state 0111 = A4A3A2A1
  const arrowH = (x1: number, x2: number, y: number, color: string): string =>
    `<line x1="${f(x1)}" y1="${y}" x2="${f(x2 - 8)}" y2="${y}" stroke="${color}" stroke-width="1.6"></line>` +
    `<polygon points="${f(x2)},${y} ${f(x2 - 8)},${y - 4} ${f(x2 - 8)},${y + 4}" fill="${color}"></polygon>`
  const gaps = [
    { x: 284, t: 'at 50 ns', who: 'A1 falls 1→0', act: 'toggles A2' },
    { x: 468, t: 'at 100 ns', who: 'A2 falls 1→0', act: 'toggles A3' },
    { x: 652, t: 'at 150 ns', who: 'A3 falls 1→0', act: 'toggles A4' },
  ]
  let s = ''
  s += `<svg viewBox="0 0 840 420" role="img" aria-label="Four T flip-flops A1 to A4 chained output-to-clock: the count pulse clocks A1, and each stage output clocks its neighbour; the four-fall witness 0111 to 1000 is annotated on the wires with the 50, 100, 150 and 200 ns cascade">`
  s += `<text x="420" y="30" text-anchor="middle" ${font} font-size="13.5" font-weight="600" fill="${ink}" ${halo}>The 4-bit binary ripple counter — the four-fall witness 0111 → 1000</text>`
  s += `<text x="420" y="48" text-anchor="middle" ${font} font-size="11" font-style="italic" fill="${muted}" ${halo}>four complementing T flip-flops, negative-edge triggered — each stage is clocked by its neighbour’s output</text>`
  // the count pulse into A1's clock
  s += arrowH(30, 125, cy, ink)
  s += `<text x="76" y="140" text-anchor="middle" ${font} font-size="11" font-weight="600" fill="${ink}" ${halo}>count pulse</text>`
  s += `<text x="76" y="186" text-anchor="middle" ${font} font-size="10" font-style="italic" fill="${muted}" ${halo}>t = 0</text>`
  // inter-stage wires with the witness annotations
  for (let i = 0; i < 3; i++) {
    s += arrowH(bx[i] + bw, bx[i + 1] - 15, cy, ink)
    s += `<circle cx="${f((bx[i] + bw + bx[i + 1] - 15) / 2)}" cy="${cy}" r="3.5" fill="${warn}"></circle>`
    s += `<text x="${gaps[i].x}" y="152" text-anchor="middle" ${font} font-size="10" font-style="italic" fill="${muted}" ${halo}>${gaps[i].t}</text>`
    s += `<text x="${gaps[i].x}" y="186" text-anchor="middle" ${font} font-size="10.5" fill="${warn}" ${halo}>${gaps[i].who}</text>`
    s += `<text x="${gaps[i].x}" y="201" text-anchor="middle" ${font} font-size="10.5" fill="${warn}" ${halo}>${gaps[i].act}</text>`
  }
  // A4's output stub — the eights bit rises last
  s += arrowH(bx[3] + bw, 816, cy, ink)
  s += `<text x="816" y="186" text-anchor="end" ${font} font-size="10.5" fill="${warn}" ${halo}>A4: 0→1</text>`
  s += `<text x="816" y="201" text-anchor="end" ${font} font-size="10.5" fill="${warn}" ${halo}>at 200 ns</text>`
  // the four flip-flop boxes
  for (let i = 0; i < 4; i++) {
    const X = bx[i], cx = X + bw / 2
    s += `<rect x="${X}" y="${by}" width="${bw}" height="${bh}" rx="6" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.8"></rect>`
    s += `<line x1="${X + 30}" y1="74" x2="${X + 30}" y2="${by}" stroke="${ink}" stroke-width="1.4"></line>`
    s += `<text x="${X + 30}" y="68" text-anchor="middle" ${font} font-size="11" font-weight="600" fill="${ink}" ${halo}>1</text>`
    s += `<text x="${X + 30}" y="117" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>T</text>`
    s += `<circle cx="${f(X - 9)}" cy="${cy}" r="5.5" fill="none" stroke="${ink}" stroke-width="1.4"></circle>`
    s += `<polygon points="${X},${cy - 6} ${X},${cy + 6} ${X + 10},${cy}" fill="none" stroke="${ink}" stroke-width="1.4"></polygon>`
    s += `<text x="${f(X + bw - 10)}" y="152" text-anchor="end" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>Q</text>`
    s += `<text x="${cx}" y="145" text-anchor="middle" ${font} font-size="16.5" font-weight="600" fill="${ink}" ${halo}>${names[i]}</text>`
    s += `<line x1="${cx}" y1="${by + bh}" x2="${cx}" y2="240" stroke="${muted}" stroke-width="1.1"></line>`
    s += `<text x="${cx}" y="258" text-anchor="middle" ${font} font-size="11.5" font-weight="600" fill="${ink}" ${halo}>${names[i]}</text>`
    const on = vals[i] === '1'
    s += `<rect x="${cx - 13}" y="266" width="26" height="26" rx="4" fill="${on ? accent : 'none'}" fill-opacity="${on ? 0.15 : 0}" stroke="${on ? accent : muted}" stroke-width="1.4"></rect>`
    s += `<text x="${cx}" y="284" text-anchor="middle" ${font} font-size="14" font-weight="600" fill="${ink}" ${halo}>${vals[i]}</text>`
  }
  // the register readout and the settling narration
  s += `<text x="420" y="322" text-anchor="middle" ${font} font-size="11.5" fill="${ink}" ${halo}>the register reads A4A3A2A1 = 0111 — the count is 7</text>`
  s += `<text x="420" y="344" text-anchor="middle" ${font} font-size="11.5" fill="${ink}" ${halo}>one pulse later all four complement — the count settles at 1000, 200 ns after the pulse</text>`
  s += `<text x="420" y="366" text-anchor="middle" ${font} font-size="11" font-style="italic" fill="${muted}" ${halo}>settling walk: 0111 → 0110 → 0100 → 0000 → 1000 — three wrong codes on the display</text>`
  s += `<rect x="250" y="376" width="340" height="22" rx="4" fill="${warn}" fill-opacity="0.10" stroke="${warn}" stroke-width="1.2"></rect>`
  s += `<text x="420" y="391" text-anchor="middle" ${font} font-size="11.5" font-weight="600" fill="${ink}" ${halo}>3 neighbour falls + the pulse = all four flip-flops complement</text>`
  s += `</svg>`
  return s
}

// The timing comparison chart: the ripple counter's cumulative worst-case
// settle (4 x 50 ns = 200 ns, with the interim codes on the way) against the
// synchronous route (one flip-flop delay + one AND gate = 50 + 20 = 70 ns),
// both timed on one shared nanosecond axis.
export function dld72RippleTimingSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const warn = '#d97706'
  const grid = '#94a3b8'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const f = (n: number) => (Math.round(n * 10) / 10).toString()
  const x0 = 110, x1 = 826, tmax = 220
  const xs = (t: number) => x0 + ((x1 - x0) * t) / tmax
  let s = ''
  s += `<svg viewBox="0 0 860 360" role="img" aria-label="Timing comparison on a shared nanosecond axis: the ripple counter settles its worst case in four cascaded 50 ns delays totalling 200 ns, passing through interim codes 0110, 0100 and 0000; the synchronous counter settles in one flip-flop delay plus one AND gate, 50 plus 20 equals 70 ns">`
  s += `<text x="435" y="26" text-anchor="middle" ${font} font-size="13.5" font-weight="600" fill="${ink}" ${halo}>Settling after the count pulse: ripple versus synchronous</text>`
  s += `<text x="435" y="44" text-anchor="middle" ${font} font-size="11" font-style="italic" fill="${muted}" ${halo}>the worst-case walk 0111 → 1000 on a shared nanosecond axis — every complement costs one 50 ns flip-flop delay</text>`
  // faint gridlines tying both lanes to the axis
  for (const t of [50, 100, 150, 200]) {
    s += `<line x1="${f(xs(t))}" y1="84" x2="${f(xs(t))}" y2="294" stroke="${grid}" stroke-width="0.8" stroke-dasharray="3 4"></line>`
  }
  s += `<line x1="${f(xs(70))}" y1="196" x2="${f(xs(70))}" y2="290" stroke="${accent}" stroke-width="0.9" stroke-dasharray="3 4"></line>`
  // ripple lane: brace, band, cascade markers, interim codes
  s += `<text x="${f((x0 + xs(200)) / 2)}" y="62" text-anchor="middle" ${font} font-size="12" font-weight="600" fill="${warn}" ${halo}>worst-case settling: 4 × 50 ns = 200 ns</text>`
  s += `<line x1="${x0}" y1="74" x2="${f(xs(200))}" y2="74" stroke="${warn}" stroke-width="1.6"></line>`
  s += `<line x1="${x0}" y1="74" x2="${x0}" y2="81" stroke="${warn}" stroke-width="1.6"></line>`
  s += `<line x1="${f(xs(200))}" y1="74" x2="${f(xs(200))}" y2="81" stroke="${warn}" stroke-width="1.6"></line>`
  s += `<rect x="${x0}" y="88" width="${f(xs(200) - x0)}" height="44" rx="4" fill="${warn}" fill-opacity="0.10" stroke="${warn}" stroke-width="1.3"></rect>`
  const codes = [
    { t: 0, c: '0111', anchor: 'start' as const, dx: 8 },
    { t: 50, c: '0110', anchor: 'start' as const, dx: 8 },
    { t: 100, c: '0100', anchor: 'start' as const, dx: 8 },
    { t: 150, c: '0000', anchor: 'start' as const, dx: 8 },
    { t: 200, c: '1000', anchor: 'start' as const, dx: 8 },
  ]
  for (const t of [50, 100, 150, 200]) {
    s += `<line x1="${f(xs(t))}" y1="84" x2="${f(xs(t))}" y2="136" stroke="${ink}" stroke-width="1.2"></line>`
    s += `<circle cx="${f(xs(t))}" cy="124" r="3" fill="${warn}"></circle>`
  }
  for (const c of codes) {
    s += `<text x="${f(xs(c.t) + c.dx)}" y="114" text-anchor="${c.anchor}" ${font} font-size="10.5" font-weight="600" fill="${ink}" ${halo}>${c.c}</text>`
  }
  const stages = [
    { t: 50, l: 'A1 falls' },
    { t: 100, l: 'A2 falls' },
    { t: 150, l: 'A3 falls' },
    { t: 200, l: 'A4 rises' },
  ]
  for (const st of stages) {
    s += `<text x="${f(xs(st.t))}" y="152" text-anchor="middle" ${font} font-size="11" font-weight="600" fill="${warn}" ${halo}>${st.l}</text>`
  }
  s += `<text x="100" y="114" text-anchor="end" ${font} font-size="12" font-weight="600" fill="${ink}" ${halo}>RIPPLE</text>`
  // synchronous lane: brace, band, the two delays
  s += `<text x="${f((x0 + xs(70)) / 2)}" y="170" text-anchor="middle" ${font} font-size="12" font-weight="600" fill="${accent}" ${halo}>settling: 50 + 20 = 70 ns</text>`
  s += `<line x1="${x0}" y1="182" x2="${f(xs(70))}" y2="182" stroke="${accent}" stroke-width="1.6"></line>`
  s += `<line x1="${x0}" y1="182" x2="${x0}" y2="189" stroke="${accent}" stroke-width="1.6"></line>`
  s += `<line x1="${f(xs(70))}" y1="182" x2="${f(xs(70))}" y2="189" stroke="${accent}" stroke-width="1.6"></line>`
  s += `<rect x="${x0}" y="196" width="${f(xs(70) - x0)}" height="40" rx="4" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.3"></rect>`
  s += `<line x1="${f(xs(50))}" y1="192" x2="${f(xs(50))}" y2="240" stroke="${ink}" stroke-width="1.2"></line>`
  s += `<line x1="${f(xs(70))}" y1="192" x2="${f(xs(70))}" y2="240" stroke="${ink}" stroke-width="1.2"></line>`
  s += `<circle cx="${f(xs(50))}" cy="230" r="3" fill="${accent}"></circle>`
  s += `<circle cx="${f(xs(70))}" cy="230" r="3" fill="${accent}"></circle>`
  s += `<text x="${f((x0 + xs(50)) / 2)}" y="218" text-anchor="middle" ${font} font-size="10.5" fill="${ink}" ${halo}>all four toggle: 50 ns</text>`
  s += `<text x="${f((xs(50) + xs(70)) / 2)}" y="218" text-anchor="middle" ${font} font-size="10.5" fill="${ink}" ${halo}>AND 20 ns</text>`
  s += `<text x="${f(xs(50))}" y="256" text-anchor="middle" ${font} font-size="10.5" fill="${ink}" ${halo}>flip-flop states settled — one common edge</text>`
  s += `<text x="${f(xs(70))}" y="274" text-anchor="middle" ${font} font-size="10.5" fill="${ink}" ${halo}>AND network stable — 70 ns in all</text>`
  s += `<text x="100" y="220" text-anchor="end" ${font} font-size="12" font-weight="600" fill="${ink}" ${halo}>SYNCHRONOUS</text>`
  // the honesty note: the 130 ns gap between the families
  s += `<text x="585" y="212" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>when the ripple register finally settles,</text>`
  s += `<text x="585" y="230" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>the synchronous one has been stable for 130 ns</text>`
  // the shared nanosecond axis
  s += `<line x1="100" y1="294" x2="832" y2="294" stroke="${ink}" stroke-width="1.4"></line>`
  s += `<polygon points="838,294 830,290.5 830,297.5" fill="${ink}"></polygon>`
  for (const t of [0, 50, 100, 150, 200]) {
    s += `<line x1="${f(xs(t))}" y1="290" x2="${f(xs(t))}" y2="298" stroke="${ink}" stroke-width="1.2"></line>`
    s += `<text x="${f(xs(t))}" y="316" text-anchor="middle" ${font} font-size="11" fill="${ink}" ${halo}>${t}</text>`
  }
  s += `<line x1="${f(xs(70))}" y1="290" x2="${f(xs(70))}" y2="298" stroke="${accent}" stroke-width="1.4"></line>`
  s += `<text x="${f(xs(70))}" y="316" text-anchor="middle" ${font} font-size="11" font-weight="600" fill="${accent}" ${halo}>70</text>`
  s += `<text x="435" y="342" text-anchor="middle" ${font} font-size="11" font-style="italic" fill="${muted}" ${halo}>nanoseconds after the count pulse</text>`
  s += `</svg>`
  return s
}

export const blocks72a: Block[] = [
  { kind: 'heading', text: '7.2 Counters: Ripple versus Synchronous' },
  { kind: 'para', text: 'A picture first. Imagine a counting toy that walks the same path every day. Step, step, step — and back home again. That is the whole idea. A **counter** is a register that goes through a predetermined sequence of states, one state per count pulse, and then repeats the walk forever. Lesson 1.6 introduced the storage register as a row of bits kept for later. Lesson 6.4 gave that row its second face. Nothing extra is added to make it count. There is no input beyond the pulse. There are no output equations. The flip-flop outputs are read straight as the count, so the states themselves are the outputs. A cycle of $N$ states is a mod-$N$ counter, and the sizing census of 6.4 stands: $m = \\lceil \\log_2 N \\rceil$ flip-flops, because $m$ bits own $2^m$ codes. So the 4-bit canon walks sixteen states, $0000$ through $1111$, and wraps home.' },
  { kind: 'para', text: 'Both families in this lesson walk the same path. What separates them is not the sequence but the question of *who fires each toggle, and when*. Picture a school bell. In the **synchronous** family, the bell rings once and every child moves at once — every flip-flop shares the one count pulse, exactly as every circuit of chapter 6 did. All state changes happen on the same clock edge, together. In the **ripple** family, a whisper travels down a line of friends. Only the first flip-flop ever sees the pulse. Every later flip-flop is clocked by its neighbour’s *output*. So the state changes travel down the register stage by stage — **asynchronous**, a long word that means exactly this: the flip-flops do not act together. The names are honest. A ripple is a disturbance that spreads through a medium. Synchrony is the discipline of moving as one.' },
  { kind: 'para', text: 'Lesson 6.4 already designed the synchronous binary counter without naming it so. The T law is $T_{A_k} = A_{k-1} \\cdots A_1 A_0$ — each bit toggles when every lower bit is 1 — and the engine verified it on 16/16 transitions, at a price of two AND gates and six literals. This lesson meets the ripple rival first, because it is the cheapest counter there is. Then it runs the two families side by side with a stopwatch, because the difference between them is almost entirely a difference about time. The BCD counters and the parallel-load counter later in the lesson inherit both ledgers, and the closing section books the trade honestly. Chapter 8 will push the asynchronous economy to its logical end by removing the clock altogether. And Computer Organization and Architecture will inherit this whole question when the program counter picks a family.' },
  { kind: 'callout', tone: 'insight', title: 'The ripple idea: a wire replaces the AND gate', text: 'The T law bought its carries with logic — $T_{A_1} = A_0$, $T_{A_2} = A_1A_0$, $T_{A_3} = A_2A_1A_0$, two AND gates and six literals, in 6.4’s numbering. The ripple counter reads the same census and notices something cheaper. A negative-edge-triggered T flip-flop, clocked by its neighbour’s output, toggles exactly when that AND would have commanded it — the falling edge of bit $k$ *is* the carry into bit $k+1$. So wire it there, and the carry logic dissolves into interconnect: zero counting gates. In five-year-old words: when a friend’s turn ends, that ending is itself the tap on the next friend’s shoulder — no referee needed. The saving is real. The price hides in the timing, which is why the rest of this section carries a stopwatch.' },
  { kind: 'terms', items: [
    { term: 'Ripple counter', def: 'a counter of complementing flip-flops in series in which only the first stage receives the external count pulse; each later stage is clocked by its neighbour’s output, so the state changes ripple down the chain instead of happening together.' },
    { term: 'Synchronous counter', def: 'a counter in which every flip-flop shares the one clock (count) pulse, so all state changes happen on the same edge, and the register settles in one flip-flop delay plus the input-network delay.' },
    { term: 'Settling time', def: 'the wait after a count pulse, before the register’s outputs may be safely read; for a 4-stage ripple counter at our figures it is $4 \\times 50 = 200$ ns, against $50 + 20 = 70$ ns for the synchronous route.' },
  ] },
  { kind: 'heading', text: 'The binary ripple counter' },
  { kind: 'para', text: 'The machine is four complementing flip-flops in a chain — like four friends in a row, each tapping the next. Take T flip-flops — or JK flip-flops with $J = K = 1$, which by 6.1’s conversion census obey the T law exactly. Tie every $T$ input to logic-1. Trigger on the **negative edge** — the moment a signal falls from 1 to 0. One housekeeping note on names: lesson 6.4 numbered the canon’s bits $A_0$ (unit) through $A_3$. The ripple family numbers its stages from one. So here the unit bit is $A_1$, its neighbour $A_2$, then $A_3$, and the eights bit $A_4$ — the same four flip-flops, with the house numbers moved up a floor. The external count pulse clocks $A_1$ alone. $A_1$’s output clocks $A_2$. $A_2$’s output clocks $A_3$. $A_3$’s output clocks $A_4$. That is a chain of output-to-clock wires, one per neighbour, and not a gate in sight.' },
  { kind: 'para', text: 'Why does this wiring count? The answer is one sentence, and it is the toggle law: **bit $k+1$ complements when bit $k$ falls $1 \\to 0$.** Watch a binary number grow by 1. A tail of 1s becomes 0s, and one carry climbs to the bit above the tail. So bit $k+1$ must change exactly when bit $k$ completes such a tail by falling. A negative-edge-triggered complementing flip-flop, clocked by bit $k$’s output, obeys that demand for free. It toggles on its neighbour’s fall and ignores its neighbour’s rise. Can you see the trick? The direction is a polarity decision. Feed each stage from the *complement* pin instead, and every observed fall becomes a rise — the walk runs backwards, into a down counter. The synchronous up-down census later in this lesson steers that same reversal with a mode input. And each stage toggles at half its neighbour’s rate. That is why a divide chain is just a counter read sideways — lesson 7.5 takes that census pulse by pulse.' },
  { kind: 'derivation', title: 'The toggle law of the ripple chain', statement: 'Chain complementing, negative-edge T flip-flops output-to-clock and demand that the register count upward through the binary codes. Which edge must each stage see, and when may each stage act?', steps: [
    { label: 'Carry arrival', formula: 'A_{k+1} \\text{ changes} \\iff A_k \\text{ falls } 1 \\to 0', explanation: 'add 1, and a tail of 1s turns into 0s while one carry is handed to the bit above the tail. So bit $k+1$ changes exactly when bit $k$ falls — the fall of bit $k$ is the carry arriving at bit $k+1$.' },
    { label: 'Negative edge', explanation: 'a T flip-flop with $T = 1$ complements on every active edge of its clock. Trigger it on the falling edge, and it complements on its neighbour’s falls and holds through its neighbour’s rises — the polarity that makes the chain count up.' },
    { label: 'Engine census', explanation: 'the engine walked the machine through a full lap. The register visits $0000$ through $1111$ and wraps to $0000$ — 16/16 transitions correct, the toggle law holding at every one.' },
  ], result: 'Bit $k+1$ complements when bit $k$ falls $1 \\to 0$ — the carry is delivered as a wire, not computed by a gate.' },
  { kind: 'figure', caption: 'The 4-bit binary ripple counter: four complementing T flip-flops (JK with $J = K = 1$ behaves identically), negative-edge triggered, chained output-to-clock. The count pulse clocks $A_1$, and each stage’s output clocks its neighbour. The wire annotations narrate the four-fall witness from $0111$: the pulse drops $A_1$ at 50 ns, and the three neighbour falls at 100, 150 and 200 ns complement $A_2$, $A_3$ and $A_4$ — three falls plus the pulse, and all four flip-flops act.', svg: dld72RippleChainSvg() },
  { kind: 'para', text: 'Run the machine for a full lap, and the state census is the canon, unchanged. Start at $0000$. Fifteen pulses climb through $0001$ up to $1111$. The sixteenth wraps the register back to $0000$ — all sixteen states visited, one lap, engine-verified on 16/16 transitions. Sixteen steps out, sixteen steps home. What does the ripple add to this familiar walk? Look at the last column of the census below: *which stages act on each pulse*. $A_1$ acts every time. $A_2$ acts only when $A_1$ falls — every second pulse. $A_3$ acts only when a pair falls together — every fourth. $A_4$ acts every eighth. And exactly twice per lap the cascade runs the whole chain: at pulse 8, the four-fall witness, and at pulse 16, the wrap.' },
  { kind: 'table', caption: 'The 16/16 census of the 4-bit ripple counter, with the stages that act on each pulse. The cascade reaches all four stages only twice per lap — at pulse 8 ($0111 \\to 1000$, the four-fall witness) and at pulse 16 (the wrap $1111 \\to 0000$).', head: ['After pulse', 'Count', 'Register $A_4A_3A_2A_1$', 'Stages that act'], rows: [
    ['0 (start)', '0', '0000', '—'],
    ['1', '1', '0001', '$A_1$'],
    ['2', '2', '0010', '$A_1$, $A_2$'],
    ['3', '3', '0011', '$A_1$'],
    ['4', '4', '0100', '$A_1$, $A_2$, $A_3$'],
    ['5', '5', '0101', '$A_1$'],
    ['6', '6', '0110', '$A_1$, $A_2$'],
    ['7', '7', '0111', '$A_1$'],
    ['8', '8', '1000', '$A_1$, $A_2$, $A_3$, $A_4$ — all four'],
    ['9', '9', '1001', '$A_1$'],
    ['10', '10', '1010', '$A_1$, $A_2$'],
    ['11', '11', '1011', '$A_1$'],
    ['12', '12', '1100', '$A_1$, $A_2$, $A_3$'],
    ['13', '13', '1101', '$A_1$'],
    ['14', '14', '1110', '$A_1$, $A_2$'],
    ['15', '15', '1111', '$A_1$'],
    ['16 (wrap)', '0', '0000', '$A_1$, $A_2$, $A_3$, $A_4$ — all four'],
  ] },
  { kind: 'para', text: 'The wrap deserves its own sentence. It is the second worst case, and the cleaner story. At $1111$ every bit stands at 1. The pulse drops $A_1$ from 1 to 0. That fall drops $A_2$, which drops $A_3$, which drops $A_4$. All four flip-flops complement, all four bits *fall*, and the register reads $0000$ again. The count is modulo 16, and the walk restarts. Both all-four rows of the census are the timing worst case. The four-fall witness is the one worth narrating gate by gate. Why? Its last act is a rise — the carry climbing out of the eights column — and its middle acts are visible on the output pins as wrong counts.' },
  { kind: 'example', title: 'Illustration 1. The four-fall walk, narrated gate by gate', steps: [
    'Take the machine at rest in $0111$ — the count 7, with $A_1 = A_2 = A_3 = 1$ and $A_4 = 0$ — and let the count pulse fall at $t = 0$.',
    'Now, $A_1$ is the only stage wired to the pulse. The negative edge arrives, and $T = 1$ forever, so $A_1$ complements $1 \\to 0$ — settled 50 ns after the pulse. For that moment the register reads $0110$, the count 6.',
    'So, $A_1$’s fall travels the wire to $A_2$’s clock. 50 ns later, $A_2$ complements $1 \\to 0$ as well, and the register reads $0100$, the count 4.',
    'Now, $A_2$’s fall reaches $A_3$, which complements at 150 ns. The display passes through $0000$, the count 0.',
    'Hence $A_3$’s fall finally reaches $A_4$, which complements $0 \\to 1$ at 200 ns. The register settles at $1000$ — the count 8, correct at last.',
    'Check the tally: the pulse commanded $A_1$; the falls of $A_1$, $A_2$ and $A_3$ commanded $A_2$, $A_3$ and $A_4$. That is 3 neighbour falls plus the pulse — and all four flip-flops complemented.',
  ], answer: 'The walk $0111 \\to 0110 \\to 0100 \\to 0000 \\to 1000$: four cascaded complements in 200 ns, with three wrong codes flashing on the display along the way.' },
  { kind: 'para', text: 'Read that illustration again, this time with a decoder attached. It is the honest case against the ripple machine. During the settle, the register’s output pins really do hold $0110$ for 50 ns, then $0100$ for 50 ns, then $0000$ for 50 ns. A 4-to-16 decoder (lesson 5.3’s) watching those pins will strobe its 6-line, its 4-line and its 0-line before settling on 8. These are not wiring faults. They are the architecture made visible — the carry’s passage, photographed by the output pins. A glitch-hating consumer must either be told when the register is stable, or be moved to a machine with no such window. And every consumer downstream of a counter is glitch-hating.' },
  { kind: 'callout', tone: 'warn', title: 'Never decode a ripple counter mid-settle', text: 'The transient codes of the four-fall walk are real outputs on real pins, for tens of nanoseconds each. Any combinational decoder strapped to a settling ripple register fires spurious lines — the 6, 4 and 0 outputs strobe on the way to 8 in our witness — and a clocked consumer that samples inside the window latches a wrong count. In five-year-old words: while the answer is still being written, do not read it — wait until the pencil stops. Either qualify every decode with the settling budget (hold off past the worst case, 200 ns at our figures), or decode from the synchronous family, whose bits all change on one edge. Ripple delay accumulation and its glitch consequence are repeat marks in the GATE Digital Logic syllabus.' },
  { kind: 'heading', text: 'The ripple timing law and the honest trade' },
  { kind: 'para', text: 'Now the stopwatch. After a count pulse, how long until the register may be read safely? In the ripple machine, the last stage cannot act until every stage before it has. Each complement costs one flip-flop propagation delay. The worst pulses — the four-fall and the wrap — cascade through all four stages, like runners passing a baton one to the next. The pinned working figures are $t_{pd} = 50$ ns per flip-flop and 20 ns per AND gate, and the arithmetic that follows is unforgiving.' },
  { kind: 'derivation', title: 'The ripple timing law', statement: 'Bound the settling time of the 4-bit ripple counter after its worst pulse. Each stage acts only after its neighbour’s output has fallen, and each action costs one flip-flop propagation delay.', steps: [
    { label: 'Stage delay', formula: '50\\,\\mathrm{ns}', explanation: 'one flip-flop propagation delay per complement — the pinned figure $t_{pd} = 50$ ns. Nothing in the chain moves faster than its slowest flip-flop.' },
    { label: 'Cascade depth', explanation: 'on the four-fall walk $0111 \\to 1000$, and again on the wrap $1111 \\to 0000$, the command must pass through all four stages in series: $A_1$ by the pulse, then $A_2$, $A_3$ and $A_4$ each by the fall before it.' },
    { label: 'The tally', formula: '4 \\times 50\\,\\mathrm{ns} = 200\\,\\mathrm{ns}', explanation: 'the settling time is the cascade depth times the stage delay. It is cumulative — and it grows by another 50 ns for every stage added.' },
  ], result: '$t_{\\mathrm{settle}} = 4 \\times 50\\,\\mathrm{ns} = 200\\,\\mathrm{ns}$ — the carry ripples through all four flip-flops, one delay at a time.' },
  { kind: 'formula', name: 'The ripple timing law', latex: 't_{\\mathrm{settle}}^{\\mathrm{ripple}} = 4 \\times 50\\,\\mathrm{ns} = 200\\,\\mathrm{ns} \\qquad \\text{versus} \\qquad t_{\\mathrm{settle}}^{\\mathrm{sync}} = 50\\,\\mathrm{ns} + 20\\,\\mathrm{ns} = 70\\,\\mathrm{ns}', note: 'Pinned figures: flip-flop $t_{pd} = 50$ ns, AND gate 20 ns. The ripple route pays the whole chain; the synchronous route pays one flip-flop and one AND gate.' },
  { kind: 'para', text: 'Ask the identical question on the synchronous route, and the answer collapses. Everyone hears the same bell and moves at once. All four flip-flops share the count pulse. On its falling edge, every stage with $T = 1$ complements at once — the states themselves are settled within one flip-flop delay, 50 ns. The AND network that computes the next round of T commands (6.4’s law, renumbered: $T_{A_4} = A_3A_2A_1$ is the widest product) then reads the new states. It re-stabilises one gate delay behind them, 20 ns — 70 ns in all before every wire in the machine is quiet. On the shared axis of the figure below, the synchronous register has been fully stable for 130 ns while the ripple one is still mid-cascade. Do the subtraction: $200 - 70 = 130$. That number is the width of the honest gap between the families.' },
  { kind: 'figure', caption: 'The settling race on a shared nanosecond axis, both lanes timed from the same count pulse. The ripple lane cascades — $A_1$ falls at 50 ns, $A_2$ at 100, $A_3$ at 150, $A_4$ rises at 200 — passing through the interim codes $0110$, $0100$ and $0000$ before settling at $1000$: worst case $4 \\times 50 = 200$ ns. The synchronous lane settles its flip-flops in one 50 ns delay, and its AND network follows 20 ns behind: $50 + 20 = 70$ ns, stable 130 ns before the ripple machine finishes.', svg: dld72RippleTimingSvg() },
  { kind: 'para', text: 'So here is the honest trade, in one ledger. The ripple counter is the cheapest counter that counts. It has zero counting gates — the interconnect *is* the carry logic. One clock routes to one flip-flop, and the parts bin holds nothing but complementing flip-flops wired in series; 2.4’s gate census and 5.5’s package census both smile on it. But it pays for that economy twice. First, cumulative delay: settling grows linearly with width — 200 ns at four stages at our figures, and 50 ns more for every stage beyond. So the faster the clock, the narrower the machine the ripple can serve. Second, the decode window: any consumer that reads the register mid-settle reads a lie. Neither family wins outright. They divide the work. On a slow control path, a small divide chain, or a board where gate count is the scarce currency, the ripple counter earns its keep — chapter 8 meets the asynchronous economy again with the clock removed entirely. On a data path, at speed, or anywhere the register is decoded while it runs, the synchronous machine owns the job.' },
  { kind: 'list', items: [
    '**Ripple saves:** the counting gates entirely — the output-to-clock wires deliver the carries, and every $T$ input is simply tied to logic-1.',
    '**Ripple pays:** cumulative settling — $4 \\times 50 = 200$ ns at four stages, one more 50 ns stage delay per bit added, linear without end.',
    '**Ripple pays:** the decode window — interim codes ($0110$, $0100$, $0000$ in the witness) are genuinely displayed for tens of nanoseconds each.',
    '**Synchronous pays:** two AND gates and six literals (6.4’s census) and one shared clock rail — and it wins every timing race: 70 ns against 200 ns here.',
  ] },
  { kind: 'para', text: 'The lesson now widens both ledgers. Next comes the BCD ripple counter. Its decode-and-clear wiring shows the glitch habit in its sharpest form — a real transient state on the way to a shorter cycle. Then the synchronous family is re-derived from 6.4: the T law verified 16/16, the up-down census with its mode input, and the self-correcting BCD flagship that audits its own unused codes. Timing sequences and the modulo-$n$ design close the chapter in 7.5, where the divide-chain view of these same machines returns with a census of its own.' },
]

// ==================== seat 72 — part-dld72-b.ts ====================

// ---------------------------------------------------------------------------
// Seat 7.2 — part B (sections 3-5): the BCD ripple counter (decode-and-clear,
// the 1010 transient); the synchronous family (the T law 16/16, the up-down
// census with mode M, the mixed witness); the BCD synchronous flagship
// (the D-quartet, the 10/10 walk, the unused-state audit — self-correction).
// CS RUN 30 swarm.
// ---------------------------------------------------------------------------

// The BCD ripple decode-and-clear panel: four complementing T flip-flops
// Q0..Q3 chained output-to-clock (negative-edge), the NAND on Q3 and Q1 —
// the two outputs that first stand together at 1 exactly in the transient
// 1010 — driving the active-low asynchronous clear rail into all four
// direct-clear pins; the walk strip marks the 1010 transient (one
// clear-delay) before the snap home to 0000.
export function dld72BcdRippleSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const warn = '#d97706'
  const danger = '#dc2626'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const bx = [130, 320, 510, 700]
  const bw = 100, bh = 92, by = 96, cy = 142
  const names = ['Q0', 'Q1', 'Q2', 'Q3']
  const weights = ['weight 1', 'weight 2', 'weight 4', 'weight 8']
  let s = ''
  s += `<svg viewBox="0 0 860 484" role="img" aria-label="Four complementing T flip-flops Q0 Q1 Q2 Q3 chained output-to-clock, negative-edge triggered, with binary weights 1, 2, 4 and 8: the count pulse clocks Q0, and each stage clocks its neighbour. A NAND gate on the outputs Q3 and Q1 — the two bits standing at 1 in the transient 1010 — drives an active-low clear line that rises to a rail above the chain and drops into the asynchronous direct-clear pin of all four flip-flops, dominant over the clock. A walk strip below shows the wrap: 1001 (count 9), the tenth pulse, 1010 (count 10) — the transient held for one clear-delay — then the clear fires and the register snaps to 0000.">`
  s += `<text x="430" y="24" text-anchor="middle" ${font} font-size="13.5" font-weight="600" fill="${ink}" ${halo}>The BCD ripple counter — decode and clear to a decade</text>`
  s += `<text x="430" y="44" text-anchor="middle" ${font} font-size="11" font-style="italic" fill="${muted}" ${halo}>four complementing flip-flops, negative-edge chained — the NAND on the eights and twos bits drives the asynchronous clears at the first unused code</text>`
  // the asynchronous clear network: NAND output, riser, top rail, four stubs
  s += `<line x1="560" y1="324" x2="840" y2="324" stroke="${danger}" stroke-width="1.6"></line>`
  s += `<line x1="840" y1="324" x2="840" y2="68" stroke="${danger}" stroke-width="1.6"></line>`
  s += `<line x1="180" y1="68" x2="840" y2="68" stroke="${danger}" stroke-width="1.6"></line>`
  for (const x of [180, 370, 560, 750]) {
    s += `<line x1="${x}" y1="68" x2="${x}" y2="88" stroke="${danger}" stroke-width="1.6"></line>`
    s += `<polygon points="${x},96 ${x - 5.5},88 ${x + 5.5},88" fill="${danger}"></polygon>`
  }
  s += `<text x="190" y="86" text-anchor="start" ${font} font-size="9.5" font-weight="600" fill="${danger}" ${halo}>CLR′</text>`
  s += `<text x="572" y="312" text-anchor="start" ${font} font-size="9.5" font-style="italic" fill="${muted}" ${halo}>the clear line — active low, asynchronous</text>`
  // the count pulse into Q0's clock
  s += `<line x1="40" y1="142" x2="112" y2="142" stroke="${ink}" stroke-width="1.6"></line>`
  s += `<polygon points="120,142 112,138 112,146" fill="${ink}"></polygon>`
  s += `<text x="78" y="126" text-anchor="middle" ${font} font-size="11" font-weight="600" fill="${ink}" ${halo}>count pulse</text>`
  s += `<text x="78" y="162" text-anchor="middle" ${font} font-size="10" font-style="italic" fill="${muted}" ${halo}>(negative edge)</text>`
  // the four flip-flop boxes
  for (let i = 0; i < 4; i++) {
    const X = bx[i], cx = X + bw / 2
    s += `<rect x="${X}" y="${by}" width="${bw}" height="${bh}" rx="6" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.8"></rect>`
    s += `<text x="${cx}" y="130" text-anchor="middle" ${font} font-size="16" font-weight="700" fill="${ink}" ${halo}>${names[i]}</text>`
    s += `<text x="${cx}" y="150" text-anchor="middle" ${font} font-size="10" font-style="italic" fill="${muted}" ${halo}>${weights[i]}</text>`
    s += `<text x="${cx}" y="170" text-anchor="middle" ${font} font-size="10.5" fill="${muted}" ${halo}>T = 1</text>`
    s += `<circle cx="${X - 9}" cy="${cy}" r="5.5" fill="none" stroke="${ink}" stroke-width="1.4"></circle>`
    s += `<polygon points="${X},${cy - 6} ${X},${cy + 6} ${X + 10},${cy}" fill="none" stroke="${ink}" stroke-width="1.4"></polygon>`
    s += `<text x="${X + 88}" y="138" text-anchor="middle" ${font} font-size="10" font-style="italic" fill="${muted}" ${halo}>Q</text>`
  }
  // inter-stage wires (Q feeds the next clock), with the small wire labels
  const wireLabelX = [268, 474, 648]
  const wireLabelText = ['clocks Q1', 'clocks Q2', 'clocks Q3']
  for (let i = 0; i < 3; i++) {
    const x1 = bx[i] + bw, x2 = bx[i + 1] - 22
    s += `<line x1="${x1}" y1="${cy}" x2="${x2}" y2="${cy}" stroke="${ink}" stroke-width="1.6"></line>`
    s += `<polygon points="${bx[i + 1] - 14},${cy} ${x2},${cy - 4} ${x2},${cy + 4}" fill="${ink}"></polygon>`
    s += `<text x="${wireLabelX[i]}" y="164" text-anchor="middle" ${font} font-size="9.5" font-style="italic" fill="${muted}" ${halo}>${wireLabelText[i]}</text>`
  }
  // Q3's output stub (the eights read-out) — no later stage to clock
  s += `<line x1="800" y1="${cy}" x2="824" y2="${cy}" stroke="${ink}" stroke-width="1.6"></line>`
  // the decode taps: Q1 on the Q1-to-Q2 wire, Q3 on its output stub
  s += `<circle cx="438" cy="${cy}" r="3.5" fill="${accent2}"></circle>`
  s += `<line x1="438" y1="${cy}" x2="438" y2="334" stroke="${accent2}" stroke-width="1.6"></line>`
  s += `<line x1="438" y1="334" x2="486" y2="334" stroke="${accent2}" stroke-width="1.6"></line>`
  s += `<text x="444" y="132" text-anchor="start" ${font} font-size="9.5" font-weight="600" fill="${accent2}" ${halo}>Q1</text>`
  s += `<circle cx="812" cy="${cy}" r="3.5" fill="${accent2}"></circle>`
  s += `<line x1="812" y1="${cy}" x2="812" y2="246" stroke="${accent2}" stroke-width="1.6"></line>`
  s += `<line x1="812" y1="246" x2="472" y2="246" stroke="${accent2}" stroke-width="1.6"></line>`
  s += `<line x1="472" y1="246" x2="472" y2="314" stroke="${accent2}" stroke-width="1.6"></line>`
  s += `<line x1="472" y1="314" x2="486" y2="314" stroke="${accent2}" stroke-width="1.6"></line>`
  s += `<text x="818" y="160" text-anchor="start" ${font} font-size="9.5" font-weight="600" fill="${accent2}" ${halo}>Q3</text>`
  // the NAND: body, bubble, output, label, note
  s += `<path d="M 486 294 h 34 a 30 30 0 0 1 0 60 h -34 z" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1.8"></path>`
  s += `<circle cx="555" cy="324" r="5" fill="none" stroke="${accent2}" stroke-width="1.6"></circle>`
  s += `<text x="516" y="327" text-anchor="middle" ${font} font-size="10" font-weight="600" fill="${ink}" ${halo}>NAND</text>`
  s += `<text x="519" y="378" text-anchor="middle" ${font} font-size="10" font-style="italic" fill="${muted}" ${halo}>Q3·Q1 = 1 first at 1010 — the decode that ends the lap</text>`
  // the wrap theatre strip: 1001 → 1010 (transient) → 0000
  s += `<rect x="120" y="402" width="84" height="36" rx="4" fill="${accent}" fill-opacity="0.10" stroke="${ink}" stroke-width="1.3"></rect>`
  s += `<text x="162" y="425" text-anchor="middle" ${font} font-size="14" font-weight="600" fill="${ink}" ${halo}>1001</text>`
  s += `<text x="162" y="455" text-anchor="middle" ${font} font-size="9.5" fill="${muted}" ${halo}>count 9</text>`
  s += `<line x1="204" y1="420" x2="288" y2="420" stroke="${ink}" stroke-width="1.4"></line>`
  s += `<polygon points="296,420 288,416 288,424" fill="${ink}"></polygon>`
  s += `<text x="250" y="410" text-anchor="middle" ${font} font-size="9.5" font-style="italic" fill="${muted}" ${halo}>the tenth pulse</text>`
  s += `<rect x="300" y="402" width="84" height="36" rx="4" fill="${warn}" fill-opacity="0.15" stroke="${warn}" stroke-width="1.6"></rect>`
  s += `<text x="342" y="425" text-anchor="middle" ${font} font-size="14" font-weight="700" fill="${warn}" ${halo}>1010</text>`
  s += `<text x="342" y="455" text-anchor="middle" ${font} font-size="9.5" font-weight="600" fill="${warn}" ${halo}>count 10 — the transient</text>`
  s += `<line x1="384" y1="420" x2="468" y2="420" stroke="${ink}" stroke-width="1.4"></line>`
  s += `<polygon points="476,420 468,416 468,424" fill="${ink}"></polygon>`
  s += `<text x="430" y="410" text-anchor="middle" ${font} font-size="9.5" font-style="italic" fill="${muted}" ${halo}>clear fires</text>`
  s += `<rect x="480" y="402" width="84" height="36" rx="4" fill="${success}" fill-opacity="0.12" stroke="${success}" stroke-width="1.4"></rect>`
  s += `<text x="522" y="425" text-anchor="middle" ${font} font-size="14" font-weight="600" fill="${ink}" ${halo}>0000</text>`
  s += `<text x="522" y="455" text-anchor="middle" ${font} font-size="9.5" fill="${muted}" ${halo}>count 0 — the wrap</text>`
  s += `<text x="430" y="471" text-anchor="middle" ${font} font-size="10" fill="${muted}" ${halo}>one clear-delay on the pins, every lap — the decade walks 0 through 9 in the 1-2-4-8 weighting</text>`
  s += `</svg>`
  return s
}

// The up-down T-gate wiring: the M-controlled AND-OR steering that sits before
// every T input of the synchronous counter. Left panel: stage 3's cell drawn
// in full — the up product ANDed with M, the down product ANDed with M′, the
// two ORed into T3. Right panel: the whole 4-bit register on the one shared
// CP rail, with each stage's compact steered law and the one M rail below;
// the walk strip runs the mixed witness 0 up×3 → 3, down×2 → 1.
export function dld72UpdownSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  let s = ''
  s += `<svg viewBox="0 0 880 458" role="img" aria-label="Left panel: the steering cell for stage 3 drawn in full — a four-input AND gate on M, Q2, Q1, Q0 above a four-input AND gate on M prime, Q2 prime, Q1 prime, Q0 prime, their outputs fed into one OR gate whose output is T3. Right panel: the four flip-flops Q0 to Q3 of the up-down register all clocked by the one shared CP rail, each T input fed from a compact AND-OR cell labelled with its steered law, and one M rail feeding the cells from below. A walk strip runs the mixed witness: 0000, 0001, 0010 and 0011 under M = 1 for three count-up pulses, then 0010 and 0001 under M = 0 for two count-down pulses, ending at 0001.">`
  s += `<text x="440" y="24" text-anchor="middle" ${font} font-size="13.5" font-weight="600" fill="${ink}" ${halo}>The synchronous up-down counter — the mode-steered T law</text>`
  s += `<text x="440" y="44" text-anchor="middle" ${font} font-size="11" font-style="italic" fill="${muted}" ${halo}>one CP rail clocks all four flip-flops; each T input is an AND-OR pair — the up product gated by M, the down product gated by M′</text>`
  // ---- left panel: the steering cell in detail (stage 3) ----
  s += `<text x="196" y="72" text-anchor="middle" ${font} font-size="12" font-weight="600" fill="${ink}" ${halo}>The steering cell in detail — stage 3, the widest</text>`
  const upIn = ['M', 'Q2', 'Q1', 'Q0']
  const upY = [97, 109, 121, 133]
  for (let i = 0; i < 4; i++) {
    s += `<line x1="96" y1="${upY[i]}" x2="136" y2="${upY[i]}" stroke="${accent}" stroke-width="1.4"></line>`
    s += `<text x="92" y="${upY[i] + 3.5}" text-anchor="end" ${font} font-size="10.5" fill="${ink}" ${halo}>${upIn[i]}</text>`
  }
  s += `<path d="M 136 90 h 24 a 26 26 0 0 1 0 52 h -24 z" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.6"></path>`
  s += `<text x="152" y="120" text-anchor="middle" ${font} font-size="9" font-weight="600" fill="${ink}" ${halo}>AND</text>`
  const dnIn = ['M′', 'Q2′', 'Q1′', 'Q0′']
  const dnY = [177, 189, 201, 213]
  for (let i = 0; i < 4; i++) {
    s += `<line x1="96" y1="${dnY[i]}" x2="136" y2="${dnY[i]}" stroke="${accent2}" stroke-width="1.4"></line>`
    s += `<text x="92" y="${dnY[i] + 3.5}" text-anchor="end" ${font} font-size="10.5" fill="${ink}" ${halo}>${dnIn[i]}</text>`
  }
  s += `<path d="M 136 170 h 24 a 26 26 0 0 1 0 52 h -24 z" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1.6"></path>`
  s += `<text x="152" y="200" text-anchor="middle" ${font} font-size="9" font-weight="600" fill="${ink}" ${halo}>AND</text>`
  // the OR that merges the two products
  s += `<line x1="186" y1="116" x2="212" y2="116" stroke="${accent}" stroke-width="1.4"></line>`
  s += `<line x1="212" y1="116" x2="212" y2="130" stroke="${accent}" stroke-width="1.4"></line>`
  s += `<line x1="212" y1="130" x2="241" y2="130" stroke="${accent}" stroke-width="1.4"></line>`
  s += `<line x1="186" y1="196" x2="212" y2="196" stroke="${accent2}" stroke-width="1.4"></line>`
  s += `<line x1="212" y1="196" x2="212" y2="182" stroke="${accent2}" stroke-width="1.4"></line>`
  s += `<line x1="212" y1="182" x2="241" y2="182" stroke="${accent2}" stroke-width="1.4"></line>`
  s += `<path d="M 234 112 Q 258 156 234 200 Q 284 194 288 156 Q 284 118 234 112 Z" fill="${ink}" fill-opacity="0.06" stroke="${ink}" stroke-width="1.6"></path>`
  s += `<text x="259" y="160" text-anchor="middle" ${font} font-size="9" font-weight="600" fill="${ink}" ${halo}>OR</text>`
  s += `<line x1="288" y1="156" x2="340" y2="156" stroke="${ink}" stroke-width="1.6"></line>`
  s += `<polygon points="348,156 340,152 340,160" fill="${ink}"></polygon>`
  s += `<text x="356" y="160" text-anchor="start" ${font} font-size="12" font-weight="700" fill="${ink}" ${halo}>T3</text>`
  s += `<text x="196" y="250" text-anchor="middle" ${font} font-size="10.5" font-weight="600" fill="${ink}" ${halo}>T3 = M·Q2Q1Q0 + M′·Q2′Q1′Q0′</text>`
  s += `<text x="196" y="270" text-anchor="middle" ${font} font-size="9.5" font-style="italic" fill="${muted}" ${halo}>one shared inverter makes M′ for every cell</text>`
  s += `<text x="196" y="286" text-anchor="middle" ${font} font-size="9.5" font-style="italic" fill="${muted}" ${halo}>the Q, Q′ inputs are the register outputs</text>`
  // ---- right panel: the 4-bit register with its four steered cells ----
  s += `<text x="632" y="70" text-anchor="middle" ${font} font-size="12" font-weight="600" fill="${ink}" ${halo}>The 4-bit up-down register — one clock, four steered cells</text>`
  s += `<line x1="368" y1="84" x2="418" y2="84" stroke="${accent}" stroke-width="1.8"></line>`
  s += `<polygon points="424,84 416,80 416,88" fill="${accent}"></polygon>`
  s += `<text x="360" y="88" text-anchor="end" ${font} font-size="11" font-weight="600" fill="${accent}" ${halo}>CP</text>`
  s += `<line x1="424" y1="84" x2="848" y2="84" stroke="${accent}" stroke-width="1.8"></line>`
  const bx = [430, 539, 648, 757]
  const bw = 84, bh = 76
  const cellTop = 212, cellH = 54
  const cellText = [
    ['T0 = 1', 'always toggles'],
    ['M·Q0 +', 'M′·Q0′'],
    ['M·Q1Q0 +', 'M′·Q1′Q0′'],
    ['M·Q2Q1Q0 +', 'M′·Q2′Q1′Q0′'],
  ]
  const cellFs = [11, 10, 9.5, 9]
  for (let i = 0; i < 4; i++) {
    const X = bx[i], cx = X + bw / 2
    // CP stub into the box top
    s += `<line x1="${cx}" y1="84" x2="${cx}" y2="90" stroke="${accent}" stroke-width="1.6"></line>`
    s += `<polygon points="${cx},96 ${cx - 5},89 ${cx + 5},89" fill="${accent}"></polygon>`
    // the box
    s += `<rect x="${X}" y="96" width="${bw}" height="${bh}" rx="6" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.6"></rect>`
    s += `<text x="${cx}" y="126" text-anchor="middle" ${font} font-size="15" font-weight="700" fill="${ink}" ${halo}>Q${i}</text>`
    s += `<text x="${X + 74}" y="114" text-anchor="middle" ${font} font-size="9.5" font-style="italic" fill="${muted}" ${halo}>Q</text>`
    s += `<text x="${X + 74}" y="158" text-anchor="middle" ${font} font-size="9.5" font-style="italic" fill="${muted}" ${halo}>Q′</text>`
    // the T stub from the cell up into the box bottom
    s += `<line x1="${cx}" y1="${cellTop}" x2="${cx}" y2="177" stroke="${ink}" stroke-width="1.6"></line>`
    s += `<polygon points="${cx},172 ${cx - 5},181 ${cx + 5},181" fill="${ink}"></polygon>`
    s += `<text x="${cx + 8}" y="196" text-anchor="start" ${font} font-size="10" font-style="italic" fill="${muted}" ${halo}>T</text>`
    // the compact steering cell
    s += `<rect x="${cx - 44}" y="${cellTop}" width="88" height="${cellH}" rx="6" fill="${muted}" fill-opacity="0.08" stroke="${muted}" stroke-width="1.4"></rect>`
    if (i === 0) {
      s += `<text x="${cx}" y="234" text-anchor="middle" ${font} font-size="11" font-weight="600" fill="${ink}" ${halo}>${cellText[i][0]}</text>`
      s += `<text x="${cx}" y="252" text-anchor="middle" ${font} font-size="9" font-style="italic" fill="${muted}" ${halo}>${cellText[i][1]}</text>`
    } else {
      s += `<text x="${cx}" y="232" text-anchor="middle" ${font} font-size="${cellFs[i]}" font-weight="600" fill="${ink}" ${halo}>${cellText[i][0]}</text>`
      s += `<text x="${cx}" y="250" text-anchor="middle" ${font} font-size="${cellFs[i]}" font-weight="600" fill="${ink}" ${halo}>${cellText[i][1]}</text>`
    }
    // the M rail stub into the cell bottom
    s += `<line x1="${cx}" y1="296" x2="${cx}" y2="267" stroke="${accent2}" stroke-width="1.4"></line>`
    s += `<polygon points="${cx},262 ${cx - 5},271 ${cx + 5},271" fill="${accent2}"></polygon>`
  }
  s += `<line x1="368" y1="296" x2="418" y2="296" stroke="${accent2}" stroke-width="1.8"></line>`
  s += `<polygon points="424,296 416,292 416,300" fill="${accent2}"></polygon>`
  s += `<text x="360" y="300" text-anchor="end" ${font} font-size="11" font-weight="600" fill="${accent2}" ${halo}>M</text>`
  s += `<line x1="424" y1="296" x2="848" y2="296" stroke="${accent2}" stroke-width="1.8"></line>`
  s += `<text x="632" y="318" text-anchor="middle" ${font} font-size="9.5" font-style="italic" fill="${muted}" ${halo}>M′ and the Q, Q′ feedback arrive as named stubs — the left panel draws stage 3 in full</text>`
  // ---- the mixed-witness walk strip ----
  s += `<text x="440" y="342" text-anchor="middle" ${font} font-size="12" font-weight="600" fill="${ink}" ${halo}>The mixed witness — one register, both directions</text>`
  s += `<text x="373" y="364" text-anchor="middle" ${font} font-size="10" font-weight="600" fill="${accent}" ${halo}>M = 1 — count-up ×3</text>`
  s += `<text x="613" y="364" text-anchor="middle" ${font} font-size="10" font-weight="600" fill="${accent2}" ${halo}>M = 0 — count-down ×2</text>`
  const states = ['0000', '0001', '0010', '0011', '0010', '0001']
  const sx = [200, 296, 392, 488, 584, 680]
  for (let i = 0; i < 6; i++) {
    const X = sx[i], cx = X + 32
    const last = i === 5
    const third = i === 3
    if (third) s += `<rect x="${X}" y="372" width="64" height="32" rx="4" fill="${accent}" fill-opacity="0.12" stroke="${muted}" stroke-width="1.2"></rect>`
    else if (last) s += `<rect x="${X}" y="372" width="64" height="32" rx="4" fill="${accent2}" fill-opacity="0.12" stroke="${muted}" stroke-width="1.2"></rect>`
    else s += `<rect x="${X}" y="372" width="64" height="32" rx="4" fill="none" stroke="${muted}" stroke-width="1.2"></rect>`
    s += `<text x="${cx}" y="392" text-anchor="middle" ${font} font-size="13" font-weight="600" fill="${ink}" ${halo}>${states[i]}</text>`
    if (i < 5) {
      const col = i < 3 ? accent : accent2
      s += `<line x1="${X + 64}" y1="388" x2="${sx[i + 1] - 8}" y2="388" stroke="${col}" stroke-width="1.6"></line>`
      s += `<polygon points="${sx[i + 1]},388 ${sx[i + 1] - 8},384 ${sx[i + 1] - 8},392" fill="${col}"></polygon>`
    }
  }
  s += `<text x="440" y="424" text-anchor="middle" ${font} font-size="10" fill="${muted}" ${halo}>from 0000: three M = 1 pulses reach 0011 (count 3), then two M = 0 pulses land at 0001 (count 1)</text>`
  s += `<text x="440" y="444" text-anchor="middle" ${font} font-size="10" fill="${muted}" ${halo}>the full censuses: M = 1 walks 0 → 15 → 0; M = 0 walks 15 → 0 → 15 — the same canon, reversed</text>`
  s += `</svg>`
  return s
}

export const blocks72b: Block[] = [
  { kind: 'heading', text: 'The BCD ripple counter — decode and clear' },
  { kind: 'para', text: 'Decimal machines do not count to sixteen. They count to ten, and then they start a new digit — the way you write 9 and then 10. A **BCD counter** — also called a **decade counter**; the two names describe the same machine — is a register that walks ten states and returns home: $0000$ through $1001$, then $0000$ again — like a car’s odometer rolling over. Chapter 5 met this encoding in its decoders and its ROM word tables. A decimal digit lives in four bits weighted **1-2-4-8** — the ones bit $Q_0$, the twos bit $Q_1$, the fours bit $Q_2$ and the eights bit $Q_3$. So the digit 7 is stored as $0111$ and the digit 9 as $1001$. The sizing census of 6.4 prices the register: $m = \\lceil \\log_2 10 \\rceil = 4$ flip-flops. Those four bits own sixteen codes, but only ten are legal. Six are spare — and a design that means to be honest must say what it intends to do about them. One housekeeping note before the wiring: the binary ripple section numbered its stages $A_1$ through $A_4$. A decade is a weighted register, read as a number, so its outputs wear the weight names $Q_0$ through $Q_3$ from here on.' },
  { kind: 'para', text: 'How do you shorten a ripple counter’s lap? Not by redesigning the chain — by supervising it. The binary ripple machine of the previous section already walks $0, 1, \\ldots, 9$ perfectly. Left alone, it would carry on into the teens. So let it run, and post a watcher for the first code the decade does not own. The moment the register shows $1010$ — the count 10, which is $8 + 2$, the eights bit and the twos bit standing at 1 together — a two-input NAND drives the **asynchronous direct clears** of all four flip-flops. Those are 6.1’s reset-dominant pins: when active, they force $Q$ to 0 immediately. They override the clock entirely and wait for no pulse edge. This is the decode-and-clear pattern, in the style of the classic 74LS90 decade family. We build it openly here, with our own pin names and our own witness: similar to the pattern, not identical to any datasheet — and we say so plainly.' },
  { kind: 'derivation', title: 'The decode-and-clear decade', statement: 'Force the 4-bit binary ripple counter into a ten-state lap. Which code must the decode watch, and which two outputs suffice to watch it?', steps: [
    { label: 'The owned codes', explanation: 'the decade owns the ten BCD codes — the walk $0000$ through $1001$. So the register must be returned to $0000$ at the tenth pulse, before the count 10 can arrive and dwell.' },
    { label: 'The watched code', explanation: 'the plain binary ripple chain has no exit at ten: its natural successor to $1001$ is $1010$ (ten $= 8 + 2$ in the 1-2-4-8 weighting, the eights bit and the twos bit both at 1). So the decode watches $1010$ — the first code the decade does not own.' },
    { label: 'Two literals suffice', explanation: 'scan the legal walk. $Q_3$ first rises at the count 8, and through both 8 and 9 the twos bit $Q_1$ stays 0. So the pair $Q_3Q_1$ reaches $1 \\cdot 1$ for the first time exactly at $1010$ — a two-input NAND on the eights and twos outputs is the entire decoder.' },
    { label: 'The asynchronous exit', explanation: 'the NAND output drives the direct-clear pins of all four flip-flops — 6.1’s asynchronous resets, dominant over the clock. No T law is consulted and no edge is waited for. The clear path simply outranks the counting path.' },
  ], result: 'Decode $Q_3Q_1$, clear all four: the walk $0, 1, \\ldots, 9$, then the transient $1010$ for one clear-delay, then $0000$ — ten legal states per lap, and one honest glitch on every one of them.' },
  { kind: 'formula', name: 'The decade decode', latex: "\\text{clear line} = (Q_3Q_1)' = Q_3' + Q_1'", note: 'The NAND’s output is the active-low clear. It sits low exactly when $Q_3$ and $Q_1$ stand together at 1, which within the decade’s walk first happens at the transient $1010$. By De Morgan’s law the same line reads $Q_3\u0027 + Q_1\u0027$ — high and idle everywhere else on the lap.' },
  { kind: 'para', text: 'Now the pinned witness, pulse by pulse, with the defect in plain view. From $0000$ the decade walks $1, 2, 3, 4, 5, 6, 7, 8, 9$ — nine pulses, each exactly the binary ripple increment. The decode stays silent the whole time, because $Q_3$ and $Q_1$ never yet stood at 1 together. At the count 8 only $Q_3$ is high, and at 9 the pair standing together is $Q_3$ with $Q_0$. Then the tenth pulse falls. $Q_0$ drops $1 \\to 0$, and that fall clocks $Q_1$, which rises $0 \\to 1$. The settle first passes through $1000$ — the ripple habit of the previous section — and then the register reads $1010$, a code BCD does not own. The NAND sees both inputs at 1. Its output falls to 0, the direct clears fire, and after one clear-delay — the NAND’s propagation plus the clear path — the register snaps to $0000$. The engine’s census confirms the whole lap: the walk $0, 1, \\ldots, 9$, the transient 10, then 0 again — ten legal states per lap. And the honest defect is exactly that transient. For one clear-delay the output pins genuinely display $1010$, a nonsense digit. And they display it on every single lap — a scheduled glitch, not a startup accident. A decoder strapped to the outputs strobes line 10 for an instant each cycle. A display flashes a phantom. And a downstream counter clocks on it. The ripple family’s settling ledger gains its second entry: the transient it must *land on*, once per ten pulses, forever.' },
  { kind: 'figure', caption: 'The BCD ripple counter as a decode-and-clear panel. Four complementing flip-flops — the ones bit $Q_0$ clocked by the count pulse, each later stage clocked by its neighbour, negative-edge — walk $0000$ through $1001$ in the 1-2-4-8 weighting. The NAND on the eights bit $Q_3$ and the twos bit $Q_1$, the two outputs that first stand together at 1 exactly in the transient, drives the active-low clear line into the asynchronous direct-clear pins of all four flip-flops, dominant over the clock. The walk strip marks the transient: $1001$ (9) → $1010$ (10) held for one clear-delay → $0000$, once every lap.', svg: dld72BcdRippleSvg() },
  { kind: 'terms', items: [
    { term: 'BCD counter', def: 'a decade counter whose ten legal states are the BCD codes $0000$ through $1001$ — four bits weighted 1-2-4-8, one decimal digit per register; also called a decade counter.' },
    { term: 'Decode-and-clear truncation', def: 'shortening a ripple counter’s lap by decoding the first unwanted code and forcing the asynchronous direct clears — the exit goes through the transient, not around it.' },
    { term: 'Transient state', def: 'a code a counter genuinely displays on its output pins although it is not part of the intended cycle — the BCD ripple decade holds $1010$ for one clear-delay on every single lap.' },
    { term: 'Direct clear', def: 'the asynchronous, reset-dominant input of a flip-flop (6.1): when active it forces $Q$ to 0 immediately, whatever the clock and the excitation inputs read.' },
  ] },
  { kind: 'heading', text: 'The synchronous family — one clock, one census' },
  { kind: 'para', text: 'The synchronous family answers the ripple’s two defects at once, by changing one wire. Every flip-flop hangs on the single count pulse CP, exactly as every machine of chapter 6 did. All state changes occur on the same edge. No interim code ever reaches the pins. And the settling law of the previous section collapses to one flip-flop delay plus the input network — 70 ns at our pinned figures, against the ripple’s 200 ns. Lesson 6.4 designed this machine and named its excitation. This section re-derives that heart in one sentence, and then steers it. Adding 1 to a binary word complements a tail of 1s and the bit above the tail; nothing else moves. So **bit $k$ must toggle exactly when every bit below it is 1**. The excitation is a product of the lower bits: a carry, computed in advance.' },
  { kind: 'derivation', title: 'The T law, re-derived as a carry lookahead', statement: 'All four T flip-flops share the one count pulse. What must each T input read, for the register to advance through the binary canon on every pulse?', steps: [
    { label: 'The increment rule', formula: '0111 + 1 = 1000', explanation: 'adding 1 complements the tail of low-order 1s and the first 0 above them. Bits below the carry point roll over to 0, and the carry stops at the first 0 it meets.' },
    { label: 'The toggle condition', formula: 'T_k = \\prod_{j<k} Q_j', explanation: 'bit $k$ changes exactly when the carry reaches it — that is, when every lower bit is 1. The product of the lower Qs is the carry-lookahead form of that condition: a small AND tree in place of a ripple.' },
    { label: 'The census', explanation: 'the engine walked all sixteen transitions — $0000$ through $1111$ and the wrap $1111 \\to 0000$ — and the law held at every one: verified 16/16. The price census from 6.4 stands: two AND gates and six literals, with $T_1 = Q_0$ a bare wire.' },
  ], result: '$T_0 = 1$, $T_1 = Q_0$, $T_2 = Q_1Q_0$, $T_3 = Q_2Q_1Q_0$ — the T law, engine-verified on 16/16 transitions, all four flip-flops acting on the one shared edge.' },
  { kind: 'para', text: 'Now steer the same machine down. A decrement sends a *borrow* down the same tail logic: bit $k$ must toggle exactly when every lower bit is 0. Why? A tail of 0s rolls over to 1s while the bit above the tail falls. The two laws are mirror images, and a **mode input** $M$ chooses between them — count up when $M = 1$, count down when $M = 0$. Each of the three steered T inputs gets an AND-OR pair: the up product ANDed with $M$, the down product ANDed with $M\'$, the two ORed together. The census habit of 2.4 prices the wiring before we admire it: two AND gates and one OR gate per steered stage, plus a single inverter shared by the whole machine to make $M\'$. The timing does not budge. Every T input is combinational, formed from the present state during the clock’s quiet phase, so the register still settles in the synchronous shape — one flip-flop delay plus one layer of gates.' },
  { kind: 'formula', name: 'The up-down T law', latex: "T_k = M \\cdot \\prod_{j<k} Q_j + M' \\cdot \\prod_{j<k} Q'_j", note: '$M = 1$ counts up — bit $k$ toggles when every lower bit is 1; $M = 0$ counts down — bit $k$ toggles when every lower bit is 0. Either way $T_0 = M \\cdot 1 + M\u0027 \\cdot 1 = 1$: the ones bit toggles every pulse, whichever way the register runs.' },
  { kind: 'list', items: [
    'The ones stage, $T_0 = 1$ — no gate at all, a tie to logic 1: the ones bit toggles every pulse, up or down.',
    'The twos stage, $T_1 = MQ_0 + M\u0027Q_0\u0027$ — two 2-input ANDs and an OR: the register’s first carry, steered by the mode line.',
    'The fours stage, $T_2 = MQ_1Q_0 + M\u0027Q_1\u0027Q_0\u0027$ — the products widen to two literals each.',
    'The eights stage, $T_3 = MQ_2Q_1Q_0 + M\u0027Q_2\u0027Q_1\u0027Q_0\u0027$ — the widest cell, three literals per product, drawn in full in the figure.',
  ] },
  { kind: 'table', caption: 'The up-down census — one register, two directions, one mode line. The engine walked the full lap on both settings, and the mixed witness in between; the law held on all of it.', head: ['Mode line', 'The toggle census', 'The census walk'], rows: [
    ['$M = 1$ — count up', 'bit $k$ toggles when every lower bit is 1: $T_3 = Q_2Q_1Q_0$, $T_2 = Q_1Q_0$, $T_1 = Q_0$, $T_0 = 1$', '$0 \\to 1 \\to 2 \\to \\cdots \\to 15 \\to 0$ — sixteen states, one lap, 16/16 verified'],
    ['$M = 0$ — count down', 'bit $k$ toggles when every lower bit is 0: $T_3 = Q_2\u0027Q_1\u0027Q_0\u0027$, $T_2 = Q_1\u0027Q_0\u0027$, $T_1 = Q_0\u0027$, $T_0 = 1$', '$15 \\to 14 \\to \\cdots \\to 0 \\to 15$ — the same canon, walked backwards'],
    ['$M$ switched between pulses — the mixed witness', 'the register holds its state while $M$ changes; only the T inputs re-form', 'from 0, count-up ×3 lands at 3 ($0011$), then count-down ×2 lands at 1 ($0001$)'],
  ] },
  { kind: 'para', text: 'Run the mixed witness on the wiring of the figure below. Start at $0000$ with $M = 1$. Three pulses walk $0001$, $0010$, $0011$ — the count 3 — each pulse the same shared edge consulting the same products. Now drop $M$ to 0 *between* pulses. The register keeps its state, since nothing changes a flip-flop without a pulse. But every T input re-forms to the down-law — $T_1 = Q_0\'$ and its wider siblings — and the next two pulses walk $0010$, then $0001$: the count 1. The engine confirms the full censuses on both settings — up $0 \\to 15 \\to 0$, down $15 \\to 0 \\to 15$ — and the law held on every transition of both laps. One machine, two walks, no drama. That timing honesty is the family’s whole point. Nothing ripples. No interim code is ever displayed. And a decoder reading the register, 5.3’s pattern again, sees only true counts. This is the machine a data path wants — and the one whose decade version now retires the transient of the previous section.' },
  { kind: 'figure', caption: 'The synchronous up-down counter. All four flip-flops hang on the one CP rail — the synchrony that buys the 70 ns settling law. Each T input is steered by an AND-OR pair: the up product $M \\cdot \\prod_{j<k} Q_j$ gated by $M$ (blue), the down product $M\u0027 \\cdot \\prod_{j<k} Q_j\u0027$ gated by $M\u0027$ (violet), one shared inverter making $M\u0027$. Stage 3, the widest cell, is drawn in full on the left. The walk strip runs the mixed witness: $M = 1$ three times from $0000$ to $0011$, then $M = 0$ twice to $0001$.', svg: dld72UpdownSvg() },
  { kind: 'heading', text: 'The BCD synchronous flagship — our D-quartet' },
  { kind: 'para', text: 'The ripple decade’s defect is a state it must visit every lap. The synchronous decade’s answer is to plan the exit before the state ever arrives. Build it with 6.4’s six-step discipline, honestly, and with D flip-flops — the natural choice when the excitation table is allowed to be simple. For a D flip-flop, next state is excitation, $Q^+ = D$. So the design question “what must each input read?” is literally the question “what must the next state be?”. The target is the mod-10 walk $0000 \\to 0001 \\to \\cdots \\to 1001 \\to 0000$. Ten specified transitions fix ten rows of each excitation map. The six unused codes $1010$ through $1111$ are **don’t-cares** — 3.4’s freedom, the gift that pays for the whole design — because the walk never consults them. Each map may fill those six cells with whatever makes its cheapest groups. Read honestly, the maps yield our D-quartet:' },
  { kind: 'formula', name: 'The BCD synchronous D-quartet', latex: "D_0 = Q_0' \\qquad D_1 = Q_3'(Q_1 \\oplus Q_0) \\qquad D_2 = Q_2 \\oplus (Q_1Q_0) \\qquad D_3 = Q_3Q_0' + Q_2Q_1Q_0", note: 'Four D flip-flops, one shared clock, four excitation equations. $D_0$ is a single wire — the ones bit toggles every pulse, the ripple stage’s behaviour kept but scheduled by the common edge. The other three carry the decade’s real logic: two exclusive-ors and a sum among them.' },
  { kind: 'para', text: 'Before admiring the maps, take the quartet at its word and verify it on the walk — the engine did, on all ten transitions: $0000 \\to 0001 \\to \\cdots \\to 1001$, and the wrap $1001 \\to 0000$: 10/10. Two spot-checks show the machinery. At the count 7 ($0111$): $D_3 = Q_3Q_0\u0027 + Q_2Q_1Q_0 = 0 \\cdot 0 + 1 \\cdot 1 \\cdot 1 = 1$, while $D_2 = Q_2 \\oplus (Q_1Q_0) = 1 \\oplus 1 = 0$, $D_1 = 1 \\cdot (1 \\oplus 1) = 0$ and $D_0 = 0$ — so the next state is $1000$, the count 8. At the count 9 ($1001$): every product dies — $Q_3Q_0\u0027 = 1 \\cdot 0$, $Q_2Q_1Q_0 = 0$, and $Q_3\u0027 = 0$ kills $D_1$ — so the register wraps cleanly to $0000$. The table below logs the whole walk. The maps behind the equations deserve their honest reading, and $D_3$’s map is the instructive one — Illustration 2 reads it cell by cell. In outline: $D_1$ is forced 1 on the minterms 1, 2, 5 and 6, with minterm 9 forced 0, and its two split pairs re-factor as $Q_3\u0027(Q_1 \\oplus Q_0)$. $D_2$ is forced 1 on 3, 4, 5 and 6, and re-factors as $Q_2 \\oplus (Q_1Q_0)$. $D_3$ is forced 1 on only two minterms, 7 and 8, with all six don’t-cares free to join the groups.' },
  { kind: 'table', caption: 'The 10/10 walk of the D-quartet — every specified transition, with the excitation vector the equations produce at each state. The engine verified all ten. The wrap at 1001 is the last row.', head: ['Present state $Q_3Q_2Q_1Q_0$', 'Count', 'Excitation $D_3D_2D_1D_0$', 'Next state'], rows: [
    ['$0000$', '0', '$0001$', '$0001$'],
    ['$0001$', '1', '$0010$', '$0010$'],
    ['$0010$', '2', '$0011$', '$0011$'],
    ['$0011$', '3', '$0100$', '$0100$'],
    ['$0100$', '4', '$0101$', '$0101$'],
    ['$0101$', '5', '$0110$', '$0110$'],
    ['$0110$', '6', '$0111$', '$0111$'],
    ['$0111$', '7', '$1000$', '$1000$'],
    ['$1000$', '8', '$1001$', '$1001$'],
    ['$1001$', '9', '$0000$', '$0000$ — the wrap'],
  ] },
  { kind: 'example', title: 'Illustration 2. The D-quartet map reading on D3', steps: [
    'Take the ten specified transitions of the decade walk, and ask only after the eights bit. $D_3$ must read 1 exactly when the *next* state has $Q_3 = 1$.',
    'So, scan the walk. From 7 the next state is 8 ($1000$) — the eights bit rises. From 8 the next state is 9 ($1001$) — it holds. Every other transition lands on a next state below ten, where $Q_3 = 0$. Hence $D_3$ is forced 1 on exactly the two present states 7 and 8 — the minterms $m_7$ and $m_8$ — and forced 0 on $m_0$ through $m_6$ and on $m_9$.',
    'Now, the six unused codes $1010$ through $1111$ never appear on the walk, so their next-state eights bits are unspecified: $m_{10}$ through $m_{15}$ enter the map as don’t-cares — 3.4’s freedom, spent six times over.',
    'Check the first group. The forced 1 at $m_8$ ($1000$) sits at row $Q_3Q_2 = 10$, column $Q_1Q_0 = 00$, and the don’t-cares $m_{10}$, $m_{12}$ and $m_{14}$ complete the quad of rows 10 and 11 with columns 00 and 10 — every cell has $Q_3 = 1$ and $Q_0 = 0$ — so the quad reads $Q_3Q_0\u0027$.',
    'Now, the forced 1 at $m_7$ ($0111$) pairs with the don’t-care $m_{15}$ ($1111$): same column $Q_1Q_0 = 11$, rows 01 and 11. The shared literals are $Q_2 = 1$ with $Q_1Q_0 = 11$ — so the pair reads $Q_2Q_1Q_0$.',
    'Hence $D_3 = Q_3Q_0\u0027 + Q_2Q_1Q_0$ — two products, five literals, both forced 1s covered. Check the wrap: at $m_9$ ($1001$) the first product reads $1 \\cdot 0 = 0$ and the second $0 \\cdot 0 \\cdot 1 = 0$, so $D_3 = 0$ and the register falls home to $0000$.',
  ], answer: '$D_3 = Q_3Q_0\u0027 + Q_2Q_1Q_0$: the forced 1s at $m_7$ and $m_8$ are covered by the don’t-care quad $\\{8, 10, 12, 14\\}$ reading $Q_3Q_0\u0027$ and the don’t-care pair $\\{7, 15\\}$ reading $Q_2Q_1Q_0$ — five literals for a two-minterm function, paid for entirely by the unused codes.' },
  { kind: 'para', text: 'A ten-state cycle in a sixteen-code register still owes an answer for the six codes it never visits — 6.4’s lockout duty, the part of the design the maps did silently. The don’t-care cells were filled by whatever made the cheapest groups. The audit asks what those choices actually built for the illegal codes. Run every unused code through the quartet. $1010$ (10) $\\to 1001$ (9); $1011$ (11) $\\to 0100$ (4); $1101$ (13) $\\to 0100$ (4); $1111$ (15) $\\to 1000$ (8) — four codes re-enter the decade in a single pulse. The last two take two: $1100$ (12) $\\to 1101$ (13) $\\to 0100$ (4), and $1110$ (14) $\\to 1101$ (13) $\\to 0100$ (4). All six re-enter within two pulses: the quartet **self-corrects**. Whatever the power-up finds — a glitch, a brown-out, a stray pulse — the register is back on the legal decade within two pulses, with no outside help. That is a property earned by the map choices, not a promise of the decade idea itself. And it is exactly the check 6.4 demands before a counter design may be called finished.' },
  { kind: 'table', caption: 'The unused-state audit of the D-quartet — all six illegal codes re-enter the 10-state cycle within two pulses. The design self-corrects; no lockout is possible.', head: ['Unused code', 'Register $Q_3Q_2Q_1Q_0$', 'After one pulse', 'Re-entry into the decade'], rows: [
    ['10', '$1010$', '$1001$ (9) — back on the walk', 'one step'],
    ['11', '$1011$', '$0100$ (4) — back on the walk', 'one step'],
    ['12', '$1100$', '$1101$ (13) — still off-cycle', 'two steps: $12 \\to 13 \\to 4$'],
    ['13', '$1101$', '$0100$ (4) — back on the walk', 'one step'],
    ['14', '$1110$', '$1101$ (13) — still off-cycle', 'two steps: $14 \\to 13 \\to 4$'],
    ['15', '$1111$', '$1000$ (8) — back on the walk', 'one step'],
  ] },
  { kind: 'callout', tone: 'insight', title: 'Self-correction is the receipt for the don’t-cares', text: 'A don’t-care is not a free pass. It is a decision made without a witness. 3.4 handed the quartet six unspecified cells, and the map groupings quietly chose next states for them: the quad $\\{8, 10, 12, 14\\}$ and the pair $\\{7, 15\\}$ each committed the illegal codes they touched to specific successors. The audit is how you read that receipt — and here every line comes back clean, all six codes home within two pulses. In five-year-old words: we guessed where lost visitors would go, and now we check that every guess leads back inside the playpen. Lesson 6.4’s lockout duty is exactly this check, and a design that fails it counts as broken even with its ten official transitions perfect: an excitation whose unused codes wander in a private cycle would strand the register off the decade forever. Put the two decades side by side and this lesson’s shape is complete. The ripple decade must visit its transient every lap, while the synchronous quartet repairs its accidents within two pulses — and both still lack the one thing a real machine wants, the power to start where you point it. The parallel-load path of the next section, the 74161 pattern with its ripple-carry output, is exactly that gift.' },
]

// ==================== seat 72 — part-dld72-c.ts ====================

// ---------------------------------------------------------------------------
// Seat 7.2 — part C (sections 6-7 + quiz + exercises): parallel-load counters
// in the 74161 pattern, the RCO enable chain, and the close of the two-family
// census. CS RUN 30 swarm.
// ---------------------------------------------------------------------------

// The BCD synchronous flagship's three K-maps (D1, D2, D3) with the winning
// groups: D1's split pairs {1,5} and {2,6}; D2's wraparound pair {3,11} with
// the two quads {4,5,12,13} and {4,6,12,14}; D3's quad {8,10,12,14} with the
// pair {7,15} — the covers that re-factor into the pinned D-quartet.
export function dld72BcdSyncMapsSvg(): string {
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const INK = '#1e293b', MUT = '#64748b', ACC = '#2563eb', AC2 = '#7c3aed',
    SUC = '#059669', WAR = '#d97706'
  const rows = ['00', '01', '11', '10']
  const cols = ['00', '01', '11', '10']
  const cw = 38, ch = 30
  const gx = 44, gy = 40
  const gw = 4 * cw, gh = 4 * ch
  const midOf = (r: number, c: number) => parseInt(rows[r] + cols[c], 2)

  const panel = (
    px: number,
    title: string,
    sub: string,
    val: (m: number) => string,
    groups: { r0: number; r1: number; c0: number; c1: number; color: string; inset: number }[],
    legend: { color: string; label: string }[],
    price1: string,
    price2: string,
  ): string => {
    const o: string[] = []
    o.push(`<g transform="translate(${px},44)">`)
    o.push(`<text x="0" y="0" font-size="13" font-weight="600" fill="${INK}" ${halo}>${title}</text>`)
    o.push(`<text x="0" y="17" font-size="12" fill="${MUT}" ${halo}>${sub}</text>`)
    for (let c = 0; c < 4; c++)
      o.push(`<text x="${gx + c * cw + cw / 2}" y="${gy - 8}" font-size="12" fill="${MUT}" text-anchor="middle" ${halo}>${cols[c]}</text>`)
    o.push(`<text x="${gx + gw + 8}" y="${gy - 8}" font-size="12" fill="${MUT}" ${halo}>Q1Q0</text>`)
    for (let r = 0; r < 4; r++)
      o.push(`<text x="${gx - 8}" y="${gy + r * ch + ch / 2 + 4}" font-size="12" fill="${MUT}" text-anchor="end" ${halo}>${rows[r]}</text>`)
    o.push(`<text x="${gx - 8}" y="${gy - 8}" font-size="12" fill="${MUT}" text-anchor="end" ${halo}>Q3Q2</text>`)
    for (let r = 0; r < 4; r++)
      for (let c = 0; c < 4; c++) {
        const m = midOf(r, c)
        const x = gx + c * cw, y = gy + r * ch
        const v = val(m)
        o.push(`<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="none" stroke="${MUT}" stroke-width="1"/>`)
        o.push(`<text x="${x + 4}" y="${y + 13}" font-size="12" fill="${MUT}" ${halo}>m${m}</text>`)
        const vf = v === '1' ? INK : v === 'X' ? WAR : MUT
        const vw = v === '0' ? '400' : '700'
        o.push(`<text x="${x + cw / 2}" y="${y + 24}" font-size="14" font-weight="${vw}" fill="${vf}" text-anchor="middle" ${halo}>${v}</text>`)
      }
    o.push(`<rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" fill="none" stroke="${INK}" stroke-width="1.5"/>`)
    for (const g of groups) {
      const x = gx + g.c0 * cw + g.inset, y = gy + g.r0 * ch + g.inset
      const w = (g.c1 - g.c0 + 1) * cw - 2 * g.inset, h = (g.r1 - g.r0 + 1) * ch - 2 * g.inset
      o.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="none" stroke="${g.color}" stroke-width="2"/>`)
    }
    let lx = 0
    const ly = gy + gh + 26
    for (const it of legend) {
      o.push(`<rect x="${lx}" y="${ly - 9}" width="10" height="10" rx="2" fill="${it.color}" fill-opacity="0.18" stroke="${it.color}" stroke-width="1.5"/>`)
      o.push(`<text x="${lx + 16}" y="${ly}" font-size="12" fill="${INK}" ${halo}>${it.label}</text>`)
      lx += 16 + it.label.length * 6.8 + 14
    }
    o.push(`<text x="0" y="${ly + 24}" font-size="13" font-weight="600" fill="${INK}" ${halo}>${price1}</text>`)
    o.push(`<text x="0" y="${ly + 42}" font-size="12" fill="${MUT}" ${halo}>${price2}</text>`)
    o.push('</g>')
    return o.join('\n')
  }

  const d1 = (m: number) => (m === 1 || m === 2 || m === 5 || m === 6 ? '1' : m >= 10 ? 'X' : '0')
  const d2 = (m: number) => (m >= 3 && m <= 6 ? '1' : m >= 10 ? 'X' : '0')
  const d3 = (m: number) => (m === 7 || m === 8 ? '1' : m >= 10 ? 'X' : '0')

  const p1 = panel(
    20,
    'Map of D1',
    '1s on m1 m2 m5 m6 · m9 forced 0',
    d1,
    [
      { r0: 0, r1: 1, c0: 1, c1: 1, color: ACC, inset: 3 },
      { r0: 0, r1: 1, c0: 3, c1: 3, color: AC2, inset: 7 },
    ],
    [
      { color: ACC, label: 'Q3′Q1′Q0' },
      { color: AC2, label: 'Q3′Q1Q0′' },
    ],
    'D1 = Q3′(Q1 ⊕ Q0)',
    "no don't-care spent — m9 forced 0",
  )
  const p2 = panel(
    274,
    'Map of D2',
    '1s on m3 m4 m5 m6 · m9 forced 0',
    d2,
    [
      { r0: 0, r1: 0, c0: 2, c1: 2, color: ACC, inset: 3 },
      { r0: 3, r1: 3, c0: 2, c1: 2, color: ACC, inset: 3 },
      { r0: 1, r1: 2, c0: 0, c1: 1, color: AC2, inset: 4 },
      { r0: 1, r1: 2, c0: 0, c1: 0, color: SUC, inset: 10 },
      { r0: 1, r1: 2, c0: 3, c1: 3, color: SUC, inset: 10 },
    ],
    [
      { color: ACC, label: 'Q2′Q1Q0' },
      { color: AC2, label: 'Q2Q1′' },
      { color: SUC, label: 'Q2Q0′' },
    ],
    'D2 = Q2 ⊕ (Q1Q0)',
    'spends m11–m14 · {3,11} wraps rows',
  )
  const p3 = panel(
    528,
    'Map of D3',
    '1s on m7 m8 · m9 forced 0',
    d3,
    [
      { r0: 2, r1: 3, c0: 0, c1: 0, color: ACC, inset: 3 },
      { r0: 2, r1: 3, c0: 3, c1: 3, color: ACC, inset: 3 },
      { r0: 1, r1: 2, c0: 2, c1: 2, color: AC2, inset: 7 },
    ],
    [
      { color: ACC, label: 'Q3Q0′' },
      { color: AC2, label: 'Q2Q1Q0' },
    ],
    'D3 = Q3Q0′ + Q2Q1Q0',
    'spends m10 m12 m14 m15 — 5 literals',
  )

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 782 282" role="img" aria-label="Three four-variable Karnaugh maps for the BCD synchronous counter's D flip-flop inputs D1, D2 and D3, with minterms 10 through 15 as don't-cares on all three. Map of D1: 1s on minterms 1, 2, 5 and 6 with minterm 9 a forced 0, covered by the pair m1-m5 reading Q3-prime Q1-prime Q0 and the pair m2-m6 reading Q3-prime Q1 Q0-prime, which re-factor as Q3-prime of (Q1 XOR Q0). Map of D2: 1s on minterms 3, 4, 5 and 6, covered by the wraparound pair m3-m11 reading Q2-prime Q1 Q0 and the two quads m4-m5-m12-m13 reading Q2 Q1-prime and m4-m6-m12-m14 reading Q2 Q0-prime, re-factoring as Q2 XOR (Q1 Q0). Map of D3: 1s on minterms 7 and 8, covered by the quad m8-m10-m12-m14 reading Q3 Q0-prime and the pair m7-m15 reading Q2 Q1 Q0, giving Q3 Q0-prime plus Q2 Q1 Q0 outright." font-family="${F}">
${p1}
${p2}
${p3}
</svg>`
}

// Two cascaded 74161-pattern blocks wired as one 8-bit counter: both blocks
// share the one CP rail and the one Load-prime line; the low block's Count is
// tied to logic 1 and its RCO (high only during the 1111 state) drives the
// high block's Count — the enable chain. The strip runs the pinned witness:
// load 1100, count ×3 to 1101 / 1110 / 1111, RCO at 1111 alone, wrap to 0000.
export function dld72ParallelLoadSvg(): string {
  const ink = '#1e293b', muted = '#64748b', acc = '#2563eb', ac2 = '#7c3aed', grid = '#94a3b8'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const f = (n: number) => (Math.round(n * 10) / 10).toString()
  const wire = (x1: number, y1: number, x2: number, y2: number, c = ink, w = 1.4) =>
    `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${c}" stroke-width="${w}"></line>`
  const dot = (x: number, y: number) => `<circle cx="${f(x)}" cy="${f(y)}" r="2.5" fill="${ink}"></circle>`
  const arrowR = (x: number, y: number, c = ink) =>
    `<polygon points="${f(x)},${f(y)} ${f(x - 8)},${f(y - 3.5)} ${f(x - 8)},${f(y + 3.5)}" fill="${c}"></polygon>`
  const arrowD = (x: number, y: number, c = ink) =>
    `<polygon points="${f(x)},${f(y)} ${f(x - 3.5)},${f(y - 8)} ${f(x + 3.5)},${f(y - 8)}" fill="${c}"></polygon>`
  const txt = (x: number, y: number, s: string, size: number, c: string, anchor = 'start', weight = '400') =>
    `<text x="${f(x)}" y="${f(y)}" ${font} font-size="${size}" font-weight="${weight}" fill="${c}" text-anchor="${anchor}" ${halo}>${s}</text>`

  let s = ''
  s += `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 790 372" role="img" aria-label="Two cascaded 4-bit counter blocks in the 74161 pattern wired as one 8-bit synchronous counter. Both blocks share one CP clock rail and one Load-prime line, entering each block from the top. The low block's Count pin is tied to logic 1, so it counts every pulse. The low block's ripple-carry output RCO, equal to Count AND Q3 Q2 Q1 Q0 and therefore high only during the 1111 state, drives the high block's Count pin through the blue wire along the bottom — the enable chain — so the high block increments only on the pulse that wraps the low block from 1111 to 0000. A strip beneath shows the pinned witness: the low block loaded with 1100, walking 1101, 1110, 1111 with RCO firing at 1111 alone, the fourth pulse wrapping to 0000; the 8-bit pair reads 0000 1100 through 0001 0000, that is 12 through 16." ${font}>`
  // ---- shared rails: Load' (top) and CP ----
  s += txt(390, 44, 'Load′ — one load line for both blocks', 11.5, ink, 'middle', '600')
  s += wire(140, 52, 640, 52, ink, 1.4)
  s += dot(140, 52)
  s += dot(640, 52)
  s += txt(395, 70, 'CP — one clock rail for every flip-flop', 11.5, ink, 'middle', '600')
  s += wire(215, 78, 575, 78, ink, 1.4)
  s += dot(215, 78)
  s += dot(575, 78)
  // ---- the two blocks ----
  s += `<rect x="95" y="104" width="240" height="130" rx="8" fill="${acc}" fill-opacity="0.06" stroke="${ink}" stroke-width="1.6"></rect>`
  s += `<rect x="455" y="104" width="240" height="130" rx="8" fill="${ac2}" fill-opacity="0.06" stroke="${ink}" stroke-width="1.6"></rect>`
  s += txt(215, 123, 'LOW block — the 74161 pattern', 12.5, ink, 'middle', '600')
  s += txt(575, 123, 'HIGH block — the 74161 pattern', 12.5, ink, 'middle', '600')
  // rail drops into the block tops (Load' then CP), labels beside each wire
  s += wire(140, 52, 140, 97, ink, 1.2)
  s += arrowD(140, 104)
  s += txt(150, 95, 'Load′', 11, muted)
  s += wire(640, 52, 640, 97, ink, 1.2)
  s += arrowD(640, 104)
  s += txt(650, 95, 'Load′', 11, muted)
  s += wire(215, 78, 215, 97, ink, 1.2)
  s += arrowD(215, 104)
  s += txt(224, 95, 'CP', 11, muted)
  s += wire(575, 78, 575, 97, ink, 1.2)
  s += arrowD(575, 104)
  s += txt(584, 95, 'CP', 11, muted)
  // ---- the four Q flip-flops inside each block ----
  const ff = (bx: number) => {
    let t = ''
    for (let i = 0; i < 4; i++) {
      const x = bx + 41 + i * 42
      t += `<rect x="${f(x)}" y="140" width="32" height="32" fill="${acc}" fill-opacity="0.08" stroke="${ink}" stroke-width="1.3"></rect>`
      t += txt(x + 16, 160, 'Q' + (3 - i), 11.5, ink, 'middle', '600')
    }
    return t
  }
  s += ff(95)
  s += ff(455)
  s += txt(215, 205, 'the witness block — counts every pulse', 10.5, muted, 'middle')
  s += txt(575, 205, 'counts only while the low RCO is high', 10.5, muted, 'middle')
  // ---- left pins: data-in bus and Count ----
  s += wire(52, 136, 91, 136)
  s += arrowR(95, 136)
  s += txt(73, 129, 'I3..I0', 11, muted, 'middle')
  s += `<rect x="52" y="157" width="14" height="14" rx="3" fill="none" stroke="${ink}" stroke-width="1.3"></rect>`
  s += txt(59, 168, '1', 11.5, ink, 'middle', '600')
  s += wire(66, 164, 91, 164)
  s += arrowR(95, 164)
  s += txt(78, 182, 'Count = 1', 10.5, muted, 'middle')
  s += wire(412, 136, 451, 136)
  s += arrowR(455, 136)
  s += txt(431, 129, 'I3..I0', 11, muted, 'middle')
  // ---- right pins: the Q buses ----
  s += wire(335, 136, 383, 136)
  s += arrowR(388, 136)
  s += txt(361, 129, 'Q3..Q0', 11, muted, 'middle')
  s += wire(695, 136, 743, 136)
  s += arrowR(748, 136)
  s += txt(719, 129, 'Q3..Q0', 11, muted, 'middle')
  // ---- the RCO enable chain: low RCO -> high Count ----
  s += txt(300, 228, 'RCO', 11, acc, 'middle', '600')
  s += `<polyline points="300,234 300,250 428,250 428,164 448,164" fill="none" stroke="${acc}" stroke-width="1.8"></polyline>`
  s += arrowR(455, 164, acc)
  s += txt(438, 156, 'Count', 11, acc, 'middle', '600')
  s += txt(364, 264, 'RCO = Count · Q3Q2Q1Q0', 11, acc, 'middle', '600')
  // the high block's own RCO stub, toward a third block
  s += txt(660, 228, 'RCO', 11, acc, 'middle', '600')
  s += wire(660, 234, 660, 246, acc, 1.6)
  s += arrowD(660, 252, acc)
  s += txt(671, 247, '→ the next block', 10.5, muted)
  // ---- the witness strip ----
  s += txt(95, 282, 'The load-count-wrap witness — Count = 1 throughout', 12, ink, 'start', '600')
  s += `<rect x="95" y="288" width="448" height="75" fill="none" stroke="${ink}" stroke-width="1.2"></rect>`
  s += `<rect x="399" y="306" width="72" height="38" fill="${acc}" fill-opacity="0.12"></rect>`
  for (const y of [306, 325, 344])
    s += `<line x1="95" y1="${y}" x2="543" y2="${y}" stroke="${y === 306 ? ink : grid}" stroke-width="${y === 306 ? 1 : 0.8}"></line>`
  s += `<line x1="183" y1="288" x2="183" y2="363" stroke="${ink}" stroke-width="1.2"></line>`
  for (const x of [255, 327, 399, 471])
    s += `<line x1="${x}" y1="288" x2="${x}" y2="363" stroke="${grid}" stroke-width="0.8"></line>`
  const heads = ['load pulse', 'pulse 1', 'pulse 2', 'pulse 3', 'pulse 4']
  for (let i = 0; i < 5; i++) s += txt(219 + i * 72, 301, heads[i], 11, ink, 'middle', '600')
  s += txt(139, 318, 'low Q3Q2Q1Q0', 10.5, muted, 'middle')
  const lows = ['1100', '1101', '1110', '1111', '0000']
  for (let i = 0; i < 5; i++)
    s += txt(219 + i * 72, 320, lows[i], 12.5, i === 3 ? acc : ink, 'middle', '600')
  s += txt(139, 337, 'RCO', 10.5, muted, 'middle')
  const rcos = ['0', '0', '0', '1', '0']
  for (let i = 0; i < 5; i++)
    s += txt(219 + i * 72, 339, rcos[i], i === 3 ? 13 : 12.5, i === 3 ? acc : muted, 'middle', i === 3 ? '700' : '400')
  s += txt(139, 356, 'pair (hi · lo)', 10.5, muted, 'middle')
  const pairs = ['0000 1100', '0000 1101', '0000 1110', '0000 1111', '0001 0000']
  for (let i = 0; i < 5; i++) s += txt(219 + i * 72, 357, pairs[i], 11, ink, 'middle', '600')
  s += txt(557, 300, 'RCO stands high for exactly one', 10.5, muted)
  s += txt(557, 316, 'state-time — the enable window', 10.5, muted)
  s += txt(557, 332, 'the high block listens for.', 10.5, muted)
  s += `</svg>`
  return s
}

export const blocks72c: Block[] = [
  { kind: 'heading', text: 'Parallel-load counters — the 74161 pattern, honestly named' },
  { kind: 'para', text: "Every counter in this lesson so far has one embarrassing limitation: it can only count from wherever it happens to wake up. A real machine wants a say in where it starts. The ripple decade and the synchronous D-quartet walk their cycles beautifully. But a real machine constantly needs to begin counting from somewhere chosen — a timer preset to a value, a divider that must start at a loaded word, and above all the program counter of a stored-program machine, which must be able to jump. The fix is the one lesson 7.1 already taught: give the counting register a parallel-load path, exactly as the storage register of 1.6 was given one — data pins $I_3I_2I_1I_0$, a load control, and a mux per bit. Add a count enable to gate the incrementer of 6.4, and the result is the industry's most-employed counter cell: the pattern the classic integrated-circuit literature numbers 74161. We build it honestly, with our own pin names and our own witness: similar to the pattern, not identical to any datasheet — and we say so." },
  { kind: 'para', text: "The command census fits in three rows. Load′ = 0 → load: the register takes the word on the data pins in one pulse, whatever the count enable reads. The load path has priority — exactly as 7.1's mux law $d = L \\cdot I + L' \\cdot Q$ gave the load command the inside track. Load′ = 1 and Count = 1 → increment: the T ladder of 6.4 walks the binary count, and at $1111$ the next pulse wraps to $0000$ — one lap of the 16-state census. Load′ = 1 and Count = 0 → hold: neither command speaks, and every flip-flop simply re-receives its own $Q$. That is the storage register of 1.6 hiding inside the counter — the same hold path 7.1's 32-row census pinned. The prime on Load′ is the honest polarity of the pattern: load is commanded low, the way buses command their loads." },
  { kind: 'table', caption: 'The 74161-pattern census of modes — three commands, one priority.', head: ['Load′', 'Count', 'Mode', 'What the pulse does'], rows: [
    ['0', 'either', 'parallel load', 'the register takes $I_3I_2I_1I_0$ — the load row wins whatever Count reads'],
    ['1', '1', 'increment', 'the T ladder steps the binary count; at $1111$ the next pulse wraps to $0000$'],
    ['1', '0', 'hold', 'neither command speaks — every flip-flop re-receives its own $Q_k$'],
  ] },
  { kind: 'formula', name: 'The parallel-load mode law', latex: "D_k = L\\,I_k + L'\\big(C\\,(Q_k \\oplus T_k) + C'\\,Q_k\\big), \\quad T_k = \\prod_{j<k} Q_j", note: "With $L$ the decoded load command ($L = 1$ exactly when the pin reads Load′ = 0) and $C = Count$: 7.1's mux law widened by one mux layer — count versus hold — with the incrementer $Q_k \\oplus T_k$ riding inside. The T ladder is 6.4's law, engine-verified on 16 of 16 transitions." },
  { kind: 'para', text: "The pattern's one output beyond the four Q pins deserves its own honest unpacking, because its name misleads the unwary. The **ripple-carry output** is $RCO = \\text{Count} \\cdot Q_3Q_2Q_1Q_0$ — the terminal-count decode ANDed with the count command. RCO stands high exactly while the block sits at $1111$ and is counting. At every other state some Q is 0, and in hold or load mode the Count factor is 0 anyway. Nothing asynchronous happens inside the block: the settle is the synchronous family's — one flip-flop plus one gate. The word 'ripple' in the name describes what the PERMISSION does when blocks are cascaded. It never describes what the clock does. Hold that distinction; the examination holds it against you." },
  { kind: 'formula', name: 'The ripple-carry output', latex: 'RCO = \\text{Count} \\cdot Q_3Q_2Q_1Q_0', note: "High exactly while the block stands at its terminal count $1111$ AND is commanded to count — a window exactly one state-time wide. This is the wire a wider counter listens to." },
  { kind: 'example', title: 'Illustration 3. The load-count-wrap witness, with RCO', steps: [
    "Take the pattern in count-ready posture: Load′ = 1, Count = 1, and the load word $I_3I_2I_1I_0 = 1100$ — the decimal 12 — waiting on the data pins.",
    "So, the load pulse: bring Load′ = 0 for one pulse, and the mode census's first row fires — the register takes $1100$. Meanwhile $RCO = \\text{Count} \\cdot Q_3Q_2Q_1Q_0$ still reads 0, because at $1100$ the product $Q_3Q_2Q_1Q_0 = 1 \\cdot 1 \\cdot 0 \\cdot 0 = 0$.",
    "Now, release the load line (Load′ = 1) and let three count pulses land: $1100 \\to 1101 \\to 1110 \\to 1111$ — the T ladder carries each increment, 12 to 13 to 14 to 15.",
    "Check the carry at every stop. At $1101$ the decode fails on $Q_1 = 0$. At $1110$ it fails on $Q_0 = 0$. At $1111$ every bit is 1, so $RCO = 1 \\cdot 1 \\cdot 1 \\cdot 1 \\cdot 1 = 1$ — the line stands high for exactly one state-time, the enable window.",
    "Hence the wrap: the next pulse increments $1111 + 1$ to $0000$ — the register overflows home to zero — and as the state leaves $1111$, RCO falls again. The window has closed, and any block listening on its Count pin was enabled for precisely the wrap.",
  ], answer: 'Load $1100$ (12); count ×3 → $1101, 1110, 1111$; RCO = 1 at $1111$ alone; the next pulse wraps to $0000$.' },
  { kind: 'para', text: "Why does cascading ride RCO? Wire two 4-bit blocks as an 8-bit counter. Both share CP and Load′. The low block's Count is tied to 1, so it counts every pulse; the high block's Count is the low block's RCO. Now the high block increments only on a pulse that arrives while the low block stands at $1111$ — exactly the wrap pulses — and holds otherwise. That is schoolchild column addition discipline: the next column moves only when the lower column overflows. The pair walks $0000\\,1100 \\to \\cdots \\to 0001\\,0000$, twelve through sixteen, as one register. The alternative wiring — feeding the low block's RCO into the high block's CLOCK — would rebuild the ripple family at block scale: a second, later edge, skewed arrival, the cumulative settle. Riding RCO as an enable keeps all eight flip-flops on the one CP rail, so the pair settles in the synchronous shape — one flip-flop delay plus the enable gate — at any width. The one debt is honest: the enable chain is itself a combinational path, block k's RCO into block k+1's Count, and it must settle within the period. At extreme widths, that is the sense in which the carry 'ripples'. The clock never ripples; the permission may." },
  { kind: 'terms', items: [
    { term: 'Parallel-load counter', def: "a counting register with data pins and a load control: Load′ = 0 writes the data word in one pulse (priority over counting), Load′ = 1 with Count = 1 increments, and Load′ = 1 with Count = 0 holds — the 74161 pattern." },
    { term: 'Ripple-carry output (RCO)', def: "the terminal-count signal $RCO = \\text{Count} \\cdot Q_3Q_2Q_1Q_0$: high exactly while the block stands at $1111$ and is commanded to count — a one-state-time enable window." },
    { term: 'Enable chain', def: "the cascade wiring in which one block's RCO drives the next block's Count, so higher blocks increment only on the lower blocks' wrap pulses while every flip-flop stays on the one CP rail." },
    { term: 'Terminal count', def: "the all-ones state $1111$ of a binary up-counter — the state whose decode gates the carry out, and the state the next pulse wraps to $0000$." },
  ] },
  { kind: 'callout', tone: 'exam', title: 'The GATE lens: mode tables, carry windows, and the lesson’s two repeat marks', text: "The examination returns to this pattern in four costumes, so learn them now. (1) The mode-table ask — 'which mode wins when Load′ = 0 and Count = 1?' — wants the priority: load. Recite the three-row census with load on top. (2) The RCO ask — evaluate $RCO = \\text{Count} \\cdot Q_3Q_2Q_1Q_0$ down a list of states — wants exactly one 1: the $1111$ row while counting. Every other row pays a 0 from some Q or from the Count factor. (3) The cascade ask — when does the high block move? — wants 'on the wrap pulse, once per sixteen': the low block visits $1111$ once per lap. (4) The lesson's two repeat marks, flagged again in the close: ripple delay accumulation (the 200 ns versus 70 ns law, with the four-fall $0111 \\to 1000$ as the worked worst case) and BCD wiring — the ripple decade's decode-and-clear with its $1010$ transient, and the synchronous D-quartet's two-pulse self-correction census. In five-year-old words: know your three commands like three buttons — one fills, one steps, one waits — and every costume becomes easy." },
  { kind: 'heading', text: 'The close — divide chains and data paths' },
  { kind: 'para', text: "So where does each family earn its keep? The ripple counter is a frequency divider first and a state holder second. In a small divide chain — a prescaler on a slow strobe line, a ÷16 tick generator — nobody reads the register mid-settle. So nobody ever sees the transient codes, and the 200 ns worst case is invisible beside a pulse period of microseconds. What remains is the saving: zero count gates, each flip-flop wired straight to the next — a chain that 2.4's gate census and 5.5's package census price at nearly nothing. That is why ripple earns its keep at the slow edges of a board. And only there. The moment anything reads the count every cycle, the economics flip." },
  { kind: 'para', text: "The data path belongs to the synchronous family, and the reason is not fashion but the reader. A program counter is read by the very next memory access. So its bits must all stand valid within the clock: the 70 ns law, not 200 ns — and no window at all in which the bus carries $0110$ or $0100$ while the register crawls from $0111$ to $1000$. And the program counter is not only read; it is steered. Fetch says count (the T ladder, one increment per instruction). Jump says load (the data pins, the target address). The program counter of Computer Organization and Architecture is this section's pattern wearing an instruction set. BCD decades driving displays make the same argument at human speed: the synchronous D-quartet's self-correction walks a glitched digit home within two pulses, where the ripple decade would flash its $1010$ transient on every wrap." },
  { kind: 'para', text: "The chapter's road continues exactly along this seam. Lesson 7.3 scales the register idea into the memory unit — the RAM cell is the storage register of 1.6 with a select line, banked by the thousand. 7.4 gives the whole zoo its common language, register transfer. And 7.5 dresses counters in timing costumes — the ring, the Johnson switch-tail, the word-time law, the frequency-division census that a divide chain is born from. Chapter 8 removes the clock altogether and asks the asynchronous question at its foundation, where the ripple family's cascaded settles become the subject rather than the defect. Chapter 9's hardware-description languages will describe these same blocks in register-transfer form. For the examination, rehearse the two repeat marks once more: ripple delay accumulation and BCD wiring. And here is the honest one-line census of the whole lesson: the two families walk the same states — the difference is only ever when the bits settle — and a designer who can price that difference owns both." },
  { kind: 'heading', text: 'Check yourself' },
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'A 74161-pattern counter stands at $Q_3Q_2Q_1Q_0 = 0111$ with Load′ = 1 and Count = 0. What does the next clock pulse do?',
      options: [
        'It steps the count to $1000$ — the clock of a counter always advances the register.',
        'It loads the word on the data pins $I_3I_2I_1I_0$ — the load path has priority.',
        'It clears the register to $0000$ — the count enable at 0 means reset.',
        'It complements all four bits in a 200 ns cascade — the four-fall witness.',
        'It holds at $0111$ — with Load′ = 1 the load gate is shut, and with Count = 0 the incrementer is gated off.',
      ],
      answer: 4,
      explain: "Correct: the mode census's third row. With Load′ = 1 the load mux stays on the register side. With Count = 0 the T ladder is gated off, so every flip-flop's excitation is its own Q — 7.1's hold path. A synchronous counter holds as readily as it steps. Option 0 forgets that the incrementer is gated: the step to $1000$ happens only in the row Load′ = 1 AND Count = 1 — the four-fall transition $0111 \\to 1000$ is a count-mode event. Option 1 misreads the priority: the load row wins when Load′ = 0; here Load′ = 1 and the data pins are ignored, however enticing their word. Option 2 invents a clear the pattern does not have — the census reads load, increment, hold. Clearing is the ripple decade's asynchronous decode-and-clear trick, not a mode of this register. Option 3 is the truth about a different machine: the four-fall witness describes what a counting register does on that pulse — and in the ripple family it costs the 200 ns cascade — but here nothing toggles at all.",
    },
    {
      q: 'The low block of a cascade walks the witness $1100 \\to 1101 \\to 1110 \\to 1111$ with Count = 1 held throughout. When is its RCO line high?',
      options: [
        'During the state $1111$ alone — the one stop on the walk where $Q_3Q_2Q_1Q_0 = 1111$, so $RCO = \\text{Count} \\cdot Q_3Q_2Q_1Q_0 = 1$.',
        'The instant $1100$ is loaded — the load pulse rings the carry out.',
        'From $1110$ onward — the carry must warn the next block one pulse early.',
        'At every state on the walk — RCO simply mirrors the Count input.',
        'Never on this walk — RCO fires only when Load′ = 0.',
      ],
      answer: 0,
      explain: "Correct: RCO is the AND of the count command with the terminal decode $Q_3Q_2Q_1Q_0$ — high exactly while the register stands at 15 and is counting, a window one state-time wide. Option 1 confuses the paths: the load pulse writes the data word and never touches the carry. And at $1100$ the decode itself reads $1 \\cdot 1 \\cdot 0 \\cdot 0 = 0$, since $Q_1$ and $Q_0$ are 0. Option 2 invents anticipation: at $1110$ the decode fails on $Q_0 = 0$, and a one-pulse-early carry would double-increment a listening block. Option 3 drops the decode: Count = 1 throughout the walk while RCO reads 0 at three of the four states — the AND with $Q_3Q_2Q_1Q_0$ is what makes the carry terminal rather than continuous. Option 4 wires the wrong gate: Load′ commands the load mux, not the carry — RCO's own enable is Count.",
    },
    {
      q: 'To build an 8-bit counter, a designer cascades two 4-bit 74161-pattern blocks. Why feed the low block\'s RCO into the high block\'s Count pin rather than into its clock?',
      options: [
        'Because RCO is electrically too weak to drive a clock input.',
        'Because clocking the high block from RCO would rebuild a ripple counter — a second, later edge — while the enable chain keeps all eight flip-flops on the one CP rail.',
        'Because the high block has no clock pin of its own.',
        'Because the enable chain lets the high block skip counting altogether.',
        'Because RCO can drive only one input pin, so it must be the Count.',
      ],
      answer: 1,
      explain: "Correct: RCO-as-enable makes the high block count only during the $1111$ window, while its flip-flops still trigger on the shared CP — every transition settles in the synchronous shape, one flip-flop delay plus the enable gate, and the pair behaves as one 8-bit register. Clocking the high block from RCO would hand it a second, delayed edge — the ripple family's exact defect, reintroduced at block scale. Option 0 is an electrical non-answer: an output can drive a clock. The objection is architectural, not drive strength. Option 2 is false — a synchronous block's defining wire is its clock pin; it has one, and it stays on CP. Option 3 inverts the meaning: the high block counts — rarely (one pulse in sixteen, on the low block's wrap), but through the same incrementer in the same order. Option 4 invents a fan-out law: the question is what the wire means, not how many pins it could drive — wider chains buffer the enable happily.",
    },
    {
      q: 'The four-fall transition $0111 \\to 1000$ is run through both families, with every flip-flop settling in 50 ns and every AND gate in 20 ns. What are the two settling times?',
      options: [
        'Ripple 50 ns, synchronous 70 ns — only one flip-flop really moves.',
        'Ripple 100 ns, synchronous 40 ns — two flip-flop delays, and the gates halve it.',
        'Ripple 200 ns, synchronous 140 ns — each family pays twice its own unit.',
        'Ripple 200 ns — four cascaded 50 ns toggles; synchronous 70 ns — one 50 ns flip-flop plus the 20 ns AND of the carry ladder.',
        'Ripple 70 ns, synchronous 200 ns — the AND ladder slows the synchronous machine down.',
      ],
      answer: 3,
      explain: "Correct: the ripple chain toggles $A_1$ on the pulse's falling edge, then $A_2$ on $A_1$'s fall, $A_3$ on $A_2$'s, $A_4$ on $A_3$'s — four 50 ns propagations in series, $4 \\times 50 = 200$ ns. The synchronous machine precomputes the carries in parallel: the worst input path is one AND — the ladder's widest, $Q_2Q_1Q_0$ for bit 3 — at 20 ns, plus the flip-flop at 50 ns: 70 ns. Option 0 forgets the witness: all four bits DO move on this transition — it is the worst case precisely because every flip-flop complements. Option 1 halves the wrong bill — 100 ns would be two cascaded stages, not four — and then pays the gates as a discount when they are a cost. Option 2 serializes the synchronous ladder: its gates tap the Q's in parallel, so the AND and the flip-flop are paid once, not twice. Option 4 transposes the lesson — the ladder is the synchronous family's price, paid gladly because it buys the settle. The transposition is the classic examination trap.",
    },
    {
      q: 'A board needs (a) a ÷16 prescaler on a slow strobe line and (b) a program counter driving an address bus. Which family takes which job, and why?',
      options: [
        'Synchronous for both — the ripple family is never cheaper.',
        'Ripple for both — the saved AND ladder always wins.',
        'Ripple for the prescaler — a divide chain tolerates the 200 ns settle when the strobe period is far longer and nobody reads mid-flight codes; synchronous for the program counter — the address must stand stable within the clock, the 70 ns law.',
        'Synchronous for the prescaler and ripple for the program counter — the PC enjoys being gate-free.',
        "A Johnson counter for the prescaler and a shift register for the PC — 7.5's costumes fit every job.",
      ],
      answer: 2,
      explain: "Correct: the lesson's honest trade applied twice. The prescaler is a frequency divider nobody reads mid-settle: ripple's zero count gates cost nothing but a 200 ns settle that a slow strobe never notices. The PC is read by the very next memory access: its bits must settle within the cycle — the 70 ns law — and mid-flight readings such as $0110$ or $0100$ during a $0111 \\to 1000$ crawl would be fetched as addresses. Option 0 and option 1 are the two absolutisms the census demolishes — neither family sweeps. The job picks the family. Option 3 transposes the argument — the PC is the one register on the board whose transients are guaranteed to be read. Option 4 reaches for 7.5's costumes for the wrong jobs: a ÷16 chain wants a binary counter's four flip-flops (the mod-N census of 6.4), the Johnson switch-tail would spend eight, and a shift register cannot count addresses at all.",
    },
  ] },
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      {
        q: "Write the three-row mode census of the 74161-pattern counter, then run the pinned witness on it: the register is loaded with $I_3I_2I_1I_0 = 1100$ (one pulse with Load′ = 0), then counts with Load′ = 1 and Count = 1. Give the state after each of the next four pulses and the RCO reading at each state.",
        figures: [{ caption: "The witness block of the cascade: Load′ and CP arrive on the shared rails, Count is tied to logic 1, and the data word waits on the $I_3I_2I_1I_0$ pins. The strip runs the walk — $1100 \\to 1101 \\to 1110 \\to 1111$ with RCO firing at $1111$ alone, the fourth pulse wrapping to $0000$.", svg: dld72ParallelLoadSvg() }],
        solution: [
          "Take the mode census: Load′ = 0 loads (priority — whatever Count reads); Load′ = 1 with Count = 1 increments; Load′ = 1 with Count = 0 holds.",
          "So, the load pulse: with $I_3I_2I_1I_0 = 1100$ presented and Load′ = 0 for one pulse, the register takes $1100$ — the decimal 12 — and even with Count = 1, $RCO = \\text{Count} \\cdot Q_3Q_2Q_1Q_0 = 1 \\cdot (1 \\cdot 1 \\cdot 0 \\cdot 0) = 0$.",
          "Now, the first three count pulses: $1100 + 1 = 1101$ (13), then $1110$ (14), then $1111$ (15) — the T ladder carries each increment.",
          "Check RCO at every stop: at $1100$ the decode fails on $Q_1 = Q_0 = 0$; at $1101$ on $Q_1 = 0$; at $1110$ on $Q_0 = 0$; at $1111$ finally $1 \\cdot 1 \\cdot 1 \\cdot 1 \\cdot 1 = 1$ — the line stands high for exactly one state-time.",
          "Hence the fourth count pulse: $1111 + 1$ wraps to $0000$ (the register overflows home to zero), and as the state leaves $1111$, RCO falls — the window any next block was waiting for has closed.",
        ],
        answer: "Load $1100$ (12); count ×3 gives $1101, 1110, 1111$; RCO = 1 at $1111$ alone — a one-state-time window; the fourth pulse wraps to $0000$.",
      },
      {
        q: "Run the ripple-versus-synchronous timing law on the four-fall witness $0111 \\to 1000$, with every flip-flop settling in 50 ns and every AND gate in 20 ns. Give both settling times, the transient codes a fast reader could catch in the ripple machine, and the honest trade the two bills state.",
        solution: [
          "Take the four-fall witness as the worst case: $0111 \\to 1000$ complements all four flip-flops — $A_1$ on the pulse's falling edge, then $A_2$, $A_3$, $A_4$ each on the previous bit's $1 \\to 0$ fall.",
          "So, the ripple bill: the four complements are cascaded in time, one flip-flop delay each — $4 \\times 50 = 200$ ns before the register honestly reads $1000$.",
          "Now, the synchronous bill: all four flip-flops share CP, and the worst input is the widest AND of the carry ladder — bit 3's $Q_2Q_1Q_0$ — one 20 ns gate plus one 50 ns flip-flop: $50 + 20 = 70$ ns.",
          "Check the transients: during the ripple settle the register reads $0111$, then $0110$ (after $A_1$ falls), then $0100$ (after $A_2$), then $0000$ (after $A_3$), then $1000$ — four wrong readings a fast reader could catch between the cracks. The synchronous machine presents no such window.",
          "Hence the honest trade: the ripple machine spends zero count gates and pays cumulative delay; the synchronous machine pays the ladder and buys the 70 ns settle. Neither family sweeps — the job picks the family.",
        ],
        answer: "Ripple $4 \\times 50 = 200$ ns; synchronous $50 + 20 = 70$ ns; ripple transients $0110, 0100, 0000$ on the way to $1000$ — the trade is zero count gates against cumulative delay.",
      },
    ] },
    { level: 'L2', questions: [
      {
        q: "Two 74161-pattern blocks are cascaded: the low block's RCO drives the high block's Count, both share CP and Load′, and the low block's Count is tied to 1. The pair is loaded with $0000\\,1100$ and then counts. Give the 8-bit reading after each of the first four count pulses, and say which pulses move the high block.",
        figures: [{ caption: "The cascade that rides RCO: both blocks share CP and Load′; the low block counts every pulse (Count tied to 1), and its RCO — high only during the $1111$ state — feeds the high block's Count through the blue wire. The pair row reads $0000\\,1100 \\to \\cdots \\to 0001\\,0000$: twelve through sixteen, one 8-bit synchronous register.", svg: dld72ParallelLoadSvg() }],
        solution: [
          "Take the wiring: the high block increments only when its own Count = 1 — that is, when the low RCO $= \\text{Count} \\cdot Q_3Q_2Q_1Q_0 = 1$ — which happens only while the low block stands at $1111$ and is counting.",
          "So, the first three count pulses: the low block walks $1100 \\to 1101 \\to 1110 \\to 1111$, and at each of $1100$, $1101$, $1110$ the terminal decode reads 0 — RCO silent, the high block holds at $0000$.",
          "Now, the fourth pulse: the low block stands at $1111$, so RCO = 1 and the high block's Count is high on exactly this pulse — both blocks increment: the low wraps $1111 \\to 0000$ and the high steps $0000 \\to 0001$.",
          "Check the pair's ledger: $0000\\,1100$ (12) → $0000\\,1101$ (13) → $0000\\,1110$ (14) → $0000\\,1111$ (15) → $0001\\,0000$ (16) — one 8-bit register walking twelve to sixteen, no skipped count and no doubled count.",
          "Hence the enable chain's economy: the high block moves exactly once per sixteen pulses — the low block visits $1111$ once per lap — yet every flip-flop still triggers on the one CP rail, so the pair settles in the synchronous shape, never a cumulative chain.",
        ],
        answer: "$0000\\,1100 \\to 0000\\,1101 \\to 0000\\,1110 \\to 0000\\,1111 \\to 0001\\,0000$ — 12, 13, 14, 15, 16; only the fourth pulse moves the high block, the low block's wrap.",
      },
      {
        q: "From the BCD walk $0000 \\to 0001 \\to \\cdots \\to 1001 \\to 0000$, build the excitation census for the synchronous D-quartet: list the minterms where $D_1$ and $D_2$ are forced 1 and forced 0, mark the don't-cares, then read the winning groups shown on the maps and show how they re-factor into the pinned $D_1 = Q_3'(Q_1 \\oplus Q_0)$ and $D_2 = Q_2 \\oplus (Q_1Q_0)$.",
        figures: [{ caption: "The D-quartet's three maps with the winning groups — $D_0$ needs no map, it is the single wire $Q_0'$: $D_1$'s split pairs $\\{1,5\\}$ and $\\{2,6\\}$; $D_2$'s wraparound pair $\\{3,11\\}$ with the quads $\\{4,5,12,13\\}$ and $\\{4,6,12,14\\}$; $D_3$'s quad $\\{8,10,12,14\\}$ and pair $\\{7,15\\}$ reading $Q_3Q_0' + Q_2Q_1Q_0$ outright — the minterms 10–15 the don't-cares that paid for it.", svg: dld72BcdSyncMapsSvg() }],
        solution: [
          "Take the D law, $Q(t+1) = D$: each map's forced cells are the walk's next-bit values, and the wrap $1001 \\to 0000$ forces $D_1 = D_2 = D_3 = 0$ and $D_0 = 1$ at m9 — the row where BCD parts company with plain binary.",
          "So, the census: $D_1$ is forced 1 on the present states 1, 2, 5, 6 (m1, m2, m5, m6) and forced 0 on m0, m3, m4, m7, m8, m9; $D_2$ is forced 1 on m3, m4, m5, m6 and forced 0 on m0, m1, m2, m7, m8, m9; both maps carry the six don't-cares m10–m15.",
          "Now, read the winning groups: $D_1$'s pairs $\\{1,5\\}$ and $\\{2,6\\}$ read $Q_3'Q_1'Q_0$ and $Q_3'Q_1Q_0'$; $D_2$'s wraparound pair $\\{3,11\\}$ reads $Q_2'Q_1Q_0$, and its quads $\\{4,5,12,13\\}$ and $\\{4,6,12,14\\}$ read $Q_2Q_1'$ and $Q_2Q_0'$.",
          "Check the re-factoring: $Q_3'Q_1'Q_0 + Q_3'Q_1Q_0' = Q_3'(Q_1'Q_0 + Q_1Q_0') = Q_3'(Q_1 \\oplus Q_0)$; and $Q_2'Q_1Q_0 + Q_2Q_1' + Q_2Q_0' = Q_2'(Q_1Q_0) + Q_2(Q_1Q_0)' = Q_2 \\oplus (Q_1Q_0)$ — the two shipped equations, re-derived from the maps.",
          "Hence the spending census: $D_1$'s cover spends no don't-care at all; $D_2$'s spends m11–m14; and $D_3$'s quad $\\{8,10,12,14\\}$ with pair $\\{7,15\\}$ spends m10, m12, m14, m15 and reads $Q_3Q_0' + Q_2Q_1Q_0$ outright — five literals, the carry-side map.",
        ],
        answer: "$D_1$: 1 on $\\{1,2,5,6\\}$, 0 on $\\{0,3,4,7,8,9\\}$; $D_2$: 1 on $\\{3,4,5,6\\}$, 0 on $\\{0,1,2,7,8,9\\}$; don't-cares m10–m15; the groups re-factor exactly to $Q_3'(Q_1 \\oplus Q_0)$ and $Q_2 \\oplus (Q_1Q_0)$.",
      },
      {
        q: "An up-down synchronous counter starts at $0000$ and runs mode M = 1 (up) for three pulses, then M = 0 (down) for two. Verify against the mode law $T_k = M \\cdot \\prod_{j<k} Q_j + M' \\cdot \\prod_{j<k} Q'_j$ that the register walks 0 → 3 → 1, and state what the mixed run proves about the one-census claim.",
        solution: [
          "Take the mode law: in up mode a bit toggles on a tail of 1s, in down mode on a tail of 0s — and the unit bit toggles every pulse either way, since its product is empty.",
          "So, up ×3 from $0000$ with M = 1: the ladder reads $T_3T_2T_1T_0 = 0001$ at $0000$, then $0011$ at $0001$, then $0001$ at $0010$ — the register walks $0000 \\to 0001 \\to 0010 \\to 0011$, the state 3.",
          "Now, down ×2 with M = 0: at $0011$ the ladder reads $T = 0001$ (only $T_0$ fires — $Q_0' = 0$ kills the higher products), so $0011 \\to 0010$ (2); at $0010$ the ladder reads $T = 0011$ ($Q_0' = 1$ arms $T_1$), so $0010 \\to 0001$ (1).",
          "Check against the pinned censuses: up mode walks $0 \\to 15 \\to 0$ and down mode $15 \\to 0 \\to 15$, engine-verified; the mixed witness lands on $0 \\to 3 \\to 1$ exactly as pinned.",
          "Hence the one-census claim: the mode input only chooses WHICH product feeds each T — the all-1s ladder or the all-0s ladder — so a single AND-OR structure serves both directions; the mixed run is just two censuses spliced at one state.",
        ],
        answer: "Up ×3: $0000 \\to 0001 \\to 0010 \\to 0011$ (state 3); down ×2: $0011 \\to 0010 \\to 0001$ (state 1) — one ladder, two directions, the pinned mixed witness.",
      },
    ] },
    { level: 'L3', questions: [
      {
        q: "Synthesise the inside of one 74161-pattern bit: write the per-bit excitation as a two-layer mux law in the style of 7.1's $d = L \\cdot I + L' \\cdot Q$, then verify your law on the witness — the load pulse that writes $1100$, the three count pulses to $1111$, the hold row, and the wrap.",
        solution: [
          "Take the two layers: the outer mux chooses load versus not (the pin Load′, active low); the inner mux chooses count versus hold (the Count pin). Write $L = 1$ for the decoded load command — $L = 1$ exactly when the pin reads Load′ = 0 — and $C = Count$.",
          "So, the per-bit law: $D_k = L\\,I_k + L'\\big(C\\,(Q_k \\oplus T_k) + C'\\,Q_k\\big)$ with $T_k = \\prod_{j<k} Q_j$ — 7.1's mux law widened by one layer, the incrementer $Q_k \\oplus T_k$ riding inside.",
          "Now, the load pulse: $L = 1$ selects $I_k$ wholesale — the register takes $1100$, whatever Count reads; priority is structural, not a convention.",
          "Check the three count pulses ($L = 0$, $C = 1$): at $1100$ the ladder reads $T_3T_2T_1T_0 = 0001$, so $D = 1100 \\oplus 0001 = 1101$; at $1101$, $T = 0011$ and $D = 1101 \\oplus 0011 = 1110$; at $1110$, $T = 0001$ and $D = 1110 \\oplus 0001 = 1111$; at $1111$, $T = 1111$ and $D = 1111 \\oplus 1111 = 0000$ — the wrap. And the hold row ($L = 0$, $C = 0$) re-receives $Q_k$ itself.",
          "Hence the three commands are one combinational law — load copies the pins, count runs the ladder through the XOR, hold re-receives the state — and at word width this same law is the program counter of Computer Organization and Architecture: count on fetch, load on jump.",
        ],
        answer: "$D_k = L\\,I_k + L'\\big(C\\,(Q_k \\oplus T_k) + C'\\,Q_k\\big)$, $T_k = \\prod_{j<k} Q_j$ — verified on $1100 \\to 1101 \\to 1110 \\to 1111 \\to 0000$ with the hold row intact.",
      },
      {
        q: "Run the unused-state audit of the BCD D-quartet: substitute $1100$ (12) and $1101$ (13) into the four equations and follow them home, then state the full pinned census of all six unused codes and the verdict it earns.",
        solution: [
          "Take the audit's question: the six codes 1010–1111 never appear in the walk, but a glitch or a sloppy power-up can plant the register there — where do they go?",
          "So, substitute 12 ($Q_3Q_2Q_1Q_0 = 1100$): $D_0 = Q_0' = 1$, $D_1 = Q_3'(Q_1 \\oplus Q_0) = 0 \\cdot (0 \\oplus 0) = 0$, $D_2 = Q_2 \\oplus (Q_1Q_0) = 1 \\oplus 0 = 1$, $D_3 = Q_3Q_0' + Q_2Q_1Q_0 = 1 \\cdot 1 + 1 \\cdot 0 \\cdot 0 = 1$ — the successor is $1101$ (13).",
          "Now, follow 13: at $1101$, $D_0 = 0$, $D_1 = 0$, $D_2 = 1 \\oplus (0 \\cdot 1) = 1$, $D_3 = 1 \\cdot 0 + 1 \\cdot 0 \\cdot 1 = 0$ — the successor is $0100$ (4), a cycle state. So 12 re-enters in two pulses: $12 \\to 13 \\to 4$.",
          "Check the remaining routes against the engine: $10 \\to 9$, $11 \\to 4$, $13 \\to 4$ and $15 \\to 8$ in one step; $14 \\to 13 \\to 4$ in two, the second two-step route — every stray lands on the decade.",
          "Hence the census: all six unused codes re-enter the 10-state cycle within two pulses — the quartet SELF-CORRECTS, no lockout anywhere and no master-clear ritual owed; contrast 6.4's lockout duty, where a closed invalid loop had to be designed away by hand.",
        ],
        answer: "$12 \\to 13 \\to 4$ (two pulses); one-step routes $10 \\to 9$, $11 \\to 4$, $13 \\to 4$, $15 \\to 8$; also $14 \\to 13 \\to 4$ — all six codes re-enter within two pulses: the quartet self-corrects.",
      },
    ] },
  ] },
]

// ---------------------------------------------------------------------------
// Lesson 7.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson72: Lesson = {
  id: 'dld-ripple-versus-synchronous-counters',
  number: '7.2',
  title: 'Counters: Ripple versus Synchronous',
  concepts: ['the counter defined: a register that walks a predetermined sequence', 'the ripple family: neighbour-clocked flip-flops and the four-fall witness', 'the ripple timing law: 4 x 50 ns = 200 ns versus the synchronous 70 ns', 'the BCD ripple counter: the 10-state cycle and the 1010 transient', 'the synchronous family: the T law and the up-down censuses', 'the BCD synchronous D-quartet with the two-pulse self-correction', 'parallel-load counters and the ripple-carry output'],
  objectives: ['define the two counter families and state their honest trade', 'trace the 16/16 ripple census and tell the four-fall witness 0111 to 1000', 'compute the worst-case settling time for the ripple and synchronous routes', 'wire and audit the BCD ripple decode-and-clear, transient included', 'derive the up-down T law and run the mixed-mode witness', 'verify the BCD D-quartet on 10/10 transitions and audit its six unused codes'],
  prerequisites: ['dld-register-family-shift-registers', 'dld-flip-flops-triggering', 'dld-counter-design-procedure'],
  sources: ['cs-dld-mano-ch7', 'cs-dld-nptel-seq'],
  blocks: [...blocks72a, ...blocks72b, ...blocks72c],
}

// ==================== seat 73 — part-dld73-a.ts ====================

// ---------------------------------------------------------------------------
// Seat 7.3 — part A (spec sections 1-2 + the bridge into the array): the
// memory unit at logic level; operational versus storage registers; words
// and the honest name RAM; the two-control-two-register interface census;
// THE BINARY CELL with the engine's 8-row census on (S, I, Q); the 4x3
// array map as the bridge into part B. CS RUN 30 swarm. Carries the two
// part-A SVG builders:
//   dld73CellSvg — the RAM cell panel: the SR latch + select + read/write
//     gates wired, the 8-row census table beside it (section 2);
//   dld73ArraySvg — the 4x3 array map: the 2x4 decoder, the 4 word-select
//     lines, the 3 bit-line pairs, the 12 cells with the written words
//     101/011/110/100 shown (the bridge that closes this part).
// Parts b/c import nothing from here; they only CALL these builders.
// Illustration numbering note: this part opens with Illustration 1 (the
// cell census); downstream parts continue from Illustration 2.
// ---------------------------------------------------------------------------

export function dld73CellSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const grid = '#94a3b8'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 690 390" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="The binary cell of a RAM, drawn as a circuit on the left with its 8-row census table on the right. The input bit I, in blue, enters at the lower left and both feeds the set gate directly and rises through one inverter to become I-prime feeding the reset gate; both write gates also take the one violet select line S. The set gate drives the SR latch's set pin, the reset gate drives its reset pin, and the latch's Q goes through a green read gate, also opened by S, to the output. The census table lists all eight combinations of S, I and present Q: when S is 0 the latch holds Q and the output gate is closed at 0; when S is 1 the input I is written and the output gate passes the present Q. A legend gives the colour coding and the crossing convention.">`
  s += `<text x="345" y="24" text-anchor="middle" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>the binary cell — one latch, one select line, two gate jobs</text>`
  // ---- the circuit (left panel) ----
  // the I lane (blue): the write bit, straight into the set gate's input pin
  s += `<text x="36" y="135" text-anchor="middle" font-size="12.5" font-weight="600" fill="${accent}" ${halo}>I</text>`
  s += `<line x1="44" y1="131" x2="194" y2="131" stroke="${accent}" stroke-width="1.8"></line>`
  s += `<circle cx="58" cy="131" r="3" fill="${accent}"></circle>`
  // the inverter branch: I rises to the inverter, then the I-prime lane runs to the reset gate
  s += `<line x1="58" y1="131" x2="58" y2="57" stroke="${accent}" stroke-width="1.8"></line>`
  s += `<line x1="58" y1="57" x2="64" y2="57" stroke="${accent}" stroke-width="1.8"></line>`
  s += `<path d="M 64 43 L 86 57 L 64 71 Z" fill="${accent}" fill-opacity="0.08" stroke="${ink}" stroke-width="1.6"></path>`
  s += `<circle cx="89.5" cy="57" r="3.5" fill="none" stroke="${ink}" stroke-width="1.6"></circle>`
  s += `<line x1="93" y1="57" x2="194" y2="57" stroke="${accent}" stroke-width="1.8"></line>`
  s += `<text x="140" y="50" text-anchor="middle" font-size="11.5" fill="${accent}" ${halo}>I′</text>`
  // the ONE select line S (violet): one main, one vertical, two write taps + the feed to the read gate
  s += `<text x="82" y="90" text-anchor="middle" font-size="12.5" font-weight="600" fill="${accent2}" ${halo}>S</text>`
  s += `<line x1="90" y1="95" x2="150" y2="95" stroke="${accent2}" stroke-width="1.8"></line>`
  s += `<line x1="150" y1="71" x2="150" y2="210" stroke="${accent2}" stroke-width="1.8"></line>`
  s += `<line x1="150" y1="71" x2="194" y2="71" stroke="${accent2}" stroke-width="1.8"></line>`
  s += `<line x1="150" y1="117" x2="194" y2="117" stroke="${accent2}" stroke-width="1.8"></line>`
  s += `<circle cx="150" cy="95" r="3" fill="${accent2}"></circle>`
  s += `<circle cx="150" cy="117" r="3" fill="${accent2}"></circle>`
  // the feed: S runs under the latch and up into the read gate (one plain crossing of the I lane on the way)
  s += `<path d="M 150 210 H 364 V 127 H 376" fill="none" stroke="${accent2}" stroke-width="1.8"></path>`
  // the reset gate (top AND): pins I-prime and S
  s += `<path d="M 196 50 L 218 50 A 14 14 0 0 1 218 78 L 196 78 Z" fill="${accent}" fill-opacity="0.06" stroke="${ink}" stroke-width="1.6"></path>`
  s += `<text x="214" y="44" text-anchor="middle" font-size="9.5" fill="${muted}" ${halo}>rst = S · I′</text>`
  // the set gate (bottom AND): pins S and I
  s += `<path d="M 196 110 L 218 110 A 14 14 0 0 1 218 138 L 196 138 Z" fill="${accent}" fill-opacity="0.06" stroke="${ink}" stroke-width="1.6"></path>`
  s += `<text x="214" y="152" text-anchor="middle" font-size="9.5" fill="${muted}" ${halo}>set = S · I</text>`
  // the gate outputs into the latch
  s += `<path d="M 232 64 H 258 V 128 H 268" fill="none" stroke="${ink}" stroke-width="1.6"></path>`
  s += `<path d="M 232 124 H 244 V 156 H 268" fill="none" stroke="${ink}" stroke-width="1.6"></path>`
  // the SR latch (the storage)
  s += `<rect x="268" y="96" width="84" height="82" rx="6" fill="${accent}" fill-opacity="0.08" stroke="${ink}" stroke-width="1.8"></rect>`
  s += `<text x="310" y="142" text-anchor="middle" font-size="12" font-weight="600" fill="${ink}" ${halo}>SR latch</text>`
  s += `<text x="276" y="132" font-size="9" fill="${muted}" ${halo}>r</text>`
  s += `<text x="276" y="160" font-size="9" fill="${muted}" ${halo}>s</text>`
  // the read path (green): Q through the output gate to out
  s += `<line x1="352" y1="113" x2="376" y2="113" stroke="${success}" stroke-width="1.8"></line>`
  s += `<text x="364" y="107" text-anchor="middle" font-size="11.5" font-weight="600" fill="${success}" ${halo}>Q</text>`
  s += `<path d="M 376 106 L 398 106 A 14 14 0 0 1 398 134 L 376 134 Z" fill="${success}" fill-opacity="0.06" stroke="${ink}" stroke-width="1.6"></path>`
  s += `<text x="416" y="97" text-anchor="middle" font-size="9.5" fill="${muted}" ${halo}>read: out = S · Q</text>`
  s += `<line x1="412" y1="120" x2="449" y2="120" stroke="${success}" stroke-width="1.8"></line>`
  s += `<path d="M 456 120 L 447 115.5 L 447 124.5 Z" fill="${success}"></path>`
  s += `<text x="432" y="111" text-anchor="middle" font-size="11.5" font-weight="600" fill="${success}" ${halo}>out</text>`
  // ---- the 8-row census table (right panel) ----
  s += `<text x="574" y="58" text-anchor="middle" font-size="12" font-weight="600" fill="${ink}" ${halo}>the 8-row census on (S, I, Q)</text>`
  s += `<rect x="470" y="200" width="208" height="104" fill="${accent}" fill-opacity="0.05"></rect>`
  s += `<rect x="470" y="70" width="208" height="234" fill="none" stroke="${ink}" stroke-width="1.4"></rect>`
  for (const y of [122, 148, 174, 200, 226, 252, 278]) {
    s += `<line x1="470" y1="${y}" x2="678" y2="${y}" stroke="${grid}" stroke-width="0.8"></line>`
  }
  for (const x of [504, 538, 578, 634]) {
    s += `<line x1="${x}" y1="70" x2="${x}" y2="304" stroke="${grid}" stroke-width="0.8"></line>`
  }
  s += `<line x1="470" y1="96" x2="678" y2="96" stroke="${ink}" stroke-width="1.6"></line>`
  const head: [string, number][] = [['S', 487], ['I', 521], ['Q', 558], ['next Q', 606], ['out', 656]]
  for (const [t, x] of head) {
    s += `<text x="${x}" y="87" text-anchor="middle" font-size="10.5" font-weight="600" fill="${ink}" ${halo}>${t}</text>`
  }
  const Scol = [0, 0, 0, 0, 1, 1, 1, 1]
  const Icol = [0, 0, 1, 1, 0, 0, 1, 1]
  const Qcol = [0, 1, 0, 1, 0, 1, 0, 1]
  const nxt = ['Q', 'Q', 'Q', 'Q', '0', '0', '1', '1']
  const outc = [0, 0, 0, 0, 0, 1, 0, 1]
  for (let r = 0; r < 8; r++) {
    const y = 113 + 26 * r
    const sel = r > 3
    s += `<text x="487" y="${y}" text-anchor="middle" font-size="12" font-weight="${sel ? 600 : 400}" fill="${ink}" ${halo}>${Scol[r]}</text>`
    s += `<text x="521" y="${y}" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${Icol[r]}</text>`
    s += `<text x="558" y="${y}" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${Qcol[r]}</text>`
    s += `<text x="606" y="${y}" text-anchor="middle" font-size="12" font-style="${sel ? 'normal' : 'italic'}" fill="${sel ? ink : muted}" ${halo}>${nxt[r]}</text>`
    s += `<text x="656" y="${y}" text-anchor="middle" font-size="12" fill="${sel ? ink : muted}" ${halo}>${outc[r]}</text>`
  }
  s += `<text x="574" y="322" text-anchor="middle" font-size="9.5" fill="${muted}" ${halo}>S = 0 — hold Q · gate closed (out 0)</text>`
  s += `<text x="574" y="340" text-anchor="middle" font-size="9.5" fill="${muted}" ${halo}>S = 1 — write I · gate passes Q</text>`
  // ---- legend ----
  s += `<line x1="40" y1="352" x2="56" y2="352" stroke="${accent}" stroke-width="2.4"></line>`
  s += `<text x="62" y="356" font-size="10" fill="${ink}" ${halo}>the I path — what a write delivers</text>`
  s += `<line x1="250" y1="352" x2="266" y2="352" stroke="${success}" stroke-width="2.4"></line>`
  s += `<text x="272" y="356" font-size="10" fill="${ink}" ${halo}>the read path — Q out through the gate</text>`
  s += `<line x1="40" y1="370" x2="56" y2="370" stroke="${accent2}" stroke-width="2.4"></line>`
  s += `<text x="62" y="374" font-size="10" fill="${ink}" ${halo}>S — the one select line, shared by read and write</text>`
  s += `<line x1="320" y1="370" x2="336" y2="370" stroke="${ink}" stroke-width="2.4"></line>`
  s += `<text x="342" y="374" font-size="10" fill="${ink}" ${halo}>the SR latch and its drives</text>`
  s += `<text x="566" y="374" text-anchor="middle" font-size="9.5" font-style="italic" fill="${muted}" ${halo}>plain crossing = no connection</text>`
  s += `</svg>`
  return s
}

export function dld73ArraySvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 690 470" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="The 4 by 3 memory array map. On the left a 2 by 4 decoder receives the two address bits A1 and A0, which arrive from the memory address register, and lights exactly one of four violet word-select lines labelled x0 through x3 with addresses 00, 01, 10 and 11. Each word-select line serves a row of three binary cells; the twelve cells hold the written words: address 00 stores 101, 01 stores 011, 10 stores 110 and 11 stores 100. Three blue bit-input lines, I2, I1 and I0, descend from the top into their columns carrying the write word; three green output lines, out2, out1 and out0, gather the addressed word's bits and exit at the bottom. Word lines and bit lines cross plainly with no connection; dots mark where cells tap the lines. A legend gives the colour coding.">`
  s += `<text x="345" y="22" text-anchor="middle" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>the 4 × 3 memory array — 4 words of 3 bits, twelve binary cells</text>`
  s += `<text x="60" y="46" font-size="9.5" font-style="italic" fill="${muted}" ${halo}>the address bits arrive from the MAR</text>`
  // the decoder
  s += `<rect x="90" y="76" width="95" height="256" fill="${accent2}" fill-opacity="0.05" stroke="${ink}" stroke-width="1.8"></rect>`
  s += `<text x="137" y="200" text-anchor="middle" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>2 × 4</text>`
  s += `<text x="137" y="217" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>decoder</text>`
  s += `<text x="68" y="184" text-anchor="end" font-size="11.5" font-weight="600" fill="${ink}" ${halo}>A1</text>`
  s += `<line x1="76" y1="180" x2="90" y2="180" stroke="${ink}" stroke-width="1.8"></line>`
  s += `<text x="68" y="224" text-anchor="end" font-size="11.5" font-weight="600" fill="${ink}" ${halo}>A0</text>`
  s += `<line x1="76" y1="220" x2="90" y2="220" stroke="${ink}" stroke-width="1.8"></line>`
  s += `<text x="137" y="348" text-anchor="middle" font-size="9.5" font-style="italic" fill="${muted}" ${halo}>two address bits light one word line</text>`
  // the three bit-line pairs: input (blue, descending) and output (green, exiting below)
  const xIn = [248, 386, 524]
  const xOut = [344, 482, 620]
  const inLbl = ['I2', 'I1', 'I0']
  const outLbl = ['out2', 'out1', 'out0']
  for (let j = 0; j < 3; j++) {
    s += `<line x1="${xIn[j]}" y1="64" x2="${xIn[j]}" y2="358" stroke="${accent}" stroke-width="1.8"></line>`
    s += `<path d="M ${xIn[j] - 3.5} 64 L ${xIn[j] + 3.5} 64 L ${xIn[j]} 72 Z" fill="${accent}"></path>`
    s += `<text x="${xIn[j]}" y="58" text-anchor="middle" font-size="11" font-weight="600" fill="${accent}" ${halo}>${inLbl[j]}</text>`
    s += `<line x1="${xOut[j]}" y1="118" x2="${xOut[j]}" y2="400" stroke="${success}" stroke-width="1.8"></line>`
    s += `<path d="M ${xOut[j] - 3.5} 400 L ${xOut[j] + 3.5} 400 L ${xOut[j]} 408 Z" fill="${success}"></path>`
    s += `<text x="${xOut[j]}" y="420" text-anchor="middle" font-size="11" font-weight="600" fill="${success}" ${halo}>${outLbl[j]}</text>`
  }
  // the four word rows: select rail + three cells, each cell tapped by its select, input and output lines
  const colL = [262, 400, 538]
  const words = [[1, 0, 1], [0, 1, 1], [1, 1, 0], [1, 0, 0]]
  const addrs = ['00', '01', '10', '11']
  for (let i = 0; i < 4; i++) {
    const railY = 84 + 80 * i
    const top = 96 + 80 * i
    const yc = 118 + 80 * i
    s += `<text x="210" y="${railY - 5}" text-anchor="middle" font-size="9" fill="${muted}" ${halo}>x${i} · ${addrs[i]}</text>`
    s += `<line x1="185" y1="${railY}" x2="584" y2="${railY}" stroke="${accent2}" stroke-width="1.8"></line>`
    for (let j = 0; j < 3; j++) {
      const l = colL[j]
      const r = l + 68
      const cx = l + 34
      s += `<line x1="${cx}" y1="${railY}" x2="${cx}" y2="${top}" stroke="${accent2}" stroke-width="1.8"></line>`
      s += `<circle cx="${cx}" cy="${railY}" r="3" fill="${accent2}"></circle>`
      s += `<rect x="${l}" y="${top}" width="68" height="44" fill="${accent}" fill-opacity="0.06" stroke="${ink}" stroke-width="1.4"></rect>`
      s += `<text x="${cx}" y="${yc + 5}" text-anchor="middle" font-size="15" font-weight="700" fill="${ink}" ${halo}>${words[i][j]}</text>`
      s += `<line x1="${xIn[j]}" y1="${yc}" x2="${l}" y2="${yc}" stroke="${accent}" stroke-width="1.8"></line>`
      s += `<circle cx="${xIn[j]}" cy="${yc}" r="3" fill="${accent}"></circle>`
      s += `<line x1="${r}" y1="${yc}" x2="${xOut[j]}" y2="${yc}" stroke="${success}" stroke-width="1.8"></line>`
      s += `<circle cx="${xOut[j]}" cy="${yc}" r="3" fill="${success}"></circle>`
    }
  }
  // the stored words, listed at the right
  s += `<text x="648" y="96" text-anchor="middle" font-size="9" fill="${muted}" ${halo}>the stored word</text>`
  for (let i = 0; i < 4; i++) {
    s += `<text x="648" y="${122 + 80 * i}" text-anchor="middle" font-size="12.5" font-weight="700" fill="${ink}" ${halo}>${words[i].join('')}</text>`
  }
  // legend
  s += `<line x1="40" y1="436" x2="56" y2="436" stroke="${accent2}" stroke-width="2.4"></line>`
  s += `<text x="62" y="440" font-size="10" fill="${ink}" ${halo}>the word-select lines — one per word, lit one at a time</text>`
  s += `<line x1="340" y1="436" x2="356" y2="436" stroke="${accent}" stroke-width="2.4"></line>`
  s += `<text x="362" y="440" font-size="10" fill="${ink}" ${halo}>bit input lines — the write word from the MBR</text>`
  s += `<line x1="40" y1="454" x2="56" y2="454" stroke="${success}" stroke-width="2.4"></line>`
  s += `<text x="62" y="458" font-size="10" fill="${ink}" ${halo}>bit output lines — the read word back to the MBR</text>`
  s += `<text x="310" y="458" font-size="9.5" font-style="italic" fill="${muted}" ${halo}>plain crossing = no connection · dot = a cell tap</text>`
  s += `</svg>`
  return s
}

export const blocks73a: Block[] = [
  { kind: 'heading', text: '7.3 The Memory Unit at Logic Level' },
  { kind: 'para', text: "Lessons 7.1 and 7.2 built registers and counters out of the chapter 6 atom. Both leaned on the same deliberate definition: a register is a group of $n$ flip-flops together with the combinational gates that effect its transition. Look closely at the ending of that sentence. The gates do something. So every machine so far has been an **operational register** — flip-flops plus processing gates. In five-year-old words: a toy box that also sorts your toys while it holds them. The gates were the policy. The parallel-load register computes whose word to swallow. The shift register computes each stage's next bit from its neighbour. The counter computes the next code of its sequence. This lesson banks a device with a deliberately duller policy. A **storage register** is a bank of flip-flops that only holds — no processing gates act on the word while it sits. Think of a shelf that just holds your books, day after day. A **memory unit** is a collection of storage registers together with the circuits that move information in and out of the collection. Section 1.6 promised exactly these banks when it forecast storage registers built of binary cells. The promissory note has waited six lessons. It is now payable in bulk. Notice where the interesting engineering has gone. The holding itself is trivial — a storage register is the least interesting register in the book. All the design effort lives in the movement. Can a machine with thousands of holding cells let you put a word into one named cell, and get the same word back — quickly, in any order, essentially forever? Yes. That is the whole trick, and this lesson shows you every wire of it." },
  { kind: 'para', text: "Now meet the unit of transfer for the whole lesson: the **word**. In five-year-old words: a word is one whole parcel of bits that travels together, like all the crayons of one colour riding in one box. A word is the group of bits that moves into or out of memory as one indivisible parcel. It is the same $n$ that sized the registers of lesson 7.1 — now acting as the memory's width. When we say a memory is $4 \\times 3$, we mean it stores 4 words of 3 bits each. Twelve bits in all — but they travel in threes. The flagship array at the end of this part stores exactly such words. Width is a design decision, and it shows up everywhere. A 3-bit word suits a small teaching machine. A byte-wide memory moves 8 bits per visit. A processor's instruction format, its datapath and its memory width all grow from one number. So ask two census questions about any memory unit — and ask them in a fixed order. How many words? And how wide? The first question sets the address machinery. A unit storing $m$ words needs a way to name all $m$ of them. The naming machinery is the decoder craft of section 5.3. The second sets the bit lines — one per bit position — that carry each visit's parcel in and out. Keep the two questions separate in your head. The expansion craft later in this lesson multiplies them independently. Widen the word, and you have changed the memory one way. Lengthen the address list, and you have changed it another way." },
  { kind: 'para', text: "The name **RAM** deserves an honest paragraph before anything is wired, because the field spends it carelessly. RAM stands for random-access memory. The honest reading of the phrase concerns ORDER, not chance. In five-year-old words: you may hop to any page of the picture book you like — page 1, page 9, page 4 — and every page opens just as fast as the others. A random-access memory is one in which any word can be reached as quickly as any other, in any order the caller pleases. Address 11 first, then 00, then 10 — and nothing in the memory objects. The contrasting kind is **sequential access**: words arrive only in the order the medium dictates, as on a tape. Note what the name says nothing at all about: reading versus writing. That is why this book prefers the plainer phrase read-write memory whenever precision matters. Both halves of that distinction are already ours from chapter 5. The ROM of section 5.4 was memory in the fixed sense — a pattern entered once, readable forever, logically a permanent truth table, logic AS memory. The PLA of the same section was its programmable cousin. A read-write memory is the third and most general kind. Its stored pattern is not permanent but a guest — held in cells and replaceable on command. Only this kind can serve as a machine's working store. So when the GATE examination says RAM, read *read-write, any order*. When a datasheet says it, check which half of the behaviour the part actually exposes." },
  { kind: 'heading', text: 'The interface census: two controls, two registers' },
  { kind: 'para', text: "Seen from outside, every memory unit shows the same face. The 4-word flagship of this lesson and the largest memory in a server both present the same census. It has exactly four entries: two control signals and two registers. The two controls are READ and WRITE — the commands that say what kind of visit this is. The two registers are the address and the data. The **memory address register**, or **MAR**, holds the NUMBER of the word being visited — the name of a storage row, never its contents. In five-year-old words: the MAR is the label on the shelf you want to visit. The **memory buffer register**, or **MBR**, is the doorway word. On a write it holds the guest word about to be stored. On a read it catches the word brought out. A write visit walks the census in one specific order. Put the word's number in the MAR. Put the new word in the MBR. Raise WRITE. The unit copies the MBR's contents into the addressed word. A read visit walks it differently. Put the number in the MAR. Raise READ. The addressed word appears in the MBR — the same register, now an exit instead of an entrance. Note what the memory unit does not have. No arithmetic. No shifting. No counting. No sequence. All the cleverness lives outside the unit; its whole contract is custody and retrieval on command. Lesson 7.4 will give this contract a name in the register-transfer language. And every layer of the memory hierarchy in Computer Organization and Architecture reuses the same four-entry shape." },
  { kind: 'terms', items: [
    { term: 'Memory unit', def: "a collection of storage registers plus the circuits that move information in and out. The registers only hold; the surrounding circuits name one word at a time and route its bits in or out. In five-year-old words: a big shelf of labelled boxes, plus the helper who fetches and delivers." },
    { term: 'Word', def: "the group of bits that moves into or out of memory as one indivisible parcel — one parcel per visit. A $4 \\times 3$ unit stores 4 words of 3 bits." },
    { term: 'RAM', def: "random-access memory — honestly, read-write memory. Any word is reachable in any order at equal speed, and the stored pattern can be replaced on command. It is the working store, unlike the fixed pattern of section 5.4's ROM." },
    { term: 'Binary cell', def: "the one-bit storage element of the array: an SR latch plus a select gate and a write path. One select line S, one input I, one output." },
    { term: 'MAR', def: "memory address register — holds the number of the word being visited. The address bits it presents to the unit select exactly one stored word." },
    { term: 'MBR', def: "memory buffer register — the doorway word. It holds the incoming word during a write and catches the addressed word during a read." },
  ] },
  { kind: 'heading', text: 'The binary cell' },
  { kind: 'para', text: "Build the atom from parts we already trust. Section 6.1's **SR latch** is the storage. It is a pair of cross-coupled gates with a set input that drives Q to 1 and a reset input that drives it to 0 — and when both drives sit low, it holds. That holding behaviour made the latch the seed of every flip-flop since. The **binary cell** reuses that census unchanged and wraps three pieces of gating around it, and the figure shows them wired. Follow the wires one at a time. The input bit I arrives on one line. A write gate — an AND gate taking I together with the select S — produces the latch's set drive, set $= S \\cdot I$. A second AND takes I inverted through one inverter and produces the reset drive, rst $= S \\cdot I'$. So a selected cell offered I = 1 sets, and a selected cell offered I = 0 resets. And an output gate — a third AND, taking the latch's Q together with the same S — passes the stored bit out only when the cell is chosen: out $= S \\cdot Q$. That is the whole cell. One latch, one inverter, three ANDs, and exactly one control line. Twelve such cells build the flagship array of this lesson. Hundreds of millions build a memory chip. The cell never gets more interesting than this — and that is exactly why it scales." },
  { kind: 'figure', caption: "The binary cell, wired. The input bit I (blue) drives a set gate and — through one inverter — a reset gate. Both are opened by the one select line S (violet). The SR latch of section 6.1 holds the bit. A read gate passes Q to out (green) only when S = 1. The 8-row census on (S, I, Q) sits beside the circuit. Rows 1–4, with S = 0, hold Q and close the output gate. Rows 5–8, with S = 1, write I and pass the present Q. The one plain crossing — the S feed running under the I line to reach the read gate — is no connection.", svg: dld73CellSvg() },
  { kind: 'para', text: "Before trusting the cell, count with it. The engine's census lists every combination of the three named signals — the select S, the input I, and the present bit Q. That is $2 \\times 2 \\times 2 = 8$ rows, and each row records two verdicts: what the latch will hold next, and what the output gate emits. The first four rows are the unselected regime, S = 0. The write gates are closed — set and rst both sit at 0 whatever I offers. So the latch does the only thing an SR latch does with both inputs low: it holds Q. And the output gate is closed too: out $= S \\cdot Q = 0$, whatever the stored bit. Read those four rows as a pair of promises. An unselected cell IGNORES its input line completely. And it REPORTS nothing. The last four rows are the selected regime, S = 1. Now the write gates are open and the input takes command. The latch's next state is exactly I — a selected cell offered I = 1 sets, one offered I = 0 resets — while the output gate passes the present bit, out $= Q$. Two features of the second regime deserve a slow read. First, the write is unconditional. I is stored whether or not it matches the old bit. The old bit leaves without a by-your-leave — that is why a write is called destructive. Second, the output gate passes the PRESENT Q — the bit being replaced. A selected cell reports what it held even while it accepts the new value. Both regimes compress into two one-line laws: next state $= S' \\cdot Q + S \\cdot I$ and out $= S \\cdot Q$. The walk below checks all eight rows against them." },
  { kind: 'example', title: 'Illustration 1. The binary-cell census, row by row', steps: [
    "Take the unselected cell first: S = 0, in the darkest corner, with Q = 0 stored and I = 0 offered. So the write gates compute set $= S \\cdot I = 0$ and rst $= S \\cdot I' = 0$ — both drives sit low. The SR latch does the only thing it can with both inputs low: it holds. The next state is 0. And the output gate computes out $= S \\cdot Q = 0$.",
    "Now sweep the remaining S = 0 rows in one stride — the (I, Q) pairs (0, 1), (1, 0) and (1, 1). Check each against the same two products. Set and rst stay at 0 in all three, so the latch holds its bit: next states 1, 0 and 1. And out stays 0 in all three — the closed gate does not care what Q holds. While S = 0, the input line is a spectator.",
    "So cross into the selected regime: S = 1 with I = 0 and Q = 0. Now set $= 1 \\cdot 0 = 0$ but rst $= 1 \\cdot 0' = 1$ — the reset drive fires. The latch drives to 0, so the next state is 0. The output gate opens and passes the present bit: out $= 1 \\cdot 0 = 0$.",
    "Now S = 1 with I = 0 and Q = 1. The same reset drive fires, so the stored 1 is overwritten — the next state falls to 0. But the gate passes the PRESENT bit: out $= 1 \\cdot 1 = 1$. The cell reports the very bit it is in the act of replacing.",
    "Hence the last two rows, S = 1 with I = 1. The set drive fires (set $= 1 \\cdot 1 = 1$). The next state is 1 whether Q was 0 or 1. And out echoes the present Q — 0 in one row, 1 in the other. Check the whole table against the two laws, next $= S' \\cdot Q + S \\cdot I$ and out $= S \\cdot Q$. Every one of the eight rows obeys both.",
  ], answer: "Eight rows, two regimes: with S = 0 the cell holds Q and gates its output to 0; with S = 1 it writes I and passes the present Q — one select line doing both jobs." },
  { kind: 'para', text: "The census's structural lesson deserves its own paragraph: read and write share the ONE select line. The cell has no separate read-select and write-select wires. A single S opens the write gates and the output gate together, in the same visit, whenever the word that owns this cell is chosen. Why would a designer want that? Pause on the wiring economy. In the array the select lines run one per WORD: a single line fans out to every cell of one stored word, and the number of such lines equals the number of words the unit stores. Running two control schemes per word — one line to select a word for reading, another for writing — would double that fan-out on every stored word. Twice the routing. Twice the drivers. And no new behaviour to show for it, because the census shows the two jobs never conflict. A read is only *let the output gate report Q*. A write is only *let the input command the latch*. Both are safe to do at once. Where, then, do the unit-level READ and WRITE controls of the interface census live? At the unit's edge, not the cell's. They decide WHEN bits may move; the address machinery decides WHICH word is selected. The read and write cycles later in this lesson make that division exact. The same shared selection serves both kinds of visit, and only the timing and the direction of the bit lines differ." },
  { kind: 'callout', tone: 'insight', title: 'One select line, two jobs', text: "The cell has no separate read-select and write-select wires — and none are missed. One line S opens the write gates AND the output gate in the same visit. The census shows the two jobs coexisting without conflict: the write path drives the latch while the output gate merely observes the present Q. In five-year-old words: one little key opens both the door and the window of the same playhouse — you never need two keys for one room. Scale the economy. The 4-word flagship runs 4 word-select lines where a two-line scheme would need 8. A real store banks the same saving by its word count. The unit-level READ and WRITE still exist — at the memory's edge, timing the visits — never at the cell." },
  { kind: 'para', text: "One cell stores one bit of one word. Bank them, and the memory unit appears. The figure below shows the bank we carry through the rest of the lesson: a $4 \\times 3$ array — 4 words of 3 bits, twelve binary cells — with the words 101, 011, 110 and 100 already written into addresses 00, 01, 10 and 11. Three structures organise the bank, and each is machinery we have met before. On the left, a 2-line-to-4-line decoder — the same craft as section 5.3's decoders — takes the two address bits from the MAR. It lights exactly one of the four word-select lines. The addressed word's three cells all see S = 1. Every other word's cells see S = 0 and hold in silence. Running through the grid is one pair of bit lines per bit position. A blue input line carries the MBR's word down, column by column, on a write. A green output line gathers the addressed word's bits out on a read. Every cell of a column sees that column's bit lines. Only the selected row acts on them. That one-hot discipline is the whole trick of random access. Any word. Any order. One lit line at a time. It is why the interface census stays so small. The next section follows one visit end to end: the address law, the write walk, and the permuted read-back that proves nothing was lost." },
  { kind: 'figure', caption: "The $4 \\times 3$ flagship array. A 2-line-to-4-line decoder takes the two address bits A1 and A0 from the MAR. It lights exactly one of the four violet word-select lines (x0 for address 00 through x3 for 11); each line serves one row of three binary cells. The three blue bit-input lines carry the write word from the MBR down into their columns. The three green output lines gather the addressed word's bits back to the MBR on a read. Stored words shown: address 00 holds 101, 01 holds 011, 10 holds 110 and 11 holds 100. Plain crossings of word lines and bit lines are no connection; dots mark the cell taps.", svg: dld73ArraySvg() },
]

// ==================== seat 73 — part-dld73-b.ts ====================

// ---------------------------------------------------------------------------
// Seat 7.3 — PART b (the middle third: 'The memory array',
// 'Read and write cycles', 'The expansion flagship').
// Builders assigned to this part: dld73ReadwriteSvg (the read/write cycle
// timing chart) and dld73ExpansionSvg (the 8-chip 16K×8 floorplan).
// ---------------------------------------------------------------------------

/**
 * The read/write cycle timing chart — the 50 ns cell witness drawn twice.
 * READ: address setup 20 ns, then the 30 ns select + read pulse; the output
 * gate is closed (0) until the select rises, the addressed word is valid
 * during the pulse, and the cell band never moves (non-destructive read).
 * WRITE: data-in stable through setup and pulse; the old word dies at the
 * pulse edge (the red dot) — the destructive write.
 */
export function dld73ReadwriteSvg(): string {
  return `<svg viewBox="0 0 780 550" role="img" aria-label="Timing chart of the two 50 ns memory cycles: 20 ns of address setup followed by a 30 ns pulse. The read cycle returns the addressed word without touching the stored bit; the write cycle replaces the stored word at the pulse edge." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="140" y="44" font-size="13.5" font-weight="600" fill="#1e293b">READ CYCLE — the non-destructive read</text>
  <rect x="140" y="56" width="240" height="176" fill="#2563eb" fill-opacity="0.10"/>
  <rect x="380" y="56" width="360" height="176" fill="#7c3aed" fill-opacity="0.10"/>
  <text x="260" y="72" text-anchor="middle" font-size="12" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">address setup — 20 ns</text>
  <text x="560" y="72" text-anchor="middle" font-size="12" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">select + read pulse — 30 ns</text>
  <path d="M118 112 H140 V92 H756" fill="none" stroke="#1e293b" stroke-width="2"/>
  <text x="132" y="106" text-anchor="end" font-size="12" fill="#1e293b">Address</text>
  <path d="M118 162 H380 V142 H740 V162 H756" fill="none" stroke="#2563eb" stroke-width="2"/>
  <text x="132" y="154" text-anchor="end" font-size="12" fill="#1e293b">Select S</text>
  <circle cx="380" cy="142" r="3" fill="#2563eb"/>
  <path d="M118 192 H380" fill="none" stroke="#1e293b" stroke-width="2"/>
  <path d="M740 192 H756" fill="none" stroke="#1e293b" stroke-width="2"/>
  <rect x="380" y="172" width="360" height="20" fill="#059669" fill-opacity="0.18" stroke="#059669" stroke-opacity="0.45" stroke-width="1"/>
  <text x="560" y="186" text-anchor="middle" font-size="12" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">the addressed word — valid</text>
  <text x="259" y="185" text-anchor="middle" font-size="12" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">0 — gate closed</text>
  <text x="132" y="184" text-anchor="end" font-size="12" fill="#1e293b">Data out</text>
  <rect x="140" y="210" width="616" height="20" fill="#059669" fill-opacity="0.10"/>
  <text x="448" y="224" text-anchor="middle" font-size="12" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">the stored word — the latch keeps its bit</text>
  <text x="132" y="224" text-anchor="end" font-size="12" fill="#1e293b">Cell Q</text>
  <path d="M118 246 H756" fill="none" stroke="#1e293b" stroke-width="1.5"/>
  <path d="M140 246 V252 M380 246 V252 M740 246 V252" fill="none" stroke="#1e293b" stroke-width="1.5"/>
  <text x="140" y="266" text-anchor="middle" font-size="12" fill="#64748b">0 ns</text>
  <text x="380" y="266" text-anchor="middle" font-size="12" fill="#64748b">20 ns</text>
  <text x="740" y="266" text-anchor="middle" font-size="12" fill="#64748b">50 ns</text>
  <text x="140" y="306" font-size="13.5" font-weight="600" fill="#1e293b">WRITE CYCLE — the destructive write</text>
  <rect x="140" y="318" width="240" height="176" fill="#2563eb" fill-opacity="0.10"/>
  <rect x="380" y="318" width="360" height="176" fill="#7c3aed" fill-opacity="0.10"/>
  <text x="260" y="334" text-anchor="middle" font-size="12" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">address setup — 20 ns</text>
  <text x="560" y="334" text-anchor="middle" font-size="12" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">select + write pulse — 30 ns</text>
  <path d="M118 376 H140 V356 H756" fill="none" stroke="#1e293b" stroke-width="2"/>
  <text x="132" y="370" text-anchor="end" font-size="12" fill="#1e293b">Address</text>
  <path d="M118 426 H380 V406 H740 V426 H756" fill="none" stroke="#2563eb" stroke-width="2"/>
  <text x="132" y="418" text-anchor="end" font-size="12" fill="#1e293b">Select S</text>
  <circle cx="380" cy="406" r="3" fill="#2563eb"/>
  <rect x="140" y="436" width="600" height="20" fill="#d97706" fill-opacity="0.15" stroke="#d97706" stroke-opacity="0.45" stroke-width="1"/>
  <text x="440" y="450" text-anchor="middle" font-size="12" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">the new word — stable through setup and pulse</text>
  <text x="132" y="450" text-anchor="end" font-size="12" fill="#1e293b">Data in</text>
  <rect x="140" y="466" width="240" height="20" fill="#dc2626" fill-opacity="0.12" stroke="#dc2626" stroke-opacity="0.45" stroke-width="1"/>
  <rect x="380" y="466" width="376" height="20" fill="#059669" fill-opacity="0.18" stroke="#059669" stroke-opacity="0.45" stroke-width="1"/>
  <text x="260" y="480" text-anchor="middle" font-size="12" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">old word</text>
  <text x="568" y="480" text-anchor="middle" font-size="12" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">the new word — old destroyed</text>
  <text x="132" y="480" text-anchor="end" font-size="12" fill="#1e293b">Cell Q</text>
  <circle cx="380" cy="476" r="3.5" fill="#dc2626"/>
  <path d="M118 506 H756" fill="none" stroke="#1e293b" stroke-width="1.5"/>
  <path d="M140 506 V512 M380 506 V512 M740 506 V512" fill="none" stroke="#1e293b" stroke-width="1.5"/>
  <text x="140" y="526" text-anchor="middle" font-size="12" fill="#64748b">0 ns</text>
  <text x="380" y="526" text-anchor="middle" font-size="12" fill="#64748b">20 ns</text>
  <text x="740" y="526" text-anchor="middle" font-size="12" fill="#64748b">50 ns</text>
</svg>`
}

/**
 * The expansion ladder — the 8-chip 16K×8 floorplan. Four banks (rows) of two
 * 4K×4 chips; the 2-to-4 decoder on the high pair A13 A12 drives the chip
 * selects CS0–CS3; the 12 chip-internal bits A11…A0 run common to all eight
 * chips; each bank pairs its two chips into one 8-bit data path.
 */
export function dld73ExpansionSvg(): string {
  const railX = 716
  let banks = ''
  for (let i = 0; i < 4; i++) {
    const y0 = 118 + i * 88
    const mid = y0 + 35
    banks += `
  <rect x="180" y="${y0}" width="510" height="70" fill="none" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
  <text x="184" y="${y0 - 6}" font-size="11" fill="#64748b">bank ${i} — CS${i}</text>
  <rect x="192" y="${y0 + 15}" width="234" height="40" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="1"/>
  <rect x="444" y="${y0 + 15}" width="234" height="40" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="1"/>
  <text x="309" y="${y0 + 31}" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">4K×4</text>
  <text x="309" y="${y0 + 47}" text-anchor="middle" font-size="11" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">data D7–D4</text>
  <text x="561" y="${y0 + 31}" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">4K×4</text>
  <text x="561" y="${y0 + 47}" text-anchor="middle" font-size="11" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">data D3–D0</text>
  <path d="M160 ${mid} H172" fill="none" stroke="#7c3aed" stroke-width="2"/>
  <polygon points="170,${mid - 4} 170,${mid + 4} 180,${mid}" fill="#7c3aed"/>
  <text x="150" y="${mid + 16}" text-anchor="end" font-size="11" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">CS${i}</text>
  <path d="M${railX} ${mid} H699" fill="none" stroke="#2563eb" stroke-width="1.5"/>
  <polygon points="698,${mid - 4} 698,${mid + 4} 690,${mid}" fill="#2563eb"/>
  <circle cx="${railX}" cy="${mid}" r="2.5" fill="#2563eb"/>`
  }
  return `<svg viewBox="0 0 780 500" role="img" aria-label="Floorplan of the 16K by 8 memory built from eight 4K by 4 chips: a 2-to-4 decoder on the two high address bits drives four chip selects, one per bank of two chips, while the twelve low address bits run common to all chips." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="390" y="22" text-anchor="middle" font-size="13.5" font-weight="600" fill="#1e293b">The 16K×8 floorplan — eight 4K×4 chips under the 14 = 12 + 2 address split</text>
  <rect x="190" y="38" width="130" height="32" fill="#7c3aed" fill-opacity="0.12" stroke="#7c3aed" stroke-width="1"/>
  <rect x="320" y="38" width="380" height="32" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="1"/>
  <text x="255" y="58" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">A13 A12</text>
  <text x="510" y="58" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">A11 … A0</text>
  <text x="262" y="92" font-size="12" fill="#7c3aed">row select</text>
  <text x="505" y="90" text-anchor="middle" font-size="12" fill="#2563eb">chip-internal — common to all 8 chips</text>
  <path d="M255 70 V96 H100 V124" fill="none" stroke="#7c3aed" stroke-width="1.5"/>
  <polygon points="95,122 105,122 100,130" fill="#7c3aed"/>
  <path d="M680 70 V84 H716" fill="none" stroke="#2563eb" stroke-width="1.5"/>
  <path d="M716 84 V417" fill="none" stroke="#2563eb" stroke-width="2"/>
  <text x="772" y="270" text-anchor="end" font-size="12" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">A11 … A0</text>
  <rect x="40" y="130" width="120" height="308" fill="#7c3aed" fill-opacity="0.10" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="100" y="300" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">2-to-4</text>
  <text x="100" y="318" text-anchor="middle" font-size="12.5" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">decoder</text>${banks}
  <text x="390" y="470" text-anchor="middle" font-size="12" fill="#1e293b">each bank pairs two 4K×4 chips into one 8-bit data path — D7–D4 + D3–D0</text>
  <text x="390" y="488" text-anchor="middle" font-size="12" fill="#059669">both ledgers agree: 8 × (4,096 × 4) = 16,384 × 8 = 131,072 bits</text>
</svg>`
}

// ---------------------------------------------------------------------------
// Blocks — the middle third of seat 7.3.
// ---------------------------------------------------------------------------

export const blocks73b: Block[] = [
  { kind: 'heading', text: 'The memory array: the word-count law' },

  { kind: 'para', text: 'A single binary cell — the latch-and-select machine of the previous section — stores exactly one bit. No machine wants exactly one bit. The **memory array** is the answer to that mismatch, and it stacks three ideas. First, cells are grouped into words: $n$ cells sharing one select line, so that one selection moves $n$ bits at once. The word is the unit of transfer, exactly as the interface census at the start of this lesson fixed it. Second, the words are stacked into rows, $2^k$ of them, each row wired to one output of a decoder. Third, the $k$ address bits held in the memory address register are decoded into exactly one raised word-select line. The address names a row, and the row opens its cells. Seen from above, the array is a grid: word-select lines running in one direction, bit lines crossing them in the other, and one binary cell at every crossing.' },

  { kind: 'para', text: 'The first law of the array is the **address law**: $k$ address bits select $2^k$ words. The law is exact and unforgiving — ten address bits give $2^{10} = 1{,}024$ words, and never one word more. It is the reason memory sizes march in powers of two. The census below is worth learning by heart, because both the expansion flagship later in this lesson and the examination room trade on it constantly. Notice the rhythm of the columns. Multiplying the word count by four adds exactly two address bits, since $2^{k+2} = 4 \\cdot 2^k$. That is why the pinned quartet 10, 12, 14, 16 walks 1K, 4K, 16K, 64K in even steps. One more honesty: a memory whose word count is not a power of two must still buy the whole power of two above it. The spare addresses sit unused, or they demand extra decoding.' },

  { kind: 'table', caption: 'The address law census: $k$ address bits select $2^k$ words',
    head: ['Address bits $k$', 'Words $2^k$', 'The common name'],
    rows: [
      ['10', '1,024', 'the 1K memory'],
      ['12', '4,096', 'the 4K memory'],
      ['14', '16,384', 'the 16K memory'],
      ['16', '65,536', 'the 64K memory'],
    ] },

  { kind: 'formula', name: 'The memory address law', latex: '2^k \\;\\text{words from}\\; k\\;\\text{address bits}', note: 'The census quartet: 10 bits give 1,024 words (1K), 12 give 4,096 (4K), 14 give 16,384 (16K), 16 give 65,536 (64K).' },

  { kind: 'para', text: 'The second law prices the decoding. A $k$-to-$2^k$ decoder is $2^k$ AND gates of $k$ inputs each, so it costs $2^k \\cdot k$ gate-input literals — the same literal accounting we ran on the decoders of ch.5. A 2-to-4 decoder costs 8 literals. A 3-to-8 costs 24. A 4-to-16 costs 64. Each word therefore costs $k$ literals of decoding, and $k$ creeps upward as the array grows. Doubling the word count more than doubles the decoding bill. That is the quiet trade inside every large memory. The cells are cheap, regular and repeat row after row. The decoder is the one block whose cost grows faster than the storage it serves. Our flagship keeps the bill small enough to see in full: one 2-to-4 decoder, 8 literals, feeding four word-select lines.' },

  { kind: 'para', text: 'Here is the whole machine of this lesson, compressed into one small flagship: a 4×3 RAM, four words of three bits each. Two address bits enter an internal 2-to-4 decoder — 8 literals, by the law just stated — and four word-select lines leave it, one per word. Three bit-line pairs cross all four select lines, one pair per bit position of the word. At each of the $4 \\times 3 = 12$ crossings sits one binary cell from the previous section. Can you guess how a visit goes? To write a word: present the address in the memory address register, present the three input bits on the bit lines, and pulse. The decoder raises exactly one select, and only that row of cells opens its gates. To read: present the address and open the read gates instead. The walk below writes four words and then proves — by reading them back in a deliberately scrambled order — that not one bit was lost.' },

  { kind: 'example', title: 'Illustration 1. The 4×3 write-then-read walk, address by address',
    steps: [
      'Take the fresh array: four words at addresses 00, 01, 10 and 11, each three cells wide. Twelve cells, one 2-to-4 decoder, four word-select lines, three bit-line pairs, every cell cleared.',
      'So write the first word: hold the MAR at 00, present the input word 101 on the three bit lines, and pulse. The decoder raises word-select 0. The three cells of address 00 latch 1, 0, 1.',
      'Now repeat for the rest: address 01 receives 011, address 10 receives 110, and address 11 receives 100. Each write pulse touches exactly one row. The other three rows sit at $S = 0$ and hold, by the cell census.',
      'Check the store by reading in a permuted order — 11 first, then 01, then 00, then 10. The array returns 100, then 011, then 101, then 110. Every address still holds exactly what was written into it.',
      'Hence the moral: the read order is arbitrary and nothing is lost. A shift register — the 7.1 machines — is sequence-addressed, and reading is wired to a direction. An array is place-addressed. Any address may be visited in any order, any number of times.',
    ],
    answer: 'Addresses 00, 01, 10, 11 hold 101, 011, 110, 100; the permuted read-back order 11, 01, 00, 10 returns 100, 011, 101, 110.' },

  { kind: 'heading', text: 'Read and write cycles' },

  { kind: 'para', text: 'An array knows where. A cycle says when. A memory access is not an instant. It is a small scheduled event, and the schedule has one iron rule: the address must be stable before the pulse. Why so careful? The decoder is real gates with real delays — the settling honesty we have carried since ch.5. If the pulse arrives while the decoder is still deciding, the cycle can act on a half-selected array, or on the wrong row outright. Our pinned cell witness prices the discipline: a 50 ns memory cycle divides as 20 ns of address setup followed by a 30 ns pulse. During the 20 ns, the address register holds still and the $k$ decoder gates settle onto one raised select line. During the 30 ns pulse, the selected cell does its work — and nothing else in the array moves. The figure below draws the same 50 ns twice, once for each kind of cycle.' },

  { kind: 'para', text: 'Walk the read cycle trace by trace. The new address is applied at $t = 0$ and held. The select rises only after the setup has done its work. And the output behaves exactly as the 8-row cell census promised. While $S = 0$, the output gate is closed and the data line reads 0 — the flat stretch in the trace. From the moment the select rises, the gate passes $Q$, and the addressed word is valid on the output for the rest of the cycle. Then comes the quiet miracle of the static cell: nothing happened to the bit. The read revealed the stored word the way light reveals a printed page. The ink is still on the paper afterward. The latch keeps its bit through any number of read cycles. That is precisely what **non-destructive** means. And it is why the 4×3 walk could visit its four words in an arbitrary order without wearing any of them out.' },

  { kind: 'para', text: 'The write cycle changes the gate and reverses the consequence. Again the address is set up and the select rises, but now the write gate is the one that opens, and the input word is driven into the selected cells. The input word must have been stable on the bit lines through the whole setup — exactly as the data-in trace shows. The census row says it plainly: $S = 1$ writes $I$ into the latch. The consequence is the opposite of the read. The write is destructive. The old word is not saved, not parked, not copied anywhere. The pulse simply overwrites it, and what was stored there before is gone for good. A machine that still needs the old value must read first and write second. Or it must park the old word in a spare register — the parallel-load move of 7.1 — before overwriting it.' },

  { kind: 'figure', caption: 'The 50 ns memory cycle drawn twice — 20 ns of address setup while the decoder settles onto one select line, then the 30 ns pulse. Read cycle: the output gate is closed (0) until the select rises. Then the addressed word is valid, and the cell band never moves — a non-destructive read. Write cycle: the data-in word must be stable through setup and pulse, and the old word dies at the pulse edge (the red dot) — a destructive write.', svg: dld73ReadwriteSvg() },

  { kind: 'callout', tone: 'insight', title: 'The static-cell discipline: no refresh at this level', text: 'The cell of this chapter is an SR latch — the 6.1 machine. A latch holds its bit for as long as power is applied. Nothing leaks. Nothing decays. So nothing needs a refresh cycle. That is the **static-cell discipline**, and it lets the logic designer treat memory as a box that keeps its words unattended. In five-year-old words: a chalkboard keeps its drawing all day — nobody has to trace over it — as long as nobody rubs it out. The dynamic cell — one transistor guarding a tiny capacitor — is leaner per bit but leaks its charge. A DRAM system must periodically read and rewrite every row just to keep it alive. That refresh machinery is a system-level concern, not a logic-level one. In this chapter the cell is static, the read is non-destructive, and the 50 ns cycle above is the entire story of keeping a word.' },

  { kind: 'para', text: 'It is worth naming which register does what during these 50 ns, because the cycle is where the interface census earns its keep. The memory address register drives the address lines for the entire cycle. That is what setup means: the address register is not touched until the cycle closes. The memory buffer register plays the opposite role on the two cycles. On a read, the addressed word lands in the buffer when the output gate opens. On a write, the buffer is where the outgoing word waits while the setup runs. The read/write control line decides which gate the pulse will open. Nothing else in the interface moves. One address, one data word, one control bit, one pulse — the smallest complete transaction a machine can make, and the one every later chapter quietly assumes.' },

  { kind: 'heading', text: 'The expansion flagship: 16K×8 from 4K×4' },

  { kind: 'para', text: 'Memories are bought, not wished: a catalog sells 4K×4 chips, and the task asks for a 16K×8 memory — four times the words and twice the width. The gap falls into two independent directions, and learning to see them separately is the entire skill. The word size — the bit direction — is widened by **pairing**. Two chips share one address and one select and sit side by side on the data path. One serves the high data bits D7–D4 and the other the low bits D3–D0, each contributing its 4 bits to every accessed word. The word count — the address direction — is deepened by **banking**. Several groups of chips each hold one slice of the address space, and the high address bits choose which group answers. The two directions compose freely. That is why the same examination problem returns year after year wearing different numbers.' },

  { kind: 'para', text: 'Now the arithmetic, straight down the two directions. Along the word-count direction: $16{,}384$ target words over $4{,}096$ words per chip gives 4 banks. Along the bit direction: 8 target bits over 4 bits per chip gives 2 chips per bank. The chip count is the product, $4 \\times 2 = 8$ chips. The address must then be split, and the census already dictates how. A 16K memory needs $k = 14$ address bits. Each 4K chip consumes 12 of them internally. So $14 - 12 = 2$ bits — the high pair $A_{13}A_{12}$ — are left over. Two leftover bits are exactly what a 2-to-4 decoder wants. Its four outputs become the four chip selects CS0 through CS3, one per bank, while the 12 chip-internal bits $A_{11} \\ldots A_0$ run common to all eight chips. An address whose high pair reads $A_{13}A_{12} = 10$ therefore says: bank 2 answers, and every other bank holds its silence.' },

  { kind: 'formula', name: 'The expansion chip law', latex: '\\text{chips} = \\dfrac{\\text{target words}}{\\text{chip words}} \\times \\dfrac{\\text{target bits}}{\\text{chip bits}}', note: 'The pinned instance: 16K×8 from 4K×4 gives 4 × 2 = 8 chips, under the 14 = 12 + 2 address split.' },

  { kind: 'example', title: 'Illustration 2. The 16K×8 expansion computed on both ledgers',
    steps: [
      'Take the target from the census: a 16K×8 memory means $2^{14} = 16{,}384$ words of 8 bits. So the machine carries 14 address bits.',
      'So count the chips along both directions. Word count: $16{,}384 / 4{,}096 = 4$ banks. Word size: $8 / 4 = 2$ chips per bank. The product: $4 \\times 2 = 8$ chips of 4K×4.',
      'Now split the address: each chip needs 12 bits internally, and $14 - 12 = 2$. So the high pair $A_{13}A_{12}$ drives a 2-to-4 decoder whose outputs are the chip selects CS0–CS3.',
      'Check the demand side of the bit ledger: $16{,}384 \\times 8 = 131{,}072$ bits wanted.',
      'Check the supply side: $8 \\times (4{,}096 \\times 4) = 8 \\times 16{,}384 = 131{,}072$ bits supplied. Hence both ledgers agree to the bit, and the expansion is exact.',
    ],
    answer: 'Eight 4K×4 chips under a 14 = 12 + 2 address split deliver 16,384 × 8 = 131,072 bits — the same total on both ledgers.' },

  { kind: 'table', caption: 'The expansion ledger — the demand and the supply agree',
    head: ['Ledger', 'The arithmetic', 'Bits'],
    rows: [
      ['the demand — the memory wanted', '16,384 × 8', '131,072'],
      ['the supply — the chips used', '8 × (4,096 × 4)', '131,072'],
    ] },

  { kind: 'figure', caption: 'The 16K×8 floorplan: eight 4K×4 chips as four banks of two. The 14-bit address splits as 12 chip-internal bits (the common bus feeding every chip) plus the high pair A13 A12. The 2-to-4 decoder turns that pair into the chip selects CS0–CS3. Each bank pairs its two chips into one 8-bit data path — D7–D4 and D3–D0 — and both bit ledgers total 131,072.', svg: dld73ExpansionSvg() },

  { kind: 'callout', tone: 'exam', title: 'The expansion arithmetic is a repeat mark', text: 'The GATE Digital Logic section returns to memory expansion with fresh numbers and the identical skeleton. The pattern comes in three lines. Chips = (target words ÷ chip words) × (target bits ÷ chip bits). The address split = total address bits − chip-internal bits, with the leftover high bits driving the bank decoder. Then close by checking the bit ledger on both sides — wanted bits must equal supplied bits. Our pinned instance: 8 chips, the split $14 = 12 + 2$, and 131,072 bits on both ledgers. Learn the skeleton once, and every dressing of it falls.' },

  { kind: 'para', text: 'The honest cost of the expansion is not in the chip count — eight is eight — but in the wiring the count hides. The first cost is the extra decoder: the 2-to-4 gate on the high pair, 8 literals by the law of this section, plus four select lines that a one-chip memory would never have needed. The second cost is the common-data-path discipline. The data pins of every bank tie to the same 8-bit path, so at most one bank may drive it at a time. The select itself enforces the discipline, because the $S = 0$ row of the cell census closes the output gate of every unselected chip. In real parts this silence is the work of **tri-state output buffers** — a third output state that is neither 0 nor 1 but mute. Two chips driving one line at once is the classic failure of careless expansion. The third cost is fan-out: one address register now drives twelve address pins on each of eight chips, and the loads add up. None of this changes the arithmetic. All of it changes the carefulness.' },

  { kind: 'para', text: 'What the expansion flagship finally shows is that the memory unit scales without changing its nature. The banked 16K×8 machine still presents the same face the interface census drew at the top of this lesson: an address in the register, a word across the buffer, a read/write control, and a disciplined pulse. Deepen the address, and the register grows a bit. Widen the word, and the data path grows a lane. The transaction itself never changes. That stable shape is why everything downstream — the register-transfer language of 7.4, the caches and hierarchies of computer organization — is free to treat memory as one honest box. Give it an address. Wait the right number of nanoseconds. One word moves.' },
]

// ==================== seat 73 — part-dld73-c.ts ====================

// ---------------------------------------------------------------------------
// Seat 7.3 — part C (sections 6-7 + quiz + exercises): the core memory
// honesty — the 4 × 4 ferrite plane and the coincident-current law — and the
// close of the memory unit: one interface, every later level. CS RUN 30.
// ---------------------------------------------------------------------------

// The 4 × 4 core plane: sixteen ferrite cores (rings) strung on 4 X-lines and
// 4 Y-lines, the sense line — the third wire — threading the plane on the
// diagonal. The driven pair X1 / Y2 carries I/2 each (blue, with current
// arrows); the crossed core alone sees I = I/2 + I/2 and flips (red ring),
// while the six half-selected cores (amber) feel I/2 alone and hold.
export function dld73CorePlaneSvg(): string {
  const ink = '#1e293b', muted = '#64748b', acc = '#2563eb', ac2 = '#7c3aed',
    war = '#d97706', dgr = '#dc2626', grid = '#94a3b8'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const f = (n: number) => (Math.round(n * 10) / 10).toString()
  const txt = (x: number, y: number, s: string, size: number, c: string, anchor = 'start', weight = '400') =>
    `<text x="${f(x)}" y="${f(y)}" ${font} font-size="${size}" font-weight="${weight}" fill="${c}" text-anchor="${anchor}" ${halo}>${s}</text>`
  const line = (x1: number, y1: number, x2: number, y2: number, c: string, w: number, dash?: string) =>
    `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}></line>`
  const ring = (x: number, y: number, r: number, fill: string, fo: number, stroke: string, sw: number) =>
    `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${fill}" fill-opacity="${fo}" stroke="${stroke}" stroke-width="${sw}"></circle>`

  const xs = [180, 280, 380, 480]  // the 4 Y-lines run vertically at these x
  const ys = [140, 200, 260, 320]  // the 4 X-lines run horizontally at these y
  const CX = 1, CY = 2             // the driven pair: X1 (row) and Y2 (column)

  let s = ''
  s += `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 780 416" role="img" aria-label="A four by four magnetic core plane: sixteen ferrite cores drawn as rings, strung on four horizontal X-lines and four vertical Y-lines, with a dashed diagonal sense line threading the plane. The address 0110 selects X1 and Y2; both driven lines carry I over 2 each, shown with current arrows. The crossed core where X1 and Y2 meet sees I equals I over 2 plus I over 2 and flips, drawn with a red ring; the six half-selected cores on the driven lines are amber and never flip; the remaining nine cores are untouched. A legend at the right gives the census: 1 crossed, 6 half-selected, 9 untouched, totalling 16 cores." ${font}>`
  s += txt(390, 34, 'a 4 × 4 core plane — sixteen cores on 4 X-lines + 4 Y-lines', 13, ink, 'middle', '600')
  s += txt(390, 52, 'the address 0110 drives X1 and Y2 — each driven line carries I/2', 10.5, muted, 'middle')
  // ---- the Y-line labels, then the vertical lines ----
  for (let i = 0; i < 4; i++)
    s += txt(xs[i], 98, 'Y' + i, 11, i === CY ? acc : muted, 'middle', i === CY ? '700' : '600')
  for (let i = 0; i < 4; i++)
    s += line(xs[i], 108, xs[i], 344, i === CY ? acc : grid, i === CY ? 2.0 : 1.2)
  // ---- the X-line labels, then the horizontal lines ----
  for (let i = 0; i < 4; i++)
    s += txt(146, ys[i] + 4, 'X' + i, 11, i === CX ? acc : muted, 'end', i === CX ? '700' : '600')
  for (let i = 0; i < 4; i++)
    s += line(156, ys[i], 508, ys[i], i === CX ? acc : grid, i === CX ? 2.0 : 1.2)
  // ---- the sense line: the third wire, dashed, on the diagonal ----
  s += line(150, 336, 512, 124, ac2, 1.4, '5 4')
  s += txt(146, 354, 'sense — the third wire, threading the plane', 10.5, ac2, 'start', '600')
  // ---- the sixteen cores ----
  for (const x of xs) for (const y of ys) {
    if (x === xs[CY] && y === ys[CX]) {
      s += ring(x, y, 8, dgr, 0.18, dgr, 2.4)                       // the crossed core
    } else if (x === xs[CY] || y === ys[CX]) {
      s += ring(x, y, 6.5, war, 0.16, ink, 1.6)                      // half-selected
    } else {
      s += ring(x, y, 6.5, acc, 0.05, muted, 1.2)                    // untouched
    }
  }
  // ---- the current arrows on the driven pair ----
  s += `<polygon points="242,200 232,196.5 232,203.5" fill="${acc}"></polygon>`
  s += txt(232, 190, 'I/2', 10.5, acc, 'middle', '700')
  s += `<polygon points="380,176 376.5,166 383.5,166" fill="${acc}"></polygon>`
  s += txt(367, 168, 'I/2', 10.5, acc, 'end', '700')
  // ---- the crossed-core annotation, inside the plane ----
  s += line(416, 222, 398, 211, dgr, 1.1)
  s += txt(434, 232, 'I = I/2 + I/2', 11.5, dgr, 'middle', '700')
  // ---- the census legend at the right ----
  s += ring(534, 116, 6, dgr, 0.18, dgr, 2.2)
  s += txt(548, 120, 'crossed core — 1 of the 16', 11, ink, 'start', '600')
  s += txt(548, 135, 'sees I = I/2 + I/2 — flips', 11, dgr, 'start', '600')
  s += ring(534, 186, 6, war, 0.16, ink, 1.6)
  s += txt(548, 190, 'half-selected — 6 of the 16', 11, ink, 'start', '600')
  s += txt(548, 205, 'see I/2 alone — never flip', 11, war, 'start', '600')
  s += ring(534, 256, 6, acc, 0.05, muted, 1.2)
  s += txt(548, 260, 'untouched — 9 of the 16', 11, ink, 'start', '600')
  s += txt(548, 275, 'feel no current — hold', 11, muted, 'start', '600')
  // ---- the honesty strip ----
  s += txt(390, 380, 'the three-wire census: X and Y drive the selection — the sense line listens for the flip', 11, ink, 'middle', '600')
  s += txt(390, 400, 'the read is destructive: the flip that answers also erases — so a rewrite cycle follows', 10.5, muted, 'middle')
  return s + '</svg>'
}

// The hierarchy strip: the interface cores taught on the left — MAR in
// (holding 0110), MBR across (holding 101), Read/Write′ commanding — and the
// later levels on the right, every one answering the same three-line
// handshake: registers, cache (the static cell), DRAM (the destructive read
// rewritten each pass — the core's ghost), the backing store of virtual
// memory.
export function dld73HierarchySvg(): string {
  const ink = '#1e293b', muted = '#64748b', acc = '#2563eb', ac2 = '#7c3aed',
    suc = '#059669', war = '#d97706', grid = '#94a3b8'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const f = (n: number) => (Math.round(n * 10) / 10).toString()
  const txt = (x: number, y: number, s: string, size: number, c: string, anchor = 'start', weight = '400') =>
    `<text x="${f(x)}" y="${f(y)}" ${font} font-size="${size}" font-weight="${weight}" fill="${c}" text-anchor="${anchor}" ${halo}>${s}</text>`
  const line = (x1: number, y1: number, x2: number, y2: number, c: string, w: number, dash?: string) =>
    `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}></line>`

  let s = ''
  s += `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 780 452" role="img" aria-label="The memory hierarchy as one interface at every level. On the left, the interface cores taught: the MAR holding the address 0110, the MBR holding the data word 101, and the Read Write-prime control; arrows labelled address, data and control run from these registers to a vertical spine serving every level. On the right, four stacked levels: registers, the 7.1 banks, fastest and fewest; cache, SRAM, the static cell with its non-destructive read; main memory, DRAM, whose destructive read is rewritten each pass; and the backing store of virtual memory, vast and slow. Every level carries the same small chip: address, data, control." ${font}>`
  s += txt(390, 32, 'the memory hierarchy — one interface at every level', 13, ink, 'middle', '600')
  // ---- the left panel: the census of section 1 ----
  s += `<rect x="48" y="64" width="214" height="232" rx="10" fill="${ac2}" fill-opacity="0.06" stroke="${ink}" stroke-width="1.4"></rect>`
  s += txt(155, 86, 'the interface cores taught', 12.5, ink, 'middle', '600')
  s += `<rect x="64" y="100" width="182" height="40" rx="6" fill="${acc}" fill-opacity="0.08" stroke="${ink}" stroke-width="1.3"></rect>`
  s += txt(78, 124, 'MAR', 12, ink, 'start', '600')
  const marBits = ['0', '1', '1', '0']
  for (let i = 0; i < 4; i++) {
    s += `<rect x="${f(118 + i * 17)}" y="109" width="17" height="22" fill="${acc}" fill-opacity="0.10" stroke="${ink}" stroke-width="1"></rect>`
    s += txt(126.5 + i * 17, 124, marBits[i], 11.5, ink, 'middle', '600')
  }
  s += `<rect x="64" y="152" width="182" height="40" rx="6" fill="${acc}" fill-opacity="0.08" stroke="${ink}" stroke-width="1.3"></rect>`
  s += txt(78, 176, 'MBR', 12, ink, 'start', '600')
  const mbrBits = ['1', '0', '1']
  for (let i = 0; i < 3; i++) {
    s += `<rect x="${f(118 + i * 17)}" y="161" width="17" height="22" fill="${acc}" fill-opacity="0.10" stroke="${ink}" stroke-width="1"></rect>`
    s += txt(126.5 + i * 17, 176, mbrBits[i], 11.5, ink, 'middle', '600')
  }
  s += `<rect x="64" y="204" width="182" height="40" rx="6" fill="${acc}" fill-opacity="0.08" stroke="${ink}" stroke-width="1.3"></rect>`
  s += txt(155, 229, 'Read / Write′', 12, ink, 'middle', '600')
  s += txt(155, 268, 'the two-register census of section 1', 10.5, muted, 'middle')
  // ---- the three interface arrows into the spine ----
  s += line(266, 120, 292, 120, acc, 1.6)
  s += `<polygon points="296,120 288,116.5 288,123.5" fill="${acc}"></polygon>`
  s += txt(268, 112, 'address', 9.5, acc, 'middle', '600')
  s += line(266, 172, 292, 172, acc, 1.6)
  s += `<polygon points="296,172 288,168.5 288,175.5" fill="${acc}"></polygon>`
  s += `<polygon points="262,172 270,168.5 270,175.5" fill="${acc}"></polygon>`
  s += txt(268, 164, 'data', 9.5, acc, 'middle', '600')
  s += line(266, 224, 292, 224, acc, 1.6)
  s += `<polygon points="296,224 288,220.5 288,227.5" fill="${acc}"></polygon>`
  s += txt(268, 216, 'control', 9.5, acc, 'middle', '600')
  // ---- the spine serving every level ----
  s += line(300, 82, 300, 358, ink, 1.8)
  s += `<polygon points="300,72 295,82 305,82" fill="${ink}"></polygon>`
  s += `<polygon points="300,368 295,358 305,358" fill="${ink}"></polygon>`
  // ---- the four levels ----
  const bands: { y: number; fill: string; fo: number; title: string; note: string }[] = [
    { y: 56, fill: acc, fo: 0.08, title: 'Registers — the 7.1 banks', note: 'fastest and fewest — the working words' },
    { y: 144, fill: suc, fo: 0.10, title: 'Cache — SRAM', note: 'the static cell — non-destructive read' },
    { y: 232, fill: war, fo: 0.10, title: 'Main memory — DRAM', note: 'destructive read, rewritten each pass' },
    { y: 320, fill: ac2, fo: 0.08, title: 'Backing store — virtual memory', note: 'vast and slow — pages of words (COA)' },
  ]
  for (const b of bands) {
    s += `<rect x="322" y="${f(b.y)}" width="420" height="64" rx="8" fill="${b.fill}" fill-opacity="${b.fo}" stroke="${ink}" stroke-width="1.2"></rect>`
    s += txt(338, b.y + 26, b.title, 12.5, ink, 'start', '600')
    s += txt(338, b.y + 46, b.note, 10.5, muted, 'start')
    s += `<rect x="592" y="${f(b.y + 20)}" width="142" height="24" rx="12" fill="${ink}" fill-opacity="0.05" stroke="${muted}" stroke-width="1.2"></rect>`
    s += txt(663, b.y + 36, 'address · data · control', 10, muted, 'middle')
    const mid = b.y + 32
    s += line(302, mid, 314, mid, ink, 1.6)
    s += `<polygon points="${f(318)},${f(mid)} 310,${f(mid - 3.5)} 310,${f(mid + 3.5)}" fill="${ink}"></polygon>`
  }
  // ---- the honesty strip ----
  s += line(48, 402, 742, 402, grid, 1.0, '2 3')
  s += txt(390, 422, 'every level answers the same census — MAR in, MBR across, Read/Write′ commanding', 11, ink, 'middle', '600')
  s += txt(390, 440, 'the cache is this lesson’s static cell; DRAM’s sense-and-rewrite is the core’s ghost — COA builds the rest', 10.5, muted, 'middle')
  return s + '</svg>'
}

export const blocks73c: Block[] = [
  // ======================================================================
  // SECTION 6 — the core memory honesty (historical seat)
  // ======================================================================
  { kind: 'heading', text: 'The core memory honesty — ferrite doughnuts and the coincident current' },
  { kind: 'para', text: "Every machine before the mid-1960s kept its bits in something you could hold between two fingers: the **magnetic core**. It is a little doughnut of pressed ferrite, threaded by hand with wire. In five-year-old words: each bead on the necklace remembers one thing all by itself — yes or no — and never lets go until you ask it to. Its storage law is honest almost to the point of comedy: one core, one bit. No sharing. No cleverness. A **core plane** is a square of them. The pinned plane is 4 × 4 — sixteen cores strung on 4 X-lines and 4 Y-lines — and a real machine stacked such planes by the thousand to hold its words. When an old programmer says core dump, that is the fossil: the word for the little doughnut became the word for the memory itself. Section 2's semiconductor cell would one day eat this whole technology. First, though, the cores have two laws to teach — selection by coincidence, and the destructive read. Both of them outlive the ferrite." },
  { kind: 'para', text: "The selection problem is the one 5.3's decoder solves with gates — pick one of many — and the cores solve it with physics instead. Giving every core its own select wire would be wiring madness on a sixteen-core plane, and bankruptcy on a 16,384-word machine. So the plane shares its wires. To select a core you drive exactly one X-line and exactly one Y-line. Each carries only half the flip current, $I/2$. Every core on the driven X-line feels $I/2$. Every core on the driven Y-line feels $I/2$. And the ferrite is chosen so that a **half-select** never flips a core — the disturbance stays below threshold. But at the crossing the two halves add. The crossed core alone sees $I = I/2 + I/2$, the full current, and it flips. The trick has a name: **coincident-current selection** — selection by coincidence, not by decoding. And the address law still holds: two bits pick the X-line, two pick the Y-line, four address bits select one core among $2^4 = 16$." },
  { kind: 'callout', tone: 'theorem', title: 'The coincident-current law', text: "Drive one X-line at $I/2$ and one Y-line at $I/2$: only the crossed core sees the sum $I = I/2 + I/2$ and flips. The six other cores on the driven lines see a half-select and hold. In five-year-old words: two roads each send a gentle nudge, and only the house where both nudges meet gets a knock strong enough to change its sign — every other house on either road feels a gentle nudge and keeps its sign. It is 5.3's decoder census transposed into metal: selecting one of sixteen by gates costs the 4-to-16 decoder's 64 gate-input literals, while the plane pays 8 drive lines — two lines per row and column instead of a literal per output. Same $2^k$ law, four address bits, sixteen places — run on magnetism." },
  { kind: 'table', caption: 'The current census of a 4 × 4 plane with X1 and Y2 driven at I/2 each',
    head: ['Cores', 'Current seen', 'Verdict'],
    rows: [
      ['the crossed core — 1 of the 16', '$I = I/2 + I/2$ — the full flip current', 'flips: the selection'],
      ['the half-selected — 6 of the 16 (3 on X1, 3 on Y2)', '$I/2$ alone — below threshold', 'never flips'],
      ['the untouched — 9 of the 16', 'no current at all', 'holds'],
    ] },
  { kind: 'para', text: "The plane therefore carries three kinds of wire — the census the era named the **three-wire plane**. The X drive lines and the Y drive lines do the selecting. The **sense line** is a third wire threaded through the cores to listen. Writing is the coincidence law, aimed. To write a 1 into the crossed core, drive its X-line and Y-line in the one direction, and the core settles magnetised that way. To write a 0, drive both currents the other way round. The six half-selected cores grumble — they wriggle partway and fall back. But the threshold census holds, and every one of them keeps its bit. Address in, currents out, one core of sixteen changed: that is already the RAM handshake of section 1, wearing copper." },
  { kind: 'para', text: "Reading is where the core is honest about its price. You cannot ask a core what it holds without changing it. The read drives the crossing so that the addressed core is pushed to the 0 state. If it held a 1, the flip's changing flux induces a voltage pulse on the sense line — the bit's one word of testimony. If it already held 0, the core barely moves and the sense line stays quiet. Either way the core now reads 0. The act of asking erases the answer — that is the **destructive read**. So every core read is two operations. First interrogate. Then a **rewrite cycle**: drive the plane again to put the sensed bit back before the next address is served. Contrast section 4's semiconductor read cycle, where the latch keeps its bit straight through the read and no rewrite is owed. That difference — a read with no tax attached — is one of the honest reasons the newer cell eventually won every design where speed was measured." },
  { kind: 'callout', tone: 'historical', title: 'Why the doughnut was worth stringing — and what it cost', text: "Core planes were threaded by hand, wire by wire, by workers with microscopes and steady hands. The plane's price grew with its wire count and its labour — never with any factory's learning curve. The physics, though, was superb. Cores held their bits through power cuts, laughed at cosmic glitches, and kept the coincident-current law for two decades of machines. When 5.5's package census finally priced the printed cell below the strung one, the ferrite did not vanish because it was bad memory. It vanished because it was expensive memory. The interface it taught, on the other hand, was priceless — and it never left." },
  { kind: 'para', text: "Why did the whole technology die, if the physics was this elegant? Density and cost — 5.5's package census returns with a verdict. A core was an object: strung, tested, and stacked by hand, one wire at a time. The semiconductor cell of section 2 — one latch plus its select gates, with read and write sharing the one select line — is printed by photolithography, a million at a time, on the same die as its neighbours. Its package-census line reads cheaper per bit with every generation of the factory. Once the printed cell could hold a bit as reliably as the strung doughnut, the economics ended the argument. Same interface. Fewer hands. A cost per bit that falls instead of rising. That is the whole obituary — the cores lost on the ledger, not on the law." },
  { kind: 'para', text: "But the obituary misses the deepest bequest, and it deserves its own honest paragraph. Cores did not merely store bits. They taught the machine how to talk to storage — and the language they taught is the one this lesson has been speaking throughout. The X/Y drive pair is the address, decoded by geometry. The sense line is the data-out path. The direction of the drive currents is the read/write control. The rewrite cycle is the ancestor of every restore-after-read discipline a machine owes its memory. When semiconductor cells replaced the ferrite, nothing about that conversation changed: MAR in, MBR across, read/write commanding — the two-register, one-control census of section 1. Every RAM sold since is a core plane's soul in silicon clothing: same handshake, different doughnut." },
  { kind: 'terms', items: [
    { term: 'Magnetic core', def: 'a doughnut of pressed ferrite storing one bit as its direction of magnetisation. One core, one bit. A 4 × 4 plane is sixteen of them on 4 X-lines and 4 Y-lines.' },
    { term: 'Coincident-current selection', def: 'driving one X-line and one Y-line, each at $I/2$. Only the crossed core sees $I = I/2 + I/2$ and flips — the half-select never does.' },
    { term: 'Half-select', def: 'the $I/2$ disturbance felt by the six cores on the two driven lines but off the crossing. It is below the flip threshold, so each of them holds its bit.' },
    { term: 'Sense line', def: 'the third wire of the plane, threaded through the cores. A core flipping from 1 to 0 induces a voltage pulse on it — the data-out path.' },
    { term: 'Destructive read', def: 'the core read that pushes the addressed core to 0 to make it talk. The bit is erased by the asking, so a rewrite cycle must follow.' },
    { term: 'Rewrite cycle', def: 'the drive pass immediately after a core read. It writes the sensed bit back into the core it was taken from, before the next address is served.' },
  ] },
  { kind: 'example', title: 'Illustration 3. the coincident-current selection on the core plane',
    figures: [{ caption: "The 4 × 4 core plane: sixteen ferrite cores on 4 X-lines and 4 Y-lines, the sense line threading the plane on the diagonal. The driven pair X1 and Y2 carries $I/2$ each, shown with current arrows. The crossed core sees $I = I/2 + I/2$ and flips (red); the six half-selected cores (amber) see $I/2$ alone and hold; the remaining nine are untouched.", svg: dld73CorePlaneSvg() }],
    steps: [
      "Take the plane as pinned: sixteen cores on 4 X-lines and 4 Y-lines, and the address $0110$ loaded into the MAR — section 1's address register, holding where.",
      "So, split the address: the high pair $01$ picks the X-line — $X_1$ — and the low pair $10$ picks the Y-line — $Y_2$. Four address bits, one crossing among $2^4 = 16$ cores: the section-3 word law again, running on magnetism instead of gates.",
      "Now, drive both lines at $I/2$ each. Every core on $X_1$ and every core on $Y_2$ is touched — that is $4 + 4 - 1 = 7$ cores, the crossing shared — and 6 of the 7 are half-selected.",
      "Check the census: the six half-selected cores each see $I/2$ alone — below threshold, they hold. The crossed core at $X_1 \\times Y_2$ sees $I = I/2 + I/2$ — the full current — and flips. The remaining $16 - 7 = 9$ cores see nothing at all.",
      "Hence the selection: exactly one core of the sixteen changed state, and no decoder bought a single gate. Two address bits chose the row, two chose the column, and the physics did the AND.",
    ],
    answer: "Drive $X_1$ and $Y_2$ at $I/2$ each; the crossed core alone sees $I = I/2 + I/2$ and flips — 6 half-selected cores hold, 9 are untouched: one of sixteen selected." },
  // ======================================================================
  // SECTION 7 — the close
  // ======================================================================
  { kind: 'heading', text: 'The close — the machine’s forgettery' },
  { kind: 'para', text: "Every register this chapter has built forgets. One pulse, and the old word is gone unless something loads it again. The memory unit is the machine's answer to that mortality: its forgettery — the organ whose whole job is to refuse forgetting. It holds $2^k$ words against the pulse, at addresses, ready to be asked. Section 1 framed it as a collection of storage registers plus the circuits that move information in and out. The sections since delivered the parts, one by one. The cell with its 8-row census. The array with the $2^k$ law (1K words = 10 address bits, 4K = 12, 16K = 14, 64K = 16). The 50 ns cycle with its 20 ns address setup and 30 ns pulse. The 8-chip expansion with its 14 = 12 + 2 split. And now the cores, which turn out to have known the shape all along. What cores knew was the interface. That is the part that never died." },
  { kind: 'para', text: "And the interface outlives even this chapter, because every later level of the hierarchy speaks it. The cache is this lesson's own static cell, banked small and close — non-destructive read and all. Main memory in a modern machine is DRAM — a capacitor per bit instead of a latch. Its readout is destructive: the sense amplifier drains the capacitor to ask it, then writes the answer back. That is the core's rewrite cycle reborn — the ghost of the doughnut inside every machine sold today. Above them sit the registers of 7.1. Below, virtual memory's page pool on the backing store — Computer Organization and Architecture builds that whole storey. Four levels, four speeds, four prices per bit — and one handshake at every level: address in, data across, control commanding. The hierarchy is not four inventions. It is one interface, wearing four costumes of speed and size." },
  { kind: 'para', text: "The road out of this lesson runs in three directions. Forward inside the chapter, 7.4 gives this hardware its language — register transfer, the notation that says when the MAR loads and when the MBR reads: the machine-language of design, driving exactly these signals. Chapter 9 closes a loop this book opened in 5.4. Memory as logic returns when the FPGA's look-up tables put a tiny memory inside every logic cell — the ROM-as-PLA idea shrunk to a cell. And Computer Organization and Architecture builds the register-transfer machine itself around this unit. For the examination, hold one repeat mark above the rest: expansion arithmetic — chips, address splits, total bits. The two-ledger check ($16{,}384 \\times 8 = 131{,}072 = 8 \\times (4{,}096 \\times 4)$), the split census ($14 = 12 + 2$) and the $2^k$ law return every year. The exercises below rehearse them once more, because what returns every year deserves one more pass before the quiz." },
  // ======================================================================
  // QUIZ — V-DLD73 pinned key [0, 2, 4, 3, 1]
  // ======================================================================
  { kind: 'heading', text: 'Check yourself' },
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'A 4 × 4 core plane has one X-line and one Y-line driven, each at $I/2$. Which cores see the full flip current $I$?',
      options: [
        'Only the one core at the crossing — it sees $I = I/2 + I/2$; the six other cores on the driven lines see a half-select and hold.',
        'All sixteen cores — the current spreads through the ferrite of the whole plane.',
        'All four cores on the driven X-line — the X drive alone decides the flip.',
        'None — the two $I/2$ currents cancel at the crossing.',
        'Whichever cores sit nearest the drivers at the plane’s edge.',
      ],
      answer: 0,
      explain: 'Correct — the coincident-current law. Each driven line carries $I/2$, a half-select that never flips a core on its own. Only where the driven X-line and the driven Y-line cross do the two halves add to $I = I/2 + I/2$, the full flip current — and only that core changes. Option 1 invents spreading: each core is its own magnetic island. The ferrite of one doughnut does not conduct its magnetisation to its neighbours — which is exactly what makes sharing the lines possible. Option 2 forgets the Y-line: an X-line alone delivers $I/2$ to its four cores. Under threshold — all four hold. Option 3 misreads the drive: the two halves are aimed to cooperate at the crossing. That is the point of the law. Currents opposed would deliver nothing to the crossing, flipping no core anywhere. Option 4 adds a geography the physics lacks: the flip depends on how much current threads a core, not on distance from a driver. Edge and centre cores stand equal before the law.',
    },
    {
      q: 'How many 4K × 4 chips does it take to build a 16K × 8 memory, and how is the count computed?',
      options: [
        '4 — one chip per 4K of words; the word size comes free.',
        '2 — two chips side by side supply the 8-bit word.',
        '8 — $(16K/4K) \\times (8/4) = 4 \\times 2$: four rows of chips in the word-count direction, two chips wide in the bit direction.',
        '16 — the 16 of the unit’s own name 16K, taken as the chip count directly.',
        '131,072 — the total bit count is itself the chip count.',
      ],
      answer: 2,
      explain: "Correct — expansion runs in the two independent directions at once: word count and word size. The target holds $16K/4K = 4$ times as many words as one chip, so four chip rows. Its words are $8/4 = 2$ times as wide, so two chips per row. $4 \\times 2 = 8$ chips — and both bit ledgers agree, $16{,}384 \\times 8 = 131{,}072 = 8 \\times (4{,}096 \\times 4)$. Option 0 forgets the bit direction: a 4K × 4 chip serves 4-bit words, and the 8-bit target needs two of them standing together on every address. Option 1 forgets the word-count direction: two chips side by side deliver only 4K words of 8 bits — one quarter of the address space. Option 3 takes the unit's name for the bill: the 16 in 16K counts thousands of words — 16,384 of them — not chips. The chip count comes from the two ratios, not from the label. Option 4 confuses units: 131,072 is the total bits on either ledger — the check you run on the answer, not the answer itself. The chip count is 8.",
    },
    {
      q: 'A core is read by driving its X-line and Y-line so the crossed core is pushed to the 0 state. What must the control do next, and why?',
      options: [
        'Nothing — the sense pulse leaves the core holding the bit it just reported.',
        'Drive the sense line again to confirm the reading.',
        'Reverse both drive currents to undo the flip — reads must be their own inverse.',
        'Leave the plane idle for one cycle so the ferrite cools.',
        'Run a rewrite cycle immediately — the read erased the bit, so the sensed value must be driven back into the core before anything else asks it.',
      ],
      answer: 4,
      explain: 'Correct — the core read is destructive. The only way to ask a core what it holds is to push it to 0 and listen for the sense pulse a stored 1 makes on its way out. Whichever answer the core gives, it now holds 0, so the control owes the plane a rewrite pass that puts the sensed bit back. Option 0 describes the semiconductor static cell of section 4, whose latch keeps its bit straight through the read — the honest advantage that later won the cache. Option 1 mis-wires the sense line: it is a listener, an induced pulse, not a drive path — pulsing it again stores nothing. Option 2 is half right for the wrong reason: reversing both currents is exactly how you write a 1 back. But the rewrite must be driven by the sensed answer, not be a mechanical undo — a core that answered 0 must be left at 0, not flipped to 1. Option 3 invents a thermal law: the delay the rewrite costs is a scheduling debt, not a cooling period. The ferrite does not get warm from being asked.',
    },
    {
      q: 'In the 16K × 8 memory built from 4K × 4 chips, the 14 address bits split how, and what drives the split?',
      options: [
        '7 + 7 — half the bits to rows, half to columns, as in a square array.',
        '8 + 6 — the byte addresses come first, the chip select last.',
        '14 + 0 — every chip decodes the full address internally.',
        '12 chip-internal + 2 row-select: the low 12 pick the word inside each 4K chip, and the high pair drives a 2-to-4 decoder that gates the chip selects.',
        '10 + 4 — the 1K census says 10 bits, and the rest select chips.',
      ],
      answer: 3,
      explain: "Correct — each 4K chip needs $2^{12} = 4{,}096$ word addresses, so the low 12 bits go inside every chip. The whole 16K unit needs $2^{14} = 16{,}384$ words, and the difference, $14 - 12 = 2$, is the row-select pair: the high two bits feed a 2-to-4 decoder — priced at 8 gate-input literals in 5.3's census — whose four outputs gate the chip selects of the four chip rows. Option 0 builds a square nobody ordered: the split is set by the chip's internal census against the unit's, not by symmetry. Option 1 invents byte addressing on a unit whose words are already 8 bits — no extra address bits are owed to bytes. Option 2 ignores capacity arithmetic: a chip that decoded all 14 bits would still hold only 4K words. The extra addresses would point at nothing. Option 4 grabs the wrong census row: 10 bits address 1K words. This chip needs 12, and it is 12 that survives inside the chip.",
    },
    {
      q: 'When semiconductor cells displaced magnetic cores, what survived into every RAM since?',
      options: [
        'Nothing — the RAM interface was redesigned from zero for the new cells.',
        'The interface shape — address in, data out, read/write control between — the MAR/MBR census that cores taught, which cache, DRAM and virtual memory all still speak.',
        'The ferrite itself — early semiconductor memories coated their cells in magnetic material.',
        'The destructive read — semiconductor cells also erase on asking, which is why they replaced cores.',
        'Only the phrase “core dump” — a fossil word with no engineering content behind it.',
      ],
      answer: 1,
      explain: "Correct — the technology died and the language lived. Cores established the handshake: an address that picks one of $2^k$ places, a data path in and out, a control line choosing read from write, and registers (MAR, MBR) holding each side of the exchange. The semiconductor cell simply slotted into the same socket. That is why 7.4's transfer language can drive a memory without asking what is inside it. Option 0 is backwards: the interface was the one thing that did not change — the cell was swapped, not the conversation. Option 2 is folklore: semiconductor cells store latch states or charge, not magnetisation — no ferrite crossed over. Option 3 inverts the history: the static cell's non-destructive read is precisely the tax it stopped paying. A read with no rewrite owed is a faster cycle — a reason it won, not a reason it lost. Option 4 under-claims the fossil: the phrase does survive, but as evidence. The engineering shape it names is still in every machine, which is exactly why the old word still fits.",
    },
  ] },
  // ======================================================================
  // EXERCISES — L1/L2/L3 with worked chains and solution figures
  // ======================================================================
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      {
        q: "A 4 × 4 core plane holds sixteen cores on 4 X-lines and 4 Y-lines. The MAR is loaded with the address $0110$: the high pair $01$ picks the X-line, and the low pair $10$ picks the Y-line. Walk the selection. Which lines are driven? What does every touched core see? And why does exactly one core flip?",
        figures: [{ caption: "The 4 × 4 plane under the address $0110$: the driven pair — $X_1$ across and $Y_2$ down — carries $I/2$ each. The crossed core sees $I = I/2 + I/2$ and flips (red); the six half-selected cores (amber) feel $I/2$ alone and hold; nine are untouched; the sense line threads the plane on the diagonal.", svg: dld73CorePlaneSvg() }],
        solution: [
          "Take the census first: sixteen cores, 4 X-lines, 4 Y-lines — and the address $0110$ splits cleanly, $01 \\to X_1$ and $10 \\to Y_2$.",
          "So, the drivers run exactly one line of each kind at $I/2$. Every core on $X_1$ and every core on $Y_2$ is touched — $4 + 4 - 1 = 7$ cores, the crossing shared.",
          "Now, sort the seven. Six of them — three on $X_1$ off the crossing, three on $Y_2$ off the crossing — each see $I/2$ alone, a half-select. And the half-select never flips a core.",
          "Check the seventh: the crossed core at $X_1 \\times Y_2$ sees the two halves add, $I = I/2 + I/2$ — full current — and it flips. The remaining $16 - 7 = 9$ cores see no current at all.",
          "Hence exactly one core of sixteen changed state, and no decoder bought a gate. Two address bits chose the row, two the column — the $2^4 = 16$ law of section 3, run on magnetism.",
        ],
        answer: "Drive $X_1$ and $Y_2$ at $I/2$ each; six cores are half-selected and hold, nine are untouched, and the crossed core alone sees $I = I/2 + I/2$ and flips — one of sixteen selected.",
      },
      {
        q: "Name the three wires of a core plane and each one's job. Then narrate reading a core that holds a 1. What does the control drive? What does the sense line report? And why must a rewrite cycle follow before the next address?",
        solution: [
          "Take the three-wire census: the X drive lines and the Y drive lines select by coincidence — each carries $I/2$, and only the crossing sees $I$. The sense line is the third wire, threaded through the cores, listening for flux changes.",
          "So, to read the chosen core, the control drives its X-line and Y-line so that the crossed core is pushed toward the 0 state — the interrogation direction.",
          "Now, the testimony: if the core held a 1, the flip sweeps flux through the sense line and induces a voltage pulse — the bit's one word of testimony. If it already held 0, the core barely moves and the sense line stays quiet.",
          "Check the damage: either way the core now holds 0 — the asking erased the answer. Contrast the section-4 static cell, whose latch keeps its bit straight through the read.",
          "Hence the rewrite: the control must immediately drive the plane again to write the sensed bit back. Read plus rewrite is the core's honest cycle price, paid in full before the next address is served.",
        ],
        answer: "X and Y drive the selection, the sense line listens; a stored 1 answers as a sense pulse on its forced way to 0 — and the rewrite cycle restores it.",
      },
    ] },
    { level: 'L2', questions: [
      {
        q: "Section 3's flagship array stored four 3-bit words — $101$, $011$, $110$, $100$ — at addresses 00, 01, 10, 11. Recast it in cores. How many 4 × 4 planes does it need? How many cores in total? And what happens in every plane when address 11 is read?",
        figures: [{ caption: "One plane of the stack — a 4 × 4 core plane holds one bit position of every word, so the 3-bit flagship needs three of them, $3 \\times 16 = 48$ cores in all. Reading address 11 drives the same crossing in every plane, and each plane's sense line reports its one bit of the word.", svg: dld73CorePlaneSvg() }],
        solution: [
          "Take the plane's unit of organisation: one plane stores one bit position of every word. A plane is a bit-slice of the memory, not a word-store.",
          "So, 3-bit words need three planes stacked, each the pinned 4 × 4 plane of sixteen cores: $3 \\times 16 = 48$ cores in all.",
          "Now, read address 11: the high pair $11$ picks the fourth X-line and the low pair $11$ picks the fourth Y-line — the same crossing in every plane, both driven lines carrying $I/2$.",
          "Check the interrogation: each plane's crossed core is pushed to 0. The plane whose core held a 1 reports a sense pulse, and the two whose cores held 0 stay quiet — the word $100$ spells itself one plane at a time, matching the semiconductor flagship's read-back exactly ($11 \\to 100$).",
          "Hence the closing formality: the rewrite pass drives the sensed word back into all three planes, and the stack is ready for the next address. Any order of asking, no loss, exactly as the array promised.",
        ],
        answer: "Three planes, $3 \\times 16 = 48$ cores; address 11 drives the fourth-line crossing in every plane; the read returns $100$ — then the rewrite restores it.",
      },
      {
        q: "Build a 16K × 8 memory from 4K × 4 chips. Count the chips with the two-direction argument. Verify the total bits on both ledgers. Then state the address split — including which decoder the high pair feeds and what that decoder costs.",
        solution: [
          "Take the two directions. Word count: the target holds $16K/4K = 4$ times as many words as one chip, so four chip rows. Word size: the target's words are $8/4 = 2$ times as wide, so two chips per row.",
          "So, the count: $4 \\times 2 = 8$ chips, arranged four rows deep in the address direction and two chips wide in the bit direction.",
          "Now, the two ledgers: the target side, $16{,}384 \\times 8 = 131{,}072$ bits; the parts side, $8 \\times (4{,}096 \\times 4) = 8 \\times 16{,}384 = 131{,}072$ bits. The ledgers agree, as they must.",
          "Check the split: one 4K chip needs $2^{12} = 4{,}096$ word addresses, so 12 bits stay chip-internal. The unit's 16K needs $2^{14} = 16{,}384$, so $14 = 12 + 2$ — the high pair goes to a 2-to-4 decoder, priced at 8 gate-input literals by 5.3's census, whose four outputs gate the chip selects of the four rows.",
          "Hence the honest cost beyond the chips themselves: one extra decoder, and the discipline that both chips of a row answer the same address together — the common data path that stitches the bit direction.",
        ],
        answer: "$4 \\times 2 = 8$ chips; $16{,}384 \\times 8 = 131{,}072 = 8 \\times (4{,}096 \\times 4)$ bits on both ledgers; $14 = 12 + 2$, the high pair driving a 2-to-4 decoder (8 literals) over the four chip-select rows.",
      },
    ] },
    { level: 'L3', questions: [
      {
        q: "The close claims the whole hierarchy is one interface at many speeds. State the census every level speaks. Then place this lesson's two echoes inside it: the static cell's non-destructive read, and the destructive read that needs a rewrite.",
        figures: [{ caption: "The hierarchy strip: on the left the census cores taught — MAR in (holding 0110), MBR across (holding 101), Read/Write′ commanding. On the right the levels — the 7.1 registers, the cache (SRAM, this lesson's static cell), main memory (DRAM, the destructive read rewritten each pass), and the backing store of virtual memory — every level answering the same three-line handshake.", svg: dld73HierarchySvg() }],
        solution: [
          "Take the census of section 1: the memory address register holds where, the memory buffer register holds what, and the read/write control line holds which way. Two registers and one command — the shape cores taught and silicon kept.",
          "So, run it up the ladder: the register bank of 7.1, the cache, main memory, the backing store. Each accepts an address, returns or takes data, and obeys a control line. The handshake never changes, only the speed, the size and the price per bit.",
          "Now, place the echoes: the cache is SRAM — this lesson's own cell, one latch plus its select gate, read non-destructively. Main memory is DRAM — one capacitor per bit, read out by a sense amplifier that must then write the answer back. That is the core's rewrite cycle reborn in silicon.",
          "Check the honesty of the claim: the levels differ in physics — latches, capacitors, magnetised platters — yet no level had to change the conversation to do so. An MAR load is an MAR load, whether it fetches a cache line or a page.",
          "Hence the design dividend: any level can be swapped, deepened or added without touching the language. 7.4's transfer notation drives them all with one grammar, and Computer Organization and Architecture builds the rest of the machine on top.",
        ],
        answer: "The census — MAR (where), MBR (what), Read/Write′ (which way) — is spoken at every level; the cache is the static cell's non-destructive read, DRAM is the destructive read with a sense-and-rewrite: the core's ghost.",
      },
      {
        q: "The examination's repeat mark on this lesson is expansion arithmetic. State the three standing questions and their one-line methods. Run all three on the pinned 16K × 8 flagship. Then take one step beyond: the same 4K × 4 chips building a 64K × 8 unit.",
        solution: [
          "Take the three standing questions. How many chips? Divide the two directions and multiply. How does the address split? Chip-internal bits against row-select bits, read off the $2^k$ census. What does the unit hold? One multiplication, checked on both ledgers.",
          "So, the pinned flagship: chips $= (16K/4K) \\times (8/4) = 4 \\times 2 = 8$; split $14 = 12 + 2$, the low 12 inside every 4K chip and the high pair on the 2-to-4 decoder; bits $= 16{,}384 \\times 8 = 131{,}072 = 8 \\times (4{,}096 \\times 4)$.",
          "Now, the 64K × 8 step: rows $= 64K/4K = 16$, columns still $8/4 = 2$, so $16 \\times 2 = 32$ chips. And the address census grows — 64K words needs 16 address bits against the chip's 12, so the split becomes $16 = 12 + 4$.",
          "Check the new decoder and the new ledger: the high nibble drives a 4-to-16 decoder, which 5.3's literal law prices at 64 gate-input literals. And the bits still agree on both sides — $65{,}536 \\times 8 = 524{,}288 = 32 \\times (4{,}096 \\times 4)$.",
          "Hence the method's worth as a repeat mark: the three questions never change — ratios, census difference, one multiplication. So 16K or 64K is the same drill wearing a bigger $2^k$ row.",
        ],
        answer: "Chips: $8$, split: $14 = 12 + 2$, bits: $131{,}072$; one step out — $32$ chips, $16 = 12 + 4$ with a 4-to-16 decoder (64 literals), and $65{,}536 \\times 8 = 524{,}288$ bits, both ledgers agreeing.",
      },
    ] },
  ] },
]

// ---------------------------------------------------------------------------
// Lesson 7.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson73: Lesson = {
  id: 'dld-memory-unit-logic-level',
  number: '7.3',
  title: 'The Memory Unit at Logic Level',
  concepts: ['operational versus storage registers; the memory unit as banked storage', 'RAM honestly named read-write memory; the ROM distinction', 'the binary cell: the 8-row census on select, input and state', 'the address law 2^k and the decoder literal law 2^k times k', 'the 4x3 RAM flagship: write then read back in any order', 'the expansion flagship: 16Kx8 from 4Kx4 chips (8 chips, 14 = 12 + 2)', 'the coincident-current law of the magnetic-core honesty'],
  objectives: ['say the two-control, two-register interface — MAR, MBR, read, write', 'build the binary-cell census and see the shared-select economy', 'count the address bits and decoder literals for the pinned word counts', 'walk the 4x3 write-then-read witness address by address', 'compute the 16Kx8 expansion on both bit ledgers', 'tell the core plane story — its destructive read and its rewrite cycle'],
  prerequisites: ['dld-rom-pla-logic-as-memory', 'dld-decoders-encoders', 'dld-register-family-shift-registers'],
  sources: ['cs-dld-mano-ch7', 'cs-dld-nptel-seq'],
  blocks: [...blocks73a, ...blocks73b, ...blocks73c],
}

// ==================== seat 74 — part-dld74-a.ts ====================

// ---------------------------------------------------------------------------
// Seat 7.4 — part A (spec sections 1-2 + the bridge to the bus): the wall
// every logic-diagram designer hits and the notation that gets over it; the
// register-transfer statement P: R2 <- R1 read precisely; THE GRAMMAR CENSUS
// (register naming, the five basic symbols, the conditional form, the timing
// law with 7.1's clocked register discipline as semantics); the shared-bus
// multiplexer panel as the bridge into part B. CS RUN 30 swarm. Carries the
// two part-A SVG builders:
//   dld74GrammarSvg — the grammar panel: one register-transfer statement
//     exploded into its five parts (control function, colon, destination,
//     arrow, source) with the two-condition clock semantics on a two-trace
//     strip below (section 1);
//   dld74BusSvg — the bus multiplexer panel: 4 source registers
//     0000/0101/1010/1111, 2 select bits, the shared highway, sel = 10
//     selecting R2 = 1010 as the one driver (the bridge that closes this
//     part).
// Parts b/c import nothing from here; they only CALL these builders.
// Illustration numbering note: this part opens with Illustration 1 (reading
// one register-transfer statement aloud); downstream parts continue from
// Illustration 2.
// ---------------------------------------------------------------------------

export function dld74GrammarSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const warn = '#d97706'
  const grid = '#94a3b8'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 720 408" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="The grammar panel: a register-transfer statement P colon R2 left-arrow R1, written large with each part colour-coded and joined by leader lines to five explanation cards — the violet control function P (a Boolean of state and control lines, arming the transfer only while 1), the colon dividing WHEN from WHAT, the blue destination R2 (the receiver whose whole word is replaced on the firing pulse), the green arrow (a copy, never a move), and the amber source R1 (read out during the pulse, its word survives unchanged). Below, a two-trace timing strip shows the firing law: the clock CP as four step-squared pulses numbered 0 to 3, and the control function P high only across pulse 2; a dashed vertical line marks the rising edge of pulse 2, the only edge where both conditions hold and the transfer fires.">`
  s += `<text x="360" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="${ink}" ${halo}>one register-transfer statement, exploded into its parts</text>`
  // ---- the statement itself, glyph by glyph (spaced apart on purpose) ----
  s += `<text x="252" y="122" text-anchor="middle" font-size="38" font-weight="700" fill="${accent2}" ${halo}>P</text>`
  s += `<text x="288" y="122" text-anchor="middle" font-size="36" font-weight="600" fill="${ink}" ${halo}>:</text>`
  s += `<text x="322" y="122" font-size="36" font-weight="600" fill="${accent}" ${halo}>R<tspan dy="10" font-size="22" font-weight="600">2</tspan></text>`
  s += `<text x="400" y="122" text-anchor="middle" font-size="36" font-weight="600" fill="${success}" ${halo}>←</text>`
  s += `<text x="436" y="122" font-size="36" font-weight="600" fill="${warn}" ${halo}>R<tspan dy="10" font-size="22" font-weight="600">1</tspan></text>`
  // ---- leader lines from each part down to its card (no two cross) ----
  s += `<line x1="252" y1="142" x2="80" y2="176" stroke="${accent2}" stroke-width="1.2"></line>`
  s += `<circle cx="252" cy="142" r="2.5" fill="${accent2}"></circle>`
  s += `<line x1="288" y1="142" x2="220" y2="176" stroke="${muted}" stroke-width="1.2"></line>`
  s += `<circle cx="288" cy="142" r="2.5" fill="${muted}"></circle>`
  s += `<line x1="340" y1="142" x2="360" y2="176" stroke="${accent}" stroke-width="1.2"></line>`
  s += `<circle cx="340" cy="142" r="2.5" fill="${accent}"></circle>`
  s += `<line x1="400" y1="142" x2="500" y2="176" stroke="${success}" stroke-width="1.2"></line>`
  s += `<circle cx="400" cy="142" r="2.5" fill="${success}"></circle>`
  s += `<line x1="454" y1="142" x2="640" y2="176" stroke="${warn}" stroke-width="1.2"></line>`
  s += `<circle cx="454" cy="142" r="2.5" fill="${warn}"></circle>`
  // ---- the five cards (tops at y = 176, all 130 wide) ----
  s += `<rect x="15" y="176" width="130" height="88" rx="8" fill="${accent2}" fill-opacity="0.07" stroke="${accent2}" stroke-width="1.4"></rect>`
  s += `<text x="80" y="196" text-anchor="middle" font-size="12" font-weight="700" fill="${accent2}" ${halo}>control function</text>`
  s += `<text x="80" y="214" text-anchor="middle" font-size="10" fill="${ink}" ${halo}>Boolean of state and</text>`
  s += `<text x="80" y="228" text-anchor="middle" font-size="10" fill="${ink}" ${halo}>control lines — the</text>`
  s += `<text x="80" y="242" text-anchor="middle" font-size="10" fill="${ink}" ${halo}>transfer is armed</text>`
  s += `<text x="80" y="256" text-anchor="middle" font-size="10" fill="${ink}" ${halo}>only while P = 1</text>`
  s += `<rect x="155" y="176" width="130" height="88" rx="8" fill="${ink}" fill-opacity="0.05" stroke="${muted}" stroke-width="1.4"></rect>`
  s += `<text x="220" y="196" text-anchor="middle" font-size="12" font-weight="700" fill="${ink}" ${halo}>the colon</text>`
  s += `<text x="220" y="214" text-anchor="middle" font-size="10" fill="${ink}" ${halo}>divides the WHEN</text>`
  s += `<text x="220" y="228" text-anchor="middle" font-size="10" fill="${ink}" ${halo}>from the WHAT</text>`
  s += `<text x="220" y="242" text-anchor="middle" font-size="10" fill="${ink}" ${halo}>of the statement</text>`
  s += `<rect x="295" y="176" width="130" height="88" rx="8" fill="${accent}" fill-opacity="0.07" stroke="${accent}" stroke-width="1.4"></rect>`
  s += `<text x="360" y="196" text-anchor="middle" font-size="12" font-weight="700" fill="${accent}" ${halo}>destination R2</text>`
  s += `<text x="360" y="214" text-anchor="middle" font-size="10" fill="${ink}" ${halo}>the receiver — its</text>`
  s += `<text x="360" y="228" text-anchor="middle" font-size="10" fill="${ink}" ${halo}>whole word is</text>`
  s += `<text x="360" y="242" text-anchor="middle" font-size="10" fill="${ink}" ${halo}>replaced on the</text>`
  s += `<text x="360" y="256" text-anchor="middle" font-size="10" fill="${ink}" ${halo}>firing pulse</text>`
  s += `<rect x="435" y="176" width="130" height="88" rx="8" fill="${success}" fill-opacity="0.07" stroke="${success}" stroke-width="1.4"></rect>`
  s += `<text x="500" y="196" text-anchor="middle" font-size="12" font-weight="700" fill="${success}" ${halo}>the arrow</text>`
  s += `<text x="500" y="214" text-anchor="middle" font-size="10" fill="${ink}" ${halo}>points at the</text>`
  s += `<text x="500" y="228" text-anchor="middle" font-size="10" fill="${ink}" ${halo}>receiver: the word</text>`
  s += `<text x="500" y="242" text-anchor="middle" font-size="10" fill="${ink}" ${halo}>is copied — never</text>`
  s += `<text x="500" y="256" text-anchor="middle" font-size="10" fill="${ink}" ${halo}>moved</text>`
  s += `<rect x="575" y="176" width="130" height="88" rx="8" fill="${warn}" fill-opacity="0.07" stroke="${warn}" stroke-width="1.4"></rect>`
  s += `<text x="640" y="196" text-anchor="middle" font-size="12" font-weight="700" fill="${warn}" ${halo}>source R1</text>`
  s += `<text x="640" y="214" text-anchor="middle" font-size="10" fill="${ink}" ${halo}>read out during</text>`
  s += `<text x="640" y="228" text-anchor="middle" font-size="10" fill="${ink}" ${halo}>the pulse — its</text>`
  s += `<text x="640" y="242" text-anchor="middle" font-size="10" fill="${ink}" ${halo}>word survives</text>`
  s += `<text x="640" y="256" text-anchor="middle" font-size="10" fill="${ink}" ${halo}>unchanged</text>`
  // ---- the timing strip: CP pulses 0..3, P high only across pulse 2 ----
  s += `<text x="360" y="288" text-anchor="middle" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>the timing law — both conditions must hold at the same moment</text>`
  s += `<text x="118" y="313" text-anchor="end" font-size="11.5" font-weight="600" fill="${ink}" ${halo}>CP</text>`
  s += `<path d="M128,318 H160 V300 H204 V318 H280 V300 H324 V318 H400 V300 H444 V318 H520 V300 H564 V318 H648" fill="none" stroke="${ink}" stroke-width="1.8"></path>`
  s += `<text x="182" y="334" text-anchor="middle" font-size="10" fill="${muted}" ${halo}>0</text>`
  s += `<text x="302" y="334" text-anchor="middle" font-size="10" fill="${muted}" ${halo}>1</text>`
  s += `<text x="422" y="334" text-anchor="middle" font-size="10" fill="${muted}" ${halo}>2</text>`
  s += `<text x="542" y="334" text-anchor="middle" font-size="10" fill="${muted}" ${halo}>3</text>`
  s += `<text x="118" y="362" text-anchor="end" font-size="11.5" font-weight="600" fill="${accent2}" ${halo}>P</text>`
  s += `<path d="M128,368 H352 V348 H472 V368 H648" fill="none" stroke="${accent2}" stroke-width="1.8"></path>`
  s += `<line x1="400" y1="296" x2="400" y2="374" stroke="${accent}" stroke-width="1.2" stroke-dasharray="4 3"></line>`
  s += `<circle cx="400" cy="300" r="3.5" fill="${accent}"></circle>`
  s += `<circle cx="400" cy="348" r="3.5" fill="${accent}"></circle>`
  s += `<text x="360" y="394" text-anchor="middle" font-size="11" fill="${ink}" ${halo}>pulse 2 is the only pulse where P = 1 — R2 ← R1 fires at that edge and at no other</text>`
  s += `</svg>`
  return s
}

export function dld74BusSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const grid = '#94a3b8'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 720 430" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="The bus multiplexer panel: four source registers wired into one word-wide 4-to-1 multiplexer — R0 holding 0000, R1 holding 0101, R2 holding 1010, R3 holding 1111. Two violet select lines are set to s1 = 1 and s0 = 0, the code 10, which names R2 (highlighted, holding 1010) as the single driver. The green shared bus band carries the selected word 1010 to any listening register on the right. A small census table lists the four select codes 00, 01, 10, 11 with the word each steers onto the bus, the row for code 10 highlighted.">`
  s += `<text x="360" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="${ink}" ${halo}>the shared bus — one highway, one source at a time</text>`
  // ---- the select census table (top right) ----
  s += `<text x="580" y="44" text-anchor="middle" font-size="10.5" font-weight="600" fill="${muted}" ${halo}>the select census — 2 bits name 1 of 4</text>`
  s += `<text x="476" y="58" font-size="11" font-weight="600" fill="${muted}" ${halo}>s1 s0</text>`
  s += `<text x="548" y="58" font-size="11" font-weight="600" fill="${muted}" ${halo}>source</text>`
  s += `<text x="606" y="58" font-size="11" font-weight="600" fill="${muted}" ${halo}>word on the bus</text>`
  s += `<line x1="462" y1="64" x2="706" y2="64" stroke="${grid}" stroke-width="1"></line>`
  s += `<rect x="468" y="114" width="236" height="19" fill="${accent}" fill-opacity="0.10"></rect>`
  s += `<text x="476" y="80" font-size="11.5" fill="${ink}" ${halo}>00</text>`
  s += `<text x="548" y="80" font-size="11.5" fill="${ink}" ${halo}>R0</text>`
  s += `<text x="606" y="80" font-size="11.5" fill="${ink}" ${halo}>0000</text>`
  s += `<text x="476" y="104" font-size="11.5" fill="${ink}" ${halo}>01</text>`
  s += `<text x="548" y="104" font-size="11.5" fill="${ink}" ${halo}>R1</text>`
  s += `<text x="606" y="104" font-size="11.5" fill="${ink}" ${halo}>0101</text>`
  s += `<text x="476" y="128" font-size="11.5" font-weight="700" fill="${accent}" ${halo}>10</text>`
  s += `<text x="548" y="128" font-size="11.5" font-weight="700" fill="${accent}" ${halo}>R2</text>`
  s += `<text x="606" y="128" font-size="11.5" font-weight="700" fill="${accent}" ${halo}>1010</text>`
  s += `<text x="476" y="152" font-size="11.5" fill="${ink}" ${halo}>11</text>`
  s += `<text x="548" y="152" font-size="11.5" fill="${ink}" ${halo}>R3</text>`
  s += `<text x="606" y="152" font-size="11.5" fill="${ink}" ${halo}>1111</text>`
  // ---- the four source registers (left) ----
  const regs = [
    { name: 'R0', top: 62, bits: ['0', '0', '0', '0'], sel: false },
    { name: 'R1', top: 132, bits: ['0', '1', '0', '1'], sel: false },
    { name: 'R2', top: 202, bits: ['1', '0', '1', '0'], sel: true },
    { name: 'R3', top: 272, bits: ['1', '1', '1', '1'], sel: false },
  ]
  for (const r of regs) {
    const c = r.sel ? accent : accent2
    const op = r.sel ? 0.10 : 0.05
    const sw = r.sel ? 2.0 : 1.4
    s += `<rect x="40" y="${r.top}" width="112" height="44" rx="6" fill="${c}" fill-opacity="${op}" stroke="${r.sel ? accent : grid}" stroke-width="${sw}"></rect>`
    for (let i = 0; i < 4; i++) {
      const cx = 48 + i * 22
      s += `<rect x="${cx}" y="${r.top + 9}" width="22" height="26" fill="none" stroke="${r.sel ? accent : grid}" stroke-width="${r.sel ? 1 : 0.8}"></rect>`
      s += `<text x="${cx + 11}" y="${r.top + 27}" text-anchor="middle" font-size="12" font-weight="${r.sel ? 700 : 600}" fill="${r.sel ? accent : ink}" ${halo}>${r.bits[i]}</text>`
    }
    s += `<text x="40" y="${r.top - 6}" font-size="12" font-weight="${r.sel ? 700 : 600}" fill="${r.sel ? accent : ink}" ${halo}>${r.name}</text>`
  }
  s += `<text x="96" y="345" text-anchor="middle" font-size="10.5" fill="${muted}" ${halo}>four source registers</text>`
  // ---- the word-wide multiplexer ----
  s += `<rect x="214" y="52" width="118" height="282" rx="10" fill="${accent}" fill-opacity="0.06" stroke="${accent}" stroke-width="1.6"></rect>`
  s += `<text x="273" y="178" text-anchor="middle" font-size="13" font-weight="600" fill="${accent}" ${halo}>4-to-1</text>`
  s += `<text x="273" y="196" text-anchor="middle" font-size="13" font-weight="600" fill="${accent}" ${halo}>mux</text>`
  s += `<text x="273" y="214" text-anchor="middle" font-size="10" fill="${muted}" ${halo}>(word-wide)</text>`
  // input wires: register 2 is the selected driver (accent), the rest muted
  s += `<line x1="152" y1="84" x2="214" y2="84" stroke="${grid}" stroke-width="1.4"></line>`
  s += `<polygon points="214,84 206,80.5 206,87.5" fill="${grid}"></polygon>`
  s += `<line x1="152" y1="154" x2="214" y2="154" stroke="${grid}" stroke-width="1.4"></line>`
  s += `<polygon points="214,154 206,150.5 206,157.5" fill="${grid}"></polygon>`
  s += `<line x1="152" y1="224" x2="214" y2="224" stroke="${accent}" stroke-width="2"></line>`
  s += `<polygon points="214,224 206,220.5 206,227.5" fill="${accent}"></polygon>`
  s += `<line x1="152" y1="294" x2="214" y2="294" stroke="${grid}" stroke-width="1.4"></line>`
  s += `<polygon points="214,294 206,290.5 206,297.5" fill="${grid}"></polygon>`
  // output wire into the bus band
  s += `<line x1="332" y1="193" x2="360" y2="193" stroke="${accent}" stroke-width="2.2"></line>`
  s += `<polygon points="369,193 361,189.5 361,196.5" fill="${accent}"></polygon>`
  // ---- the bus: a shared highway of word width ----
  s += `<text x="508" y="170" text-anchor="middle" font-size="11" font-weight="600" fill="${success}" ${halo}>the shared bus — one wire per bit (4 wires)</text>`
  s += `<rect x="368" y="186" width="280" height="14" rx="7" fill="${success}" fill-opacity="0.16" stroke="${success}" stroke-width="1.6"></rect>`
  s += `<text x="508" y="197" text-anchor="middle" font-size="13" font-weight="700" fill="${ink}" ${halo}>1010</text>`
  s += `<line x1="648" y1="193" x2="678" y2="193" stroke="${success}" stroke-width="2"></line>`
  s += `<polygon points="687,193 679,189 679,197" fill="${success}"></polygon>`
  s += `<text x="688" y="216" text-anchor="end" font-size="10.5" fill="${muted}" ${halo}>to any listening register</text>`
  // ---- the two select bits (violet, the control colour) ----
  s += `<line x1="244" y1="334" x2="244" y2="354" stroke="${accent2}" stroke-width="1.8"></line>`
  s += `<text x="244" y="372" text-anchor="middle" font-size="11" font-weight="700" fill="${accent2}" ${halo}>s1 = 1</text>`
  s += `<line x1="304" y1="334" x2="304" y2="354" stroke="${accent2}" stroke-width="1.8"></line>`
  s += `<text x="304" y="372" text-anchor="middle" font-size="11" fill="${accent2}" ${halo}>s0 = 0</text>`
  s += `<text x="360" y="398" text-anchor="middle" font-size="11" fill="${ink}" ${halo}>select code s1 s0 = 10 — the multiplexer names R2 as the one driver, and the bus carries 1010</text>`
  s += `</svg>`
  return s
}

export const blocks74a: Block[] = [
  { kind: 'heading', text: '7.4 Register-Transfer: the Machine Language of Design' },
  { kind: 'para', text: "Have you ever followed a recipe? It is a short list of steps: mix the flour, add one egg, stir. Nobody hands you a photograph of the whole kitchen and says 'find the spoon yourself'. A good recipe says what happens, in tiny lines anyone can check. Machines deserve recipes too. So far, this chapter has described every machine as a pair: a logic diagram that shows the gates, and a paragraph that walks the behaviour. The pair served us well. It carried the parallel-load register of 7.1, the counters of 7.2 and the memory array of 7.3. For machines that size — a dozen gates wrapped around a handful of flip-flops — you can put a finger on a wire and follow a bit from its source to its landing. But past a few dozen gates the drawing stops communicating. There is too much to trace, and eyes are not enough. This lesson begins by admitting that limit, because the limit is the reason for everything that follows. What replaces the drawing is not a better picture. It is a written notation — the machine's own recipe book. It is small enough to learn in one sitting. It is precise enough to check like arithmetic. It says what a machine does to its registers, and leaves the gates quietly in the background. It is called the **register-transfer language**, and the claim of this lesson is that its nickname is earned: the machine language of design." },
  { kind: 'heading', text: 'The wall: when the drawing stops talking' },
  { kind: 'para', text: "Watch the wall come closer, like a map that grows and grows. A map of one street is easy. A map of one town is fine. A map of every pipe and wire under a whole city? Nobody can read that at a glance. Section 6.2's analysis examples wired a few flip-flops with a gate or two apiece, and the state diagram was still the honest summary of the machine. Lesson 7.1's universal register wrapped four flip-flops in a mode-select network with a 64-row behaviour census. 7.2's BCD counter stacked four D flip-flops behind a fence of AND–OR gating and then had to audit six unused states. 7.3's array drawing needed a legend just to explain word lines, bit lines and cell taps. Each step added ink. And something less visible grew at the same rate: the fraction of a drawing you can verify by eye. Section 2.4's gate census made the original point — beyond a few dozen gates, a diagram stops being an explanation and becomes a test of patience. You can no longer see which wire feeds which gate without tracing. You certainly cannot see at a glance what the machine does. A processor's datapath contains thousands of gates, and no drawing of it communicates. At that scale every logic diagram is documentation, not description — accurate, checkable, and unread." },
  { kind: 'para', text: "So say exactly what breaks, because the diagnosis decides the cure. A logic diagram is a structural record — it says what connects to what — and structure is precisely what we stop needing at scale. What we need at every scale is the behaviour: which register's word lands in which other register, on what condition, at which pulse. Here is a quiet secret about how you already checked this chapter's machines. You did not re-derive the gating. You said things like *after this pulse the register holds 1011* or *state 0111 falls to 1000 on the next count*. You were already thinking in register transfers — in prose, one small sentence at a time. And from 1.6's storage-register forecast to 7.3's MAR and MBR, the whole book has described its registers exactly that way. The wall, then, is not that machines grow too big to understand. It is that our descriptions were aimed at the wrong level. The cure is a language that lives entirely at the register level. Think of explaining a board game to a friend. You do not photograph the box. You state the rules. A machine language is a small, fixed instruction set that hardware executes verbatim — no interpretation, no ambiguity, no room for style. The register-transfer language offers the same deal one level up: a small fixed notation that clocked hardware executes verbatim, pulse by pulse. What can be written precisely can be checked precisely. And what can be checked can be handed on — to a colleague, to a synthesizer, to the HDL tools of chapter 9." },
  { kind: 'para', text: "Now meet the smallest sentence of the language. It is called a **statement** — one line that says WHEN something happens and WHAT happens. It has exactly two parts, joined by one colon. Left of the colon sits a **control function**: the WHEN. Right of the colon sits a **microoperation**: the WHAT. Here is the one this lesson will wear out, with nothing added and nothing hidden:" },
  { kind: 'equation', latex: 'P:\\ R_2 \\leftarrow R_1', note: "One statement, in full: a control function, a colon, a microoperation. The arrow points at the register that receives. The whole word to its right is what gets copied." },
  { kind: 'para', text: "Read that line with a jeweller's care, because every clause of the reading is load-bearing. WHEN the control function $P$ evaluates to 1 AND a clock pulse arrives, the content of $R_1$ is copied into $R_2$. And $R_1$ is unchanged. Two conditions; two consequences. Try the ifs and see. If $P$ is 0 when the pulse lands, nothing happens: $R_2$ keeps its old word, however long $P$ stays 0 afterwards. If $P$ is 1 between pulses, still nothing happens. Why? A control function is a level, and levels alone never transfer anything. Only the pulse edge commits new bits into flip-flops — exactly as 6.1's edge-triggered promise has held since the first flip-flop of chapter 6. And the transfer is a copy, not a move. The arrow points at the receiver. The whole word on the right is read out. The source keeps every bit it had — like photocopying a page: the copy is yours, the original never leaves the desk. One line, read correctly, is already a complete functional description of one act of hardware. The rest of the lesson builds vocabulary around it — first the grammar, then the transfers, then the arithmetic, logic and shift verbs that make the language worth learning." },
  { kind: 'callout', tone: 'definition', title: 'The register-transfer statement', text: "One line, two parts, one colon: control function, then microoperation — $P:\\ R_2 \\leftarrow R_1$. The control function is the WHEN (a Boolean; the operation is armed while it is 1); the colon divides WHEN from WHAT; the microoperation is the WHAT (the arrow points at the register that receives). The full meaning carries two clauses: at a clock pulse with $P = 1$, the whole word of $R_1$ is copied into $R_2$, and $R_1$ keeps its word. No pulse, or $P = 0$ at the pulse: no transfer. In five-year-old words: read the colon as 'when' and the arrow as 'gets a copy of'. When the switch is on AND the bell rings, the copy hops across. The old word stays where it was. No switch, or no bell: nothing hops." },
  { kind: 'figure', caption: "The grammar panel. One register-transfer statement, $P:\\ R_2 \\leftarrow R_1$, pulled apart into its five parts: the violet control function $P$ (the WHEN — it must be 1 for anything to happen), the colon dividing WHEN from WHAT, the blue destination $R_2$ (the receiver — its whole word is replaced), the green arrow (a copy, never a move), and the amber source $R_1$ (read out; its word survives). Below, the timing law on a two-trace strip: four clock pulses numbered 0–3, and the control $P$ high only across pulse 2 — the transfer fires at that one edge (dotted) and at no other.", svg: dld74GrammarSvg() },
  { kind: 'example', title: 'Illustration 1. Saying one register-transfer statement out loud', steps: [
    "Take the statement $P:\\ R_2 \\leftarrow R_1$ with real words standing in the registers: $R_1$ holds 0101 (that is, 5) and $R_2$ holds 0000. Nothing has happened yet — a statement is a standing order, not an event. It waits for its two conditions, like a door that needs two keys at once.",
    "Now let pulses 0 and 1 arrive while $P = 0$. Check the registers after each edge: $R_2$ still holds 0000. With the control function low the statement is asleep — however many pulses land, none of them is a firing pulse while $P = 0$.",
    "So, raise $P$ to 1 and let pulse 2 arrive: now both conditions hold at the same moment, and the transfer fires. On that edge the four flip-flops of $R_2$ take the bits of $R_1$ — exactly the load path 7.1 wired, with the control function playing the load signal in the per-bit law $d = L \\cdot I + L' \\cdot Q$.",
    "Check both registers after pulse 2: $R_2$ holds 0101, and $R_1$ still holds 0101. The source gave a copy and kept its word — like a photocopy: the original stays on the desk. If you predicted $R_1$ would empty to 0000, you read the arrow as a move; read it again as a copy.",
    "Hence the statement said aloud, in full: 'when $P$ is 1 at a clock pulse, $R_2$ receives the word of $R_1$, and $R_1$ keeps it.' The GATE examination asks precisely this prediction — a statement, some register words, one pulse. And the answer is always one careful reading away.",
  ], answer: "At pulse 2 — the first pulse with $P = 1$ — $R_2$ takes 0101; $R_1$ still holds 0101; pulses 0 and 1 changed nothing." },
  { kind: 'heading', text: 'The grammar census' },
  { kind: 'para', text: "Every language is a word list plus joining rules, and the register-transfer language is small enough to census both in one section: names first, then joiners, then the one law that gives it all meaning. Names first. A register is named by a single capital letter — $A$, $B$, $R$ — or by a short name when the job deserves one, as 7.3's MAR (memory address register) already practised. The naming law's point is simple: a register is ONE object at this level — a word-sized container whose bits move together or not at all. Think of an egg carton: you carry the whole carton, and every cup comes along. When individual bits must be named they take subscripts: a 4-bit register $A$ has bits $A_3 A_2 A_1 A_0$, written most significant bit first — the same labelling 7.1's shift register used for its stages — and the same register may be written parenthetically as $A(0\\text{–}3)$. Parentheses also slice: $A(0)$ names the low bit alone, $A(1\\text{–}3)$ the upper three bits. One confusion flags itself in every examination hall: a subscript on a numbered FAMILY names a register, not a bit. So $R_1$ and $R_2$ are two different registers, while $A_1$ is one bit of $A$. That numbered family is this lesson's working cast: $R_1$ and $R_2$ carry our words through every example that follows." },
  { kind: 'para', text: "The joiners are five small symbols, each with exactly one job, and together they build every sentence the language can say — five bricks that snap sentences together. The transfer arrow $\\leftarrow$ is the verb: it points at the receiver and makes the sentence a copy rather than a move. Everything on the right is read out, and the register named on the left is the only one whose word changes. The colon divides WHEN from WHAT; nothing may stand to its left but a control function. The comma binds microoperations under one control function, and the reading is simultaneous: all of them read the OLD words and all of them land on the same pulse — so the pair $T_1:\\ R_2 \\leftarrow R_1,\\ R_1 \\leftarrow R_2$ is a true swap — each register receiving the other's old word. In any programming language you have used, that swap costs a temporary register. Here it costs nothing: both registers read first, like two friends showing their marbles before they trade. Parentheses name parts of a register. Brackets reach one container further and name a word of memory through an address — $M[SP]$ is the memory word whose address sits in the stack pointer, the convention stack operations live on. Table 1 gathers the census. Learn it as five flashcards, because names plus these five joiners is the entire grammar." },
  { kind: 'table', caption: 'The basic-symbol census: five characters, five jobs — every register-transfer sentence is names joined by these.',
    head: ['Symbol', 'Name', 'One job', 'In a sentence'],
    rows: [
      ['←', 'the transfer arrow', 'copy what is on the right into the receiver the arrow names', '$R_2 \\leftarrow R_1$'],
      [':', 'the control colon', 'divide the WHEN (left) from the WHAT (right)', '$P:\\ R_2 \\leftarrow R_1$'],
      [',', 'the comma', 'join microoperations that fire together, all reading the old words', '$T_1:\\ R_2 \\leftarrow R_1,\\ R_1 \\leftarrow R_2$'],
      ['( )', 'parentheses', 'name a bit or a slice of one register', '$A(0)$ and $A(1\\text{–}3)$'],
      ['[ ]', 'brackets', 'name a memory or stack word through the address inside', '$M[SP]$'],
    ] },
  { kind: 'para', text: "One alternative word order for the WHEN is worth meeting in the wild: the conditional form. Instead of putting the control function before the colon, wrap it in an if–then: If ($T_1$) then ($R_2 \\leftarrow R_1$) says exactly what $T_1:\\ R_2 \\leftarrow R_1$ says — no more, and no less. Translating between the two forms is a favourite examination warm-up, because the translation is always mechanical. When does the conditional form earn its keep? When the WHEN is a compound sentence about the machine's situation. And control functions are allowed to be as rich as any Boolean the combinational chapters ever built. A bare timing signal $T_1$. A timing signal ANDed with a status bit, $T_1 \\cdot C$, where $C$ might be a carry flag saved by an earlier pulse. And the condition $\\text{Count} \\cdot Q_3 Q_2 Q_1 Q_0$ — 7.2's RCO, firing only at its counter's last state 1111 — is a control function observed in the wild. Notice what the colon really is: the border between two kinds of thinking. Left of it lives combinational logic — the WHEN, all of chapter 4's craft. Right of it lives the sequential act — the WHAT, chapter 6's flip-flops doing one word-sized thing on command. A designer who can write both halves holds the whole machine in one line." },
  { kind: 'para', text: "Last comes the law that turns the grammar from notation into semantics: the timing law. A microoperation fires only when its control function is 1 at a clock pulse. Never between pulses. Never on a level alone. Nothing new is being decreed; the law is 7.1's clocked register discipline, restated as the meaning of a sentence. Recall what 7.1 actually built. Every register is a bank of D flip-flops whose D inputs are computed combinationally from whatever the machine offers: inputs, the words of other registers, its own present word. A gating network decides, per pulse, whether the offered word or the held word wins — per bit, $d = L \\cdot I + L' \\cdot Q$. In that law the load signal $L$ is a control function at component level. In a register-transfer statement the control function is $L$ promoted to the machine's vocabulary. Here is a picture to hold onto. While $P = 1$ the source's bits stand at the destination's D inputs — an oscilloscope would show them, live and changing. And nothing happens. Wires are loud; registers are silent. At the pulse edge the flip-flops commit, and the word lands — like a camera: the scene can pose all day, but the picture is taken only when the shutter clicks. Every statement in this book is therefore a claim about clock edges. 6.1's edge triggering is the physics underneath the grammar. And chapter 8 will measure exactly how much the clock is doing, when it studies circuits that dare to remove it." },
  { kind: 'formula', name: 'The timing law of register transfer', latex: '\\text{the operation fires} \\iff (P = 1) \\wedge (\\text{a clock pulse arrives})', note: "Levels arm; pulses commit. No control function? No transfer. No clock pulse? No transfer either. The clocked register discipline of 7.1 is the meaning underneath." },
  { kind: 'callout', tone: 'warn', title: 'Three ways to misread a statement', text: "(1) Reading $\\leftarrow$ as a move: it is a copy — after $R_2 \\leftarrow R_1$, the register $R_1$ holds exactly what it held before. (2) Reading the control function as sufficient: $P = 1$ by itself transfers nothing. The operation waits for the pulse edge, and until then the source's bits merely stand at the destination's inputs. (3) Assuming half a word can move: a plain statement transfers the WHOLE word, all bits on one edge. A slice transfer must be written with parentheses, as $A(0)$ and $A(1\\text{–}3)$ name slices. Each misreading fails the same way — it adds a clause the notation never said." },
  { kind: 'terms', items: [
    { term: 'Register-transfer language', def: "the machine's recipe language: it describes a digital machine as conditional register operations — one statement per line, each a control function, a colon and a microoperation — precise enough to check pulse by pulse and to hand to a synthesizer." },
    { term: 'Microoperation', def: "one tiny operation on the words of one or more registers — a transfer, an arithmetic step, a bit-wise logic step or a shift — finished within one clock pulse." },
    { term: 'Control function', def: "the Boolean that commands a microoperation: the operation fires only at a clock pulse where the control function is 1. Levels arm; pulses commit." },
    { term: 'Bus', def: "a shared set of word-width wires within reach of every register: one chosen source drives it per pulse, and any register may listen — the highway that replaces register-to-register wiring." },
  ] },
  { kind: 'heading', text: 'First sight of the shared bus' },
  { kind: 'para', text: "Grammar settled. Now, what is the first sentence every real machine wants to say? The interregister transfer — copy a word from one working register to another. And it immediately raises a question the notation deliberately does not answer: along which wires does the word physically travel? The naive plan runs a private path from every register to every register it might feed. Count it for four working registers, each needing to reach the other three: $4 \\times 3 = 12$ directed paths, four wires wide apiece — 48 wires for four registers. And the count grows with the square of the register count. Ouch. The engineered answer is the one every city already uses: build a highway. A **bus** is a small shared set of wires — exactly word-width, four wires for 4-bit words — running within reach of every register. A chosen register drives its word onto the highway, and any register can listen and capture what passes. One iron rule keeps the highway honest: only ONE source may drive the bus at a time. Why so strict? If two words drove the same wire at once, they would collide and the bus would carry nonsense — a wired OR at best, garbage at worst. So the highway needs a traffic officer, and the combinational toolkit has one ready." },
  { kind: 'para', text: "The officer is the multiplexer — the part that steers one of many inputs onto one output. It is the mirror image of 5.3's decoder, which lit one of many lines from one input. The census is worth stating once, exactly, because it sizes every bus in this book: with $k$ select bits a multiplexer can name one of $2^k$ sources. Our witness panel uses the smallest honest size, $k = 2$ — two select bits, four source registers. The four registers hold the words 0000, 0101, 1010 and 1111, in select order 00, 01, 10 and 11. Set the select lines to $s_1 s_0 = 10$ and the register named by that code — $R_2$, holding 1010 — is the one driver. The bus carries 1010, and the engine has verified the witness end to end. Nothing else changes hands. The other three words sit in their registers, unharmed and unheard, until some later pulse names their code. And here is the quiet miracle: however many registers hang on it, the bus itself is still four wires — the flat cost that makes the highway worth building. The full interregister-transfer census — the tri-state alternative, the wire-count ledger, the honest comparison of the two — belongs to the next section. The panel below is the machine you will be asked to reason about." },
  { kind: 'figure', caption: "The bus multiplexer panel. Four source registers — $R_0$ = 0000, $R_1$ = 0101, $R_2$ = 1010, $R_3$ = 1111 — each feed a word-wide 4-to-1 multiplexer. The select bits are set to $s_1 s_0 = 10$ — the highlighted row of the census table — so $R_2$ is the one driver, and the shared highway (green) carries its word 1010 to any listening register. The other three words wait in their registers. The bus stays four wires wide however many registers hang on it.", svg: dld74BusSvg() },
  { kind: 'para', text: "The bus panel closes this part and sets the next one's agenda. But it is already enough to reason with — and reasoning with it is the skill examinations test. Given a select code and four register words, can you predict the bus? Try it before moving on. Two honest questions remain open, and both belong to the section ahead. First, enforcement: the multiplexer is one way to keep the one-driver law. Tri-state buffers — gates with a third state Z that disconnects a register's drive entirely — are the other, and each route has a cost story worth telling. Second, the ledger: a bus needs word-width wires however many registers listen — four wires for four registers, four for forty. That flat cost beats the growing one. And beyond transfers, the machine language of design needs its full instruction set: the arithmetic, logic and shift families of microoperation. Each family comes with its own pinned witnesses, each checked the way you just checked this one. Read the statement. Note the register words. Apply the pulse. Say what the registers hold afterwards." },
]

// ==================== seat 74 — part-dld74-b.ts ====================

// ---------------------------------------------------------------------------
// Seat 7.4 — part B (lesson sections 3-4): the interregister transfer — the
// shared bus, the 4-to-1 multiplexer select census (sources 0000/0101/1010/
// 1111, sel = 10 steers 1010 onto the wires), the tri-state alternative with
// the third state Z, and the honest economy (bus wires = word width); then the
// microoperation census — the arithmetic-logic-shift triad on R1 = 0110 and
// R2 = 0011: addition 1001, the 2’s-complement subtraction route (1100, 1101,
// 10011, 0011), the bit-wise census (0010/0111/0101) and the four-shift
// distinction table on 1011 (shl 0110, shr 0101, cil 0111, cir 1101).
// Builders: dld74ShiftCensusSvg (the four-shift strip) and dld74AluStripSvg
// (the arithmetic-logic census strip). CS RUN 30 swarm.
// ---------------------------------------------------------------------------

// The four-shift strip: the register 1011 shown once at the top, then one row
// per microoperation — shl and shr with the lost end bit flagged in red and
// the padded 0 highlighted in blue at the entering seat, cil and cir with the
// wrap bit traced in violet on a path from the departing end to the entering
// end; a small direction arrow above each row marks the walk’s direction.
export function dld74ShiftCensusSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const danger = '#dc2626'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'

  const bitBoxes = (word: string, y: number, hi: number, hiColor: string): string => {
    let s = ''
    for (let j = 0; j < 4; j++) {
      const x = 330 + 30 * j
      const isHi = j === hi
      s += `<rect x="${x}" y="${y}" width="30" height="30" rx="3" fill="${isHi ? hiColor : ink}" fill-opacity="${isHi ? 0.12 : 0.05}" stroke="${isHi ? hiColor : ink}" stroke-width="${isHi ? 1.6 : 1.2}"></rect>`
      s += `<text x="${x + 15}" y="${y + 20}" text-anchor="middle" ${font} font-size="13" font-weight="700" fill="${ink}" ${halo}>${word[j]}</text>`
    }
    return s
  }

  const dirArrow = (y: number, toRight: boolean, c: string): string => {
    if (toRight)
      return (
        `<line x1="330" y1="${y}" x2="440" y2="${y}" stroke="${c}" stroke-width="1.4"></line>` +
        `<polygon points="450,${y} 442,${y - 4} 442,${y + 4}" fill="${c}"></polygon>`
      )
    return (
      `<line x1="450" y1="${y}" x2="340" y2="${y}" stroke="${c}" stroke-width="1.4"></line>` +
      `<polygon points="330,${y} 338,${y - 4} 338,${y + 4}" fill="${c}"></polygon>`
    )
  }

  let s = ''
  s += `<svg viewBox="0 0 740 400" role="img" aria-label="The four-shift census on the register 1011: shift left gives 0110 with the MSB 1 lost and a 0 entering at b0; shift right gives 0101 with the LSB 1 lost and a 0 entering at b3; circulate left gives 0111 with the MSB 1 wrapping to b0; circulate right gives 1101 with the LSB 1 wrapping to b3; the wrap paths are traced in violet and a small arrow above each row marks the direction of the walk.">`
  s += `<text x="30" y="50" ${font} font-size="13" font-weight="600" fill="${ink}" ${halo}>The four-shift census on R = 1011</text>`
  s += `<text x="345" y="21" text-anchor="middle" ${font} font-size="10" fill="${muted}" ${halo}>MSB</text>`
  s += `<text x="435" y="21" text-anchor="middle" ${font} font-size="10" fill="${muted}" ${halo}>LSB</text>`
  s += bitBoxes('1011', 30, -1, ink)
  for (let j = 0; j < 4; j++)
    s += `<text x="${345 + 30 * j}" y="77" text-anchor="middle" ${font} font-size="11" font-style="italic" fill="${muted}" ${halo}>b${3 - j}</text>`

  const rows: Array<{
    op: string
    desc: string
    word: string
    hi: number
    hiColor: string
    left: string
    leftColor: string
    right: string
    rightColor: string
    wrap: string
    toRight: boolean
  }> = [
    { op: 'shl', desc: 'shift left', word: '0110', hi: 3, hiColor: accent, left: 'b3 = 1 lost', leftColor: danger, right: '0 enters at b0', rightColor: accent, wrap: '', toRight: false },
    { op: 'shr', desc: 'shift right', word: '0101', hi: 0, hiColor: accent, left: '0 enters at b3', leftColor: accent, right: 'b0 = 1 lost', rightColor: danger, wrap: '', toRight: true },
    { op: 'cil', desc: 'circulate left', word: '0111', hi: 3, hiColor: accent2, left: '', leftColor: muted, right: '', rightColor: muted, wrap: 'b3 wraps to b0', toRight: false },
    { op: 'cir', desc: 'circulate right', word: '1101', hi: 0, hiColor: accent2, left: '', leftColor: muted, right: '', rightColor: muted, wrap: 'b0 wraps to b3', toRight: true },
  ]
  rows.forEach((r, i) => {
    const y = 120 + 70 * i
    s += dirArrow(y - 8, r.toRight, muted)
    s += `<text x="30" y="${y + 19}" ${font} font-size="13" font-weight="700" fill="${ink}" ${halo}>${r.op}</text>`
    s += `<text x="78" y="${y + 19}" ${font} font-size="11" fill="${muted}" ${halo}>${r.desc}</text>`
    s += bitBoxes(r.word, y, r.hi, r.hiColor)
    if (r.left !== '') {
      s += `<text x="318" y="${y + 19}" text-anchor="end" ${font} font-size="11" font-weight="600" fill="${r.leftColor}" ${halo}>${r.left}</text>`
      s += `<text x="462" y="${y + 19}" ${font} font-size="11" font-weight="600" fill="${r.rightColor}" ${halo}>${r.right}</text>`
    } else {
      if (r.op === 'cil') {
        s += `<path d="M 324 ${y + 15} H 306 Q 294 ${y + 15} 294 ${y + 27} V ${y + 38} Q 294 ${y + 48} 306 ${y + 48} H 474 Q 486 ${y + 48} 486 ${y + 36} V ${y + 27} Q 486 ${y + 15} 474 ${y + 15} H 462" fill="none" stroke="${accent2}" stroke-width="1.6"></path>`
        s += `<polygon points="452,${y + 15} 460,${y + 11} 460,${y + 19}" fill="${accent2}"></polygon>`
      } else {
        s += `<path d="M 456 ${y + 15} H 474 Q 486 ${y + 15} 486 ${y + 27} V ${y + 36} Q 486 ${y + 48} 474 ${y + 48} H 306 Q 294 ${y + 48} 294 ${y + 36} V ${y + 27} Q 294 ${y + 15} 306 ${y + 15} H 318" fill="none" stroke="${accent2}" stroke-width="1.6"></path>`
        s += `<polygon points="328,${y + 15} 320,${y + 11} 320,${y + 19}" fill="${accent2}"></polygon>`
      }
      s += `<text x="390" y="${y + 38}" text-anchor="middle" ${font} font-size="11" font-weight="600" fill="${accent2}" ${halo}>${r.wrap}</text>`
    }
  })
  s += `</svg>`
  return s
}

// The arithmetic-logic census strip. Top panel, the arithmetic census on
// R1 = 0110 and R2 = 0011 drawn as vertical additions: the adder gives 1001,
// while subtraction runs the 2’s-complement route — the negated subtrahend
// 1101 in blue, the sum 10011 with the carry-out seat flagged red and
// dropped, leaving 0011. Bottom panel, the bit-wise census: the AND, OR and
// XOR columns on the same two words, results in green.
export function dld74AluStripSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const success = '#059669'
  const danger = '#dc2626'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'

  const wordBoxes = (word: string, x0: number, y: number, color: string, isResult: boolean): string => {
    let s = ''
    for (let j = 0; j < 4; j++) {
      const x = x0 + 30 * j
      s += `<rect x="${x}" y="${y}" width="30" height="30" rx="3" fill="${color}" fill-opacity="${isResult ? 0.1 : 0.05}" stroke="${color}" stroke-width="${isResult ? 1.6 : 1.2}"></rect>`
      s += `<text x="${x + 15}" y="${y + 20}" text-anchor="middle" ${font} font-size="13" font-weight="700" fill="${isResult ? color : ink}" ${halo}>${word[j]}</text>`
    }
    return s
  }

  let s = ''
  s += `<svg viewBox="0 0 760 400" role="img" aria-label="The microoperation census on R1 = 0110 and R2 = 0011. Top: the adder computes 0110 plus 0011 = 1001, which is 9; subtraction runs the 2’s complement route — 0011 is complemented to 1100 and incremented to 1101, the adder produces 10011, and dropping the carry-out leaves 0011, which is 3. Bottom: the bit-wise census gives AND 0010, OR 0111 and XOR 0101.">`
  // top panel: the arithmetic census, addition cluster on the left
  s += `<text x="30" y="42" ${font} font-size="13" font-weight="600" fill="${ink}" ${halo}>Arithmetic census on R1 = 0110 (6), R2 = 0011 (3)</text>`
  s += `<text x="120" y="66" ${font} font-size="11" fill="${muted}" ${halo}>addition</text>`
  s += `<text x="112" y="95" text-anchor="end" ${font} font-size="12" font-weight="600" fill="${ink}" ${halo}>R1</text>`
  s += wordBoxes('0110', 120, 76, ink, false)
  s += `<text x="112" y="129" text-anchor="end" ${font} font-size="12" font-weight="600" fill="${ink}" ${halo}>+ R2</text>`
  s += wordBoxes('0011', 120, 110, ink, false)
  s += `<line x1="118" y1="142" x2="242" y2="142" stroke="${ink}" stroke-width="1.4"></line>`
  s += `<text x="112" y="167" text-anchor="end" ${font} font-size="12" font-weight="600" fill="${ink}" ${halo}>R1 + R2</text>`
  s += wordBoxes('1001', 120, 148, success, true)
  s += `<text x="254" y="167" ${font} font-size="12" font-weight="700" fill="${success}" ${halo}>= 9</text>`
  // subtraction cluster on the right: add the 2’s complement of R2
  s += `<text x="400" y="66" ${font} font-size="11" fill="${muted}" ${halo}>subtraction — add the 2’s complement</text>`
  s += `<text x="392" y="95" text-anchor="end" ${font} font-size="12" font-weight="600" fill="${ink}" ${halo}>R1</text>`
  s += wordBoxes('0110', 400, 76, ink, false)
  s += `<text x="392" y="129" text-anchor="end" ${font} font-size="12" font-weight="600" fill="${ink}" ${halo}>− R2</text>`
  s += wordBoxes('1101', 400, 110, accent, true)
  s += `<line x1="366" y1="142" x2="524" y2="142" stroke="${ink}" stroke-width="1.4"></line>`
  s += `<rect x="370" y="148" width="30" height="30" rx="3" fill="${danger}" fill-opacity="0.1" stroke="${danger}" stroke-width="1.6"></rect>`
  s += `<text x="385" y="168" text-anchor="middle" ${font} font-size="13" font-weight="700" fill="${danger}" ${halo}>1</text>`
  s += `<text x="362" y="167" text-anchor="end" ${font} font-size="12" font-weight="600" fill="${ink}" ${halo}>R1 − R2</text>`
  s += wordBoxes('0011', 400, 148, success, true)
  s += `<text x="536" y="167" ${font} font-size="12" font-weight="700" fill="${success}" ${halo}>= 3</text>`
  s += `<text x="385" y="190" text-anchor="middle" ${font} font-size="10" font-weight="600" fill="${danger}" ${halo}>carry dropped</text>`
  s += `<text x="430" y="196" ${font} font-size="11" fill="${muted}" ${halo}>route: 0011 → 1100 → +1 → 1101</text>`
  // bottom panel: the bit-wise census, three columns
  s += `<text x="30" y="240" ${font} font-size="13" font-weight="600" fill="${ink}" ${halo}>Logic census: the same two words, bit by bit</text>`
  const cols = [
    { x: 60, op: 'AND', sym: '·', res: '0010', note: 'a 1 only where both words have 1' },
    { x: 300, op: 'OR', sym: '+', res: '0111', note: 'a 1 where either word has 1' },
    { x: 540, op: 'XOR', sym: '⊕', res: '0101', note: '1 wherever the two bits differ' },
  ]
  for (const c of cols) {
    s += `<text x="${c.x}" y="268" ${font} font-size="13" font-weight="700" fill="${ink}" ${halo}>${c.op}</text>`
    s += `<text x="${c.x + 44}" y="268" ${font} font-size="13" fill="${muted}" ${halo}>${c.sym}</text>`
    s += `<text x="${c.x}" y="296" ${font} font-size="13" fill="${ink}" ${halo}>0110</text>`
    s += `<text x="${c.x}" y="318" ${font} font-size="13" fill="${ink}" ${halo}>0011</text>`
    s += `<line x1="${c.x}" y1="328" x2="${c.x + 150}" y2="328" stroke="${ink}" stroke-width="1.2"></line>`
    s += `<text x="${c.x}" y="352" ${font} font-size="14" font-weight="700" fill="${success}" ${halo}>${c.res}</text>`
    s += `<text x="${c.x}" y="376" ${font} font-size="11" fill="${muted}" ${halo}>${c.note}</text>`
  }
  s += `<text x="34" y="296" text-anchor="end" ${font} font-size="10" fill="${muted}" ${halo}>R1</text>`
  s += `<text x="34" y="318" text-anchor="end" ${font} font-size="10" fill="${muted}" ${halo}>R2</text>`
  s += `<text x="40" y="352" text-anchor="end" ${font} font-size="10" fill="${muted}" ${halo}>result</text>`
  s += `</svg>`
  return s
}

export const blocks74b: Block[] = [
  { kind: 'heading', text: 'The interregister transfer — one highway for every register' },
  { kind: 'para', text: "A register-transfer statement is a promise about hardware. The grammar of the previous section kept that promise comfortably vague: $R_2 \\leftarrow R_1$ says that after the pulse the content of $R_1$ is to be found in $R_2$ — and it says nothing at all about wires. Paying the promise in copper raises the honest question this section exists to answer: how many wires does a machine need so that *any* register can hand its word to *any other*? The naive blueprint — give every register a private path to every other register — dies on contact with arithmetic. Take the census we will use throughout: four registers, each four bits wide. A private network needs a directed path from every register to every other. So four registers with three destinations each is $4 \\times 3 = 12$ private paths. Each path is four wires wide. That makes $12 \\times 4 = 48$ wires — to let four small words move among four small registers. The number itself is bearable. The *shape* of the number is fatal: the wire bill grows as the product of register count and word width, and both grow the moment a machine grows." },
  { kind: 'para', text: "The escape is the **shared bus**: one set of wires, exactly as wide as one word — four wires in our census — running past every register in the machine. Every register can read the bus. A word on the wires may be latched by any register whose control function is true when the clock pulse arrives, and listening costs nothing — so one broadcast can feed several destinations at once. Writing is the scarce act, because the physics of a wire imposes a hard rule: at any instant, **at most one source may drive the bus**. Two registers driving the same wire with opposite values do not produce a compromise. They produce a fight — an illegal level in the TTL families of 1.7, and a value no flip-flop of 6.1 should ever be asked to store. So a bus is a ruled highway: many listeners, one speaker, and a mechanism that guarantees the rule. That mechanism is where the two classic designs of this section differ — a multiplexer that chooses the speaker, or tri-state buffers that silence everyone else. Both cut the wire bill from 48 private wires to the width of one word plus two select lines." },
  { kind: 'para', text: "The multiplexer route builds the choice into the data path itself. Every source register presents its word to one input of a 4-to-1 multiplexer. The multiplexer’s outputs *are* the bus. And a pair of **select lines** $S_1 S_0$ decides which word actually reaches the wires. This is the same steering atom 7.1 installed as a 2-to-1 mux inside the parallel-load register — the law $d = L \\cdot I + L' \\cdot Q$ choosing between input and hold — grown two sizes to choose among four sources. Pin the census on four source registers: $A$ holding 0000, $B$ holding 0101, $C$ holding 1010 and $D$ holding 1111. Now read it the way the machine reads it:" },
  { kind: 'list', items: [
    "**00 · source $A$.** Register $A$ holds 0000, so the bus carries 0000.",
    "**01 · source $B$.** Register $B$ holds 0101, so the bus carries 0101.",
    "**10 · source $C$.** Register $C$ holds 1010 — the pinned witness: select word 10, and the word 1010 is steered onto the bus.",
    "**11 · source $D$.** Register $D$ holds 1111, so the bus carries 1111.",
  ] },
  { kind: 'para', text: "Two things in that census deserve a second look before the alternative design. First, the select word is literally the binary index of the chosen source — 00, 01, 10 and 11 pick the first, second, third and fourth register. So two select lines address four sources, exactly as $k$ address bits address $2^k$ words. This is 7.3’s memory-selection law at its smallest possible scale, with 5.3’s decoder hiding inside the multiplexer’s AND gates. Second, the choice can be built into the *drivers* instead of the data path. The **tri-state buffer** is an ordinary buffer with an enable input. Enable 1, and it passes its bit through — a 0 stays 0, a 1 stays 1. Enable 0, and the output enters the **third state** $Z$, high impedance. The buffer behaves as if it were disconnected — as though its wire to the bus had been cut. $Z$ is not a logic value at all. It is the *absence* of a driver, which is exactly what a shared highway needs from everyone who is not speaking. Wire each register to the bus through its own tri-state buffer. Feed the four enables from a 2-to-4 decoder driven by the same select word. The census comes out identical: $S_1 S_0 = 10$ arms exactly one enable, and the bus carries 1010. The multiplexer welds the choice into gates. The tri-state route welds it into wiring. Both obey the one-speaker law." },
  { kind: 'callout', tone: 'insight', title: 'The honest economy of the bus', text: 'A bus costs word-width wires, not registers-times-width wires. The private network for our four 4-bit registers wanted 48 wires. The bus needs 4 — four wires, plus 2 select lines to name the speaker. And the select lines grow only logarithmically: four sources need two select bits, and 7.3’s memory unit reaches 16K words on 14 address bits by exactly the same law. Deeper still is the growth economy. Adding a fifth register costs one multiplexer input leg, or one tri-state buffer and one decoder output — never a new highway. That is why every real data path is built around shared buses, and why the register-transfer language of this lesson can afford to treat the bus as a single named object.' },
  { kind: 'terms', items: [
    { term: 'shared bus', def: 'One set of wires, as wide as one word, running past every register. Any register may read it; at most one register may drive it at a time — many listeners, one speaker.' },
    { term: 'bus select lines', def: 'The lines $S_1 S_0$ that steer one of the source registers onto the bus through a 4-to-1 multiplexer. The select word is the binary index of the chosen source.' },
    { term: 'tri-state buffer', def: 'A buffer with an enable. Enabled, it passes 0 or 1 through. Disabled, its output is $Z$ — high impedance, electrically disconnected, as if its wire were cut.' },
    { term: 'high-impedance state', def: 'The third output state $Z$ — not 0, not 1, but the absence of a driver. It is the state every non-speaking register presents to a shared bus.' },
    { term: 'microoperation', def: 'One tiny operation on register data — arithmetic, logic or shift — performed during one clock pulse under a control function: the verb of a register-transfer statement.' },
  ] },
  { kind: 'heading', text: 'The microoperation census: arithmetic, logic, shift' },
  { kind: 'para', text: "The verbs of this language are **microoperations**: tiny operations on the data stored in registers, each completed during one clock pulse under a control function. The clocked register discipline of 7.1 is the timing law beneath every one of them, and the conditional grammar of the previous section is how they are called. The census of verbs sorts into three families, and every family is an old friend wearing a new title. The **arithmetic** family promotes the full adder of 4.2 into the verb *add*; the **logic** family runs the gate census of 2.4 bit by bit across a whole word; the **shift** family promotes the seat-walking of 7.1’s shift register into verbs of pure position. We will run the entire census on one pinned pair of registers and keep the pair for the rest of the lesson: $R_1 = 0110$ (six) and $R_2 = 0011$ (three) — four-bit words in four-seat registers." },
  { kind: 'para', text: "Arithmetic anchors the census, and addition is the anchor of arithmetic: $R_1 + R_2 = 0110 + 0011 = 1001$, which is nine. Walk it the way the hardware walks it, column by column from the LSB end. The first column computes $0 + 1 = 1$ — sum 1, no carry. The second computes $1 + 1 = 10$: sum 0, carry 1. The third collects three inputs, $1 + 0 + 1 = 10$: sum 0, carry 1 again. The fourth settles $0 + 0 + 1 = 1$. Four columns, four full adders of 4.2 chained carry to carry. And the register-transfer statement $R_1 \\leftarrow R_1 + R_2$ is that entire wall of gates promoted to one line of notation. This is the trade this chapter keeps offering: the notation hides the wall, but it never lies about what the wall computes." },
  { kind: 'derivation', title: 'Subtracting by adding: the 2’s-complement route', statement: 'No sane ALU builds a subtractor beside its adder. It builds one adder and teaches it to subtract. To compute $R_1 - R_2$ on the pinned pair — $0110 - 0011$ — the machine adds the negation of $R_2$ instead, and manufactures the negation on the spot.', steps: [
    { label: 'Complement', formula: '0011 \\to 1100', explanation: 'Flip every bit of $R_2$: each 0 becomes 1 and each 1 becomes 0. The result 1100 is the 1’s complement — the same bit-flip law chapter 1 used on its complement census.' },
    { label: 'Increment', formula: '1100 + 1 = 1101', explanation: 'Add 1 to the flipped word. The result 1101 is the 2’s complement of 0011: the 4-bit encoding of minus three.' },
    { label: 'Add', formula: '0110 + 1101 = 10011', explanation: 'Feed the negated word to the very same adder that computed the census above. The raw sum wants five bits — 10011 — and the register holds only four seats.' },
    { label: 'Discard the carry', formula: '10011 \\to 0011', explanation: 'Drop the carry-out, the fifth bit. The four surviving seats read 0011 — three, exactly $6 - 3$ — and the discarded carry is the sign information a 4-bit container could not keep.' },
  ], result: '0011 — the subtraction $0110 - 0011$ finished by an adder that only knows how to add.' },
  { kind: 'equation', latex: '2^{w} - N \\;=\\; \\overline{N} + 1', note: 'The negation identity for a $w$-bit word $N$: complement every bit, then add 1. One cheap trick lets a single adder serve both signs. On the pinned route it reads $\\overline{0011} = 1100$, then $1100 + 1 = 1101$, and the adder finishes the job with $0110 + 1101 = 10011$.' },
  { kind: 'para', text: "The route deserves a second look, because it is the ALU’s whole philosophy in five lines. The adder is the expensive part, so it is built once and made to serve twice. Subtraction is *defined* as addition of a negation, and the negation is cheap — one inverter per bit plus an increment. Notice, too, what the dropped carry really is. The register is a fixed-size container. When the arithmetic outgrows it, the overflow does not vanish — it surfaces at the carry-out, exactly the fifth bit that 4.2 called carry-out and chapter 1 met as the sign of a signed answer. Notation can hide a wall of gates, and that is its virtue. But notation cannot hide a missing bit: $10011$ keeps only 0011 in four seats, and the 1 that leaves the register is information, not garbage. The doubling program later in this lesson will make exactly that lost bit the whole story." },
  { kind: 'para', text: "The logic family looks smaller and stranger at first, because these microoperations do not treat the word as a number at all — they treat it as four independent bits. Each operation reads both words *bit-wise*, position by position, never mixing neighbours. So the hardware is simply the gate census of 2.4 stamped four times across the width of the register. On the pinned pair the census runs. AND gives $0110 \\wedge 0011 = 0010$: a 1 only where *both* words carry a 1 — that happens only at seat $b_1$, so the answer holds a single 1. OR gives $0110 \\vee 0011 = 0111$: a 1 wherever *either* word has one — every seat except the MSB. XOR gives $0110 \\oplus 0011 = 0101$: a 1 wherever the two words *differ*, at seats $b_2$ and $b_0$ — which makes it the difference detector that every comparator and parity scheme begins from. As working verbs: AND masks a word, zeroing the seats you did not ask for. OR sets chosen seats to 1. XOR toggles seats, or compares two copies bit for bit. Three verbs, three gate types — and not a single carry in sight anywhere." },
  { kind: 'figure', caption: 'The arithmetic-logic census strip. Top: the adder computes $0110 + 0011 = 1001$ (nine), while subtraction runs the 2’s-complement route — the subtrahend 0011 is complemented to 1100 and incremented to 1101 (blue), the adder produces 10011, and the carry-out seat (red) is dropped so the register keeps 0011 (three). Bottom: the bit-wise census on the same two words — AND 0010, OR 0111, XOR 0101.', svg: dld74AluStripSvg() },
  { kind: 'heading', text: 'Shift versus circulate: the wrap bit is the whole difference' },
  { kind: 'para', text: "The shift family moves the whole word one seat at a time, and every member asks the same two questions: which bit leaves, and what enters? The plain shifts answer with a 0 and a quiet loss. Take the witness word $R = 1011$ — three 1s and a 0 in four seats, the same word 7.1 walked through its serial careers. Shift left, and every bit steps one seat toward the MSB. The MSB’s 1 is pushed off the end and lost. A 0 is padded in at the LSB. The register reads 0110. Shift right, and the traffic runs the other way: the LSB’s 1 falls off the end, a 0 pads in at the MSB, and the register reads 0101. The circulates answer the two questions with one refusal: *nothing leaves*. Circulate-left makes the same leftward walk but catches the departing MSB and feeds it straight into the vacated LSB seat — 0111. Circulate-right catches the departing LSB and feeds it into the vacated MSB seat — 1101. That single choice, the **wrap bit**, is the entire difference between shift and circulate. A shift trades a bit for a 0. A circulate trades nothing with nobody — like passing a plate around a circle instead of dropping cups off the end of the table. And this is not a new machine — 7.1’s rotation law is exactly this idea on the serial side. The trace $1011 \\to 1101 \\to 1110 \\to 0111 \\to 1011$ is four circulate-right microoperations walking the word home. A left shift is quietly an arithmetic act too — it doubles a word whenever the MSB is 0 — and the doubling program ahead banks exactly that as its whole algorithm." },
  { kind: 'table', caption: 'The four-shift distinction table on the witness word $R = 1011$ — what leaves, and what enters.', head: ['Microoperation', 'Statement', '1011 becomes', 'What happens at the ends'], rows: [
    ['**Shift left**', '$R \\leftarrow \\mathrm{shl}\\ R$', '0110', 'the MSB 1 is lost; a 0 enters at $b_0$'],
    ['**Shift right**', '$R \\leftarrow \\mathrm{shr}\\ R$', '0101', 'the LSB 1 is lost; a 0 enters at $b_3$'],
    ['**Circulate left**', '$R \\leftarrow \\mathrm{cil}\\ R$', '0111', 'the MSB 1 wraps around to $b_0$'],
    ['**Circulate right**', '$R \\leftarrow \\mathrm{cir}\\ R$', '1101', 'the LSB 1 wraps around to $b_3$'],
  ] },
  { kind: 'example', title: 'Illustration 2. The four shifts on 1011, narrated bit by bit', steps: [
    'Take the witness word $R = 1011$ and name the seats: $b_3 = 1$, $b_2 = 0$, $b_1 = 1$, $b_0 = 1$. Under **shl** every bit steps one seat toward the MSB: the 0 of $b_2$ lands in $b_3$, the 1 of $b_1$ lands in $b_2$, the 1 of $b_0$ lands in $b_1$ — and the old $b_3 = 1$ has nowhere to go, so it is lost, while a 0 is padded into $b_0$. The register reads 0110.',
    'So, under **shr** the traffic runs the other way: the 1 of $b_3$ lands in $b_2$, the 0 of $b_2$ lands in $b_1$, the 1 of $b_1$ lands in $b_0$; the old $b_0 = 1$ falls off the LSB end, and a 0 pads into $b_3$. The register reads 0101.',
    'Now, **cil** repeats the leftward walk but refuses to lose anything: the old $b_3 = 1$ exits at the MSB end and is fed straight into the vacated $b_0$ seat. Every other bit walks left exactly as in the shl case, so the register reads 0111 — nothing lost, nothing padded.',
    'Check **cir** against 7.1’s rotation trace: every bit walks right, the old $b_0 = 1$ exits at the LSB end and re-enters at $b_3$. The register reads 1101 — exactly the first step of the serial trace $1011 \\to 1101 \\to 1110 \\to 0111 \\to 1011$. Four circulate-rights would bring the word home.',
    'Hence the census in one line each: shl gives 0110, shr gives 0101, cil gives 0111 and cir gives 1101 — and the entire difference between the two pairs is the wrap bit: the shifts discard the departing bit and pad a 0 at the other end, while the circulates reroute the departing bit to that same end.',
  ], answer: 'shl → 0110 · shr → 0101 · cil → 0111 · cir → 1101 — the end bit is lost in a shift and rerouted in a circulate.' },
  { kind: 'figure', caption: 'The four-shift census on the witness word $R = 1011$. Each row shows the register after one microoperation, with the entering or wrapped seat highlighted: shl gives 0110 and shr gives 0101 with a padded 0 (blue) at the entering seat and the lost end bit flagged in red; cil gives 0111 and cir gives 1101 with the wrap bit traced in violet from the departing end around to the entering end. The small arrow above each row marks the direction of the walk.', svg: dld74ShiftCensusSvg() },
]

// ==================== seat 74 — part-dld74-c.ts ====================

// ---------------------------------------------------------------------------
// Seat 7.4 — part C (sections 5-7 + quiz + exercises): the doubling program
// flagship with its truncation-overflow witness, the design-describing
// honesty (checkable, teachable, translatable), and the close of the
// register-transfer lesson. CS RUN 30.
// ---------------------------------------------------------------------------

// The doubling program timeline: a CP trace with its two pulses T0 and T1,
// three register-state columns (start / after T0 / after T1) for R1 and R2
// with the written register highlighted in accent blue, and the truncation
// panel below — from R1 = 1010 the pulse T1 computes 1010 + 1010 = 10100,
// the register keeps 0100, and the lost weight-16 MSB sets the overflow
// flag V = 1.
export function dld74DoublingSvg(): string {
  const ink = '#1e293b', muted = '#64748b', acc = '#2563eb', ac2 = '#7c3aed',
    war = '#d97706', dgr = '#dc2626', grid = '#94a3b8'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const f = (n: number) => (Math.round(n * 10) / 10).toString()
  const txt = (x: number, y: number, s: string, size: number, c: string, anchor = 'start', weight = '400') =>
    `<text x="${f(x)}" y="${f(y)}" ${font} font-size="${size}" font-weight="${weight}" fill="${c}" text-anchor="${anchor}" ${halo}>${s}</text>`
  const line = (x1: number, y1: number, x2: number, y2: number, c: string, w: number, dash?: string) =>
    `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}></line>`
  // one register cell: 24 px wide, 26 px tall, one bit centred inside
  const cell = (x: number, y: number, bit: string, hot: boolean) => {
    let s = `<rect x="${f(x)}" y="${f(y)}" width="24" height="26" fill="${acc}" fill-opacity="${hot ? 0.1 : 0}" stroke="${hot ? acc : grid}" stroke-width="${hot ? 1.8 : 1.2}"></rect>`
    s += txt(x + 12, y + 17.5, bit, 12, ink, 'middle', '600')
    return s
  }
  const register = (cx: number, y: number, bits: string[], hot: boolean) => {
    let s = ''
    for (let i = 0; i < 4; i++) s += cell(cx - 48 + i * 24, y, bits[i], hot)
    return s
  }

  let s = ''
  s += `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 780 458" role="img" aria-label="The two-line doubling program traced pulse by pulse. A CP square-wave trace at the top carries two pulses labelled T0 and T1, with accent dots on the rising edges. Below, three columns of register states. Start: R1 holds 0101 and R2 holds 0000. After T0: R2 holds 0101, highlighted as the register just written, with R1 unchanged at 0101. After T1: R1 holds 1010, highlighted, with R2 keeping the copy 0101. A bottom panel shows the truncation run from R1 = 1010: the sum 1010 plus 1010 equals 10100 is drawn as five bit cells, the leftmost lost MSB in red labelled weight 16, the kept four bits 0100 underlined as what R1 keeps, an arrow to a red chip reading overflow flag V = 1, and the note that the true result is 20 while a 4-bit register holds 0 to 15." ${font}>`
  s += txt(390, 30, 'the two-line doubling program — T0 copies, T1 doubles', 13, ink, 'middle', '600')
  s += txt(390, 48, 'from R1 = 0101 (5), R2 = 0000: after T0, R2 = 0101; after T1, R1 = 1010 (10)', 10.5, muted, 'middle')
  // ---- the CP trace: two pulses, rising edges dotted ----
  s += txt(88, 89, 'CP', 11, ink, 'end', '600')
  s += line(100, 86, 295, 86, ink, 1.6)
  s += line(295, 86, 295, 64, ink, 1.6)
  s += line(295, 64, 325, 64, ink, 1.6)
  s += line(325, 64, 325, 86, ink, 1.6)
  s += line(325, 86, 505, 86, ink, 1.6)
  s += line(505, 86, 505, 64, ink, 1.6)
  s += line(505, 64, 535, 64, ink, 1.6)
  s += line(535, 64, 535, 86, ink, 1.6)
  s += line(535, 86, 700, 86, ink, 1.6)
  s += txt(712, 90, '…', 12, muted, 'middle')
  s += `<circle cx="295" cy="64" r="3.5" fill="${acc}"></circle>`
  s += `<circle cx="505" cy="64" r="3.5" fill="${acc}"></circle>`
  s += txt(310, 104, 'T0', 11, acc, 'middle', '700')
  s += txt(520, 104, 'T1', 11, acc, 'middle', '700')
  // ---- the three state columns ----
  s += txt(190, 130, 'start', 11, muted, 'middle', '600')
  s += txt(400, 130, 'after T0 — R2 ← R1', 11, muted, 'middle', '600')
  s += txt(610, 130, 'after T1 — R1 ← R1 + R1', 11, muted, 'middle', '600')
  const cols = [190, 400, 610]
  const r1bits = [['0', '1', '0', '1'], ['0', '1', '0', '1'], ['1', '0', '1', '0']]
  const r2bits = [['0', '0', '0', '0'], ['0', '1', '0', '1'], ['0', '1', '0', '1']]
  const r1hot = [false, false, true]      // T1 writes R1
  const r2hot = [false, true, false]       // T0 writes R2
  s += txt(70, 160, 'R1', 11.5, ink, 'end', '600')
  s += txt(70, 204, 'R2', 11.5, ink, 'end', '600')
  for (let i = 0; i < 3; i++) {
    s += register(cols[i], 142, r1bits[i], r1hot[i])
    s += register(cols[i], 186, r2bits[i], r2hot[i])
  }
  s += txt(190, 234, 'the word to double', 10, muted, 'middle')
  s += txt(400, 234, 'R2 keeps a copy — R1 unchanged', 10, muted, 'middle')
  s += txt(610, 234, 'R1 = 1010 (10) — the double = shl', 10, muted, 'middle')
  // ---- the truncation-overflow panel ----
  s += `<rect x="48" y="252" width="684" height="148" rx="10" fill="${dgr}" fill-opacity="0.06" stroke="${ink}" stroke-width="1.4"></rect>`
  s += txt(390, 274, 'run T1 once more, from R1 = 1010 (10) — the truncation overflow', 12, ink, 'middle', '600')
  s += txt(86, 336, '1010 + 1010 =', 12.5, ink, 'start', '600')
  const sum = ['1', '0', '1', '0', '0']
  for (let i = 0; i < 5; i++) {
    const lost = i === 0
    s += `<rect x="${f(200 + i * 24)}" y="318" width="24" height="26" fill="${dgr}" fill-opacity="${lost ? 0.14 : 0}" stroke="${lost ? dgr : grid}" stroke-width="${lost ? 1.8 : 1.2}"></rect>`
    s += txt(212 + i * 24, 335.5, sum[i], 12, lost ? dgr : ink, 'middle', '600')
  }
  s += txt(212, 306, 'the lost MSB — weight 16', 10, dgr, 'middle', '600')
  s += line(224, 352, 320, 352, ink, 1.2)
  s += line(224, 348, 224, 356, ink, 1.2)
  s += line(320, 348, 320, 356, ink, 1.2)
  s += txt(272, 368, 'R1 keeps 0100', 10.5, ink, 'middle', '600')
  s += `<rect x="540" y="306" width="180" height="28" rx="8" fill="${dgr}" fill-opacity="0.12" stroke="${dgr}" stroke-width="1.6"></rect>`
  s += txt(630, 324, 'overflow flag V = 1', 11.5, dgr, 'middle', '700')
  s += line(286, 311, 530, 313, dgr, 1.4)
  s += `<polygon points="536,313.5 527,310 527,317" fill="${dgr}"></polygon>`
  s += txt(630, 348, 'the true result is 20', 10, muted, 'middle')
  s += txt(630, 364, 'a 4-bit register holds 0…15', 10, muted, 'middle')
  // ---- the honesty strip ----
  s += line(48, 420, 732, 420, grid, 1.0, '2 3')
  s += txt(390, 440, '5 doubled is 10 — clean; 10 doubled is 20 — the register keeps 0100 and the lost MSB sets V = 1', 11, ink, 'middle', '600')
  return s + '</svg>'
}

// The RTL-to-HDL panel: one register-transfer statement on the left (the
// doubling statement T1 : R1 ← R1 + R1, coloured part by part) beside its
// Verilog-style descendant on the right (an always @(posedge CP) block with
// the guarded nonblocking assignment), joined by the bloodline arrow, with
// four mapping rows pairing each part of the statement with the construct
// that carries it.
export function dld74RtlToHdlSvg(): string {
  const ink = '#1e293b', muted = '#64748b', acc = '#2563eb', ac2 = '#7c3aed',
    suc = '#059669', grid = '#94a3b8'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const f = (n: number) => (Math.round(n * 10) / 10).toString()
  const txt = (x: number, y: number, s: string, size: number, c: string, anchor = 'start', weight = '400') =>
    `<text x="${f(x)}" y="${f(y)}" ${font} font-size="${size}" font-weight="${weight}" fill="${c}" text-anchor="${anchor}" ${halo}>${s}</text>`
  const line = (x1: number, y1: number, x2: number, y2: number, c: string, w: number, dash?: string) =>
    `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}></line>`

  let s = ''
  s += `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 780 458" role="img" aria-label="One register-transfer statement beside its Verilog-style descendant, joined by an arrow labelled the bloodline. Left panel, RTL: the statement T1 colon R1 arrow-left R1 plus R1, annotated that it fires only when T1 is 1 at a clock pulse. Right panel, Verilog style: the code lines always at posedge CP, if T1, and R1 assigned R1 plus R1 with the nonblocking assignment symbol. Four mapping rows pair the parts: the control function T1 with the if test; the clock pulse with the always trigger; the transfer arrow with the nonblocking assignment; the microoperation R1 plus R1 with the right-hand expression. A closing strip reads: RTL describes structure and timing — placement and the gate-level netlist are synthesis, chapter 9's business." ${font}>`
  s += txt(390, 30, 'one statement, two eras — the register-transfer statement and its HDL descendant', 13, ink, 'middle', '600')
  s += txt(390, 48, 'T1: R1 ← R1 + R1 — the doubling statement, in register-transfer dress and in Verilog dress', 10.5, muted, 'middle')
  // ---- left panel: the RTL statement ----
  s += `<rect x="48" y="70" width="300" height="142" rx="10" fill="${ac2}" fill-opacity="0.06" stroke="${ink}" stroke-width="1.4"></rect>`
  s += txt(198, 92, 'RTL — the register-transfer statement', 12, ink, 'middle', '600')
  s += `<text x="198" y="140" ${font} font-size="16" text-anchor="middle" ${halo}><tspan fill="${acc}" font-weight="700">T1</tspan><tspan fill="${muted}" font-weight="600"> : </tspan><tspan fill="${ink}" font-weight="600">R1</tspan><tspan fill="${ac2}" font-weight="700"> ← </tspan><tspan fill="${ink}" font-weight="600">R1 + R1</tspan></text>`
  s += txt(198, 170, 'fires only when T1 = 1 at a clock pulse', 10.5, muted, 'middle')
  s += txt(198, 190, 'the timing law of 7.1 is the semantics', 10.5, muted, 'middle')
  // ---- right panel: the Verilog-style descendant ----
  s += `<rect x="432" y="70" width="300" height="142" rx="10" fill="${suc}" fill-opacity="0.06" stroke="${ink}" stroke-width="1.4"></rect>`
  s += txt(582, 92, 'Verilog-style — the descendant', 12, ink, 'middle', '600')
  s += txt(456, 122, 'always @(posedge CP)', 12.5, suc, 'start', '700')
  s += txt(464, 144, 'if (T1)', 12.5, acc, 'start', '700')
  s += txt(472, 166, 'R1 &lt;= R1 + R1;', 12.5, ink, 'start', '600')
  s += txt(582, 192, 'the assignment wakes only on the rising edge', 10.5, muted, 'middle')
  // ---- the bloodline arrow between the panels ----
  s += txt(392, 126, 'the bloodline', 10.5, ac2, 'middle', '600')
  s += line(356, 140, 420, 140, ac2, 1.8)
  s += `<polygon points="428,140 419,136.5 419,143.5" fill="${ac2}"></polygon>`
  // ---- the four mapping rows ----
  s += txt(198, 240, 'the RTL part', 11, muted, 'middle', '600')
  s += txt(582, 240, 'the HDL part', 11, muted, 'middle', '600')
  const rows: [string, string][] = [
    ['the control function — T1', 'if (T1) — the guarded branch'],
    ['the clock pulse — when it fires', 'always @(posedge CP) — the trigger'],
    ['the transfer arrow — ←', 'the nonblocking assignment — &lt;='],
    ['the microoperation — R1 + R1', 'the right-hand expression — R1 + R1'],
  ]
  rows.forEach(([l, r], i) => {
    const y = 252 + i * 42
    s += `<rect x="60" y="${f(y)}" width="276" height="30" rx="8" fill="${acc}" fill-opacity="0.07" stroke="${acc}" stroke-width="1.2"></rect>`
    s += txt(198, y + 19, l, 11, ink, 'middle', '600')
    s += `<rect x="444" y="${f(y)}" width="276" height="30" rx="8" fill="${suc}" fill-opacity="0.07" stroke="${suc}" stroke-width="1.2"></rect>`
    s += txt(582, y + 19, r, 11, ink, 'middle', '600')
    s += line(342, y + 15, 422, y + 15, muted, 1.4)
    s += `<polygon points="${f(430)},${f(y + 15)} 422,${f(y + 11.5)} 422,${f(y + 18.5)}" fill="${muted}"></polygon>`
  })
  // ---- the honesty strip ----
  s += line(48, 424, 732, 424, grid, 1.0, '2 3')
  s += txt(390, 444, 'RTL describes structure and timing — placement and the gate-level netlist are synthesis, ch.9’s business', 11, ink, 'middle', '600')
  return s + '</svg>'
}

export const blocks74c: Block[] = [
  // ======================================================================
  // SECTION 5 — the doubling program flagship
  // ======================================================================
  { kind: 'heading', text: 'The doubling program — two lines, one machine, one honest limit' },
  { kind: 'para', text: "Sections 2 through 4 built the vocabulary: the grammar that binds a control function to a microoperation with a colon, the shared bus that moves one word at a time between registers, and the arithmetic–logic–shift census of operations a register can host. But vocabulary alone is not design. A language proves itself in sentences. The flagship of this lesson is therefore the smallest complete program the notation can carry: a two-line machine that doubles a number while keeping the original safe. It has everything a real register-transfer description has — timing signals, conditional transfers, an adder summoned mid-program. And it is short enough to trace by hand in full, pulse by pulse. That is exactly what we will do." },
  { kind: 'algorithm', title: 'The doubling program',
    lines: [
      { code: 'T0:  R2 ← R1', note: 'copy the word — the source R1 is unchanged' },
      { code: 'T1:  R1 ← R1 + R1', note: 'double it — the adder computes R1 + R1 and the pulse loads the sum back' },
    ],
    note: 'Two control signals, two microoperations, one program: T0 and T1 name two clock pulses, one apart.' },
  { kind: 'para', text: "The labels T0 and T1 are the timing signals — consecutive pulses, exactly the single-circulating-1 sequence that 7.5's ring counter manufactures, borrowed here as names. Start the machine at the pinned witness: $R_1 = 0101$ (5) and $R_2 = 0000$. When pulse T0 arrives, its control function is 1, so the copy fires. R2 loads 0101 while R1 keeps 0101 — a transfer never damages its source, the same non-destructive copy the bus census of section 3 demonstrated. When pulse T1 arrives, the adder of 4.2 is summoned: $0101 + 0101 = 1010$, and R1 loads the sum. The machine ends with R1 = 1010 (10) and R2 = 0101 (5): doubled and preserved, in two pulses. Two lines. One machine." },
  { kind: 'para', text: "Look again at that result, because it hides an identity worth carrying forward. 1010 is exactly 0101 moved one place left with a 0 entering at the right — the left shift of section 4's census. Doubling IS a left shift. Adding a binary number to itself pushes every bit one position up, precisely as multiplying by 2 appends a zero in decimal notation. But section 4's four-shift table already showed the warning face of the same fact — shl 1011 → 0110, where the MSB 1 fell off the left end — and that face returns here. A left shift loses its MSB exactly when that bit is 1. So a 4-bit doubling overflows exactly when the register's MSB is 1. Our first run was clean because 0101's leading bit was 0. The second run is not so lucky." },
  { kind: 'table', caption: 'The doubling program on R1 = 0101 (5), R2 = 0000 — pulse by pulse',
    head: ['When', 'Statement', 'R1', 'R2', 'What the pulse did'],
    rows: [
      ['start', '—', '0101', '0000', 'the word to double sits in R1'],
      ['after T0', '$R_2 \\leftarrow R_1$', '0101', '0101', 'the copy lands in R2; the source keeps its word'],
      ['after T1', '$R_1 \\leftarrow R_1 + R_1$', '1010', '0101', 'the double lands in R1: 5 → 10, a left shift with 0 in'],
    ] },
  { kind: 'example', title: 'Illustration 3. The two-line program, traced pulse by pulse',
    figures: [{ caption: "The two-line program as a timeline: the CP trace with its two pulses T0 and T1; from R1 = 0101 and R2 = 0000, pulse T0 writes the copy into R2 (highlighted) and pulse T1 writes the double into R1 (highlighted); below, the truncation run from R1 = 1010 — 1010 + 1010 = 10100, the register keeps 0100 and the lost MSB sets the overflow flag V = 1.", svg: dld74DoublingSvg() }],
    steps: [
      "Take the machine as pinned: $R_1 = 0101$ (5), $R_2 = 0000$, and the program T0: $R_2 \\leftarrow R_1$ then T1: $R_1 \\leftarrow R_1 + R_1$ — two control functions, one pulse each, nothing else in the machine.",
      "So, at pulse T0 the control function T0 is live: the copy fires — R2 loads 0101 while R1 keeps 0101, because a transfer never damages its source.",
      "Now, at pulse T1 the adder of 4.2 is summoned: $0101 + 0101 = 1010$, R1 loads the sum, and R2 keeps its copy of 0101 untouched.",
      "Check the arithmetic two ways: $1010 = 10 = 2 \\times 5$, and bit by bit, 1010 is 0101 moved one place left with 0 entering at the right — the doubling is the left shift, and since 0101's MSB was 0, no bit was lost.",
      "Hence the two-line program is a complete machine: in two pulses it computes the double and keeps the original word safe in R2 — copy, then double, the whole design.",
    ],
    answer: "After T0: R2 = 0101; after T1: R1 = 1010 (10) with R2 = 0101 (5) — the double lands, the original survives." },
  { kind: 'para', text: "Now reset the machine to the second pinned witness: R1 = 1010 (10), and let pulse T1 fire. The adder does its honest work: $1010 + 1010 = 10100$ — twenty, in five bits. But the register is wired four bits wide, and a 4-bit register holds only the 16 values 0…15. It keeps the low four bits, 0100. The fifth bit — the MSB, weight 16 — has nowhere to land. The honest machine does not discard it silently. That bit is the carry-out of 4.2's MSB stage, and it is wired to a one-bit register called the **overflow flag**, V. After the pulse, R1 = 0100 and V = 1 — the machine's own confession that the true answer was 20 and the register could not hold 20. This is the truncation-overflow witness: the honest limit of fixed-width arithmetic." },
  { kind: 'para', text: "The witness has ancestors in earlier chapters, and both deserve a bow. Chapter 1's complements taught the fixed-width circle: a 4-bit register computes modulo 16, so 20 wraps to $20 - 16 = 4$ — which is precisely why the register keeps 0100. Chapter 4's full adder always produced that carry-out. The sum of 4.2 was never really four bits — we simply had nowhere to put the fifth. And the serial adder of 7.1 met this exact fifth bit before: $1011 + 0110 = 10001$ left the register holding 0001 and the carry flip-flop holding the 1 — the same lost MSB, latched in a one-bit home. What register-transfer notation adds is the discipline of naming. If the overflow bit is not written into a statement, it is lost. If it is, every later statement can read it." },
  { kind: 'equation', latex: 'R_1 \\leftarrow (R_1 + R_1) \\bmod 16, \\qquad V \\leftarrow c_{out}',
    note: 'The 4-bit doubling law: the register keeps the low four bits of the true sum; the carry-out of the MSB stage is the overflow flag V — the lost bit, named.' },
  { kind: 'callout', tone: 'warn', title: 'The truncation-overflow law',
    text: "A 4-bit register holds the 16 values 0…15. Any microoperation whose true result leaves that range keeps only the low four bits — unless the carry-out of the MSB stage is wired to a flag. Doubling is the cleanest detector, because it overflows exactly when the MSB is 1. From 0101 (MSB 0): $0101 + 0101 = 1010$, clean — the double is a left shift that loses nothing. From 1010 (MSB 1): $1010 + 1010 = 10100$, the register keeps 0100, and the lost weight-16 bit sets V = 1 — the register cannot hold 20. In the examination's language: predict the register AND the flag; a clean answer with no width check is half an answer. In five-year-old words: the box is only so big. Pour in too much, and the top drop spills out — but a little bell rings to say a drop spilled." },
  // ======================================================================
  // SECTION 6 — the design-describing honesty
  // ======================================================================
  { kind: 'heading', text: 'What the notation is for — three honest answers' },
  { kind: 'para', text: "So what is the notation FOR? Three answers, and the first is checkability. A machine described as a set of conditional transfers can be desk-walked. Each statement is one pulse's worth of behaviour, with pinned before-and-after values — exactly the pulse-by-pulse trace we just performed on the two-line program. Nothing hides in a register-transfer description. No wire you forgot to follow. No gate whose fan-in you miscounted. And every statement checks against hardware, because every destination register is 7.1's clocked register wearing its parallel-load law — $d = L \\cdot I + L' \\cdot Q$ — so each conditional transfer compiles to a known circuit: a source on the bus of section 3, a load enable driven by the control function, and the register itself. The description and the circuit audit one another, statement by statement." },
  { kind: 'para', text: "The second answer is teachability. Show a student a wall of several dozen gates and wires — 2.4's gate-census language exists precisely because such walls stop communicating — and the lesson dies on the page. Show them the two-line program instead, and the whole machine fits in the mind at once. This is the one-page machine: the honest scale at which register-transfer description operates. A small sequential machine — a handful of registers, one adder, a timing unit, and the conditional transfers that command them — is a page of RTL: declarations, timing signals, statements, flags. The same machine as a logic diagram is a page of boxes whose behaviour you must simulate gate by gate to recover what two statements said outright. Notation compresses, and compression is how one person holds a processor in mind." },
  { kind: 'para', text: "The third answer is translatability, and it is the one with the industrial afterlife. Verilog and VHDL — the **hardware description languages** every design house and every chapter 9 toolchain speaks — are register-transfer notation's direct descendants. The correspondence is line for line. The control function becomes the if test. The clock-pulse semantics becomes the always @(posedge CP) trigger. The transfer arrow becomes the nonblocking assignment. The microoperation becomes the right-hand expression. Our T1 statement — $R_1 \\leftarrow R_1 + R_1$ — is, in Verilog dress, if (T1) R1 <= R1 + R1; inside an always block. Ancestor and descendant even agree that the transfer waits for the clock. When chapter 9 hands you a real HDL you will not be learning a new language. You will be learning RTL's grown-up grammar, where continuous assignments and procedural blocks are microoperations wearing modern syntax." },
  { kind: 'para', text: "And the honesty has a boundary, which deserves its own paragraph before the notation gets oversold. Register-transfer description fixes structure and timing: which registers exist, which paths connect them, which microoperations fire at which pulses. It does not fix placement — which register sits beside which on the die, how the wires route, which gate family realises each multiplexer. And it does not choose the netlist: many gate-level circuits satisfy the same page of transfers. That work is **synthesis**, and it is chapter 9's business, not the notation's. RTL is the contract; the synthesis flow is the contractor. Nor does the notation shrink verification. A real processor is thousands of statements, and each must still be walked or simulated. The two-line program is honest because it is small enough to check in your head — which is exactly why we traced it by hand." },
  { kind: 'terms', items: [
    { term: 'Register-transfer program', def: 'a numbered list of conditional transfers executed pulse by pulse. The two-line doubling program — T0: $R_2 \\leftarrow R_1$, T1: $R_1 \\leftarrow R_1 + R_1$ — is the pinned example.' },
    { term: 'Overflow flag', def: 'a one-bit register wired to the carry-out of the adder\u2019s MSB stage. It latches the bit a fixed-width register could not hold — V = 1 marks the truncation.' },
    { term: 'Truncation', def: 'keeping the low four bits of a true result that needed five: $1010 + 1010 = 10100$ keeps 0100 and truncates the weight-16 MSB into the flag.' },
    { term: 'Hardware description language (HDL)', def: 'Verilog, VHDL — the industrial descendants of register-transfer notation, in which a guarded nonblocking assignment plays the part of a conditional transfer.' },
    { term: 'Synthesis', def: 'the tool flow that turns a description into a gate-level netlist and physical layout — chapter 9\u2019s business, deliberately outside the notation.' },
  ] },
  // ======================================================================
  // SECTION 7 — the close
  // ======================================================================
  { kind: 'heading', text: 'The close — notation is compression' },
  { kind: 'para', text: "Notation is compression. The two-line machine, built from parts, is two 4-bit registers with their load logic, a 4-bit adder of four full adders (4.2), the shared bus wiring of section 3, and a control unit that raises T0 then T1 — call it a page of gates and wires. The same machine in register-transfer language is two lines, and the two lines are the ones that explain it. That is what the machine language of design buys: not fewer gates, but a description one person can hold in mind at once. The chapter's census — 7.1's registers and their load law, 4.2's adders, 5.3's decoders, the memory unit of 7.3 — is the dictionary. RTL is the sentence you write with it." },
  { kind: 'para', text: "Three doors lead out of this lesson. Chapter 8 removes the clock — asynchronous circuits — and the state thinking survives the amputation: analysing an asynchronous circuit is still walking states and their transitions, just without the pulse that ordered them. Chapter 9 gives the notation its industrial body: HDL, simulation, synthesis — the register-transfer description becomes executable, and the contract-and-contractor split becomes a real tool flow. And Computer Organization and Architecture builds the whole machine on top of this page: an instruction is a named packet of microoperations, and the machine cycle — fetch, decode, execute — is a timing sequence T0, T1, T2… wearing bigger shoes. When COA says a LOAD moves memory into a register, you already know the sentence underneath: a control function, a colon, and a transfer." },
  { kind: 'para', text: "For the examination, this lesson's repeat mark is the trace: given a program and pinned initial values, predict every register after every pulse. The method is four moves, and they never change. First, read each statement's control function — a statement fires at a pulse only when its control is 1. Second, apply only the live statements; everything else holds. Third, writes land in destinations only — sources are never damaged. That is why R2 kept the pre-double copy 0101 while R1 became 1010. Fourth, audit the width: if the true result needs a fifth bit, the register keeps the low four and the lost MSB sets the flag — from 1010, doubling keeps 0100 and V = 1. Two pulses, two registers, one flag: the examiner's version of this lesson fits in a margin, and the exercises below are its rehearsal." },
  // ======================================================================
  // QUIZ — V-DLD74 pinned key [3, 1, 4, 0, 2]
  // ======================================================================
  { kind: 'heading', text: 'Check yourself' },
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'The program T0: $R_2 \\leftarrow R_1$; T1: $R_1 \\leftarrow R_1 + R_1$ runs from $R_1 = 0101$ and $R_2 = 0000$. What do the two registers hold after both pulses?',
      options: [
        '$R_1 = 0101$, $R_2 = 0101$ — the copy lands and nothing else happens.',
        '$R_1 = 1010$, $R_2 = 0000$ — the double lands and R2 is untouched.',
        '$R_1 = 0101$, $R_2 = 1010$ — the copy doubles on its way into R2.',
        '$R_1 = 1010$, $R_2 = 0101$ — the double lands in R1 and the original survives in R2.',
        '$R_1 = 1010$, $R_2 = 1010$ — both registers end holding the double.',
      ],
      answer: 3,
      explain: "Correct — pulse T0 fires the copy first: R2 loads 0101 while R1 keeps 0101, because a transfer never damages its source. Then pulse T1 fires the add: $0101 + 0101 = 1010$ lands in R1 while R2 keeps its copy. So R1 = 1010 (10) and R2 = 0101 (5). Option 0 forgot that T1 ever fired — the second half of the program is not optional, and its control function is live at its own pulse. Option 1 forgot the copy: T0 wrote R2, and no statement ever clears it — so R2 cannot still be 0000. Option 2 doubles the wrong register: T1 writes R1, not R2, and R1 does not revert to 0101 after being overwritten. Option 4 writes R2 twice — the only statement touching R2 is T0, and it copies the pre-double word 0101, not the sum 1010.",
    },
    {
      q: 'The same machine runs with $R_1 = 1010$ (10) when pulse T1 fires. What does the 4-bit register end holding, and what happens to the fifth bit?',
      options: [
        '$R_1 = 10100$ — the register simply widens to five bits for this result.',
        '$R_1 = 0100$, and the lost MSB latches into the overflow flag — the register cannot hold 20.',
        '$R_1 = 1010$ — doubling a number this large is refused, so the register holds.',
        '$R_1 = 0101$ — the addition wraps around to the earlier clean witness.',
        '$R_1 = 0000$ with the flag set — the whole register clears on overflow.',
      ],
      answer: 1,
      explain: "Correct — $1010 + 1010 = 10100$ (20), but a 4-bit register holds only the 16 values 0…15. It keeps the low four bits, 0100, and the weight-16 MSB — the carry-out of 4.2's MSB stage — is wired to the overflow flag, so V = 1. Option 0 invents elasticity: the register is wired four flip-flops wide, and no microoperation grows hardware. Option 2 talks as if the machine could refuse: the pulse fires and the adder adds — hardware has no notion of 'too large', which is exactly why the flag must be wired. Option 3 confuses the witnesses: 0101 is the word that doubles cleanly to 1010 — it is the start of the clean run, not the truncation of 1010. Option 4 invents a clear-on-overflow behaviour no statement commands — the register keeps 0100, not 0000; the flag remembers what the register cannot.",
    },
    {
      q: 'In the Verilog-style descendant of $T_1:\\ R_1 \\leftarrow R_1 + R_1$, which construct carries the timing law — the promise that the transfer fires only at a clock pulse, and only if its control function is 1?',
      options: [
        'The if (T1) test — the guard alone owns both halves of the law.',
        'The + operator — addition is scheduled by its own operator.',
        'The semicolon that ends the statement — it terminates the transfer.',
        'The register name R1 on the left — the destination schedules its own write.',
        'The always @(posedge CP) block guarding the if (T1) test.',
      ],
      answer: 4,
      explain: "Correct — the always block owns the pulse. Its trigger list says @(posedge CP), so the statements inside wake only on the clock's rising edge; within that guard, if (T1) plays the control function. Together they are exactly the two-part timing law — control function 1 AND a clock pulse — that 7.1's clocked register discipline fixes. Option 0 carries only half the law: the if test is the control function, but without the always trigger it would evaluate continuously — the level-sensitive behaviour the clocked register was built to remove. Option 1 is the microoperation itself — grammar, not timing. Option 2 is punctuation: it ends the statement and carries no scheduling meaning at all. Option 3 names the destination register — which register is written says nothing about when the write is allowed to happen.",
    },
    {
      q: 'The statement $P:\\ R_2 \\leftarrow R_1$ transfers the copy exactly when?',
      options: [
        'When P = 1 at the arrival of a clock pulse — both conditions must hold together.',
        'The whole time P = 1, even between clock pulses.',
        'At every clock pulse, whether or not P = 1.',
        'When P = 0 at a clock pulse — the bar of P is part of the load enable.',
        'Only when R1 changes value while P = 1.',
      ],
      answer: 0,
      explain: "Correct — the colon binds a control function to a microoperation, and the semantics are 7.1's clocked register: the load enable needs the control function 1 AND a pulse. Between pulses the register holds, no matter what P does. Option 1 describes a level-sensitive load — the very behaviour the master clocked discipline exists to remove. Option 2 deletes the control function entirely: an ungated pulse train would copy R1 into R2 every pulse — a different and useless machine. Option 3 inverts the guard — P = 0 means the statement is simply off; a designer who wants the complemented condition writes it with a bar in the control function, and does not hope the hardware inverts it. Option 4 confuses the transfer with edge logic on the source — the destination's clocking is its own pulse discipline, and R1's value is irrelevant to when the load fires.",
    },
    {
      q: 'Which claim about register-transfer description is the honest one?',
      options: [
        'It fixes where each register sits on the silicon — placement is part of the notation.',
        'It makes checking unnecessary — a formal-looking notation cannot be wrong.',
        'It describes structure and timing; physical placement and the gate-level realisation belong to the synthesis flow of chapter 9.',
        'It replaces the clock — transfers described in RTL fire whenever their control functions are 1.',
        'It cannot express conditional transfers — only unconditional copies are writable.',
      ],
      answer: 2,
      explain: "Correct — the honest boundary: RTL names registers, paths, microoperations and their pulse timing — the what and the when — and deliberately stops there. Which gates realise each multiplexer, and where the cells sit, is synthesis, chapter 9's business. Option 0 claims a power the notation never had: placement is a physical-design output, not a statement's content. Option 1 over-trusts: checkable is not self-checking — the two-line program still had to be desk-walked pulse by pulse, and the truncation overflow was found by checking, not by trusting the notation. Option 3 re-opens the timing law and gets it backwards — the clock is the semantics of every transfer, not an optional decoration. Option 4 is the reverse of the truth: the conditional transfer (control function, colon, microoperation) is the heart of the grammar — the two-line program is nothing but conditionals.",
    },
  ] },
  // ======================================================================
  // EXERCISES — L1/L2/L3 with worked chains and solution figures
  // ======================================================================
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      {
        q: "Run the two-line program from the pinned start $R_1 = 0101$ (5) and $R_2 = 0000$. Write what both registers hold after each pulse. Show why the double is also a clean left shift. State the overflow flag at the end.",
        figures: [{ caption: "The clean run of the timeline: after pulse T0 the copy has written R2 = 0101 (highlighted) while R1 still holds 0101; after pulse T1 the adder has written R1 = 1010 (highlighted) while R2 keeps the copy. This run stays above the truncation panel, because no bit is lost.", svg: dld74DoublingSvg() }],
        solution: [
          "Take the pinned start: $R_1 = 0101$ (5), $R_2 = 0000$, and the program T0: $R_2 \\leftarrow R_1$ then T1: $R_1 \\leftarrow R_1 + R_1$ — one microoperation per pulse, each control function live only at its own pulse.",
          "So, at pulse T0 the copy fires: R2 loads 0101, and R1 keeps 0101 — a transfer never damages its source.",
          "Now, at pulse T1 the adder of 4.2 computes $0101 + 0101 = 1010$ and R1 loads the sum, while R2 keeps the copy 0101 untouched.",
          "Check the shift claim bit by bit: 1010 is 0101 moved one place left with 0 entering at the right — doubling is a left shift — and because 0101's MSB was 0, the shift lost nothing.",
          "Hence after both pulses: R1 = 1010 (10), R2 = 0101 (5), and the overflow flag V = 0 — the true result 10 sits inside the 16-value circle, so no bit fell off the end.",
        ],
        answer: "After T0: R2 = 0101; after T1: R1 = 1010 (10), R2 = 0101 (5); V = 0 — the double is a clean shl because the MSB of 0101 is 0.",
      },
      {
        q: "Now start the same machine at $R_1 = 1010$ (10) and fire pulse T1 alone: $R_1 \\leftarrow R_1 + R_1$. What does the register end holding? What happens to the fifth bit? And why is this the honest limit of fixed-width arithmetic?",
        solution: [
          "Take the statement as it stands: the adder is summoned with the register's own word, $1010 + 1010$, and the true sum is 10100 — twenty, in five bits.",
          "So, audit the width: the register is wired four bits wide and holds only the 16 values 0…15 — twenty is off the circle.",
          "Now, keep the low four bits — 0100 — and ask where the fifth bit went: it is the carry-out of 4.2's MSB stage, weight 16, with no cell to land in.",
          "Check against 1.3's fixed-width circle: 20 wraps to $20 - 16 = 4$, and 4 is exactly 0100 — the modular arithmetic and the truncation agree.",
          "Hence R1 = 0100 with the overflow flag V = 1: the register confesses it cannot hold 20, and the lost MSB, wired to the flag, is the confession — the honest limit of fixed-width arithmetic.",
        ],
        answer: "R1 = 0100 and V = 1 — the register keeps the low four bits of 10100; the lost weight-16 MSB latches into the overflow flag, because a 4-bit register cannot hold 20.",
      },
    ] },
    { level: 'L2', questions: [
      {
        q: "Translate the two-line program into Verilog-style HDL. Write the always block that realises T0: $R_2 \\leftarrow R_1$ and T1: $R_1 \\leftarrow R_1 + R_1$. Then say which HDL construct carries which part of each register-transfer statement.",
        figures: [{ caption: "One register-transfer statement beside its Verilog-style descendant, with the correspondence mapped: the control function T1 becomes the if test, the clock-pulse semantics becomes the always @(posedge CP) trigger, the transfer arrow becomes the nonblocking assignment, and the microoperation becomes the right-hand expression.", svg: dld74RtlToHdlSvg() }],
        solution: [
          "Take the timing law first: a transfer fires only when its control function is 1 at a clock pulse — and the always @(posedge CP) trigger is the construct that owns the pulse half of that law.",
          "So, the statements become guarded assignments: the control function T0 turns into if (T0) wrapping the copy, and T1 turns into if (T1) wrapping the add.",
          "Now, write the transfers as nonblocking assignments: R2 <= R1 and R1 <= R1 + R1 — the arrow ← and the symbol <= are the same transfer wearing two notations.",
          "Check the block against the trace: on the first rising edge, if (T0) is live so R2 receives 0101; on the second, if (T1) is live so R1 receives 1010 — the HDL run reproduces the RTL run register for register.",
          "Hence the correspondence, line for line: control function → if test; clock pulse → always trigger; transfer arrow → nonblocking assignment; microoperation → right-hand expression — RTL is the ancestor, and chapter 9 hands you the grown-up grammar.",
        ],
        answer: "always @(posedge CP) begin if (T0) R2 <= R1; if (T1) R1 <= R1 + R1; end — the if tests carry the control functions, the always trigger carries the pulse law, and the <= assignments carry the transfers.",
      },
      {
        q: "A bus-fed variant. Four source registers hold 0000, 0101, 1010 and 1111, and the 2-select-bit multiplexer of section 3 steers one of them onto the shared bus with select code 10. The program then runs T0: $R_1 \\leftarrow$ bus; T1: $R_1 \\leftarrow R_1 + R_1$. What does the bus carry, and how does the program end — register and flag?",
        figures: [{ caption: "The truncation half of the timeline: from R1 = 1010 the pulse T1 computes 1010 + 1010 = 10100 — the register keeps 0100, and the lost MSB, the weight-16 carry-out, sets the overflow flag V = 1.", svg: dld74DoublingSvg() }],
        solution: [
          "Take the bus census as pinned: 2 select bits steer 1 of the 4 source registers onto the highway, and the select code 10 picks the source holding 1010 — the bus carries 1010.",
          "So, pulse T0 fires the copy from the bus: R1 loads 1010, and the source register keeps its word — the bus is a highway, not a mover; reading it changes nothing.",
          "Now, pulse T1 doubles: the adder computes $1010 + 1010 = 10100$ — twenty — and the 4-bit register can hold only 0…15.",
          "Check the truncation: the register keeps the low four bits, 0100, and the lost MSB — the carry-out, weight 16 — sets the overflow flag V = 1.",
          "Hence the program ends with R1 = 0100 and V = 1: the bus chose 1010, 1010 chose to double, and doubling from an MSB of 1 always rings the overflow bell.",
        ],
        answer: "The bus carries 1010 (select code 10 of the four sources 0000, 0101, 1010, 1111); after T0, R1 = 1010; after T1, R1 = 0100 with V = 1 — the truncation-overflow witness.",
      },
    ] },
    { level: 'L3', questions: [
      {
        q: "The adder's double and the shifter's shl agree on 0101 — both leave 1010. Show the agreement. Then take the pinned word 1011: what does each microoperation leave in the register? And what exactly does the add give you that the bare shl does not?",
        solution: [
          "Take the clean case first: from R1 = 0101, T1 computes $0101 + 0101 = 1010$ — and shl moves the same word one place left with 0 entering at the right, giving 1010. The two microoperations agree register for register.",
          "So, this is no coincidence: adding a binary number to itself pushes every bit one place up — doubling IS a left shift, on every word, not just this one.",
          "Now, take 1011: the pinned four-shift table says shl 1011 → 0110, the MSB 1 falling off the left end — and since doubling is that same left shift, T1 leaves the register holding exactly 0110 as well, with the original MSB 1 the bit that fell.",
          "Check the difference: the true double of 1011 (11) is twice that — off the 4-bit circle — and the adder's MSB stage produces a carry-out, the lost 1, which a statement can wire to the flag; the bare shl drops the same bit on the floor and the register alone cannot tell you it happened.",
          "Hence both leave 0110, but the add ends with V = 1 — the lost MSB named and latched — while the shift ends silent: the named fifth bit is the whole difference, and it is why an overflow-aware doubling program doubles by add, not by shift.",
        ],
        answer: "Both leave 1010 from 0101 and both leave 0110 from 1011; the difference is the carry-out — the add latches the lost MSB into V = 1, the bare shl discards it: same register, different honesty.",
      },
      {
        q: "Rewrite the doubling program so the truncation can never pass silently. Replace T1 with a two-microoperation statement (the comma of section 2's grammar) that doubles R1 AND latches the carry-out into the overflow flag V. Write the new program. Trace both pinned runs — from $R_1 = 0101$ and from $R_1 = 1010$. Then say what later statements gain.",
        solution: [
          "Take the grammar first: section 2's comma lets one control function command several microoperations at the same pulse — they fire together or not at all.",
          "So, the rewrite: T1: $R_1 \\leftarrow R_1 + R_1,\\ V \\leftarrow c_{out}$ — the adder's MSB-stage carry-out is copied into the one-bit flag at the very pulse that loads the sum.",
          "Now, trace the clean run: from R1 = 0101, T0 gives R2 = 0101, then T1 loads $0101 + 0101 = 1010$ with $c_{out} = 0$ — so V = 0: doubled, preserved, and certified clean.",
          "Check the overflow run: from R1 = 1010, T1 computes $1010 + 1010 = 10100$, loads 0100, and the weight-16 MSB arrives as $c_{out} = 1$ — so V = 1: the register confesses the truncation instead of hiding it.",
          "Hence what later statements gain: V is now a readable signal, and a control function can test it — the conditional statement of section 2 is exactly the tool. The very next line could refuse to double when V = 1, or route the word to a wider register: the flag turns a silent wrap into a decision.",
        ],
        answer: "T0: $R_2 \\leftarrow R_1$; T1: $R_1 \\leftarrow R_1 + R_1,\\ V \\leftarrow c_{out}$ — from 0101: R1 = 1010, V = 0; from 1010: R1 = 0100, V = 1, and every later control function can read the confession.",
      },
    ] },
  ] },
]

// ---------------------------------------------------------------------------
// Lesson 7.4 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson74: Lesson = {
  id: 'dld-register-transfer-language',
  number: '7.4',
  title: 'Register-Transfer: the Machine Language of Design',
  concepts: ['the notation wall: why logic diagrams stop communicating', 'the statement grammar: control function, colon, microoperation', 'the timing law: an operation fires at a clock pulse when its control is 1', 'the shared bus and the multiplexer select census', 'the microoperation triad: arithmetic, logic, shift', 'the four-shift distinction: the wrap bit is the whole difference', 'the doubling program and the truncation-overflow witness'],
  objectives: ['read a register-transfer statement out loud, with both of its timing conditions', 'use the grammar census to name registers and write conditional transfers', 'price the bus against private wiring, and say why the bus wins', 'run the arithmetic census, including the 2’s-complement subtraction route', 'tell shl, shr, cil and cir apart on the witness word 1011', 'trace the two-line doubling program and name the overflow flag'],
  prerequisites: ['dld-register-family-shift-registers', 'dld-complements-and-signed-representation', 'dld-adders-subtractors'],
  sources: ['cs-dld-mano-ch7', 'cs-dld-nptel-seq'],
  blocks: [...blocks74a, ...blocks74b, ...blocks74c],
}

// ==================== seat 75 — part-dld75-a.ts ====================

// ---------------------------------------------------------------------------
// Seat 7.5 — part A (sections 1-2 of the arc): the timing problem stated
// (control units need distinguishable one-interval phases); the ring counter —
// the pinned trace 1000 -> 0100 -> 0010 -> 0001 -> 1000, the zero-decoder
// economy, the duty law, the honest lockout audit (the 6-orbit census
// 1, 1, 2, 4, 4, 4) and the clear-then-preset ritual.
// Builders defined here: dld75RingSvg (PLACED in this part) and
// dld75JohnsonSvg (placed by part b, which CALLS it). CS RUN 30 swarm.
// ---------------------------------------------------------------------------

// The ring trace panel: CP with pulses 0..7 numbered, and the four flip-flop
// outputs Q3..Q0 on the shared x-grid — the single stored 1 walks one stage
// per pulse, so each output is high exactly one interval in four. The inset
// sorts all sixteen words into the six orbits of the rotate-right map
// (sizes 1, 1, 2, 4, 4, 4), with the ring orbit boxed and the adjacent-pair
// orbit — where a stray 0110 circulates forever — flagged.
export function dld75RingSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const grid = '#94a3b8'
  const warn = '#d97706'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const x0 = 72, x1 = 558, iw = 54 // 9 columns: the preset interval + 8 pulse intervals
  const wave = (highs: [number, number][], yH: number, yL: number): string => {
    let p = `M ${x0} ${yL}`
    for (const [a, b] of highs) p += ` H ${a} V ${yH} H ${b} V ${yL}`
    return p + ` H ${x1}`
  }
  const rise = (k: number) => x0 + iw * (k + 1) // rising edge of pulse k
  let s = ''
  s += `<svg viewBox="0 0 880 470" role="img" aria-label="Ring counter timing chart: CP with pulses 0 to 7 numbered, and outputs Q3, Q2, Q1, Q0 on a shared grid — the single stored 1 walks 1000 to 0100 to 0010 to 0001 and back to 1000, each output high exactly one interval in four; the inset lists the six orbits of the rotate-right map, sizes 1, 1, 2, 4, 4 and 4, with the ring orbit highlighted and the adjacent-pair orbit containing 0110 flagged">`
  s += `<text x="315" y="22" text-anchor="middle" ${font} font-size="13" font-weight="600" fill="${ink}" ${halo}>The ring counter — one circulating 1, four phases</text>`
  s += `<text x="315" y="39" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>each Q is high exactly one interval in four — the duty law, drawn</text>`
  // shared grid: one boundary per column edge
  for (let k = 0; k <= 8; k++) {
    const gx = x0 + iw * k
    s += `<line x1="${gx}" y1="44" x2="${gx}" y2="292" stroke="${grid}" stroke-width="0.75" stroke-opacity="0.35"></line>`
  }
  // CP: step squares, high 27 px per pulse
  let cp = `M ${x0} 82`
  for (let k = 0; k < 8; k++) {
    const x = rise(k)
    cp += ` H ${x} V 46 H ${x + 27} V 82`
  }
  cp += ` H ${x1}`
  s += `<path d="${cp}" fill="none" stroke="${ink}" stroke-width="1.8" stroke-linejoin="round"></path>`
  for (let k = 0; k < 8; k++) {
    s += `<text x="${rise(k) + 13}" y="100" text-anchor="middle" ${font} font-size="10.5" font-weight="600" fill="${ink}" ${halo}>${k}</text>`
    s += `<circle cx="${rise(k)}" cy="64" r="3.2" fill="${accent}"></circle>`
  }
  // flip-flop waveforms, top to bottom Q3..Q0 — the 1 walks down the panel
  const traces: { label: string; yH: number; yL: number; highs: [number, number][] }[] = [
    { label: 'Q3 · T0', yH: 126, yL: 162, highs: [[x0, 126], [288, 342], [504, 558]] },
    { label: 'Q2 · T1', yH: 168, yL: 204, highs: [[126, 180], [342, 396]] },
    { label: 'Q1 · T2', yH: 210, yL: 246, highs: [[180, 234], [396, 450]] },
    { label: 'Q0 · T3', yH: 252, yL: 288, highs: [[234, 288], [450, 504]] },
  ]
  for (const t of traces) {
    s += `<path d="${wave(t.highs, t.yH, t.yL)}" fill="none" stroke="${ink}" stroke-width="1.8" stroke-linejoin="round"></path>`
    s += `<text x="64" y="${(t.yH + t.yL) / 2 + 4}" text-anchor="end" ${font} font-size="12.5" font-weight="600" fill="${ink}" ${halo}>${t.label}</text>`
  }
  s += `<text x="64" y="68" text-anchor="end" ${font} font-size="12.5" font-weight="600" fill="${ink}" ${halo}>CP</text>`
  // the register word under each column — the pinned trace, twice round
  s += `<text x="64" y="312" text-anchor="end" ${font} font-size="11.5" font-style="italic" fill="${muted}" ${halo}>state</text>`
  const states = ['1000', '0100', '0010', '0001', '1000', '0100', '0010', '0001', '1000']
  for (let k = 0; k < 9; k++) {
    s += `<text x="${x0 + iw * k + iw / 2}" y="312" text-anchor="middle" ${font} font-size="10.5" font-weight="600" fill="${ink}" ${halo}>${states[k]}</text>`
  }
  s += `<text x="315" y="338" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>one phase high in every interval — the four phases partition the clock</text>`
  // ---- inset: the orbit census of the rotate-right map ----
  s += `<rect x="576" y="34" width="292" height="414" rx="10" fill="${accent}" fill-opacity="0.05" stroke="${accent}" stroke-opacity="0.35" stroke-width="1"></rect>`
  s += `<text x="722" y="60" text-anchor="middle" ${font} font-size="13" font-weight="600" fill="${ink}" ${halo}>Orbit census — the rotate-right map</text>`
  s += `<text x="722" y="78" text-anchor="middle" ${font} font-size="10.5" fill="${muted}" ${halo}>16 states, 6 orbits — sizes 1, 1, 2, 4, 4, 4</text>`
  const orbits: { badge: string; walk: string; note: string; style: 'base' | 'ring' | 'warn' }[] = [
    { badge: 'size 1', walk: '0000', note: 'weight 0 — a fixed point', style: 'base' },
    { badge: 'size 1', walk: '1111', note: 'weight 4 — a fixed point', style: 'base' },
    { badge: 'size 2', walk: '1010 → 0101', note: 'the alternating pair', style: 'base' },
    { badge: 'size 4', walk: '1000 → 0100 → 0010 → 0001', note: 'single 1 — the ring itself', style: 'ring' },
    { badge: 'size 4', walk: '1110 → 0111 → 1011 → 1101', note: 'single 0 — the ring’s mirror', style: 'base' },
    { badge: 'size 4', walk: '1100 → 0110 → 0011 → 1001', note: 'adjacent pairs — 0110 is stranded', style: 'warn' },
  ]
  for (let i = 0; i < orbits.length; i++) {
    const o = orbits[i]
    const ry = 90 + 51 * i
    const fill = o.style === 'ring' ? accent : o.style === 'warn' ? warn : muted
    const fo = o.style === 'ring' ? 0.1 : o.style === 'warn' ? 0.08 : 0.05
    const so = o.style === 'ring' ? 1 : o.style === 'warn' ? 0.8 : 0.45
    const sw = o.style === 'ring' ? 1.4 : o.style === 'warn' ? 1.2 : 1
    s += `<rect x="588" y="${ry}" width="268" height="46" rx="6" fill="${fill}" fill-opacity="${fo}" stroke="${o.style === 'base' ? grid : fill}" stroke-opacity="${so}" stroke-width="${sw}"></rect>`
    s += `<rect x="596" y="${ry + 10}" width="46" height="26" rx="6" fill="none" stroke="${o.style === 'base' ? grid : fill}" stroke-opacity="${o.style === 'base' ? 0.7 : 0.9}" stroke-width="1.1"></rect>`
    s += `<text x="619" y="${ry + 27}" text-anchor="middle" ${font} font-size="9.5" font-weight="600" fill="${o.style === 'base' ? muted : fill}" ${halo}>${o.badge}</text>`
    s += `<text x="650" y="${ry + 22}" ${font} font-size="11" font-weight="600" fill="${ink}" ${halo}>${o.walk}</text>`
    s += `<text x="650" y="${ry + 39}" ${font} font-size="10" fill="${o.style === 'warn' ? warn : muted}" ${halo}>${o.note}</text>`
  }
  s += `<text x="722" y="412" text-anchor="middle" ${font} font-size="11.5" font-weight="600" fill="${ink}" ${halo}>1 + 1 + 2 + 4 + 4 + 4 = 16 states</text>`
  s += `<text x="722" y="430" text-anchor="middle" ${font} font-size="10" font-style="italic" fill="${muted}" ${halo}>rotation preserves weight — orbits never mix</text>`
  s += `</svg>`
  return s
}

// The Johnson switch-tail staircase: CP with pulses 0..15 numbered and the
// four outputs Q3..Q0 on the shared grid — with SI = Q0′ the register walks
// 0000, 1000, 1100, 1110, 1111, 0111, 0011, 0001 and back to 0000, so each
// stage rises one pulse after the one above it: a staircase, two laps drawn.
// Defined here per the registry; PLACED by part b of this seat.
export function dld75JohnsonSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const grid = '#94a3b8'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const x0 = 84, x1 = 866, iw = 46 // 17 columns: the 0000 interval + 16 pulse intervals
  const wave = (highs: [number, number][], yH: number, yL: number): string => {
    let p = `M ${x0} ${yL}`
    for (const [a, b] of highs) p += ` H ${a} V ${yH} H ${b} V ${yL}`
    return p + ` H ${x1}`
  }
  const rise = (k: number) => x0 + iw * (k + 1) // rising edge of pulse k
  let s = ''
  s += `<svg viewBox="0 0 880 356" role="img" aria-label="Johnson switch-tail timing chart over 16 pulses: CP numbered 0 to 15 and outputs Q3, Q2, Q1, Q0 on a shared grid — each stage rises one pulse after the one above it, walking 0000, 1000, 1100, 1110, 1111, 0111, 0011, 0001 and back to 0000, two full laps drawn">`
  s += `<text x="475" y="22" text-anchor="middle" ${font} font-size="13" font-weight="600" fill="${ink}" ${halo}>The Johnson switch-tail — the staircase walk</text>`
  s += `<text x="475" y="39" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>SI = Q0′: the complement of the tail feeds the head — 8 states per lap, two laps drawn</text>`
  for (let k = 0; k <= 16; k++) {
    const gx = x0 + iw * k
    s += `<line x1="${gx}" y1="44" x2="${gx}" y2="292" stroke="${grid}" stroke-width="0.75" stroke-opacity="0.35"></line>`
  }
  let cp = `M ${x0} 82`
  for (let k = 0; k < 16; k++) {
    const x = rise(k)
    cp += ` H ${x} V 46 H ${x + 23} V 82`
  }
  cp += ` H ${x1}`
  s += `<path d="${cp}" fill="none" stroke="${ink}" stroke-width="1.8" stroke-linejoin="round"></path>`
  for (let k = 0; k < 16; k++) {
    s += `<text x="${rise(k) + 11.5}" y="100" text-anchor="middle" ${font} font-size="10.5" font-weight="600" fill="${ink}" ${halo}>${k}</text>`
    s += `<circle cx="${rise(k)}" cy="64" r="3.2" fill="${accent}"></circle>`
  }
  const traces: { label: string; yH: number; yL: number; highs: [number, number][] }[] = [
    { label: 'Q3', yH: 126, yL: 162, highs: [[130, 314], [498, 682]] },
    { label: 'Q2', yH: 168, yL: 204, highs: [[176, 360], [544, 728]] },
    { label: 'Q1', yH: 210, yL: 246, highs: [[222, 406], [590, 774]] },
    { label: 'Q0', yH: 252, yL: 288, highs: [[268, 452], [636, 820]] },
  ]
  for (const t of traces) {
    s += `<path d="${wave(t.highs, t.yH, t.yL)}" fill="none" stroke="${ink}" stroke-width="1.8" stroke-linejoin="round"></path>`
    s += `<text x="76" y="${(t.yH + t.yL) / 2 + 4}" text-anchor="end" ${font} font-size="12.5" font-weight="600" fill="${ink}" ${halo}>${t.label}</text>`
  }
  s += `<text x="76" y="68" text-anchor="end" ${font} font-size="12.5" font-weight="600" fill="${ink}" ${halo}>CP</text>`
  s += `<text x="76" y="312" text-anchor="end" ${font} font-size="11.5" font-style="italic" fill="${muted}" ${halo}>state</text>`
  const words = ['0000', '1000', '1100', '1110', '1111', '0111', '0011', '0001', '0000', '1000', '1100', '1110', '1111', '0111', '0011', '0001', '0000']
  for (let k = 0; k < 17; k++) {
    s += `<text x="${x0 + iw * k + iw / 2}" y="312" text-anchor="middle" ${font} font-size="10" font-weight="600" fill="#64748b" ${halo}>${words[k]}</text>`
  }
  s += `<text x="475" y="338" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>each Q rises one pulse after the one above it — every trace is high 4 of every 8 pulses</text>`
  s += `</svg>`
  return s
}

export const blocks75a: Block[] = [
  { kind: 'heading', text: '7.5 Why Machines Need Phases That Take Turns' },
  { kind: 'para', text: 'Lesson 7.4 ended with a program. Two lines of register-transfer language — $T_0$: $R2 \\leftarrow R1$, then $T_1$: $R1 \\leftarrow R1 + R1$ — copied a word and then doubled it. The doubling was pure arithmetic: $0101 + 0101 = 1010$. But the two lines were written against a promise the book had not yet cashed: where do $T_0$ and $T_1$ come from? A control unit is the same promise at scale. Think of a teacher leading a class through a craft project. First cut. Then fold. Then glue. One step at a time, and never two at once. To run any program the control unit must fetch, then decode, then execute, then write the result back — step 1, then step 2, then step 3, in that order, lap after lap. Each step is a bundle of micro-operations. Each bundle must be commanded on at its moment, and commanded off before the next step begins. So the machine needs a row of signals that take turns. This lesson builds them.' },
  { kind: 'para', text: 'State the requirements precisely, because the precision decides the hardware. A **timing signal** — call them $T_0, T_1, T_2, \\ldots$ — must pass three tests. First, it must be *on for exactly one clock interval*: one full pulse of the master clock. Why? So that a micro-operation is commanded once and completely — never twice, never half-way. Second, it must be *distinguishable* from its neighbours: $T_0$ high while $T_1$ and $T_2$ stay low, so that no two steps of the program fire together. Third, it must *repeat*: the phases come back in the same order every lap, because programs are loops. Now meet a new word. The fraction of its period that a signal spends high is its **duty cycle** — on time divided by period. Picture a lighthouse: on for a short blink, off for a long wait. The blink’s share of the whole cycle is its duty cycle. A phase generator is duty-poor by design: with $n$ phases taking turns, each carries duty $1/n$. So the problem of this lesson is fixed. Manufacture $n$ such phases from the least hardware. Then audit the machine honestly.' },
  { kind: 'para', text: 'Two instruments solve it, and they rhyme with everything the chapter has built. The first is the **ring family**: a shift register — 7.1’s row of flip-flops, shifting one stage per pulse — closed into a circle by feeding the serial output back to the serial input. A single stored 1 circulates forever, and every stage’s output is directly one phase. The second is the **counter-plus-decoder family**: 7.2’s counter walks a register through its codes while 5.3’s decoder stands beside it like a translator — each code in, exactly one asserted output line out. The two families bargain differently. The ring spends flip-flops to save gates. The counter-plus-decoder spends gates to save flip-flops. Here the chapter’s title word lands: a machine that repeats a cycle of length $n$ is a modulo-$n$ machine. So the timing designer’s first act is to choose $n$ — how many phases the program needs. Only then comes the second act: choose the family that manufactures them.' },
  { kind: 'list', items: [
    '**The ring family — flip-flops as phases:** close 7.1’s shift register into a circle and preset one 1. Now each of the $n$ flip-flop outputs is directly one timing signal: $n$ phases, zero decode gates, duty $1/n$ each.',
    '**The counter-plus-decoder family — codes as phases:** 7.2’s binary counter walks the same four flip-flops through all 16 codes while 5.3’s decoder picks each code apart. That buys up to 16 phases, at the decoder’s pinned price — 64 gate-input literals for the 4-to-16 decode.',
    '**The question that organises this lesson:** how many phases does a flip-flop buy, and what does a phase cost to decode? The ring and the decoder sit at the two ends of that ledger. The Johnson switch-tail of the next section lands between them.',
  ] },
  { kind: 'heading', text: 'The ring counter: a shift register that tells time' },
  { kind: 'para', text: 'Now build the ring, step by step. Take the four-flip-flop serial shift register of 7.1 — stages $Q_3\\,Q_2\\,Q_1\\,Q_0$, shifting right — and close the loop: connect the serial output $Q_0$ back to the serial input. The tail now feeds the head, so nothing is ever shifted out and lost. The register runs circulate-right on every pulse. It is exactly the rotation hardware of 7.1’s serial-transfer law, in which the witness word $A = 1011$ returned home after 4 pulses because a rotation loses no bits. The same law will keep our timing word circulating for as long as the power holds. Next, store exactly one 1: preset $Q_3Q_2Q_1Q_0 = 1000$. From that state the machine has no further choice. Each pulse walks the 1 one stage to the right, and the pinned trace follows: $1000 \\to 0100 \\to 0010 \\to 0001$. Then the fourth pulse carries the 1 out of $Q_0$ and straight back into $Q_3$ through the feedback wire: $1000$ again.' },
  { kind: 'para', text: 'Now the economy, which is the entire sales pitch. Read the four outputs as they stand. $Q_3$ is high during the $1000$ interval and low for the other three. $Q_2$ is high exactly during $0100$. $Q_1$ exactly during $0010$. $Q_0$ exactly during $0001$. So name the phases after the flip-flops that produce them — $T_0 = Q_3$, $T_1 = Q_2$, $T_2 = Q_1$, $T_3 = Q_0$ — and the timing-signal problem is solved outright: **each flip-flop output is a timing signal, with no decoder at all**. The register needs no translator, because its state is its own decode. Now contrast the family it beats on gates. 5.3’s literal law prices a 4-to-16 decoder at 64 gate-input literals. Even the modest 2-to-4 decode of the closing section costs 8. The ring pays zero. Zero!' },
  { kind: 'para', text: 'The duty law falls straight out of the walk. Each phase is asserted during exactly one interval of the 4-pulse lap, so each runs duty 1 in 4 — 25%. And the four phases partition the clock: exactly one of them is high at any moment. Can you see why a control unit loves that? Its steps must not overlap — and here they cannot. Generalise: $n$ flip-flops in a ring give $n$ phases, each of duty $1/n$. But watch the ring’s weak axis too. The phases-per-flip-flop yield is low, because 7.2’s counter extracts 16 distinguishable codes from the same four flip-flops — a decoder’s worth of phases hiding behind four bits. Seen in the frequency domain, each phase line emits one pulse per lap, one every 4 clock pulses. The closing section ANDs such a phase with CP to clock a serial transfer. That is 7.1’s shift chain riding a timed phase.' },
  { kind: 'formula', name: 'The ring duty law', latex: '\\text{duty}(T_i) = \\frac{\\text{on time}}{\\text{period}} = \\frac{1}{n}', note: 'One picture for this law: an $n$-flip-flop ring makes $n$ phases, each asserted exactly one pulse in every $n$. Duty $1/n$ — one in four, 25%, for the 4-stage ring of this section.' },
  { kind: 'table', caption: 'The ring’s four phases. Each one is a flip-flop output. Each one is high during exactly one of the four states of the lap, and the four together partition the clock. The state column is the pinned trace.', head: ['Phase', 'Produced by', 'Register state during the phase', 'Duty'], rows: [
    ['$T_0$', '$Q_3$', '$1000$', '1 pulse in 4 (25%)'],
    ['$T_1$', '$Q_2$', '$0100$', '1 pulse in 4 (25%)'],
    ['$T_2$', '$Q_1$', '$0010$', '1 pulse in 4 (25%)'],
    ['$T_3$', '$Q_0$', '$0001$', '1 pulse in 4 (25%)'],
  ] },
  { kind: 'figure', caption: 'The ring counter timing panel: CP with pulses 0 to 7 numbered, and the flip-flop outputs $Q_3$, $Q_2$, $Q_1$, $Q_0$ lined up on the shared grid. The single stored 1 walks one stage per pulse through $1000 \\to 0100 \\to 0010 \\to 0001 \\to 1000$, and each output is high exactly one interval in four (duty 25%). The inset sorts all 16 words into the six orbits of the rotate-right map — sizes 1, 1, 2, 4, 4, 4. The ring’s orbit is boxed, and the adjacent-pair orbit — where a stray $0110$ circulates forever — is flagged. Look left for timing made visible; look right for the honest price.', svg: dld75RingSvg() },
  { kind: 'para', text: 'Read the panel against the census inset. Along the timing grid the four traces never overlap and never idle: in every column exactly one of $Q_3, Q_2, Q_1, Q_0$ is high. And which one? It steps to the right, pulse after pulse — the 1 leaves $Q_3$ at pulse 0, returns at pulse 3, leaves again at pulse 4. The accent dots mark the counted edges: every rising edge of CP is a shift, and the walk is locked to them. In the inset, the same sixteen words are sorted into their six orbits. The ring’s orbit is boxed. The orbit holding $0110$ is flagged — that is where a careless power-up strands the machine. The figure is the section in one image: on the left, timing made visible; on the right, the honest price.' },
  { kind: 'example', title: 'Illustration 1. The ring walk, pulse by pulse', steps: [
    'Take the ring exactly as the preset ritual leaves it: $Q_3Q_2Q_1Q_0 = 1000$. So $T_0 = Q_3$ is asserted, and $T_1$, $T_2$, $T_3$ are silent. Step 1 of whatever program this control unit runs is live.',
    'So, pulse 0 arrives. Every stage loads its left neighbour’s value, and $Q_3$ loads the feedback wire $SI = Q_0 = 0$. The 1 leaves $Q_3$ and lands in $Q_2$. The register reads $0100$, and phase $T_1$ takes over from $T_0$ exactly on the counted edge.',
    'Now, pulse 1 walks the 1 into $Q_1$: the register reads $0010$, $T_2$ asserted. Pulse 2 walks it into $Q_0$: $0001$, $T_3$ asserted. Three pulses, three clean hand-offs, no overlap anywhere.',
    'Hence pulse 3 closes the lap. The tail feeds the head, $SI = Q_0 = 1$. So $Q_3$ loads a 1 while $Q_2$, $Q_1$ and $Q_0$ each load a 0. The register returns to $1000$, and $T_0$ is live again — exactly 4 pulses after it first went high.',
    'Check the duty ledger over the 8 intervals that follow pulses 0 through 7. $T_0$ is high in exactly 2 of them — after pulse 3 and after pulse 7 — one in every 4. And $T_1$, $T_2$, $T_3$ run the same ledger, offset one pulse each.',
    'So the whole machine is the pinned trace — $1000 \\to 0100 \\to 0010 \\to 0001 \\to 1000$, repeating every 4 pulses. Four distinguishable phases, duty 1 in 4 each, and not a decoder gate in sight.',
  ], answer: 'The ring walks $1000 \\to 0100 \\to 0010 \\to 0001 \\to 1000$, one stage per pulse, lap after lap. Four phases, each on one pulse in four — taken straight off the flip-flop outputs.' },
  { kind: 'terms', items: [
    { term: 'Ring counter', def: 'a shift register closed into a circle: its serial output feeds back to its serial input, and a single stored 1 is preset so the 1 circulates one stage per pulse. Each flip-flop output serves directly as one timing phase — with no decoder.' },
    { term: 'Timing signal', def: 'a control line that is on for exactly one clock interval per cycle and is easy to tell apart from every other phase — the $T_0$, $T_1$, $T_2$, … lines a control unit uses to schedule its micro-operations, one step per line.' },
    { term: 'Duty cycle', def: 'the share of one full period that a repeating signal stays on — on time divided by period. Each phase of an $n$-stage ring runs at duty $1/n$: one pulse in four (25%) for the 4-stage ring.' },
    { term: 'Lockout', def: 'the failure you get when a machine’s power-up state may lie outside its intended cycle. With the ring, twelve of the sixteen states belong to other orbits of the rotation, and a machine that wakes in one of them never produces a timing phase. The cure is the clear-then-preset ritual.' },
  ] },
  { kind: 'heading', text: 'The lockout defect: counting all sixteen states honestly' },
  { kind: 'para', text: 'Now the honest audit — the reason this section carries a warning. The register we pressed into service owns 16 states: every 4-bit word from $0000$ to $1111$. The ring uses exactly 4 of them. What happens in the other twelve? The question is not pedantry. At power-up, before any ritual, a bank of flip-flops wakes in an arbitrary word — the machine could open its eyes in any of the sixteen. So follow the map. The next state is always a rotation of the current state. And rotation preserves weight: moving bits around a circle neither creates a 1 nor destroys one. So the 16 states split into orbits that never touch. The engine’s census is pinned: six orbits, of sizes 1, 1, 2, 4, 4 and 4. Check the sum: $1 + 1 + 2 + 4 + 4 + 4 = 16$. Every state accounted for.' },
  { kind: 'derivation', title: 'The lockout census: six orbits under rotation', statement: 'The 4-bit ring walks only the four single-1 states. Apply the rotate-right map to all sixteen states and ask which of them ever reach the ring — that is, which share an orbit with $1000$.', steps: [
    { label: 'Weight is the invariant', formula: 'w(Q) = w(\\mathrm{rot}(Q))', explanation: 'a rotation moves every bit one stage around the circle. Nothing is created, nothing destroyed. So the number of 1s never changes — two states of different weights can never lie in the same orbit.' },
    { label: 'The fixed points', explanation: 'weight 0 and weight 4 each hold a single state: $0000$ rotates to $0000$, and $1111$ to $1111$. Two orbits of size 1, neither touching the ring.' },
    { label: 'Weight 2 splits by spacing', explanation: 'the six two-1 words divide by distance. The alternating pair circulates $1010 \\to 0101 \\to 1010$, an orbit of size 2. The adjacent pairs circulate $1100 \\to 0110 \\to 0011 \\to 1001 \\to 1100$, an orbit of size 4.' },
    { label: 'Weights 1 and 3 close the census', explanation: 'the four single-1 states form the ring itself — $1000 \\to 0100 \\to 0010 \\to 0001 \\to 1000$ — and the four single-0 states mirror them: $1110 \\to 0111 \\to 1011 \\to 1101 \\to 1110$.' },
    { label: 'The tally', formula: '1 + 1 + 2 + 4 + 4 + 4 = 16', explanation: 'six orbits account for all sixteen states, and exactly one of the six is the ring. The other twelve states — three-quarters of the power-up possibilities — are stranded outside it.' },
  ], result: 'Six orbits of sizes 1, 1, 2, 4, 4, 4 — and only one is the ring. A machine that wakes in the adjacent-pair orbit, a stray $0110$, circulates $0110 \\to 0011 \\to 1001 \\to 1100$ forever — and never reaches the ring.' },
  { kind: 'callout', tone: 'warn', title: 'Lockout: the ring is not self-correcting', text: 'Rotation preserves weight, so the sixteen power-up words fall into six orbits — sizes 1 ($0000$), 1 ($1111$), 2 (the alternating pair $1010$/$0101$), 4 (the ring of single 1s), 4 (the single-0 words), 4 (the adjacent pairs) — and no clock pulse leads between orbits. In five-year-old words: picture six merry-go-rounds that never stop. Each one spins its riders round and round. But you can never hop from one to another — whichever one you climbed on at power-up is the one you ride forever. Wake in $0110$ and the machine circulates $0110 \\to 0011 \\to 1001 \\to 1100$ forever: no phase ever goes high, no micro-operation ever fires, and nothing inside the machine can tell. 7.2’s BCD counter was luckier — its six unused codes re-entered the 10-state cycle within two pulses. The ring has no drift home; it must be preset. Counting the unused states and checking where each one flows is exactly the audit that GATE’s counter questions set as traps.' },
  { kind: 'para', text: 'The cure is 6.1’s direct inputs, returning precisely as promised there: asynchronous, clock-independent, and reserved for rituals. The power-up sequence has two strokes. First, a **master clear** pulses all four direct-clear lines together and drives the register to $0000$. Then a **preset** loads the single 1 — set the direct preset of $Q_3$ alone. That leaves $Q_3Q_2Q_1Q_0 = 1000$, inside the ring. From there the rotation law does the rest, and the trace of this section is guaranteed, pulse after pulse, for as long as the clock runs. Two disciplines from 6.1 carry over word for word. The ritual runs at power-up or at a deliberate restart — never mid-lap. The direct inputs override the clocked shift, so pulsing one while the machine is running would splice an arbitrary word into the rotation: a new orbit, chosen at random. And the census is what proves nothing cheaper suffices: no sequence of clock pulses can move the machine between orbits.' },
  { kind: 'para', text: 'Close the ledger. The ring buys four phases from four flip-flops at zero decode gates — the outputs are the phases — with duty exactly 1 in 4 per phase and the phases partitioning the clock. Once the ritual has set $1000$, the 4-pulse lap is locked in. Now the two bills it pays. Yield: $n$ phases from $n$ flip-flops is frugal, but frugal is not generous — the counter-plus-decoder family extracts 16 phases from the same four flip-flops, and the middle road ahead will double the ring’s take. And start-up: twelve of sixteen power-up states strand the machine. So the clear-then-preset ritual is not an option but a part of the design. The next section fixes the yield with one inverter’s worth of cleverness — feed the complement of the tail back, $SI = Q_0\'$, and the same four flip-flops walk $2n = 8$ states. The price? A decode bill and a lockout census of its own.' },
]

// ==================== seat 75 — part-dld75-b.ts ====================

// ---------------------------------------------------------------------------
// Seat 7.5 — PART b (the middle third, sections 3-4 of the arc):
//   3. THE JOHNSON SWITCH-TAIL — SI = Q0′, the pinned 8-state walk
//      0000 → 1000 → 1100 → 1110 → 1111 → 0111 → 0011 → 0001 → 0000, the
//      2n yield, and the two-orbit census (16 states = 8 + 8, the switch-tail
//      complementarity — half of all power-up words lock out).
//   4. THE JOHNSON DECODE — the boundary idea, the pinned two-literal
//      boundary decode table, the uniform-state honesty (0000 and 1111 admit
//      no two-literal product; their honest decodes are the four-literal
//      minterms), both decode honesty ledgers, and the cost census.
// Builders assigned to this part: dld75DecodeTableSvg (PLACED here) and
// dld75Johnson3Svg (defined per the registry; PLACED by part c). The Johnson
// waveform panel dld75JohnsonSvg is defined in part a and CALLED here.
// CS RUN 30 swarm.
// ---------------------------------------------------------------------------

// The boundary-decode gate diagram. The lap runs left to right through its
// eight states T0..T7 in walk order (the dashed ninth box is the wrap back to
// 0000); the paired dots inside each boundary state box mark the gated
// adjacent stages, and under each sits its two-input AND with the 1-side
// literal un-complemented and the 0-side literal complemented. The two
// uniform states carry dashed honesty notes instead of gates — no two-literal
// product reaches them, their honest decodes are the four-literal minterms.
// The inset runs the two decode honesty ledgers: Q3·Q0′ is not a decode at
// all (fires on three cycle states), and Q3·Q2′ is unique only within the
// cycle — it also fires on the second-orbit 1001, 1010, 1011.
export function dld75DecodeTableSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const warn = '#d97706'
  const danger = '#dc2626'
  const grid = '#94a3b8'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const t = (x: number, y: number, anchor: 'middle' | 'start', fs: number, fill: string, s: string, w = '') =>
    `<text x="${x}" y="${y}" ${font} text-anchor="${anchor}" font-size="${fs}"${w ? ` font-weight="${w}"` : ''} fill="${fill}" ${halo}>${s}</text>`
  type Col = { word: string; phase: string; kind: 'gate' | 'note'; a?: string; b?: string; dots?: number[]; l1?: string; m?: string }
  const cols: Col[] = [
    { word: '0000', phase: 'T0', kind: 'note', l1: 'no 1 to gate on', m: 'Q3′Q2′Q1′Q0′' },
    { word: '1000', phase: 'T1', kind: 'gate', a: 'Q3', b: 'Q2′', dots: [0, 1] },
    { word: '1100', phase: 'T2', kind: 'gate', a: 'Q2', b: 'Q1′', dots: [1, 2] },
    { word: '1110', phase: 'T3', kind: 'gate', a: 'Q1', b: 'Q0′', dots: [2, 3] },
    { word: '1111', phase: 'T4', kind: 'note', l1: 'no 0 to gate on', m: 'Q3Q2Q1Q0' },
    { word: '0111', phase: 'T5', kind: 'gate', a: 'Q2', b: 'Q3′', dots: [0, 1] },
    { word: '0011', phase: 'T6', kind: 'gate', a: 'Q1', b: 'Q2′', dots: [1, 2] },
    { word: '0001', phase: 'T7', kind: 'gate', a: 'Q0', b: 'Q1′', dots: [2, 3] },
  ]
  let s = ''
  s += `<svg viewBox="0 0 880 500" role="img" aria-label="The Johnson boundary decode drawn as gates: the eight lap states 0000, 1000, 1100, 1110, 1111, 0111, 0011, 0001 left to right with a dashed wrap box back to 0000; under each boundary state a two-input AND gate labelled with its two literals, the paired dots inside each state box marking the gated stages; the two uniform states 0000 and 1111 carry dashed notes with their four-literal minterms; the inset runs the two honesty ledgers: Q3 Q0-prime fires on three cycle states at once, and Q3 Q2-prime, a true decode of 1000 within the cycle, also fires on the second-orbit states 1001, 1010 and 1011.">`
  s += t(440, 20, 'middle', 13, ink, 'The Johnson boundary decode — one two-literal AND per phase', '600')
  s += t(440, 37, 'middle', 10.5, muted, 'each boundary state gates on its adjacent 1→0 pair; the two uniform states pay the four-literal minterm')
  for (let k = 0; k < 8; k++) {
    const c = cols[k]
    const bx = 48 + 89 * k
    const cx = bx + 36
    const uni = c.kind === 'note'
    s += `<rect x="${bx}" y="52" width="72" height="40" rx="6" fill="${uni ? warn : accent}" fill-opacity="${uni ? 0.06 : 0.07}" stroke="${uni ? warn : grid}" stroke-width="1.1"${uni ? ' stroke-dasharray="4 3"' : ''}></rect>`
    s += t(cx, 72, 'middle', 12.5, ink, c.word, '600')
    s += t(cx, 87, 'middle', 9.5, muted, c.phase)
    if (!uni && c.dots) for (const d of c.dots) s += `<circle cx="${cx + (d - 1.5) * 7.2}" cy="58" r="2.2" fill="${accent}"></circle>`
    s += `<line x1="${bx + 74}" y1="72" x2="${bx + 84}" y2="72" stroke="${ink}" stroke-width="1.2"></line>`
    s += `<polygon points="${bx + 83.5},69.3 ${bx + 83.5},74.7 ${bx + 88},72" fill="${ink}"></polygon>`
    s += `<line x1="${cx}" y1="94" x2="${cx}" y2="143" stroke="${grid}" stroke-width="0.75" stroke-dasharray="3 3"></line>`
    if (uni) {
      s += `<rect x="${cx - 42}" y="146" width="84" height="54" rx="6" fill="${warn}" fill-opacity="0.06" stroke="${warn}" stroke-width="1.1" stroke-dasharray="4 3"></rect>`
      s += t(cx, 161, 'middle', 8.5, warn, c.l1!, '600')
      s += t(cx, 175, 'middle', 8, muted, 'honest minterm —')
      s += t(cx, 189, 'middle', 9.5, ink, c.m!, '600')
    } else {
      const gx = cx - 20
      s += `<path d="M ${gx} 146 H ${gx + 22} A 18 18 0 0 1 ${gx + 22} 182 H ${gx} Z" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.5"></path>`
      s += `<line x1="${gx - 16}" y1="154" x2="${gx}" y2="154" stroke="${ink}" stroke-width="1.2"></line>`
      s += `<line x1="${gx - 16}" y1="174" x2="${gx}" y2="174" stroke="${ink}" stroke-width="1.2"></line>`
      s += `<line x1="${gx + 40}" y1="164" x2="${gx + 52}" y2="164" stroke="${ink}" stroke-width="1.2"></line>`
      s += t(gx - 8, 150, 'middle', 9, ink, c.a!)
      s += t(gx - 8, 170, 'middle', 9, ink, c.b!)
      s += t(gx + 46, 158, 'middle', 9.5, accent, c.phase, '600')
    }
  }
  s += `<rect x="760" y="52" width="72" height="40" rx="6" fill="none" stroke="${muted}" stroke-width="1.1" stroke-dasharray="4 3"></rect>`
  s += t(796, 72, 'middle', 12.5, muted, '0000', '600')
  s += t(796, 87, 'middle', 9.5, muted, 'wrap → T0')
  s += t(440, 212, 'middle', 10, muted, 'the six two-literal ANDs sit under their boundary states — dashed notes under the two uniform states')
  // ---- inset: the two decode honesty ledgers ----
  s += `<rect x="48" y="226" width="784" height="252" rx="10" fill="${accent}" fill-opacity="0.05" stroke="${accent}" stroke-opacity="0.35" stroke-width="1"></rect>`
  s += t(440, 252, 'middle', 12.5, ink, 'The decode honesty ledgers — every product checked against all 16 states', '600')
  s += `<path d="M 84 282 H 106 A 14 14 0 0 1 106 310 H 84 Z" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.2"></path>`
  s += `<line x1="70" y1="289" x2="84" y2="289" stroke="${ink}" stroke-width="1.2"></line>`
  s += `<line x1="70" y1="303" x2="84" y2="303" stroke="${ink}" stroke-width="1.2"></line>`
  s += `<line x1="120" y1="296" x2="132" y2="296" stroke="${ink}" stroke-width="1.2"></line>`
  s += t(77, 285, 'middle', 8, ink, 'Q3')
  s += t(77, 299, 'middle', 8, ink, 'Q0′')
  s += `<line x1="88" y1="284" x2="116" y2="308" stroke="${danger}" stroke-width="2"></line>`
  s += `<line x1="88" y1="308" x2="116" y2="284" stroke="${danger}" stroke-width="2"></line>`
  s += t(102, 326, 'middle', 8.5, danger, 'rejected', '600')
  s += t(150, 288, 'start', 11, ink, 'Ledger 1 — Q3·Q0′ is NOT a Johnson decode', '600')
  s += t(150, 306, 'start', 10, ink, 'it fires on three cycle states at once —')
  const b1 = ['1000', '1100', '1110']
  for (let i = 0; i < 3; i++) {
    const x = 150 + i * 52
    s += `<rect x="${x}" y="318" width="46" height="20" rx="4" fill="${danger}" fill-opacity="0.08" stroke="${danger}" stroke-opacity="0.5" stroke-width="1"></rect>`
    s += t(x + 23, 332, 'middle', 10, ink, b1[i], '600')
  }
  s += t(310, 332, 'start', 9.5, muted, 'and on the unused 1010 — second orbit')
  s += t(150, 350, 'start', 9.5, muted, 'the literals sit on the register’s two ends — a decode must sit on an adjacent 1→0 pair')
  s += `<line x1="64" y1="362" x2="816" y2="362" stroke="${grid}" stroke-width="0.6" stroke-opacity="0.5"></line>`
  s += `<path d="M 84 380 H 106 A 14 14 0 0 1 106 408 H 84 Z" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.2"></path>`
  s += `<line x1="70" y1="387" x2="84" y2="387" stroke="${ink}" stroke-width="1.2"></line>`
  s += `<line x1="70" y1="401" x2="84" y2="401" stroke="${ink}" stroke-width="1.2"></line>`
  s += `<line x1="120" y1="394" x2="132" y2="394" stroke="${ink}" stroke-width="1.2"></line>`
  s += t(77, 383, 'middle', 8, ink, 'Q3')
  s += t(77, 397, 'middle', 8, ink, 'Q2′')
  s += `<circle cx="139" cy="394" r="8" fill="${warn}" fill-opacity="0.15" stroke="${warn}" stroke-width="1.2"></circle>`
  s += t(139, 398, 'middle', 10, warn, '!', '600')
  s += t(102, 424, 'middle', 8.5, warn, 'unique in cycle', '600')
  s += t(102, 436, 'middle', 8.5, warn, 'leaks to orbit 2', '600')
  s += t(150, 386, 'start', 11, ink, 'Ledger 2 — Q3·Q2′ does decode 1000, but only within the cycle', '600')
  s += t(150, 404, 'start', 10, ink, 'it also fires on three states of the second orbit:')
  const b2 = ['1001', '1010', '1011']
  for (let i = 0; i < 3; i++) {
    const x = 150 + i * 52
    s += `<rect x="${x}" y="416" width="46" height="20" rx="4" fill="${warn}" fill-opacity="0.08" stroke="${warn}" stroke-opacity="0.5" stroke-width="1"></rect>`
    s += t(x + 23, 430, 'middle', 10, ink, b2[i], '600')
  }
  s += t(310, 430, 'start', 9.5, muted, 'all on the stranded lap')
  s += t(150, 448, 'start', 9.5, muted, 'the lockout correction must cover the second orbit — the power-up clear is part of the decode’s warranty')
  s += t(440, 466, 'middle', 10.5, muted, 'a Johnson decode owes two proofs — unique within the cycle, and silent on every other orbit')
  s += `</svg>`
  return s
}

// The 3-bit Johnson mod-6 ladder (defined per the registry; PLACED by part c).
// The six states of the main cycle — 000 → 100 → 110 → 111 → 011 → 001 — sit
// on a hexagon, one pulse per arrow, each carrying its phase name T0..T5 and
// its decode chip at the state's boundary (the two uniform states 000 and
// 111 carry dashed minterm chips). At the right, the odd-n defect: the two
// excluded words form the stuck two-cycle 010 ↔ 101, and the dashed forced
// reset — detect 101 = Q2·Q1′·Q0 and clear — re-enters the main cycle at 000.
export function dld75Johnson3Svg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const warn = '#d97706'
  const danger = '#dc2626'
  const grid = '#94a3b8'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const t = (x: number, y: number, anchor: 'middle' | 'start', fs: number, fill: string, s: string, w = '') =>
    `<text x="${x}" y="${y}" ${font} text-anchor="${anchor}" font-size="${fs}"${w ? ` font-weight="${w}"` : ''} fill="${fill}" ${halo}>${s}</text>`
  const head = (x: number, y: number, ang: number, fill: string) => {
    const c = Math.cos(ang), sn = Math.sin(ang)
    const bx = x - 7 * c, by = y - 7 * sn
    const px = -sn * 3.8, py = c * 3.8
    return `<polygon points="${x},${y} ${bx + px},${by + py} ${bx - px},${by - py}" fill="${fill}"></polygon>`
  }
  type Nd = { w: string; t: string; x: number; y: number; chip: string; cw: number; ccx: number; ccy: number; uni?: boolean; l: [number, number, number, number] }
  const nd: Nd[] = [
    { w: '000', t: 'T0', x: 300, y: 147, chip: 'T0 = Q2′Q1′Q0′', cw: 104, ccx: 300, ccy: 96, uni: true, l: [300, 129, 300, 108] },
    { w: '100', t: 'T1', x: 402.2, y: 206, chip: 'T1 = Q2·Q1′', cw: 88, ccx: 466, ccy: 172, l: [428, 190, 432, 184] },
    { w: '110', t: 'T2', x: 402.2, y: 324, chip: 'T2 = Q1·Q0′', cw: 88, ccx: 466, ccy: 358, l: [428, 340, 432, 346] },
    { w: '111', t: 'T3', x: 300, y: 383, chip: 'T3 = Q2Q1Q0', cw: 104, ccx: 300, ccy: 434, uni: true, l: [300, 401, 300, 422] },
    { w: '011', t: 'T4', x: 197.8, y: 324, chip: 'T4 = Q1·Q2′', cw: 88, ccx: 144, ccy: 358, l: [184, 340, 180, 346] },
    { w: '001', t: 'T5', x: 197.8, y: 206, chip: 'T5 = Q0·Q1′', cw: 88, ccx: 128, ccy: 172, l: [172, 190, 168, 184] },
  ]
  let s = ''
  s += `<svg viewBox="0 0 880 500" role="img" aria-label="The 3-bit Johnson mod-6 ladder: the six states 000, 100, 110, 111, 011, 001 arranged in a hexagon cycle with one pulse per arrow, each state carrying its phase T0 to T5 and its decode chip — the four two-literal boundary products and the two four-literal minterms for the uniform states 000 and 111. At the right the odd-n defect: the excluded states 010 and 101 form a stuck two-cycle, and the dashed forced reset detects 101 (Q2 Q1-prime Q0) and clears the register back into the main cycle at 000.">`
  s += t(440, 20, 'middle', 13, ink, 'The 3-bit Johnson — six phases from three flip-flops, and the odd-n trap', '600')
  s += t(440, 37, 'middle', 10.5, muted, 'the mod-6 walk 000 → 100 → 110 → 111 → 011 → 001 → 000 — and the two words it cannot reach')
  for (let i = 0; i < 6; i++) {
    const a = nd[i], b = nd[(i + 1) % 6]
    const dx = b.x - a.x, dy = b.y - a.y
    const L = Math.hypot(dx, dy)
    const ux = dx / L, uy = dy / L
    const sx = a.x + ux * 30, sy = a.y + uy * 30
    const tx = b.x - ux * 36, ty = b.y - uy * 36
    s += `<line x1="${sx}" y1="${sy}" x2="${tx - ux * 9}" y2="${ty - uy * 9}" stroke="${ink}" stroke-width="1.6"></line>`
    s += head(tx, ty, Math.atan2(uy, ux), ink)
  }
  for (const n of nd) {
    s += `<line x1="${n.l[0]}" y1="${n.l[1]}" x2="${n.l[2]}" y2="${n.l[3]}" stroke="${grid}" stroke-width="0.75" stroke-dasharray="3 3"></line>`
    s += `<rect x="${n.x - 32}" y="${n.y - 16}" width="64" height="32" rx="6" fill="${n.uni ? warn : accent}" fill-opacity="${n.uni ? 0.06 : 0.08}" stroke="${n.uni ? warn : grid}" stroke-width="1.1"></rect>`
    s += t(n.x, n.y, 'middle', 12.5, ink, n.w, '600')
    s += t(n.x, n.y + 11.5, 'middle', 8.5, muted, n.t)
    s += `<rect x="${n.ccx - n.cw / 2}" y="${n.ccy - 12}" width="${n.cw}" height="24" rx="12" fill="${n.uni ? warn : accent}" fill-opacity="${n.uni ? 0.07 : 0.08}" stroke="${n.uni ? warn : accent}" stroke-opacity="0.9" stroke-width="1"${n.uni ? ' stroke-dasharray="4 3"' : ''}></rect>`
    s += t(n.ccx, n.ccy + 3.5, 'middle', 9, ink, n.chip, '600')
  }
  s += t(300, 256, 'middle', 10.5, muted, 'the main 6-cycle', '600')
  s += t(300, 272, 'middle', 9, muted, 'one pulse per arrow')
  // ---- the odd-n defect: the stuck pair 010 ↔ 101 ----
  s += t(716, 128, 'middle', 11.5, danger, 'The odd-n defect — the stuck pair', '600')
  s += t(716, 146, 'middle', 9.5, muted, 'the two words the 6-cycle cannot reach')
  s += `<rect x="688" y="170" width="64" height="32" rx="6" fill="${danger}" fill-opacity="0.07" stroke="${danger}" stroke-width="1.2"></rect>`
  s += t(720, 188, 'middle', 12.5, ink, '010', '600')
  s += `<rect x="688" y="280" width="64" height="32" rx="6" fill="${danger}" fill-opacity="0.07" stroke="${danger}" stroke-width="1.2"></rect>`
  s += t(720, 298, 'middle', 12.5, ink, '101', '600')
  s += `<path d="M 754 178 C 798 192, 798 286, 754 300" fill="none" stroke="${danger}" stroke-width="1.6"></path>`
  s += head(747, 302, Math.atan2(14, -44), danger)
  s += `<path d="M 686 300 C 642 286, 642 192, 686 178" fill="none" stroke="${danger}" stroke-width="1.6"></path>`
  s += head(693, 176, Math.atan2(-14, 44), danger)
  s += t(822, 240, 'middle', 8.5, muted, 'one pulse')
  s += t(604, 240, 'middle', 8.5, muted, 'one pulse')
  s += t(720, 330, 'middle', 9.5, warn, 'the stuck two-cycle')
  // ---- the forced reset: detect 101 and clear, re-entering at 000 ----
  s += `<path d="M 700 276 C 664 200, 580 140, 490 126 C 440 118, 380 116, 350 128" fill="none" stroke="${danger}" stroke-width="2" stroke-dasharray="7 4"></path>`
  s += head(342, 131, Math.atan2(12, -30), danger)
  s += t(700, 264, 'middle', 9, danger, 'detect 101 = Q2·Q1′·Q0', '600')
  s += t(520, 98, 'middle', 9.5, danger, 'forced reset — detect 101, clear all, re-enter at 000', '600')
  s += t(440, 478, 'middle', 10, muted, 'three flip-flops and one correction gate buy six phases — the odd-n price is the trap pair')
  s += `</svg>`
  return s
}

export const blocks75b: Block[] = [
  { kind: 'heading', text: 'The Johnson switch-tail: twice the walk from the same four flip-flops' },
  { kind: 'para', text: 'The ring closed its ledger with a yield complaint: four phases from four flip-flops, while 7.2’s binary counter coaxed all 16 codes out of the same hardware. The middle road fixes that, and it costs one inverter. Keep the circular shift register exactly as 7.1 built it — stages $Q_3\\,Q_2\\,Q_1\\,Q_0$, one shift per pulse, tail feeding head. But switch the tail before feeding it back: insert one NOT gate in the loop and wire $SI = Q_0\'$, the **complement** of the last stage. In plain words: the head now hears the opposite of what the tail holds. The machine that results is the **switch-tail counter**, better known as the **Johnson counter**. That single inversion changes the machine’s character. The ring told the head the truth about the tail, so the walk was a rotation — and rotation preserved weight. The switch-tail lies to the head on every pulse, reporting the opposite of what the tail holds. And that one lie doubles the length of the walk.' },
  { kind: 'para', text: 'Walk it from the cleared state. The power-up master clear has left $Q_3Q_2Q_1Q_0 = 0000$, so the tail reads 0 and the switched feedback delivers $SI = Q_0\' = 1$: the head is being offered a 1 while the rest of the register still holds 0s. Pulse 0 writes it — the register reads $1000$. The tail still reads 0, so pulse 1 admits another 1 behind the first: $1100$. Pulse 2 admits a third: $1110$. Pulse 3 completes the fill: $1111$. For the first time the tail reads 1, so the inverter flips the feedback to 0. Now 0s pour in instead. Pulse 4 gives $0111$. Pulse 5 gives $0011$. Pulse 6 gives $0001$. And pulse 7 drains the last 1 out of the tail and returns the register to $0000$. The pinned trace is the whole story: $0000 \\to 1000 \\to 1100 \\to 1110 \\to 1111 \\to 0111 \\to 0011 \\to 0001 \\to 0000$. Eight states — and then the lap repeats.' },
  { kind: 'derivation', title: 'Why the switch-tail walks twice the ring’s states', statement: 'The ring visits $n$ states because a rotation merely relocates one stored 1. Show that the switched tail walks $2n$ states from the same $n$ flip-flops — a fill half and a drain half — and count both halves for $n = 4$.', steps: [
    { label: 'The fill half — tail at 0', formula: "SI = Q_0' = 1", explanation: 'while $Q_0 = 0$, the head loads a 1 on every pulse. So a run of 1s grows one stage per pulse: $0000 \\to 1000 \\to 1100 \\to 1110$. All four of these states carry the tail at 0 — that is the fill half of the lap.' },
    { label: 'The feedback switches at the full word', explanation: 'the next pulse admits the last 1 and fills the register: $1111$. Now the tail reads 1 for the first time in the lap. The one inverter does its work — from this pulse on, $SI = Q_0\' = 0$.' },
    { label: 'The drain half — tail at 1', formula: "SI = Q_0' = 0", explanation: 'while $Q_0 = 1$, the head loads a 0 on every pulse. So a run of 0s chases the 1s down the register, one stage per pulse: $1111 \\to 0111 \\to 0011 \\to 0001$. All four of these states carry the tail at 1, and the last pulse hands the register back to $0000$, where the tail reads 0 again.' },
    { label: 'The tally', formula: 'n + n = 2n', explanation: 'the fill half contributes the $n$ states whose tail is 0, and the drain half the $n$ states whose tail is 1. So one full lap visits $2n$ states. For $n = 4$ that is eight states — twice the ring’s four, from the same four flip-flops.' },
  ], result: 'One inverter in the feedback loop doubles the walk. The Johnson counter visits $2n = 8$ states per lap — four fill states, then four drain states — where the ring visited $n = 4$.' },
  { kind: 'formula', name: 'The Johnson yield law', latex: '\\text{states per lap} = n + n = 2n \\text{ from } n \\text{ flip-flops}', note: 'A fill half with the tail at 0, then a drain half with the tail at 1 — the switched tail walks twice the ring’s states. For $n = 4$: eight states and eight decoded phases. For the 3-bit flagship of the next section, $2n = 6$.' },
  { kind: 'para', text: 'Read the walk as waveforms and it earns its name: the staircase. Information enters only at the head and relays downward, one stage per pulse. So each stage rises exactly one pulse after the stage above it — $Q_3$ first, then $Q_2$, then $Q_1$, then $Q_0$ — and the four traces step down the panel like stairs. Over a full lap each output is high for exactly 4 of the 8 pulses: a duty of one half, against the ring’s one in four. The same flip-flops, asserted twice as often — that is precisely what the doubled yield means. The walk also has a quieter property worth banking. Neighbouring states of the lap differ in exactly one stage: $0000 \\to 1000$ rewrites only $Q_3$, $1000 \\to 1100$ only $Q_2$, and so on down the register and round the lap. Where 7.2’s binary counter can demand all four bits at once — the four-fall witness $0111 \\to 1000$ — the Johnson strolls one bit at a time. So a gate watching the register never sees a multi-bit scramble between neighbours.' },
  { kind: 'figure', caption: 'The Johnson switch-tail panel: CP with pulses 0 to 15 numbered, and the outputs $Q_3$, $Q_2$, $Q_1$, $Q_0$ lined up on the shared grid. With $SI = Q_0\'$ the register walks $0000 \\to 1000 \\to 1100 \\to 1110 \\to 1111 \\to 0111 \\to 0011 \\to 0001 \\to 0000$ — two complete laps drawn — and each stage rises one pulse after the one above it: the staircase. Every trace is high exactly 4 of every 8 pulses, and the state word under each column differs from its left neighbour in exactly one bit.', svg: dld75JohnsonSvg() },
  { kind: 'example', title: 'Illustration 2. The Johnson 8-state walk, pulse by pulse', steps: [
    'Take the machine as the power-up ritual leaves it: the master clear has driven every stage to 0, so $Q_3Q_2Q_1Q_0 = 0000$ and the tail reads 0. The switched feedback therefore delivers $SI = Q_0\' = 1$. The head is being fed the first 1 of the fill.',
    'So, pulse 0 fires. $Q_3$ loads the 1, while $Q_2$, $Q_1$ and $Q_0$ each relay their left neighbour’s 0. The register reads $1000$ — only $Q_3$ changed. The tail still reads 0, so the feedback keeps offering 1.',
    'Now, pulses 1 and 2 repeat the trick, one stage further down each time. Pulse 1 gives $1100$ — only $Q_2$ changed. Pulse 2 gives $1110$ — only $Q_1$ changed. The run of 1s grows downward, and the tail has yet to see a 1.',
    'Hence pulse 3 admits the fourth 1, and the register fills: $1111$ — only $Q_0$ having changed. For the first time in the lap the tail reads 1. The inverter switches sides: from this pulse on, $SI = Q_0\' = 0$.',
    'Now the drain. Pulse 4 loads the first 0 at the head: $0111$, only $Q_3$ changed. Pulses 5 and 6 push the 0s down behind it: $0011$, then $0001$ — one stage and one bit per pulse.',
    'Hence pulse 7 closes the lap. The last 1 relays out of the tail, the register returns to $0000$, and the feedback flips back to 1. Eight pulses, eight states, each visited exactly once. Now check the panel: it runs 16 pulses — two complete laps — and the second staircase is an exact replay of the first.',
  ], answer: 'The Johnson walk is $0000 \\to 1000 \\to 1100 \\to 1110 \\to 1111 \\to 0111 \\to 0011 \\to 0001 \\to 0000$ — $2n = 8$ states in 8 pulses, exactly one stage changing per pulse. Then the lap repeats, for as long as the clock runs.' },
  { kind: 'para', text: 'Now the honest audit, and it is shorter than the ring’s but just as binding. The register still owns 16 states, and the lap uses 8 of them — where do the other eight go? The switch-tail map, like the ring’s, is one-to-one: from any next state the previous word reads straight back, because the old tail is the complement of the new head bit and every other stage simply relays. So the sixteen states must again partition into disjoint cycles, with no clock pulse leading between them. The engine walked every word and pinned the census: exactly two orbits of 8 states each. Our lap is one of them. The other gathers the remaining eight words into a stranded walk of its own: $0010 \\to 1001 \\to 0100 \\to 1010 \\to 1101 \\to 0110 \\to 1011 \\to 0101 \\to 0010$. So a machine that wakes in $0110$ this time circulates forever inside the second orbit — never once touching the lap we decode.' },
  { kind: 'para', text: 'The census hides a piece of structure, and the structure is the switch-tail complementarity. Try it: complement every bit of a state, then trace the walk. The head, which loads the complement of the tail, now loads the complement of the complemented tail — exactly the complement of what it loaded before. And the relaying stages follow suit. So the two walks stay pointwise complements: if $x \\to y$, then $\\bar{x} \\to \\bar{y}$. An orbit either never meets its own mirror image, or it contains complements in pairs. Both of ours are of the second kind. On the lap: $0000$ pairs with $1111$, $1000$ with $0111$, $1100$ with $0011$, $1110$ with $0001$. On the second orbit: $0010$ with $1101$, $1001$ with $0110$, $0100$ with $1011$, $1010$ with $0101$. Each state’s mirror sits exactly $n = 4$ steps further around its own lap — the point where the fill has become the drain. So both orbits close under complementation, each within itself.' },
  { kind: 'callout', tone: 'warn', title: 'The two-orbit census: half the power-up words lock out', text: 'The switch-tail map sorts the sixteen 4-bit words into exactly two 8-state orbits — the working lap $0000 \\to 1000 \\to 1100 \\to 1110 \\to 1111 \\to 0111 \\to 0011 \\to 0001 \\to 0000$ and the stranded walk $0010 \\to 1001 \\to 0100 \\to 1010 \\to 1101 \\to 0110 \\to 1011 \\to 0101 \\to 0010$ — and no clock pulse leads between them. In five-year-old words: this machine has two merry-go-rounds of eight seats each. Half the seats are on the good ride. If you wake up on the other one, you ride it forever — unless a grown-up’s reset button lifts you off first. Eight of the sixteen power-up words strand the machine: half of everything that can happen at power-up is a lockout. The cure is 6.1’s direct inputs again, but cheaper than the ring’s — the ring needed a clear and then a preset, because $0000$ is a fixed point outside its orbit, while the Johnson needs the master clear alone, because $0000$ is on the lap. One clear pulse and the machine is guaranteed home — which makes the ritual part of the design, not an option.' },
  { kind: 'heading', text: 'The Johnson decode: the boundary idea' },
  { kind: 'para', text: 'The lap holds eight states, but the register has only four output wires. So the phases cannot be read straight off the flip-flops, as the ring allowed: $Q_3$ alone is high through four states of the lap, and no single output distinguishes anything. A decoder must stand between the register and the control unit — like a translator between two friends who speak different languages. The expensive route is 5.3’s: one full minterm per phase, four literals each, with a 4-to-16 unit priced at 64 gate-input literals by the literal law. The Johnson’s gift is that its codes are not arbitrary. Every state of the lap except the two uniform ones is a single run of 1s wrapped in 0s, and the run has an edge: one adjacent pair of stages with a 1 on one side and a 0 on the other. That edge is the state’s **boundary** — and it is different for each of the six non-uniform states. Gate the pair with a two-input AND — the 1-side literal un-complemented, the 0-side literal complemented — and the gate fires on that state and on no other state of the lap.' },
  { kind: 'table', caption: 'The boundary decode table: one verified two-literal product per boundary state, unique within the cycle. The two uniform states admit no two-literal product — their honest decodes are the four-literal minterms. And note: the paired stages are always adjacent on the register, never its two ends.', head: ['Phase', 'State', 'Boundary pair (1-side, 0-side)', 'Honest decode'], rows: [
    ['$T_0$', '$0000$', 'none — no 1 to gate on', "$Q_3'Q_2'Q_1'Q_0'$ — four literals"],
    ['$T_1$', '$1000$', '$Q_3$ and $Q_2$', "$Q_3Q_2'$"],
    ['$T_2$', '$1100$', '$Q_2$ and $Q_1$', "$Q_2Q_1'$"],
    ['$T_3$', '$1110$', '$Q_1$ and $Q_0$', "$Q_1Q_0'$"],
    ['$T_4$', '$1111$', 'none — no 0 to gate on', '$Q_3Q_2Q_1Q_0$ — four literals'],
    ['$T_5$', '$0111$', '$Q_2$ and $Q_3$', "$Q_2Q_3'$"],
    ['$T_6$', '$0011$', '$Q_1$ and $Q_2$', "$Q_1Q_2'$"],
    ['$T_7$', '$0001$', '$Q_0$ and $Q_1$', "$Q_0Q_1'$"],
  ] },
  { kind: 'para', text: 'Verify two rows the way the engine did — by firing each product against all eight states of the lap. The $T_1$ decode $Q_3Q_2\'$: among the lap’s states, $Q_3 = 1$ only in $1000$, $1100$, $1110$ and $1111$. Of those, only $1000$ carries $Q_2 = 0$ — so the product fires on $1000$ alone within the cycle. The $T_5$ decode $Q_2Q_3\'$: $Q_3 = 0$ only in $0000$, $0111$, $0011$ and $0001$, and of those only $0111$ carries $Q_2 = 1$. The two checks expose the table’s structure. Both rows gate on the same physical pair of wires, the $Q_3$–$Q_2$ pair, with the roles of 1-side and 0-side swapped. So three adjacent pairs — $Q_3$–$Q_2$, $Q_2$–$Q_1$, $Q_1$–$Q_0$ — each read in both orientations, are exactly the six boundary decodes. The timing information lives on the register’s internal adjacencies, never on its two ends. And the gate diagram below draws the six ANDs under their states.' },
  { kind: 'figure', caption: 'The boundary decode drawn as gates: the lap runs left to right through its eight states ($T_0$ to $T_7$, with the dashed ninth box the wrap back to $0000$), and under each boundary state sits its two-literal AND — the paired dots inside the state box mark the gated stages. The two uniform states carry dashed honesty notes: no two-literal product reaches them, so their decodes are the four-literal minterms. The inset runs the two honesty ledgers. $Q_3 \\cdot Q_0\'$ fires on three cycle states at once, and $Q_3 \\cdot Q_2\'$ — a true decode of $1000$ within the cycle — also fires on the second orbit’s $1001$, $1010$ and $1011$.', svg: dld75DecodeTableSvg() },
  { kind: 'para', text: 'The uniform states are where the boundary idea reaches its limit, and the honesty is worth spelling out. $0000$ has no 1 to gate on. A product that is true in $0000$ can be built only from complemented literals — and any two complemented literals are shared with other states of the lap: $Q_3\'Q_2\'$ is true in $0000$, but equally true in $0001$ and $0011$. Dually, $1111$ has no 0 to gate on. A true product there is all un-complemented literals, and any two of those fire on other lap states as well — $Q_3Q_2$ fires on $1100$ and $1110$ alongside $1111$. So no two-literal product separates either uniform state from its neighbours. The honest decodes are the four-literal minterms: $Q_3\'Q_2\'Q_1\'Q_0\'$ for $0000$ and $Q_3Q_2Q_1Q_0$ for $1111$. A designer who wires a two-literal gate for either uniform state has built a phase that never fires alone.' },
  { kind: 'para', text: 'Run the cost census and set the three families side by side. Eight phases from four flip-flops, decoded at $6 \\times 2 + 2 \\times 4 = 20$ gate-input literals — six boundary gates at two literals, two minterms at four. Against that: the ring’s four phases at zero decode gates, and the counter-plus-decoder’s 16 phases at 64 literals for the 4-to-16 unit. Per phase, the Johnson pays two and a half literals where the full decoder pays four. Per flip-flop, it manufactures two phases where the ring manufactures one. Duty completes the ledger: each decoded phase is asserted during exactly one of the lap’s 8 intervals — one in eight — while the raw outputs run the 4-in-8 staircase the panel drew. The Johnson is the middle road made precise: nearly the counter’s phase density, at nearly the ring’s gate bill.' },
  { kind: 'heading', text: 'The honesty ledgers: what a two-literal gate may — and may not — claim' },
  { kind: 'para', text: 'First ledger: the plausible gate that is not a decode. $Q_3Q_0\'$ has the right shape — two literals, one complemented — and it does fire on $1000$. Fire it against the whole lap and it fails: $Q_3 = 1$ in $1000$, $1100$, $1110$ and $1111$, and the first three of those carry $Q_0 = 0$. So the product is high during three phases of the lap at once — a control unit commanding steps 1, 2 and 3 simultaneously. It also fires on the unused word $1010$, out on the second orbit. The defect is structural. The two literals sit on the register’s two ends, not on an adjacent pair. The boundary that separates $1000$ from $1100$ lives between $Q_3$ and $Q_2$ — and a gate wired to the two ends of the register cannot see it. A Johnson decode must sit at the state’s own 1→0 boundary: adjacent stages, one of each polarity. Or it is not a decode at all.' },
  { kind: 'para', text: 'Second ledger: the honest gate whose warranty stops at the orbit boundary. $Q_3Q_2\'$ is the verified $T_1$ decode — the first ledger’s check passes, and within the cycle nothing else fires it. But the unused-state audit demands all sixteen words, and out there the gate lights up again: on $1001$, $1010$ and $1011$ — three words, every one of them on the second orbit. So the two-literal decode is unique only **within the cycle**. Put the ledgers together and the real lesson lands. A Johnson machine stranded on the second orbit does not go silent — its boundary gates still fire, three times per stranded lap for $Q_3Q_2\'$, in the wrong order, on the wrong states. The control unit would faithfully execute step 1 of a program whose steps 0 and 2 never arrive. So the lockout correction must cover the second orbit, not merely the first. The power-up clear is part of the decode’s validity. And any self-correction circuit must be audited against all sixteen states — the same discipline 7.2 applied to its BCD counter’s six unused codes, and 6.3’s assignment orbits made routine.' },
  { kind: 'para', text: 'So the middle third’s ledger reads: $2n$ phases from $n$ flip-flops, six of them decoded at two literals and two at four, for 20 gate-input literals and a duty of one interval in eight per phase. The caveat is written into both ledgers: uniqueness is a property of the whole state space, not of the lap alone. The next section cashes the arithmetic at a size you can check by hand: the 3-bit Johnson, the mod-6 flagship. There the even-$n$ comfort of two equal orbits gives way to an odd-$n$ surprise — a main cycle of six states and a stuck pair, $010 \\leftrightarrow 101$, that no clock pulse can leave and one correction gate must break.' },
  { kind: 'terms', items: [
    { term: 'Johnson counter', def: 'the switch-tail counter: a circular shift register whose feedback is inverted, so the serial input receives the complement of the last stage ($SI = Q_0\'$). The register walks $2n$ states per lap — a fill half with the tail at 0, then a drain half with the tail at 1.' },
    { term: 'Boundary decode', def: 'a two-literal product that recognises one state of a Johnson lap by gating its adjacent 1→0 pair — the 1-side literal un-complemented, the 0-side complemented, as $Q_3Q_2\'$ decodes $1000$. It is unique within the cycle; the two uniform states admit none.' },
    { term: 'Switch-tail complementarity', def: 'flip every bit of a Johnson state and you flip its entire walk too: each orbit of the 4-bit map is closed under complementation, so each state’s mirror image sits exactly $n = 4$ steps further around the same lap.' },
  ] },
]

// ==================== seat 75 — part-dld75-c.ts ====================

// ---------------------------------------------------------------------------
// Seat 7.5 — part C (sections 5-7 + quiz + exercises): the 3-bit Johnson
// mod-6 flagship (the odd-n stuck pair 010 <-> 101 and the forced-reset
// correction Q2Q1'Q0 -> CLR), the word-time and duty law (the 2-bit counter
// + 2-to-4 decoder, the CP·T0 f/4 train, the frequency-division census
// 16/8/4/2 toggles with periods 2/4/8/16), the close of the timing lesson,
// the V-DLD75 quiz (pinned key [2, 3, 1, 4, 0]) and the exercise sets.
// Builders defined here per the registry: dld75WordtimeSvg, dld75FreqLadderSvg.
// Sibling builders dld75RingSvg / dld75JohnsonSvg (part a) and
// dld75DecodeTableSvg / dld75Johnson3Svg (part b) are NOT redefined here.
// CS RUN 30 swarm.
// ---------------------------------------------------------------------------

// The word-time generation chart: CP with eight pulses numbered, the 2-bit
// counter's outputs Q1 and Q0, the state row 00, 01, 10, 11 walking twice,
// the four decoder outputs T0..T3 (labelled with their two-literal products)
// each high exactly one interval in four, and at the bottom the CP·T0 train
// passing one pulse in every four — pulses 0 and 4 of this census. The
// counter listens on the falling edge of CP (the census's dots), so each
// pulse's high part sees a stable decode.
export function dld75WordtimeSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', ac2 = '#7c3aed', grid = '#94a3b8'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const x0 = 108, iw = 92, x1 = 868 // 8 count columns + the 00 stub; pulses end on the gridlines
  const gx = (j: number) => x0 + iw * j
  const wave = (highs: [number, number][], yH: number, yL: number): string => {
    let p = `M ${x0} ${yL}`
    for (const [a, b] of highs) p += ` H ${a} V ${yH} H ${b} V ${yL}`
    return p + ` H ${x1}`
  }
  let s = ''
  s += `<svg viewBox="0 0 880 508" role="img" aria-label="Word-time generation chart: CP with eight pulses numbered, the 2-bit counter outputs Q1 and Q0, the state walk 00, 01, 10, 11 repeating twice, the four decoder outputs T0 to T3 each high one interval in four, and the CP AND T0 pulse train emitting one pulse in every four — pulses 0 and 4">`
  s += `<text x="488" y="20" text-anchor="middle" ${font} font-size="13" font-weight="600" fill="${ink}" ${halo}>The word-time generator — a 2-bit counter and a 2-to-4 decoder</text>`
  s += `<text x="488" y="37" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>T0..T3 each high one interval in four (duty 25%); the AND gate CP · T0 passes one pulse in every four — f/4</text>`
  // the count-0 columns, tinted: the intervals the word-time gate lives on
  s += `<rect x="${gx(0)}" y="44" width="${iw}" height="408" fill="${ac2}" fill-opacity="0.05"></rect>`
  s += `<rect x="${gx(4)}" y="44" width="${iw}" height="408" fill="${ac2}" fill-opacity="0.05"></rect>`
  // shared grid: one boundary per falling edge
  for (let k = 0; k <= 8; k++) {
    s += `<line x1="${gx(k)}" y1="44" x2="${gx(k)}" y2="452" stroke="${grid}" stroke-width="0.75" stroke-opacity="0.35"></line>`
  }
  // CP: step squares, each pulse ending on the gridline that follows it
  const cpHighs: [number, number][] = []
  for (let k = 0; k < 8; k++) cpHighs.push([gx(k + 1) - 27, gx(k + 1)])
  s += `<path d="${wave(cpHighs, 48, 84)}" fill="none" stroke="${ink}" stroke-width="1.8" stroke-linejoin="round"></path>`
  for (let k = 0; k < 8; k++) {
    s += `<text x="${gx(k + 1) - 13.5}" y="103" text-anchor="middle" ${font} font-size="10" font-weight="600" fill="${ink}" ${halo}>${k}</text>`
    s += `<circle cx="${gx(k + 1)}" cy="66" r="3" fill="${accent}"></circle>`
  }
  // the counter: Q1 and Q0 on the shared grid
  const traces: { label: string; yH: number; yL: number; highs: [number, number][]; color: string; w: number }[] = [
    { label: 'Q1', yH: 112, yL: 148, highs: [[gx(2), gx(4)], [gx(6), gx(8)]], color: ink, w: 1.8 },
    { label: 'Q0', yH: 154, yL: 190, highs: [[gx(1), gx(2)], [gx(3), gx(4)], [gx(5), gx(6)], [gx(7), gx(8)]], color: ink, w: 1.8 },
    { label: 'T0 = Q1′Q0′', yH: 228, yL: 264, highs: [[gx(0), gx(1)], [gx(4), gx(5)]], color: accent, w: 2.2 },
    { label: 'T1 = Q1′Q0', yH: 270, yL: 306, highs: [[gx(1), gx(2)], [gx(5), gx(6)]], color: ink, w: 1.6 },
    { label: 'T2 = Q1Q0′', yH: 312, yL: 348, highs: [[gx(2), gx(3)], [gx(6), gx(7)]], color: ink, w: 1.6 },
    { label: 'T3 = Q1Q0', yH: 354, yL: 390, highs: [[gx(3), gx(4)], [gx(7), gx(8)]], color: ink, w: 1.6 },
  ]
  for (const t of traces) {
    s += `<path d="${wave(t.highs, t.yH, t.yL)}" fill="none" stroke="${t.color}" stroke-width="${t.w}" stroke-linejoin="round"></path>`
    s += `<text x="100" y="${(t.yH + t.yL) / 2 + 4}" text-anchor="end" ${font} font-size="${t.label.startsWith('T') ? 11 : 12.5}" font-weight="600" fill="${t.color === accent ? accent : ink}" ${halo}>${t.label}</text>`
  }
  // T0 rises again on the eighth falling edge — the cycle repeats
  s += `<path d="M ${gx(8)} 264 V 228 H ${x1}" fill="none" stroke="${accent}" stroke-width="2.2" stroke-linejoin="round"></path>`
  s += `<text x="100" y="68" text-anchor="end" ${font} font-size="12.5" font-weight="600" fill="${ink}" ${halo}>CP</text>`
  // the state row: the count during each interval, plus the wrap stub
  s += `<text x="100" y="210" text-anchor="end" ${font} font-size="11.5" font-style="italic" fill="${muted}" ${halo}>state</text>`
  const states = ['00', '01', '10', '11', '00', '01', '10', '11']
  for (let k = 0; k < 8; k++) {
    s += `<text x="${gx(k) + iw / 2}" y="210" text-anchor="middle" ${font} font-size="10.5" font-weight="600" fill="${ink}" ${halo}>${states[k]}</text>`
  }
  s += `<text x="${gx(8) + 12}" y="210" text-anchor="middle" ${font} font-size="10.5" font-weight="600" fill="${ink}" ${halo}>00</text>`
  // the word-time train: CP·T0 — the pulses the gate passes
  s += `<path d="${wave([[gx(1) - 27, gx(1)], [gx(5) - 27, gx(5)]], 416, 452)}" fill="none" stroke="${ac2}" stroke-width="2.2" stroke-linejoin="round"></path>`
  s += `<circle cx="${gx(1) - 13.5}" cy="434" r="3" fill="${ac2}"></circle>`
  s += `<circle cx="${gx(5) - 13.5}" cy="434" r="3" fill="${ac2}"></circle>`
  s += `<text x="100" y="438" text-anchor="end" ${font} font-size="12.5" font-weight="600" fill="${ac2}" ${halo}>CP · T0</text>`
  // census notes
  s += `<text x="488" y="476" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>each phase is high in exactly 2 of the 8 intervals — duty 25% — and the four phases partition the clock</text>`
  s += `<text x="488" y="494" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>CP · T0 passes one pulse in every four — the word-time train at f/4 (here pulses 0 and 4)</text>`
  s += `</svg>`
  return s
}

// The frequency-division staircase: CP with 16 pulses numbered and the four
// outputs Q0..Q3 stacked, accent dots marking every toggle edge — 16 dots on
// Q0, 8 on Q1, 4 on Q2, 2 on Q3 — with the state row walking 0000..1111 and
// wrapping to 0000. Each stage toggles half as often as the one above it, so
// the outputs sit at f/2, f/4, f/8 and f/16.
export function dld75FreqLadderSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', grid = '#94a3b8'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const x0 = 118, iw = 46, x1 = 870 // 16 count columns + the wrap stub
  const gx = (j: number) => x0 + iw * j
  const wave = (highs: [number, number][], yH: number, yL: number): string => {
    let p = `M ${x0} ${yL}`
    for (const [a, b] of highs) p += ` H ${a} V ${yH} H ${b} V ${yL}`
    return p + ` H ${x1}`
  }
  let s = ''
  s += `<svg viewBox="0 0 880 372" role="img" aria-label="Frequency-division staircase: CP with 16 pulses numbered and the four counter outputs Q0, Q1, Q2, Q3 stacked, accent dots marking every toggle edge — 16 dots on Q0, 8 on Q1, 4 on Q2 and 2 on Q3; the square-wave periods run 2, 4, 8 and 16 pulses, so the outputs sit at f/2, f/4, f/8 and f/16">`
  s += `<text x="494" y="20" text-anchor="middle" ${font} font-size="13" font-weight="600" fill="${ink}" ${halo}>The counter as a frequency divider — the staircase census</text>`
  s += `<text x="494" y="37" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>one clock, four stacked outputs — each stage toggles half as often as the one above it</text>`
  // shared grid, every fourth line stronger (the period guides)
  for (let k = 0; k <= 16; k++) {
    const strong = k % 4 === 0
    s += `<line x1="${gx(k)}" y1="44" x2="${gx(k)}" y2="318" stroke="${grid}" stroke-width="0.75" stroke-opacity="${strong ? 0.55 : 0.3}"></line>`
  }
  // CP: 16 step squares, each pulse ending on the gridline that follows it
  const cpHighs: [number, number][] = []
  for (let k = 0; k < 16; k++) cpHighs.push([gx(k + 1) - 20, gx(k + 1)])
  s += `<path d="${wave(cpHighs, 48, 84)}" fill="none" stroke="${ink}" stroke-width="1.8" stroke-linejoin="round"></path>`
  for (let k = 0; k < 16; k++) {
    s += `<text x="${gx(k + 1) - 10}" y="103" text-anchor="middle" ${font} font-size="9.5" font-weight="600" fill="${ink}" ${halo}>${k}</text>`
  }
  s += `<text x="110" y="68" text-anchor="end" ${font} font-size="12.5" font-weight="600" fill="${ink}" ${halo}>CP</text>`
  // the four divided outputs, stacked
  const rows: { label: string; sub: string; yH: number; yL: number; highs: [number, number][]; dots: number[] }[] = [
    { label: 'Q0', sub: '16 toggles · f/2', yH: 112, yL: 148,
      highs: [[gx(1), gx(2)], [gx(3), gx(4)], [gx(5), gx(6)], [gx(7), gx(8)], [gx(9), gx(10)], [gx(11), gx(12)], [gx(13), gx(14)], [gx(15), gx(16)]],
      dots: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16] },
    { label: 'Q1', sub: '8 toggles · f/4', yH: 160, yL: 196,
      highs: [[gx(2), gx(4)], [gx(6), gx(8)], [gx(10), gx(12)], [gx(14), gx(16)]],
      dots: [2, 4, 6, 8, 10, 12, 14, 16] },
    { label: 'Q2', sub: '4 toggles · f/8', yH: 208, yL: 244,
      highs: [[gx(4), gx(8)], [gx(12), gx(16)]],
      dots: [4, 8, 12, 16] },
    { label: 'Q3', sub: '2 toggles · f/16', yH: 256, yL: 292,
      highs: [[gx(8), gx(16)]],
      dots: [8, 16] },
  ]
  for (const r of rows) {
    s += `<path d="${wave(r.highs, r.yH, r.yL)}" fill="none" stroke="${ink}" stroke-width="1.8" stroke-linejoin="round"></path>`
    for (const d of r.dots) {
      s += `<circle cx="${gx(d)}" cy="${(r.yH + r.yL) / 2}" r="2.4" fill="${accent}"></circle>`
    }
    s += `<text x="110" y="${(r.yH + r.yL) / 2}" text-anchor="end" ${font} font-size="12.5" font-weight="600" fill="${ink}" ${halo}>${r.label}</text>`
    s += `<text x="110" y="${(r.yH + r.yL) / 2 + 15}" text-anchor="end" ${font} font-size="9" fill="${muted}" ${halo}>${r.sub}</text>`
  }
  // the state row: counts 0..15, wrapping to 0000 after pulse 15
  s += `<text x="110" y="310" text-anchor="end" ${font} font-size="11" font-style="italic" fill="${muted}" ${halo}>state</text>`
  const words = ['0000', '0001', '0010', '0011', '0100', '0101', '0110', '0111', '1000', '1001', '1010', '1011', '1100', '1101', '1110', '1111']
  for (let k = 0; k < 16; k++) {
    s += `<text x="${gx(k) + iw / 2}" y="310" text-anchor="middle" ${font} font-size="8.5" font-weight="600" fill="#64748b" ${halo}>${words[k]}</text>`
  }
  s += `<text x="${gx(16) + 8}" y="310" text-anchor="middle" ${font} font-size="8.5" font-weight="600" fill="#64748b" ${halo}>0000</text>`
  // census notes
  s += `<text x="494" y="340" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>the toggle census over these 16 pulses: Q0 16, Q1 8, Q2 4, Q3 2 — each stage halves the one above</text>`
  s += `<text x="494" y="358" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>square-wave periods 2, 4, 8, 16 pulses — the outputs sit at f/2, f/4, f/8 and f/16 of the clock</text>`
  s += `</svg>`
  return s
}

export const blocks75c: Block[] = [
  // ======================================================================
  // SECTION 5 — the 3-bit Johnson mod-6 flagship
  // ======================================================================
  { kind: 'heading', text: 'The 3-bit Johnson mod-6 flagship: six phases from three flip-flops' },
  { kind: 'para', text: "Now shrink the switch-tail to the chapter’s timing flagship. Take three flip-flops — stages $Q_2\\,Q_1\\,Q_0$, shifting right — and close the loop the switch-tail way: the tail’s complement feeds the head, $SI = Q_0'$. Master-clear the register and release it, and the walk is pinned: $000 \\to 100 \\to 110 \\to 111 \\to 011 \\to 001 \\to 000$. Six states from three flip-flops — the $2n$-for-$n$ law of the switch-tail survives the cut. And six states are exactly six phases. Name them in walk order: $T_0$ is the interval the register spends in $000$, $T_1$ the interval in $100$, and so on to $T_5$ in $001$. The economy is the headline. A ring would spend six flip-flops on six phases; the switch-tail spends three. And the boundary law of the previous section still pays the decode bill, because each boundary state carries its two-literal product — $T_1 = Q_2Q_1'$, $T_2 = Q_1Q_0'$, $T_4 = Q_2'Q_1$, $T_5 = Q_1'Q_0$ — while the two uniform states admit no boundary and pay the three-literal price, $T_0 = Q_2'Q_1'Q_0'$ and $T_3 = Q_2Q_1Q_0$: fourteen gate-input literals for all six phases, four of the six at only two literals each." },
  { kind: 'para', text: "But three flip-flops own $2^3 = 8$ states, and the cycle uses six — so the honest audit asks the same question it asked of the ring: where do the other two go? The census is short enough to run by hand, and the engine has run it. Follow the switch-tail map from every one of the eight words. The six cycle states hand one another the walk. And the two leftovers hand each other nothing but themselves: $101 \\to 010 \\to 101$, forever. This is the **odd-$n$ defect**. The even-$n$ switch-tail of the previous section split its sixteen states into exactly two 8-state orbits — that was its lockout census, and the reason its correction owed a guard. Odd $n$ breaks the symmetry: the engine’s 3-bit census finds a 6-state main cycle plus a stuck pair, and the pair has no exit — no sequence of clock pulses leads from $101$ or $010$ back into the cycle. The two orbits of the even machine degenerate into a main cycle and a stranded two-cycle." },
  { kind: 'table', caption: 'The 3-bit switch-tail census — all eight states accounted for. Six walk the main cycle; the two excluded states form a stuck pair with no exit.', head: ['Power-up word', 'Next state', 'Fate'], rows: [
    ['$000$', '$100$', 'main cycle — the phase $T_0$'],
    ['$100$', '$110$', 'main cycle — the phase $T_1$'],
    ['$110$', '$111$', 'main cycle — the phase $T_2$'],
    ['$111$', '$011$', 'main cycle — the phase $T_3$'],
    ['$011$', '$001$', 'main cycle — the phase $T_4$'],
    ['$001$', '$000$', 'main cycle — the phase $T_5$'],
    ['$101$', '$010$', 'the stuck pair — no exit'],
    ['$010$', '$101$', 'the stuck pair — no exit'],
  ] },
  { kind: 'para', text: "The cure is one gate. Detect the trapped state with a three-input AND: $Q_2Q_1'Q_0$ fires on $101$ and on nothing else among the eight words. Drive the asynchronous clear of all three flip-flops with it — 6.1’s direct inputs, the same ritual hardware that preset the ring, now automated into a guard. The moment the machine lands on $101$, the gate empties the register: $000$ — the head of the main cycle, the $T_0$ interval itself. The engine walks the correction and confirms the re-entry. Now count the self-correction honestly, the way 7.2’s BCD audit counted its six unused codes. Of the eight power-up words, six are already home. $101$ is caught by the guard the instant it appears. $010$ walks to $101$ on its very next pulse and is caught there. Every power-up state reaches the main cycle — the corrected flagship is self-correcting, as the BCD D-quartet was within two pulses, and as the raw ring never was." },
  { kind: 'para', text: "The guard also closes the decode ledger, and the closing is worth reading twice. The two-literal products are unique only *within* the cycle: $T_1$’s product $Q_2Q_1'$ also fires on the trap word $101$, and so does $T_5$’s $Q_1'Q_0$; $T_2$’s $Q_1Q_0'$ and $T_4$’s $Q_2'Q_1$ both fire on $010$. Worse than silence hides here. Trapped in the pair, the machine asserts two phases at once — during $101$, both the $T_1$ and the $T_5$ products are high. So a control unit built on the cheap decodes would fire two micro-operations in one interval: the exact crime the timing-signal requirements of the opening section forbade. The previous section’s honesty ledger said the two-literal decode is safe only once the second orbit is covered; here the second orbit has shrunk to a pair, and the guard covers it. With the correction wired, the machine never rests on $101$ or $010$, the illicit double assertion never happens in operation, and the four cheap products keep their within-the-cycle uniqueness as a sufficient honesty." },
  { kind: 'example', title: 'Illustration 3. The 3-bit mod-6 design end to end — find the trap, wire the fix', steps: [
    "Take the switch-tail on three flip-flops — $SI = Q_0'$, shifting right — master-cleared to $000$ and released. Six phases are wanted, and the $2n$-for-$n$ law promises $2 \\times 3 = 6$ of them.",
    "So, walk the pulses: $000 \\to 100 \\to 110 \\to 111 \\to 011 \\to 001 \\to 000$ — the pinned mod-6 trace, one state per pulse, $T_0$ through $T_5$ and home again. Three flip-flops doing a ring’s six-flip-flop job.",
    "Now, audit the two leftovers. From $101$ the head loads $Q_0' = 0$ while the rest shifts, giving $010$. From $010$ the head loads $Q_0' = 1$, giving $101$ back — a stuck two-cycle, engine-verified, with no clock pulse leading out.",
    "Check the guard before trusting the decodes: the three-literal product $Q_2Q_1'Q_0$ pins $101$ alone among all eight words. Wired to the asynchronous clear, it empties the register the moment the machine lands there, and the walk resumes at $000$ — which is $T_0$’s own interval.",
    "Hence the finished machine: three flip-flops, one guard gate, four two-literal decodes and two three-literal ones. And every one of the eight power-up words reaches the main cycle — six by birth, $101$ by the guard, $010$ one pulse later through $101$.",
  ], answer: "The mod-6 flagship walks $000 \\to 100 \\to 110 \\to 111 \\to 011 \\to 001 \\to 000$. The trap $010 \\leftrightarrow 101$ is found by the census and broken by the guard $Q_2Q_1'Q_0$ driving the clear, which re-enters the main cycle at $000$." },
  { kind: 'callout', tone: 'warn', title: 'The odd-n defect: audit every switch-tail', text: "Even $n$ gave two orbits of $2n$ states each — the lockout census of the previous section. Odd $n$ degenerates the pair: the 3-bit census reads $6 + 2$, a main cycle and the stuck pair $010 \\leftrightarrow 101$, and no clock pulse crosses between them. In five-year-old words: the odd machine built one big merry-go-round and one two-seat teacup ride — and the two teacup seats only swap with each other, forever. The trapped machine is not merely silent: during $101$ the two-literal products of $T_1$ and $T_5$ fire together, so a control unit would command two steps at once. The discipline is 6.4’s, unchanged: census every state, decode at the boundary, and wire the guard the census demands. Skipping the audit is how a timing machine ships with a hidden two-cycle that one power-up word in four can enter." },
  { kind: 'table', caption: 'Manufacturing six phases — the honest comparison of the three families. The duty is 1 in 6 per phase in every row.', head: ['Design', 'Flip-flops', 'Gates for the six phases', 'Start-up honesty'], rows: [
    ['Ring (six stages)', '6', 'none — each output is a phase', 'the clear-then-preset ritual; a wrong-weight word never reaches the ring'],
    ['Binary mod-6 + decoder', '3', 'six 3-input decode products', "owes 6.4's unused-state audit for the two spare codes $110$ and $111$"],
    ['Johnson mod-6 (this section)', '3', 'one guard gate + four 2-literal and two 3-literal decodes', 'self-correcting: the $101$ guard catches the trap, $010$ follows one pulse later'],
  ] },
  { kind: 'para', text: "Read the comparison as a designer. The ring buys silence — no decode gates at all — but pays double on flip-flops, and it needs the power-up ritual, because rotation preserves weight and its orbits never mix. The binary route shares the Johnson’s flip-flop count, but reaches for the decoder family’s full 3-input products, plus the unused-state audit for the two codes a mod-6 count skips. The Johnson lands between: half the ring’s flip-flops, a decode bill of fourteen literals with four of the six phases at two literals, and — alone of the three — a self-correcting start-up, bought with a single guard gate. Every number in that row was earned by an audit, not assumed. The trap was found by walking all eight states, and the guard is the census’s demand made wiring." },

  // ======================================================================
  // SECTION 6 — word-time and duty
  // ======================================================================
  { kind: 'heading', text: 'Word-time and duty: the counter family cashed at its smallest' },
  { kind: 'para', text: "Set the flagship aside and cash the second family at its smallest. A 2-bit counter — two flip-flops, straight from 7.2 — walks its four codes $00 \\to 01 \\to 10 \\to 11 \\to 00$, and the 2-to-4 decoder of 5.3 stands beside it, translating each code into exactly one asserted line: four phases, $T_0$ through $T_3$, priced at the decoder literal law’s 8 gate-input literals. Each phase is high during exactly one interval in four — duty 25%. And the engine’s census over 8 pulses confirms the ledger: each of $T_0, T_1, T_2, T_3$ is high in exactly 2 of the 8 intervals, and the four phases partition the clock, exactly one high at any moment. One wiring decision deserves its own sentence: the counter listens on the falling edge of CP — the same 1→0 fall that carried 7.2’s ripple — so during each pulse’s high part the decode is already stable, and an AND gate can pass the pulse cleanly." },
  { kind: 'para', text: "Now the gate that names the section. AND $T_0$ with CP: the output is high only when CP is high *and* the state is $00$ — which happens during exactly one pulse in every four. That is a narrow pulse train at frequency $f/4$. This is the **word-time pulse train**, and it exists because serial machines move words one bit per pulse: 7.1’s witness word $1011$ crossed from register A to register B over exactly 4 shift pulses — one bit riding each pulse. A transfer wants its register’s clock gate opened for precisely those pulses, and closed after them. Commanded on, commanded off. A level signal cannot mark a word boundary cleanly, but a one-pulse-in-every-$n$ train can. The marker’s period is the **word-time**: an $n$-bit word needs $n$ shift pulses, so the word-time interval spans $n$ pulses. For our 8-bit example the word-time is 8 pulses. A mod-8 counter on three flip-flops decodes its $000$ state for duty $1/8$, and CP·$T_0$ then emits one pulse in every eight. The modulo-$n$ choice literally sets the measure of machine time." },
  { kind: 'para', text: "Look at the same counter through the frequency-domain lens, and a second census falls out, pinned by the engine over 16 pulses. $Q_0$ toggles on every pulse — 16 toggles — and 16 toggles are 8 complete square waves, so $Q_0$’s full period is 2 pulses: the output sits at $f/2$. $Q_1$ toggles 8 times, completing 4 periods of 4 pulses each: $f/4$. $Q_2$ toggles 4 times — 2 periods of 8 pulses: $f/8$. $Q_3$ toggles twice — 1 full period of 16 pulses: $f/16$. The halving is no accident; it is 7.2’s T law read in reverse. $T_k$ is the product of all lower bits, so bit $k$ waits for every bit below it to be 1 before it moves: $Q_0$ waits for nothing, $Q_1$ waits for $Q_0$, $Q_2$ for $Q_1Q_0$, $Q_3$ for $Q_2Q_1Q_0$. Each stage gates its toggles on the one below, and therefore toggles half as often. The counter is a **frequency divider**: a stack of outputs at $f/2$, $f/4$, $f/8$, $f/16$ — one octave down per stage." },
  { kind: 'formula', name: 'The frequency-division law', latex: 'f_{Q_k} = \\frac{f_{CP}}{2^{k+1}}', note: 'Bit $k$ of a binary counter toggles every $2^k$ pulses, so its output square wave completes one full period every $2^{k+1}$ pulses — $f/2, f/4, f/8, f/16$ for $k = 0, 1, 2, 3$. That is the census of 16, 8, 4 and 2 toggles over 16 pulses.' },
  { kind: 'table', caption: 'The frequency-division census over 16 pulses. The toggle count halves at every stage, and each output sits one octave below the last.', head: ['Output', 'Toggles in 16 pulses', 'Square-wave period', 'Output frequency'], rows: [
    ['$Q_0$', '16', '2 pulses', '$f/2$'],
    ['$Q_1$', '8', '4 pulses', '$f/4$'],
    ['$Q_2$', '4', '8 pulses', '$f/8$'],
    ['$Q_3$', '2', '16 pulses', '$f/16$'],
  ] },
  { kind: 'callout', tone: 'insight', title: 'Two kinds of output live in one counter', text: "The phase lines and the bit lines are different instruments, and confusing them is the classic examination error. A phase line $T_i$ is one-hot and duty-poor — high one interval in $n$: 25% for the 2-bit machine, $1/8$ for the word-time’s mod-8 — built for sequencing micro-operations. A bit line $Q_k$ is a 50% square wave at $f/2^{k+1}$, built for dividing frequency. Same machine, same pulses, two ledgers. In five-year-old words: one toy, two dials — one dial blinks briefly once per lap to mark the lap’s start, the other hums steadily at half speed. The gate CP·$T_0$ emits narrow marker pulses at $f/4$, while $Q_1$’s output is a full square wave at that same $f/4$ — one marks word boundaries, the other could clock a slower domain. Ask of every output which ledger it belongs to before you quote its duty or its frequency." },
  { kind: 'terms', items: [
    { term: 'Word-time', def: 'the interval one serial word transfer takes — $n$ clock pulses for an $n$-bit word. You make it as the decoded state 0 of a mod-$n$ counter (duty $1/n$) and mark it with the CP·$T_0$ pulse train, one pulse in every $n$.' },
    { term: 'Frequency divider', def: 'a counter read in the frequency domain: bit $k$ toggles every $2^k$ pulses, so its output square wave runs at $f/2^{k+1}$. The 16-pulse census counts 16, 8, 4 and 2 toggles down the register.' },
    { term: 'Odd-n defect', def: 'the odd-stage Johnson switch-tail cannot split its states into two equal orbits. The 3-bit census leaves a 6-state main cycle plus the stuck pair $010 \\leftrightarrow 101$, with no clock pulse leading out.' },
    { term: 'Forced-reset correction', def: "a guard gate that decodes a trapped state — $Q_2Q_1'Q_0$ for the 101 member of the stuck pair — and drives the asynchronous clear, so the machine re-enters its main cycle at 000." },
  ] },

  // ======================================================================
  // SECTION 7 — the close
  // ======================================================================
  { kind: 'heading', text: 'The close: the heartbeat and its measure' },
  { kind: 'para', text: "Timing is the machine’s heartbeat, and this lesson’s whole argument is that the heartbeat has a *measure* the designer chooses. The ring beats in $n$. The switch-tail beats in $2n$. The counter-plus-decoder beats in $2^k$ codes and decodes whichever of them the workload names. The choice is not aesthetic. A control unit with six steps needs six phases. An 8-bit serial transfer needs an 8-pulse word-time. The designer meets the number with the family that fits the gate budget and survives the power-up audit. And the chapter’s arc closes where it opened, on ch.1’s storage register: one register, loaded a bit at a time in 7.1, counted through its codes in 7.2, addressed through the memory unit in 7.3, described in register-transfer language in 7.4 — and here, finally, told *when* to act." },
  { kind: 'para', text: "Three doors lead onward. Chapter 8 removes the heartbeat itself — asynchronous circuits — and those machines must live with races. The clock edge is what ordered every walk in this book. Without it, transitions contend, so the analyst’s discipline becomes managing the contention. Computer Organization and Architecture builds the consumer of this lesson: the control unit whose fetch, decode and execute steps are timing phases $T_0, T_1, T_2$ at full scale, each phase commanding its packet of register transfers — the two-line program of 7.4 grown up. And chapter 9 gives timing its industrial grammar: HDL timing constructs, in which a posedge-triggered always block is the clocked register of 7.1 wearing syntax, and the phase lines of this lesson become simulated, synthesised waveforms." },
  { kind: 'callout', tone: 'exam', title: 'The GATE lens: two repeat marks from this lesson', text: "Frequency division is a repeat mark. Given a clock at $f$ and a 4-bit counter, the outputs sit at $f/2$, $f/4$, $f/8$, $f/16$ — expect the census form (16, 8, 4, 2 toggles over 16 pulses) and the period form (2, 4, 8, 16 pulses). Johnson decode is the second: the two-literal boundary products, the uniform states’ honest full-width decodes, and the odd-$n$ trap with its forced-reset guard. The method behind both marks never changes — census the states, decode at the boundary, audit the leftovers. And the examiner’s favourite trap is the step you skipped: the orbit that never comes home, the decode that fires twice, the trap that doubles a phase." },

  // ======================================================================
  // QUIZ — V-DLD75 pinned key [2, 3, 1, 4, 0]
  // ======================================================================
  { kind: 'heading', text: 'Check yourself' },
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'Master-clear the 3-bit Johnson switch-tail to $000$ and release it. How many distinct timing phases does it deliver — and from how many flip-flops?',
      options: [
        'Three phases from three flip-flops — one phase per flip-flop, exactly as the ring counts.',
        'Six phases from six flip-flops — one flip-flop per phase, the ring economy.',
        'Six phases from three flip-flops — the $2n$-for-$n$ law of the switch-tail.',
        'Eight phases from three flip-flops — all eight 3-bit codes join the cycle.',
        'Four phases from three flip-flops — the counter-plus-decoder route with a spare stage.',
      ],
      answer: 2,
      explain: "Correct — the pinned walk is $000 \\to 100 \\to 110 \\to 111 \\to 011 \\to 001 \\to 000$: six states, so six phases $T_0$..$T_5$, and $2n = 2 \\times 3 = 6$ from $n = 3$ flip-flops — the switch-tail's whole sales pitch. Option 0 is the ring's law, not the Johnson's: a ring gives $n$ phases from $n$ flip-flops, which is why six ring phases would cost six flip-flops. Option 1 gets the phase count right but pays the ring’s price — it misses the doubling that $SI = Q_0'$ buys. Option 3 forgets the audit: three flip-flops own eight codes, but two of them ($010$ and $101$) form the stuck pair and never enter the cycle. Option 4 names the other family entirely: a 2-bit counter plus a 2-to-4 decoder gives four phases — and it does it from two flip-flops.",
    },
    {
      q: 'The engine checks all eight states of the uncorrected 3-bit switch-tail. What does the census find?',
      options: [
        'One 8-state orbit — every power-up word walks the main cycle eventually.',
        'Two 4-state orbits, exactly as the 4-bit switch-tail splits its sixteen states into two 8-state orbits.',
        'A 6-state main cycle plus two fixed points that sit still forever.',
        'A 6-state main cycle plus a stuck two-cycle $010 \\leftrightarrow 101$ — the odd-$n$ defect.',
        'A 6-state main cycle plus two states that re-enter it within two pulses on their own.',
      ],
      answer: 3,
      explain: "Correct — the engine-verified census is $6 + 2$: the six cycle states walk $000 \\to 100 \\to 110 \\to 111 \\to 011 \\to 001$, while the two excluded states hand each other the walk forever, $101 \\to 010 \\to 101$, with no clock pulse leading out — the odd-$n$ defect. Option 0 denies the audit’s finding: the pair never reaches the cycle, and that is precisely why a guard gate is owed. Option 1 misapplies the even-$n$ law: two equal orbits of $2n$ exist only when $n$ is even; here $8 = 6 + 2$, not $4 + 4$. Option 2 is close but wrong on the map: $010$ and $101$ are not fixed points — each moves to the other every pulse. A two-cycle, not a standstill. Option 5 describes the corrected machine: only after the $Q_2Q_1'Q_0$ guard is wired does every state reach the cycle — the raw switch-tail has no drift home.",
    },
    {
      q: 'The forced-reset correction wired into the mod-6 flagship is which of these?',
      options: [
        "Decode $Q_2'Q_1Q_0'$ (the word $010$) and leave the rest to the machine — the pair clears itself on the next pulse.",
        "Decode $Q_2Q_1'Q_0$ (the word $101$) and drive the asynchronous clear — the machine re-enters the main cycle at $000$.",
        "Decode $Q_2Q_1Q_0$ (the word $111$) and clear — trimming the register as soon as it fills with 1s.",
        "Decode both $010$ and $101$ with two gates and freeze the register in place until reset.",
        "No gate at all — the stuck pair self-corrects the way 7.2's BCD unused codes did.",
      ],
      answer: 1,
      explain: "Correct — the three literals pin one word: $Q_2Q_1'Q_0$ is true on $101$ and on nothing else among the eight, so a 3-input AND drives the common asynchronous clear (6.1’s direct inputs), emptying the register to $000$ — which is $T_0$’s own state, the head of the main cycle. The engine walks the correction and confirms the re-entry. Option 0 names the pair's other member but then trusts the untrustworthy: nothing about the raw switch-tail carries $010$ anywhere but back to $101$ — that is what stuck means. Option 2 aims at an in-cycle word: $111$ is $T_3$, so clearing there would cut the walk to $000 \\to 100 \\to 110 \\to 111 \\to 000$, a mod-4 machine. Option 3 freezes the lockout instead of fixing it — held in the trap, the machine produces no honest phases. Option 4 confuses the machines: the BCD counter's D-quartet self-corrected within two pulses by design; the raw Johnson switch-tail has no such wiring, which is exactly why the guard must be added.",
    },
    {
      q: 'Over 16 clock pulses, how often do the four outputs of a 4-bit binary counter toggle, and where does each output sit?',
      options: [
        'All four outputs toggle 16 times — every stage toggles on every pulse.',
        'Q0 toggles 8 times, Q1 4, Q2 2 and Q3 1 — halving down to a single toggle.',
        'Q0 toggles 16 times, Q1 16, Q2 8 and Q3 4 — the lower stages work hardest.',
        'Q0 toggles 4 times, Q1 8, Q2 12 and Q3 16 — the toggle count grows up the register.',
        'Q0 toggles 16 times, Q1 8, Q2 4 and Q3 2 — with periods of 2, 4, 8 and 16 pulses, so f/2, f/4, f/8 and f/16.',
      ],
      answer: 4,
      explain: "Correct — the pinned census: $Q_0$ toggles every pulse (16 toggles), and each higher stage toggles half as often — 8, 4, 2. So the square-wave periods run 2, 4, 8, 16 pulses, and the outputs sit at $f/2$, $f/4$, $f/8$, $f/16$. Option 0 ignores the T law: only $Q_0$ toggles every pulse; $Q_1$ moves only when $Q_0$ falls 1→0, and the rest wait for all the bits below them. Option 1 starts the ladder one step too low and ends in a non-signal: $Q_0$ is the every-pulse bit with 16 toggles, and a single toggle is not a full square wave at all. Option 2 gets $Q_0$ right and then pairs the counts wrongly — $Q_1$ cannot match $Q_0$, since it moves on only every second pulse. Option 3 runs the ladder backwards: the least significant bit is the busiest, and no bit toggles 12 or 16 times except $Q_0$.",
    },
    {
      q: 'A 2-bit counter feeds a 2-to-4 decoder, giving four phase lines, and an AND gate forms CP·$T_0$. What does the machine deliver?',
      options: [
        'Phases $T_0$..$T_3$ each high one interval in four (2 of 8 in the census, duty 25%), and CP·$T_0$ a train of one pulse in every four — $f/4$.',
        'Phases each high half the time, and CP·$T_0$ a 50% square wave at $f/2$.',
        'Phases each high one interval in four, but CP·$T_0$ running at $f/2$ — the AND gate doubles the rate.',
        'Phases each firing two pulses in every four, and CP·$T_0$ an $f/8$ train of markers.',
        'The phases straight off the flip-flop outputs — the decoder is redundant in this family.',
      ],
      answer: 0,
      explain: "Correct — the counter walks $00, 01, 10, 11$ and the decoder asserts one line per code, so each phase is high one interval in four: 2 of the 8 intervals in the engine census, duty 25%. The AND gate passes CP only while $T_0$ is high, and $T_0$ spans exactly one pulse in every four. So the output is a narrow pulse train at $f/4$ — the word-time train. Option 1 swaps in the bit lines' ledger: the flip-flop outputs $Q_0, Q_1$ are 50% square waves, but the phases are one-hot and duty-poor. Option 2 asks a gate to create signal — an AND gate can only remove pulses, never raise a frequency. Option 3 doubles the duty and halves the rate: each phase is high in one interval of four, not two, and one pulse in every four is $f/4$, not $f/8$. Option 4 is the ring's economy, not this family's: the counter's outputs are codes, not phases, which is exactly why the decoder is standing there.",
    },
  ] },

  // ======================================================================
  // EXERCISES — L1/L2/L3 with worked chains and solution figures
  // ======================================================================
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      {
        q: "Walk the word-time generator from a clean start: the 2-bit counter is cleared, the 2-to-4 decoder stands beside it, and the AND gate forms CP·$T_0$. Give the counter state during each of the first eight pulses. Say how many intervals each phase is high. And list exactly which pulses the word-time gate passes.",
        figures: [{ caption: "The word-time generation chart: the 2-bit counter's states 00, 01, 10, 11 walking twice under CP. The four decoder outputs $T_0$..$T_3$ are each high one interval in four (duty 25%). And the CP·$T_0$ train passes exactly pulses 0 and 4 of this census — one pulse in every four, $f/4$.", svg: dld75WordtimeSvg() }],
        solution: [
          "Take the cleared start: the counter holds $00$, so the decoder asserts $T_0$ and nothing else. The counter listens on the falling edge of CP — the same 1→0 fall that carried 7.2's ripple — so each pulse's high part sees a stable decode.",
          "So, pulse by pulse, the states during the eight pulses read $00, 01, 10, 11, 00, 01, 10, 11$ — two full laps of the mod-4 walk.",
          "Now, census the phases over the eight intervals: $T_0$ is high in the $00$ intervals — 2 of 8. $T_1$ in the $01$ intervals — 2 of 8. $T_2$ and $T_3$ likewise 2 of 8 each: duty $2/8 = 25\\%$ for every phase, and exactly one phase high at any moment.",
          "Check the gate: CP·$T_0$ passes a pulse exactly when CP is high and the state is $00$ — pulses 0 and 4 in this window, then 8, 12 and beyond it: one pulse in every four.",
          "Hence the train runs at $f/4$ — four clock pulses in, one word-time pulse out — and the four phases partition the clock, which is what a control unit's steps require.",
        ],
        answer: "States during pulses 0-7: 00, 01, 10, 11, 00, 01, 10, 11; each phase high in 2 of 8 intervals (duty 25%); CP·$T_0$ passes pulses 0 and 4 — one in every four, the $f/4$ word-time train.",
      },
      {
        q: "Walk the 3-bit Johnson flagship for six pulses from $000$, naming the phase of each interval. Then release the machine from $101$ instead, and show where it goes with no correction gate fitted. State the odd-$n$ defect in one sentence.",
        solution: [
          "Take the switch-tail with $SI = Q_0'$, master-cleared to $000$ — that interval is $T_0$, the head of the walk.",
          "So, the pulses give $100$ ($T_1$), $110$ ($T_2$), $111$ ($T_3$), $011$ ($T_4$), $001$ ($T_5$), and the sixth pulse returns to $000$ ($T_0$) — the pinned mod-6 walk, six phases from three flip-flops.",
          "Now, release from $101$ instead: the head loads $Q_0' = 0$ while the rest shifts, giving $010$. From $010$ the head loads $Q_0' = 1$, giving $101$ straight back.",
          "Check the pair: $101 \\to 010 \\to 101$ with no exit — a stuck two-cycle, engine-verified, built from exactly the two states the main cycle excludes.",
          "Hence the odd-$n$ defect in one sentence: with an odd number of stages, the switch-tail's two even-$n$ orbits degenerate into a main cycle plus a stuck pair that no clock pulse can leave.",
        ],
        answer: "The walk $000 \\to 100 \\to 110 \\to 111 \\to 011 \\to 001 \\to 000$ gives $T_0$..$T_5$; from $101$ the machine walks $101 \\to 010 \\to 101$ forever — the excluded pair is stuck, not adrift.",
      },
    ] },
    { level: 'L2', questions: [
      {
        q: "Wire the forced-reset correction and prove the machine self-corrects. Design the guard for the mod-6 flagship. Walk a power-up in each of the two trap words. And state the fate of all eight power-up words.",
        solution: [
          "Take the trap census as established: six words walk the main cycle, and $101$, $010$ form the stuck pair with no exit.",
          "So, pick the guard: a 3-input AND on $Q_2Q_1'Q_0$ fires on $101$ and on no other word. Drive the asynchronous clear of all three flip-flops with it — 6.1's direct inputs, automated.",
          "Now, walk the two trap power-ups: from $101$ the guard clears the register at once — $000$, $T_0$; from $010$ the very next pulse lands on $101$, where the guard catches it — $000$, $T_0$, one pulse later.",
          "Check the other six power-up words — $000, 100, 110, 111, 011, 001$ — they are the main cycle itself: no correction needed, ever.",
          "Hence every one of the eight power-up words reaches the main cycle: six by birth, $101$ by the guard, $010$ through $101$ — the flagship is self-correcting, as 7.2's BCD quartet was, and as the raw ring never was.",
        ],
        answer: "Guard $= Q_2Q_1'Q_0$ (the word 101) driving the common clear: $101 \\to 000$ immediately, $010 \\to 101 \\to 000$ within one pulse; all eight power-up words reach the 6-state cycle.",
      },
      {
        q: "Run the frequency-division census. Over 16 clock pulses, count the toggles of $Q_0$..$Q_3$ in a 4-bit counter. Give each output's square-wave period and frequency. And explain why the toggle count halves at every stage.",
        figures: [{ caption: "The frequency-division staircase: CP with 16 pulses and the four outputs stacked, accent dots marking every toggle edge — 16 dots on $Q_0$, 8 on $Q_1$, 4 on $Q_2$, 2 on $Q_3$ — with the state row walking 0000..1111 and wrapping to 0000.", svg: dld75FreqLadderSvg() }],
        solution: [
          "Take 7.2's T law: $T_k$ is the product of all lower bits, so bit $k$ toggles only when every bit below it is 1 — $Q_0$ waits for nothing, $Q_1$ waits for $Q_0$, $Q_2$ for $Q_1Q_0$, $Q_3$ for $Q_2Q_1Q_0$.",
          "So, over 16 pulses $Q_0$ toggles 16 times; $Q_1$ toggles on every second pulse — 8 times; $Q_2$ on every fourth — 4 times; $Q_3$ on every eighth — 2 times.",
          "Now, convert toggles to periods: two toggles make one full square wave, so $Q_0$ completes 8 periods (period 2 pulses), $Q_1$ completes 4 (period 4), $Q_2$ completes 2 (period 8), $Q_3$ completes 1 (period 16).",
          "Check the frequencies against the clock: 8, 4, 2 and 1 cycles per 16 pulses against CP's 16 — $f/2$, $f/4$, $f/8$, $f/16$, the pinned census of 16, 8, 4, 2 toggles.",
          "Hence the halving: each stage gates its toggles on the one below, so each toggles half as often — the counter is a frequency divider with bit $k$ at $f/2^{k+1}$.",
        ],
        answer: "Toggles: $Q_0$ 16, $Q_1$ 8, $Q_2$ 4, $Q_3$ 2; periods 2, 4, 8, 16 pulses; outputs at $f/2$, $f/4$, $f/8$, $f/16$ — each stage halves the frequency of the one below.",
      },
    ] },
    { level: 'L3', questions: [
      {
        q: "Design the word-time generator for an 8-bit word. How many pulses must one serial transfer take? What modulo must the counter run? What duty does the word-time signal carry? And what does the CP·$T_0$ gate emit? Tie the answer to the frequency-division census.",
        figures: [{ caption: "The mod-4 small brother of the 8-bit design: the same counter-plus-decoder-plus-AND structure with $n = 2$ — phases one interval in four, CP·$T_0$ one pulse in every four; the 8-bit word-time needs the same structure on a mod-8 counter, with duty $1/8$.", svg: dld75WordtimeSvg() }],
        solution: [
          "Take the serial law of 7.1: shifting moves one bit per pulse — the witness word 1011 crossed from A to B over exactly 4 pulses. So an 8-bit word needs exactly 8 shift pulses: the word-time interval is 8 clock pulses.",
          "So, the counter must be modulo 8: three flip-flops, walking the eight codes $000$ through $111$ one per pulse.",
          "Now, decode the word-time: the state-0 line is asserted during $000$ — one interval in every eight, duty $1/8$ — and the eight phases $T_0$..$T_7$ partition the clock.",
          "Check against the census: the state-0 line repeats every 8 pulses, exactly $Q_2$'s square-wave period — the $f/8$ line of the 16-pulse census — so the marker rides the third bit's divided frequency.",
          "Hence the gate: CP·$T_0$ emits one narrow pulse in every eight — the word-time train — and the design is 3 flip-flops, a decode of $000$, and one AND gate.",
        ],
        answer: "8 pulses; a mod-8 counter on 3 flip-flops; the state-0 phase carries duty $1/8$ with period 8 pulses (the $f/8$ line of the census); CP·$T_0$ emits one pulse in every eight — the word-time train.",
      },
      {
        q: "A control unit needs six phases, one per interval. Compare the three candidate designs — the ring, the binary counter with decoder, and the Johnson mod-6 with its guard — on flip-flop count, gate cost and start-up honesty. Then recommend one, with reasons.",
        solution: [
          "Take the requirement: six distinguishable phases, each on exactly one interval in six — duty $1/6$ whichever family builds them.",
          "So, price the ring: six flip-flops and zero decode gates — each output is a phase — but the clear-then-preset ritual is mandatory, because rotation preserves weight and a wrong-weight power-up word never reaches the ring.",
          "Now, price the binary route: a mod-6 counter on 3 flip-flops ($2^3 = 8$ codes, room for six) plus the decoder family's 3-input products for the six phase codes — and it owes 6.4's unused-state audit for the two spare codes $110$ and $111$.",
          "Check the Johnson route: 3 flip-flops and one guard gate; the boundary law decodes four of the six phases with two-literal products — $Q_2Q_1'$, $Q_1Q_0'$, $Q_2'Q_1$, $Q_1'Q_0$ — and the two uniform states pay three literals: fourteen in all; and the guard makes every power-up word self-correcting.",
          "Hence the recommendation: the Johnson mod-6 — half the ring's flip-flops, a cheaper decode bill than the binary route's full products, and the only one of the three that recovers from every power-up word without a ritual; the honest price is one guard gate.",
        ],
        answer: "Ring: 6 flip-flops, no gates, ritual-bound; binary: 3 flip-flops + 3-input decodes + the unused-code audit; Johnson: 3 flip-flops + 1 guard + four 2-literal and two 3-literal decodes, self-correcting — the recommended flagship.",
      },
    ] },
  ] },
]

// ---------------------------------------------------------------------------
// Lesson 7.5 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson75: Lesson = {
  id: 'dld-modulo-n-counter-timing',
  number: '7.5',
  title: 'Modulo-n counter: a timing example',
  concepts: ['the timing-signal problem: one-interval, distinguishable, repeating phases', 'the ring counter: the circulating 1 and the zero-decoder economy', 'the lockout defect: rotation preserves weight, the 6-orbit census', 'the Johnson switch-tail: 2n states and the two-orbit census', 'the boundary decode table and the uniform-state honesty', 'the 3-bit mod-6 Johnson: the odd-n trap and the forced reset', 'word-time, duty and the frequency-division census'],
  objectives: ['state the three rules a timing signal must obey', 'trace the ring counter’s walk and audit its orbit census', 'trace the Johnson walk and name its lockout duty across two orbits', 'build the boundary decode table, with the four-literal decodes for the uniform states', 'design the 3-bit mod-6 Johnson end to end, guard gate included', 'compute a counter’s duty and frequency-division censuses'],
  prerequisites: ['dld-ripple-versus-synchronous-counters', 'dld-decoders-encoders', 'dld-counter-design-procedure'],
  sources: ['cs-dld-mano-ch7', 'cs-dld-nptel-seq'],
  blocks: [...blocks75a, ...blocks75b, ...blocks75c],
}

// ==================== seat 7R — part-dld7R-a.ts ====================

// ---------------------------------------------------------------------------
// Seat 7.R — part A (sections 1-2): the unit census; the concept map.
// CS RUN 30 swarm.
// ---------------------------------------------------------------------------

export function dld7RCensusSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const f = (n: number) => (Math.round(n * 10) / 10).toString()
  const txt = (
    x: number,
    y: number,
    size: number,
    color: string,
    weight: number,
    s: string,
    anchor = 'middle'
  ) =>
    `<text x="${f(x)}" y="${f(y)}" text-anchor="${anchor}" ${font} font-size="${size}" font-weight="${weight}" fill="${color}" ${halo}>${s}</text>`

  // five census columns: seat tag, seat title, flagship verdict, witness lines, engine count
  const cols = [
    {
      tag: 'SEAT 7.1',
      title: 'THE REGISTER FAMILY',
      color: accent,
      flag: 'flagship: the serial adder',
      lines: [
        '0111 + 0011 = 1010',
        'sum bits 0,1,0,1 — LSB first',
        'carries 1, 1, 1, 0',
        'witness word 1011 enters',
        'in 4 pulses: 0000 → 1011',
        'mux law d = L·I + L′·Q',
      ],
      engine: ['32-row parallel-load census', '64-row universal register', 'serial adder verified green'],
    },
    {
      tag: 'SEAT 7.2',
      title: 'RIPPLE vs SYNCHRONOUS',
      color: accent2,
      flag: 'flagship: the four-fall',
      lines: [
        '0111 → 1000: all four',
        'flip-flops complement',
        'ripple settles 200 ns',
        'synchronous route 70 ns',
        'BCD D-quartet walks',
        '0000..1001, then wraps',
      ],
      engine: ['binary census 16/16 states', 'BCD walk 10/10 transitions', 'six strays re-enter in two'],
    },
    {
      tag: 'SEAT 7.3',
      title: 'THE MEMORY UNIT',
      color: accent,
      flag: 'flagship: 16K×8 expansion',
      lines: [
        '8 chips of 4K×4',
        '(16K/4K) × (8/4) = 4 × 2',
        '131,072 bits — both ledgers',
        'address split 14 = 12 + 2',
        'write 101/011/110/100',
        'read back: any order, no loss',
      ],
      engine: ['RAM cell census 8/8 rows', '4×3 write/read witness', 'decoder law: 3-to-8 = 24'],
    },
    {
      tag: 'SEAT 7.4',
      title: 'REGISTER-TRANSFER',
      color: accent2,
      flag: 'flagship: shifts of 1011',
      lines: [
        'shl → 0110 · shr → 0101',
        'cil → 0111 · cir → 1101',
        'doubling R1 ← R1 + R1',
        'turns 0101 into 1010',
        'truncation 1010 + 1010',
        '= 10100 → 0100 + overflow',
      ],
      engine: ['arithmetic 0110 + 0011 = 1001', 'logic census AND/OR/XOR green', 'bus census sel 10 → 1010'],
    },
    {
      tag: 'SEAT 7.5',
      title: 'TIMING SEQUENCES',
      color: accent,
      flag: 'flagship: the Johnson walk',
      lines: [
        '0000→1000→1100→1110',
        '→1111→0111→0011→0001',
        '2n = 8 states from 4 FFs',
        'orbit census: two orbits of 8',
        'mod-6 trap: 010 ↔ 101',
        'forced reset at 101 → 000',
      ],
      engine: ['rotation census: 6 orbits', 'boundary decodes verified', 'duty 25% · f/4 word-time'],
    },
  ]

  let s = `<svg viewBox="0 0 960 334" role="img" aria-label="The unit census banner: five seat columns, each carrying its flagship verdict and its engine count.">`
  cols.forEach((c, i) => {
    const x = 9 + i * 190
    s += `<rect x="${f(x)}" y="10" width="182" height="314" rx="10" fill="${c.color}" fill-opacity="0.05" stroke="${c.color}" stroke-width="1.4"></rect>`
    s += `<rect x="${f(x + 9)}" y="22" width="164" height="30" rx="6" fill="${c.color}" fill-opacity="0.10" stroke="${c.color}" stroke-width="0.9"></rect>`
    s += txt(x + 91, 34, 7.5, muted, 700, c.tag)
    s += txt(x + 91, 47, 10, ink, 700, c.title)
    s += `<line x1="${f(x + 14)}" y1="60" x2="${f(x + 168)}" y2="60" stroke="${muted}" stroke-width="0.7"></line>`
    s += txt(x + 91, 74, 7.5, muted, 700, 'FLAGSHIP')
    s += txt(x + 91, 90, 9.5, c.color, 700, c.flag)
    c.lines.forEach((ln, j) => {
      s += txt(x + 91, 116 + j * 14.5, 9, ink, 400, ln)
    })
    s += `<rect x="${f(x + 9)}" y="244" width="164" height="72" rx="6" fill="${success}" fill-opacity="0.10" stroke="${success}" stroke-width="1.1"></rect>`
    s += txt(x + 91, 259, 7.5, success, 700, 'ENGINE CENSUS')
    c.engine.forEach((ln, j) => {
      s += txt(x + 91, 275 + j * 14.5, 8.8, ink, 400, ln)
    })
  })
  s += `</svg>`
  return s
}

export function dld7RMapSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const f = (n: number) => (Math.round(n * 10) / 10).toString()
  const txt = (
    x: number,
    y: number,
    size: number,
    color: string,
    weight: number,
    s: string,
    anchor = 'middle'
  ) =>
    `<text x="${f(x)}" y="${f(y)}" text-anchor="${anchor}" ${font} font-size="${size}" font-weight="${weight}" fill="${color}" ${halo}>${s}</text>`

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

  let s = `<svg viewBox="0 0 860 332" role="img" aria-label="The unit concept map: six nodes from flip-flop to timing sequences, each edge labelled with the capability it carries.">`

  // ---- nodes: ch. 6.1 flip-flop, then the five seats ------------------------
  const W = 175
  const H = 64
  const nodes = [
    { x: 20, y: 52, tag: 'ch. 6.1', name: 'FLIP-FLOP', sub: 'the one-bit atom', color: muted, dashed: true },
    { x: 337, y: 52, tag: 'seat 7.1', name: 'REGISTER', sub: 'a bank + gates', color: accent, dashed: false },
    { x: 654, y: 52, tag: 'seat 7.2', name: 'COUNTER', sub: 'a register that walks', color: accent, dashed: false },
    { x: 654, y: 196, tag: 'seat 7.3', name: 'MEMORY UNIT', sub: 'thousands behind a decoder', color: accent2, dashed: false },
    { x: 337, y: 196, tag: 'seat 7.4', name: 'REGISTER-TRANSFER', sub: 'the notation of transfers', color: accent2, dashed: false },
    { x: 20, y: 196, tag: 'seat 7.5', name: 'TIMING SEQUENCES', sub: 'the phases that order them', color: success, dashed: false },
  ]
  nodes.forEach((n) => {
    s += `<rect x="${f(n.x)}" y="${f(n.y)}" width="${W}" height="${H}" rx="10" fill="${n.color}" fill-opacity="0.07" stroke="${n.color}" stroke-width="1.6"${n.dashed ? ' stroke-dasharray="5 3"' : ''}></rect>`
    s += txt(n.x + W / 2, n.y + 17, 8.5, muted, 700, n.tag)
    s += txt(n.x + W / 2, n.y + 36, 11, ink, 700, n.name)
    s += txt(n.x + W / 2, n.y + 52, 8.5, muted, 400, n.sub)
  })

  // ---- spine edges: each arrow carries the added capability ----------------
  // 6.1 -> 7.1: banking + gating
  s += arrow(201, 84, 331, 84, ink, false)
  s += txt(266, 64, 9.5, ink, 700, 'banking + gating')
  s += txt(266, 104, 8, muted, 400, 'the mux law: hold or load')
  // 7.1 -> 7.2: the walking rule
  s += arrow(518, 84, 648, 84, ink, false)
  s += txt(583, 64, 9.5, ink, 700, 'the walking rule')
  s += txt(583, 104, 8, muted, 400, 'next state = count + 1')
  // 7.2 -> 7.3: addressing at scale
  s += arrow(741.5, 122, 741.5, 190, ink, false)
  s += txt(731, 148, 9.5, ink, 700, 'addressing at scale', 'end')
  s += txt(731, 164, 8, muted, 400, 'a decoder picks the word', 'end')
  // 7.3 -> 7.4: the naming edge
  s += arrow(648, 228, 518, 228, ink, false)
  s += txt(583, 208, 9.5, ink, 700, 'the naming edge')
  s += txt(583, 248, 8, muted, 400, 'R2 ← R1 names any transfer')
  // 7.4 -> 7.5: the ordering edge
  s += arrow(331, 228, 201, 228, ink, false)
  s += txt(266, 208, 9.5, ink, 700, 'the ordering edge')
  s += txt(266, 248, 8, muted, 400, 'phases T0, T1, T2 order them')

  // ---- heritage strands (dashed) -------------------------------------------
  s += `<rect x="339" y="12" width="172" height="20" rx="6" fill="${muted}" fill-opacity="0.06" stroke="${muted}" stroke-width="1" stroke-dasharray="4 3"></rect>`
  s += txt(425, 25.5, 8, muted, 600, 'ch. 1.6 · the storage-register idea')
  s += arrow(425, 36, 425, 50, muted, true)
  s += `<rect x="685" y="12" width="113" height="20" rx="6" fill="${muted}" fill-opacity="0.06" stroke="${muted}" stroke-width="1" stroke-dasharray="4 3"></rect>`
  s += txt(741.5, 25.5, 8, muted, 600, 'ch. 6.4 · the T law')
  s += arrow(741.5, 36, 741.5, 50, muted, true)
  s += `<rect x="678" y="274" width="127" height="20" rx="6" fill="${muted}" fill-opacity="0.06" stroke="${muted}" stroke-width="1" stroke-dasharray="4 3"></rect>`
  s += txt(741.5, 287.5, 8, muted, 600, 'ch. 5.3 · the decoders')
  s += arrow(741.5, 274, 741.5, 262, muted, true)

  // ---- the doorstep beyond the unit ----------------------------------------
  s += `<rect x="16" y="272" width="254" height="28" rx="6" fill="${accent2}" fill-opacity="0.06" stroke="${accent2}" stroke-width="1" stroke-dasharray="4 3"></rect>`
  s += txt(143, 283.5, 8, accent2, 700, 'beyond the unit —')
  s += txt(143, 295.5, 8, muted, 400, 'ch. 8 removes the clock · ch. 9 turns RTL into HDL')
  s += arrow(107.5, 260, 107.5, 272, muted, true)

  s += `</svg>`
  return s
}

export const blocks7Ra: Block[] = [
  { kind: 'heading', text: '7.R Unit 7 Completion Review' },
  { kind: 'para', text: "Here is a tiny box. It remembers one little thing: a single yes-or-no — one bit. That box is the flip-flop of 6.1. Chapter 7 made one promise: bank these tiny boxes into big machines. It kept that promise five times, one seat at a time. Seat 7.1 banked the boxes into the **register** family — a register is a row of boxes that share one bell (a clock) — and taught it to load, to shift, and to do sums. Seat 7.2 let the bank walk, and priced the two ways of walking. Seat 7.3 banked registers by the thousand behind a decoder and called the result the **memory unit**. Seat 7.4 wrote the **register-transfer** notation — the naming language for every move such machines make. Seat 7.5 turned time itself into the signal that orders the moves. This review counts what the unit holds. It connects everything into one map. Then it hands you the bloodlines, the honest trades, a self-test ladder, a spaced-repetition schedule, and the doorstep to chapter 8." },
  { kind: 'para', text: "One honesty rule carried all five seats. It deserves its own paragraph before any reciting. Here it is: nothing in this unit is a claim — every number is a receipt. A receipt is proof you can check, like the slip that shows you really paid for your toys. Each flagship was pushed through a verification engine before it was allowed onto the page. The engine counted row by row and witness by witness. Seat 7.1: the 32-row mux law and the 64-row universal register. Seat 7.2: the 16/16 binary walk and the BCD quartet’s 10/10 transitions. Seat 7.3: the 8-row RAM cell and the 8-chip expansion. Seat 7.4: the four-shift distinction and the truncation witness. Seat 7.5: the two-orbit Johnson census. The engine’s final line reads ALL GREEN. The census below recites exactly what was checked, seat by seat. So your revision stands on audited ground, not on an author’s promise. Better still: you can re-derive any line yourself. That is the only revision that survives an examination hall." },
  { kind: 'heading', text: 'The unit census — five seats, five flagships the engine checked' },
  { kind: 'para', text: "What is a census? It is stricter than a summary. A summary tells the story. A census counts, it names, and it delivers verdicts. Think of a teacher counting every child on a school trip — no counting from memory allowed. The banner below lays the five flagships in one row, one column per seat. (A flagship is each seat’s prize machine.) They are 7.1’s serial adder, 7.2’s four-fall witness, 7.3’s memory expansion, 7.4’s four shifts of the word 1011, and 7.5’s Johnson walk. Each column ends in the engine count that stands behind the verdict. Read the banner once, left to right. The paragraphs then walk the five seats in order. And the table at the end recites the whole census in one breath." },
  { kind: 'figure', caption: "The census banner: five columns, one per seat. Each column carries its flagship verdict and its engine count — 7.1 the serial adder $0111 + 0011 = 1010$ riding the 32-row and 64-row censuses; 7.2 the four-fall witness $0111 \\to 1000$ under the 200-vs-70 ns law; 7.3 the eight-chip $16K \\times 8$ expansion with the $14 = 12 + 2$ split; 7.4 the four shifts of 1011 with the truncation witness; 7.5 the Johnson walk with its two-orbit census.", svg: dld7RCensusSvg() },
  { kind: 'para', text: "Seat 7.1 — the register family — gave 1.6’s storage-register idea its teeth. Start with a row of D flip-flops. Put one tiny two-line switch — a mux — in front of every bit. That is a parallel-load register. Its per-bit law is a single line of algebra: $d = L \\cdot I + L' \\cdot Q$ — load the input when $L = 1$, hold the state when $L = 0$. The engine tabled that law as a 32-row census — both states, both values of $L$, both input values, no row skipped. The witnesses are one line each. A register holding 0110, with $L = 1$ and the input 1011 present, ends holding 1011. Leave 1011 present but drop to $L = 0$, and the register keeps 0110 — the hold path wins. Then the bank learns to move. Feed the serial input 1, 1, 0, 1 — that is the word 1011, LSB first. The bank walks 0000 → 1000 → 1100 → 0110 → 1011 in four pulses. The universal register completes the family on a 64-row census — $s_1s_0$ = 00 holds, 01 shifts right, 10 shifts left, 11 loads, over all sixteen states. Four mode witnesses come with it: 0110 shifts right into 1011, 1011 shifts left into 0110, hold keeps 0110, load stores 1001." },
  { kind: 'para', text: "The seat’s flagship is the serial adder, and it is where three chapters meet. Take one full adder from 4.2. Take one carry flip-flop from 6.1. Add the shift discipline of 4.3’s shift-and-add. That is the whole machine. Run $0111 + 0011$ LSB first. The sum bits emerge 0, 1, 0, 1. The carries march 1, 1, 1, 0. After four pulses register A holds 1010 — ten, the sum — with the carry flip-flop resting at 0. The overflow witness completes the law: $1011 + 0110 = 10001$, seventeen, is five bits wide. So the 4-bit register ends holding 0001, while the carry flip-flop keeps the fifth bit at 1. Nothing is lost. The register is simply too narrow, and the flip-flop says so. The same rails carry the seat’s transfer laws. A second register B, starting at 0000, receives A’s word LSB first and ends holding 1011. Meanwhile A itself circulates: 1011 → 1101 → 1110 → 0111 → 1011 — home after four pulses, no bit lost." },
  { kind: 'para', text: "Seat 7.2 — ripple versus synchronous — is the unit’s economics lesson. (Economics means: what does each choice cost?) The ripple counter chains T flip-flops so that bit $k+1$ clocks on bit $k$’s $1 \\to 0$ fall. The engine walked the full census: sixteen states, 0000 through 1111, then the wrap 1111 → 0000 home. Its witness is the four-fall. From 0111 to 1000, every flip-flop complements. The first flips by the pulse itself. The other three each flip by its neighbour’s fall. That cascade is the cost. Worst case, the change ripples through all four flip-flops before the count can be trusted: $4 \\times 50 = 200$ ns of settling. The BCD ripple counter shows the same disease as a visible glitch. It counts 0 through 9 honestly. Then it dwells in the 1010 transient for one clear-delay before the asynchronous clear lands, and the counter arrives at 0000. That state exists for only nanoseconds. Yet a fast downstream gate can still read it and act on it." },
  { kind: 'para', text: "The synchronous route gives every flip-flop the same clock. It computes the toggles in advance: $T_k$ is the product of all the lower bits — 6.4’s law, engine-verified here on 16 of 16 transitions. So the worst-case route is one flip-flop delay plus one AND gate: $50 + 20 = 70$ ns. The same discipline builds the seat’s BCD flagship: a D-quartet — $D_0 = Q_0'$, $D_1 = Q_3'(Q_1 \\oplus Q_0)$, $D_2 = Q_2 \\oplus (Q_1Q_0)$, $D_3 = Q_3Q_0' + Q_2Q_1Q_0$ — that walks 0000 through 1001 and returns 1001 → 0000 on 10 of 10 transitions. Its audit is the unit’s finest receipt. All six unused codes re-enter the legal cycle within two pulses: 1010 → 1001, 1011 → 0100, 1101 → 0100 and 1111 → 1000 in one step; 1100 and 1110 via 1101 in two. The D-quartet self-corrects. The mode census extends the family: $M = 1$ walks up through 15 and home; $M = 0$ walks down; from 0, three ups reach 3 and two downs return to 1. And the load witness closes it: load 1100, count three times through 1101, 1110, 1111 — and the ripple-carry output $RCO = \\mathrm{Count} \\cdot Q_3Q_2Q_1Q_0$ fires exactly at 1111 to announce the wrap." },
  { kind: 'formula', name: 'The ripple-versus-synchronous settling law', latex: 't_{\\mathrm{ripple}} = 4 \\times 50\\ \\mathrm{ns} = 200\\ \\mathrm{ns} \\qquad t_{\\mathrm{sync}} = t_{pd} + t_{AND} = 50 + 20 = 70\\ \\mathrm{ns}', note: "Engine-verified on the four-fall witness $0111 \\to 1000$. The ripple carries cascade through all four flip-flops — each bit waits for its neighbour. The synchronous route pays one flip-flop delay plus one AND gate — every bit decides at once." },
  { kind: 'para', text: "Seat 7.3 — the memory unit — begins where 5.4’s ‘logic as memory’ left off: a latch you can address. (A latch is a one-bit keeper.) The RAM cell is a few of chapter 2’s gates arranged into an 8-row law. With select $S = 0$, the cell holds its bit and its output gate is closed — the read line carries 0. With $S = 1$, the write path stores $I$ into the latch, and the same select opens the output gate to pass $Q$. Read and write share the select. That economy is the cell’s whole character, and the engine pressed all eight rows of it. Four words of three bits make the write/read witness. Store 101, 011, 110 and 100 into addresses 00 through 11. Then read back in the shuffled order 11, 01, 00, 10 — the engine returns 100, 011, 101, 110. Any order, no loss. That is what random access means — verified, not asserted." },
  { kind: 'para', text: "Scaling is arithmetic, and the seat pins it. First the $2^k$ law: $k$ address bits select $2^k$ words. So 1K words need 10 address bits, 4K needs 12, 16K needs 14, 64K needs 16. One more doubling? One more bit — every time. Next, the decoder literal law prices the selection: a $k$-to-$2^k$ decoder costs $2^k \\cdot k$ gate-input literals — 8 for a 2-to-4, 24 for a 3-to-8, 64 for a 4-to-16. Then the expansion flagship: build a $16K \\times 8$ memory from 4K×4 chips. The bill is $(16K/4K) \\times (8/4) = 4 \\times 2 = 8$ chips — 131,072 bits on both ledgers. Split the 14-bit address as 12 chip-internal bits plus 2 row-select bits, feeding a 2-to-4 decoder that chooses the bank. The coincident-current law closes the seat: two half-select lines each carry $I/2$, and only the crossed cell sees $I/2 + I/2 = I$. This expansion arithmetic is a repeat mark in the GATE examination’s Digital Logic section. And it is pure bookkeeping once the two splits are second nature." },
  { kind: 'formula', name: 'The memory expansion law', latex: '\\mathrm{chips} = \\frac{16K}{4K} \\times \\frac{8}{4} = 4 \\times 2 = 8 \\qquad 14 = 12 + 2', note: "Both ledgers agree at 131,072 bits. The $2^k$ law reads 1K = 10 address bits, 4K = 12, 16K = 14, 64K = 16. And the decoder literal law prices selection at $2^k \\cdot k$." },
  { kind: 'para', text: "Seat 7.4 — register-transfer — is the naming lesson. Its drill is the four-shift distinction on the single word 1011. Shift left, and the MSB dies: shl gives 0110. Shift right, and the LSB dies: shr gives 0101. Circulate left, and the MSB wraps to the far end: cil gives 0111. Circulate right, and the LSB wraps: cir gives 1101. Four operators, four verdicts, one word. The arithmetic census runs alongside: $0110 + 0011 = 1001$. Subtraction goes by the 2’s-complement route: complement 0011 to 1100, add one for 1101, then $0110 + 1101 = 10011$, drop the carry, read 0011. Six minus three is three — exactly as the machine must. The logic census completes the bench on the same pair of words: AND 0010, OR 0111, XOR 0101." },
  { kind: 'para', text: "Then the seat writes programs. The two-line flagship: $T_0$: R2 ← R1 copies 0101 into R2; $T_1$: R1 ← R1 + R1 doubles R1 to 1010. And doubling is shl wearing arithmetic’s coat — the bridge between the seat’s two halves. The truncation witness is the honesty lesson: $1010 + 1010 = 10100$, twenty, is five bits wide. The 4-bit register keeps 0100, and the lost MSB stands as the overflow flag. The register cannot hold 20, and the flag is how it confesses. The bus census sets the stage for every register file ever built: two select bits steer one of four source registers onto the bus — sel 10 puts 1010 on the wires. This notation is not bookkeeping for its own sake. Chapter 9 compiles it into HDL, and Computer Organization and Architecture builds the register-transfer machine it describes." },
  { kind: 'para', text: "Seat 7.5 — timing sequences — makes time itself a signal. The ring counter walks its single 1: 1000 → 0100 → 0010 → 0001 → 1000. The circulating 1 is the timing signal — no decoder needed. Its weakness is orbital, and the engine counted it. The sixteen states of the rotate-right map fall into six orbits: one of size 1 at 0000, one of size 1 at 1111, one of size 2 (1010 and 0101), and three of size 4 (the single-1 states, the single-0 states, the adjacent-pair states). Rotation preserves weight, so a stray 0110 never reaches the ring — lockout by arithmetic. The Johnson switch-tail doubles the harvest: feed the complement of the last bit into the first, and four flip-flops give $2n = 8$ states — 0000 → 1000 → 1100 → 1110 → 1111 → 0111 → 0011 → 0001 → 0000. But the Johnson census counts orbits as well. Those same sixteen states split into exactly two 8-state orbits. So half of all power-up states would lock out without correction." },
  { kind: 'para', text: "The decode honesty ledger is the seat’s sharpest tool. Each of the six boundary states owns a two-literal decode: $Q_3Q_2'$ for 1000, $Q_2Q_1'$ for 1100, $Q_1Q_0'$ for 1110, $Q_2Q_3'$ for 0111, $Q_1Q_2'$ for 0011, $Q_0Q_1'$ for 0001. But the two uniform states admit no two-literal product at all. 0000 has no 1 to gate on; 1111 has no 0. So their honest decodes are the four-literal $Q_3'Q_2'Q_1'Q_0'$ and $Q_3Q_2Q_1Q_0$. And a decode must be checked, not admired: $Q_3Q_0'$ fires on three cycle states plus the unused 1010 — it is not a Johnson decode. The 3-bit mod-6 flagship compresses the seat into one machine: 000 → 100 → 110 → 111 → 011 → 001 → 000 — six timing states from three flip-flops. The two excluded states sit in the odd-$n$ trap: 010 ↔ 101, a stuck two-cycle. The forced reset detects $Q_2Q_1'Q_0$ (101) and clears the bank back into the main cycle at 000. The word-time law and the frequency-division census close the seat. A 2-bit counter with a 2-to-4 decoder issues $T_0$ through $T_3$, each firing one pulse in four — 25% duty. ANDing $T_0$ with CP yields the f/4 word-time train. And over sixteen pulses, Q0 toggles 16 times (f/2), Q1 8 (f/4), Q2 4 (f/8), Q3 2 (f/16)." },
  { kind: 'table', caption: 'The unit census, recited in one table: each seat’s flagship beside its engine verdict.', head: ['Seat', 'Flagship', 'Engine verdict'], rows: [
    ["7.1", "the register family: the 32-row mux law $d = L \\cdot I + L' \\cdot Q$; the witness word 1011; the serial adder $0111 + 0011 = 1010$ with carries 1, 1, 1, 0", "mux census 32 rows · universal register 64 rows · shift witness 4 pulses · serial adder green"],
    ['7.2', 'ripple versus synchronous: the four-fall witness $0111 \\to 1000$; the 200-vs-70 ns law; the BCD D-quartet with the two-pulse self-correction', 'binary census 16/16 states · BCD walk 10/10 · six unused codes re-enter within two pulses'],
    ['7.3', 'the memory unit: the 8-row cell census; the 4×3 write/read witness; the 8-chip $16K \\times 8$ expansion with $14 = 12 + 2$', 'cell census 8/8 · read-back any order, no loss · expansion $4 \\times 2 = 8$ chips · 131,072 bits'],
    ['7.4', 'register-transfer: the four-shift distinction on 1011; the doubling program; the truncation witness $10100 \\to 0100$ plus overflow', 'shl, shr, cil, cir 4/4 · arithmetic $0110 + 0011 = 1001$ · bus census green at sel 10'],
    ['7.5', 'the modulo-n timing example: the Johnson 8-state walk; the two-orbit census; the 3-bit mod-6 with the $010 \\leftrightarrow 101$ trap and the forced reset', 'Johnson walk 8/8 · two orbits of 8 · boundary decodes verified · mod-6 correction green'],
    ['7.R', 'this census, plus the map that follows', 'every ch.7 pin engine-verified — ALL GREEN'],
  ] },
  { kind: 'heading', text: 'The concept map — walking every edge' },
  { kind: 'para', text: "A list of five seats is a table of contents. A concept map is a machine. Redraw the unit as six nodes and five directed edges, and the structure shows through. The flip-flop of 6.1 sits at the source. The register is banked from it. The counter is a register fed back into itself. The memory unit is registers banked by the thousand behind a decoder. The register-transfer language names every transfer any of them makes. And the timing sequences order the transfers in time. The figure below is that map. The paragraphs that follow walk it edge by edge. Each edge is a sentence you should one day say aloud without the book. That is what it means to own a unit." },
  { kind: 'figure', caption: "The unit concept map: the six-node edge-labelled walk from the flip-flop (ch. 6.1) to the timing sequences (7.5). Each arrow carries the added capability — banking + gating, the walking rule, addressing at scale, the naming edge, the ordering edge. The dashed strands mark the heritages — 1.6’s storage register, 6.4’s T law, 5.3’s decoders — and the doorstep beyond: ch. 8 removes the clock, ch. 9 turns RTL into HDL.", svg: dld7RMapSvg() },
  { kind: 'para', text: "The first edge — flip-flop to register — carries banking and gating. A single flip-flop from 6.1 holds one bit and answers one clock. A register is that flip-flop banked: $n$ of them sharing the clock line, with a gate in front of each input to choose the update rule. The house gate is the mux law $d = L \\cdot I + L' \\cdot Q$ — load the bank or hold it. The shift wiring takes the same edge one step further: each bit hands itself to its neighbour, so the word 1011 can enter serially over four pulses. This is 1.6’s storage-register idea, which chapter 1 could only name — now built and audited. The capability the arrow carries is scale under discipline: many bits, one rule, one clock." },
  { kind: 'para', text: "The second edge — register to counter — carries the walking rule. Wire the bank’s next state back from its own outputs, and it no longer waits for the outside world: it walks. 6.4’s T law is the canonical wiring — $T_k$ the product of all the lower bits. A counter is exactly a register that walks a sequence: 0000 through 1111 and home — sixteen states the engine visited one by one. The ripple version takes the feedback through the clock pins. The synchronous version computes it ahead of the pulse. The 200-vs-70 ns verdict prices the two wirings. Add a mode input and it walks up or down. Add the load gate and it can enter the walk mid-stride: load 1100, three pulses to 1111, and home." },
  { kind: 'para', text: "The third edge — counter to memory unit — carries addressing at scale. One register banked is a register. A thousand banked is a memory. And nobody hangs a mux on a thousand words — you decode instead. 5.3’s decoder returns here as the memory’s front door: $k$ address bits select one of $2^k$ words, the literal bill is $2^k \\cdot k$, and the cell behind the decoder reads and writes on the same select. The counter feeds the unit twice over: address counters walk the words in sequence, and the register’s load law becomes the memory’s write. What the arrow carries is random access at scale — any word, any order, no loss — exactly as the 4×3 witness verified." },
  { kind: 'para', text: "The fourth edge — memory unit to register-transfer language — carries naming. Once machines are banks of registers moving words, the substance of design moves to the transfers themselves. RTL is the notation that describes all of them: R2 ← R1 says copy; R1 ← R1 + R1 says double; shl, shr, cil and cir name the four ways a word can move; the control function $T_0, T_1$ names when. The register file of Computer Organization and Architecture is this edge’s destination — a memory small enough to sit inside the processor. Chapter 9 compiles the same notation into hardware description languages. The edge carries description: one line of RTL stands for a whole banked machine, and a program is the lines in order." },
  { kind: 'para', text: "The fifth edge — register-transfer language to timing sequences — carries ordering. Transfers that share registers and buses must not collide. So the unit’s last machine orders them into phases: $T_0$, then $T_1$, then $T_2$ — each phase a signal from a ring counter, a Johnson counter or a counter-plus-decoder, with the f/4 word-time train at 25% duty as the pinned witness. The doubling program is complete only when its lines are phased: $T_0$ copies, $T_1$ doubles. The edge carries sequence — time made a signal. And it is the unit’s last word on the clocked world, because the doorstep beyond removes the clock: chapter 8’s asynchronous circuits inherit every race 6.1 ever named, chapter 9 turns RTL into HDL and gates into look-up tables, and Computer Organization and Architecture builds the register-transfer machine into a processor." },
  { kind: 'callout', tone: 'insight', title: 'One atom, five machines', text: "Every machine in this unit is the 6.1 flip-flop, banked differently. Banked and gated, it is a register. Banked and fed back, it is a counter. Banked by the thousand and decoded, it is a memory. Banked and named, it is the register file that RTL describes. Banked and phased, it is the timing sequence itself. When an examination question names a machine, ask first how its flip-flops are banked. The answer usually is the question." },
  { kind: 'callout', tone: 'exam', title: 'What the GATE exam reuses from this unit', text: "Counter timing — expect to price a worst-case ripple settle like $4 \\times 50 = 200$ ns against the $50 + 20 = 70$ ns synchronous route. Memory expansion — the chips arithmetic and the address split, the $16K \\times 8$ flagship with its $14 = 12 + 2$. Shift-register traces — walk a word through four pulses and predict the register. These are repeat marks across the papers’ Digital Logic sections. The census above is the arsenal: every number in it is engine-verified. So reciting it is revision with receipts." },
  { kind: 'terms', items: [
    { term: 'Register', def: "a bank of flip-flops sharing one clock and one update rule; the parallel-load law per bit is $d = L \\cdot I + L' \\cdot Q$ — load or hold, chosen by the mux. In five-year-old words: a row of tiny boxes that all open on the same bell, and a little switch in front of each box says ‘new’ or ‘keep’." },
    { term: 'Universal register', def: "the four-mode register: $s_1s_0$ = 00 holds, 01 shifts right, 10 shifts left, 11 loads — a 64-row census over all sixteen states. In five-year-old words: one toy with four buttons — wait, walk it right, walk it left, or fill it up all at once." },
    { term: 'Serial adder', def: "one full adder, one carry flip-flop and two shift registers; $0111 + 0011$ ends with A holding 1010 and the carry flip-flop at 0. In five-year-old words: two queues of blocks feed one little adder one digit at a time, and the machine never needs more than one spare finger for the carries." },
    { term: 'Ripple counter', def: "T flip-flops chained so bit $k+1$ clocks on bit $k$’s $1 \\to 0$ fall; worst-case settling $4 \\times 50 = 200$ ns, with the BCD 1010 transient as the visible glitch. In five-year-old words: a whisper passed down a line of friends — each one waits for the friend before, so the last one hears the news late." },
    { term: 'Synchronous counter', def: "every flip-flop on the same clock, $T_k$ the product of the lower bits; the route costs one flip-flop delay plus one AND gate — 70 ns. In five-year-old words: one whistle for everyone — the teacher blows it, and all the children move at the very same moment." },
    { term: 'Ripple-carry output', def: "the terminal-count signal $\\mathrm{Count} \\cdot Q_3Q_2Q_1Q_0$ — fires exactly at 1111 so the next pulse can wrap the counter home. In five-year-old words: a little flag that pops up only when the count is full, to say ‘ready to start over’." },
    { term: 'Memory unit', def: "registers banked by the thousand behind a decoder; $k$ address bits select $2^k$ words, and read and write share the select. In five-year-old words: a giant library of shelves, and the decoder is the librarian who points at exactly one shelf — the one your number names." },
    { term: 'Address split', def: "the 14-bit address of the $16K \\times 8$ expansion divides as 12 chip-internal bits plus 2 bits on a 2-to-4 decoder that picks the bank of 8 chips. In five-year-old words: the shelf number has two parts — the row inside the cupboard, and which cupboard to walk to." },
    { term: 'Register-transfer', def: "the notation that names any transfer — R2 ← R1 copies, R1 ← R1 + R1 doubles — with a control function ordering the lines. In five-year-old words: a recipe card for machines — ‘copy this’, ‘double that’ — and the T-steps say when." },
    { term: 'Lockout', def: "the failure where a power-up state sits on an orbit the walk never leaves: the rotation census’s six orbits, the Johnson two, the mod-6 stuck pair $010 \\leftrightarrow 101$ — cured by the forced reset. In five-year-old words: waking up in the wrong playground, where no path leads back to the game — only a reset whistle fetches you home." },
    { term: 'Johnson counter', def: "the switch-tail ring: $2n$ states from $n$ flip-flops, boundary states decoded in two literals, uniform states honestly needing four. In five-year-old words: a passing game where the last player hands the *opposite* of what they hold to the first — the same circle now walks twice as many steps." },
    { term: 'Timing sequence', def: "the ordered phases $T_0, T_1, \\ldots$ from a ring, a Johnson or a counter-plus-decoder; the word-time train runs at f/4 with 25% duty. In five-year-old words: the day’s plan said out loud — first this, then that, then the next thing — one tick per step." },
  ] },
]

// ==================== seat 7R — part-dld7R-b.ts ====================

// ---------------------------------------------------------------------------
// Seat 7.R — part B (review sections 3–4): THE BLOODLINES — three threads
// through the unit (register: 1.6 → 7.1 → 7.3 → COA; decode: 5.3 → 7.3 → 7.5
// with the 2^k·k literal law; lockout: 6.4 → 7.2 → 7.5 with the orbit
// censuses, the two-pulse self-correction and the odd-n trap), then THE
// HONEST TRADES RECAP — ripple vs synchronous (200 vs 70 ns), serial vs
// parallel (wires vs time), ring vs Johnson vs counter-decoder (flip-flops
// vs decode literals), latch vs register (duration vs transition), RAM vs
// ROM (read-write vs read-only). Builder: dld7RLadderSvg — the bloodline
// ladder, three threads drawn as three vertical strands through the unit’s
// nodes. CS RUN 30 swarm.
// ---------------------------------------------------------------------------

// The bloodline ladder: three vertical strands (register blue, decode
// violet, lockout amber), each hung with node boxes at the depth of the
// unit section that banks it — origins (1.6, 5.3, 6.4) and the COA
// destination drawn with dashed borders, in-unit nodes solid; small
// arrowheads mark the thread’s flow between nodes and at its exit.
export function dld7RLadderSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const bw = 160
  const bh = 50
  const topY = 58
  const rowCy = [110, 200, 290, 380, 470, 560]
  const strands = [
    { cx: 154, color: '#2563eb', label: 'REGISTER BLOODLINE' },
    { cx: 338, color: '#7c3aed', label: 'DECODE BLOODLINE' },
    { cx: 522, color: '#d97706', label: 'LOCKOUT BLOODLINE' },
  ]
  type LNode = {
    s: number
    row: number
    tag: string
    main: string
    detail: string
    dashed?: boolean
    sup?: boolean
  }
  const nodes: LNode[] = [
    { s: 0, row: 0, tag: '1.6', main: 'the storage register', detail: 'one word of bits', dashed: true },
    { s: 0, row: 1, tag: '7.1', main: 'the load/shift family', detail: 'the 32-row mux census' },
    { s: 0, row: 3, tag: '7.3', main: 'the memory cell', detail: 'the 8-row cell census' },
    { s: 0, row: 5, tag: 'COA', main: 'the register file', detail: 'programmer-visible state', dashed: true },
    { s: 1, row: 0, tag: '5.3', main: 'decoders', detail: 'one-hot selection', dashed: true },
    { s: 1, row: 3, tag: '7.3', main: 'memory decode', detail: '', sup: true },
    { s: 1, row: 4, tag: '7.5', main: 'Johnson boundary decode', detail: 'the uniform-state honesty' },
    { s: 2, row: 0, tag: '6.4', main: 'unused-state duty', detail: 'where unused states go', dashed: true },
    { s: 2, row: 2, tag: '7.2', main: 'BCD self-correction', detail: 'two-pulse re-entry' },
    { s: 2, row: 4, tag: '7.5', main: 'orbit censuses', detail: 'two orbits · odd-n trap' },
  ]

  let s = ''
  s += `<svg viewBox="0 0 620 624" role="img" aria-label="Three bloodlines of unit 7 drawn as three vertical strands: the register thread from 1.6 through 7.1 and 7.3 to the COA register file; the decode thread from 5.3 through 7.3, priced at two to the k times k gate-input literals, to 7.5 and the Johnson boundary decode; the lockout thread from 6.4 through 7.2 and the BCD self-correction to 7.5 and the orbit censuses.">`

  // strands: header label, origin dot, segments between node rows, flow
  // arrowheads at gap midpoints, terminal arrow where the thread exits
  for (let i = 0; i < strands.length; i++) {
    const st = strands[i]
    const rows = nodes.filter((n) => n.s === i).map((n) => n.row).sort((a, b) => a - b)
    const segs: Array<[number, number]> = [[topY, rowCy[rows[0]] - bh / 2]]
    for (let j = 0; j + 1 < rows.length; j++)
      segs.push([rowCy[rows[j]] + bh / 2, rowCy[rows[j + 1]] - bh / 2])
    const lastBottom = rowCy[rows[rows.length - 1]] + bh / 2
    segs.push([lastBottom, lastBottom + 10])
    for (const seg of segs)
      s += `<line x1="${st.cx}" y1="${seg[0]}" x2="${st.cx}" y2="${seg[1]}" stroke="${st.color}" stroke-width="1.5"></line>`
    s += `<circle cx="${st.cx}" cy="${topY}" r="3" fill="${st.color}"></circle>`
    s += `<polygon points="${st.cx - 4.5},${lastBottom + 5} ${st.cx + 4.5},${lastBottom + 5} ${st.cx},${lastBottom + 14}" fill="${st.color}"></polygon>`
    for (let j = 0; j + 1 < rows.length; j++) {
      const a = rowCy[rows[j]] + bh / 2
      const b = rowCy[rows[j + 1]] - bh / 2
      const my = (a + b) / 2
      s += `<polygon points="${st.cx - 4},${my - 5} ${st.cx + 4},${my - 5} ${st.cx},${my + 4}" fill="${st.color}"></polygon>`
    }
    s += `<text x="${st.cx}" y="36" text-anchor="middle" ${font} font-size="12" font-weight="600" fill="${st.color}" ${halo}>${st.label}</text>`
  }

  // node boxes on the strands
  for (const n of nodes) {
    const st = strands[n.s]
    const x = st.cx - bw / 2
    const y = rowCy[n.row] - bh / 2
    const dash = n.dashed ? ' stroke-dasharray="5 3"' : ''
    s += `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="8" fill="${st.color}" fill-opacity="0.12" stroke="${st.color}" stroke-width="1.5"${dash}></rect>`
    s += `<text x="${st.cx}" y="${y + 15}" text-anchor="middle" ${font} font-size="10.5" font-weight="700" fill="${st.color}" ${halo}>${n.tag}</text>`
    s += `<text x="${st.cx}" y="${y + 30}" text-anchor="middle" ${font} font-size="11.5" fill="${ink}" ${halo}>${n.main}</text>`
    if (n.sup) {
      s += `<text x="${st.cx}" y="${y + 44}" text-anchor="middle" ${font} font-size="10" fill="${muted}" ${halo}>2<tspan dy="-4" font-size="8">k</tspan><tspan dy="4"> · k literals</tspan></text>`
    } else {
      s += `<text x="${st.cx}" y="${y + 44}" text-anchor="middle" ${font} font-size="10" fill="${muted}" ${halo}>${n.detail}</text>`
    }
  }

  s += `<text x="310" y="613" text-anchor="middle" ${font} font-size="10" fill="${muted}" ${halo}>dashed border — the thread’s origin in chapters 1 · 5 · 6, or its continuation beyond the unit</text>`
  s += `</svg>`
  return s
}

export const blocks7Rb: Block[] = [
  { kind: 'heading', text: 'The bloodlines: three threads through the unit' },
  { kind: 'para', text: 'A census lists what was built. A map shows how the pieces touch. Neither, on its own, explains what the unit was *about*. For that you need the third view — the bloodlines. A bloodline is like a family thread in a favourite story: it starts small, long ago, and grows stronger each time it appears. Three threads were spun back in chapters one, five and six. Each runs straight through the middle of this unit and gathers strength at every seat it passes. A bloodline answers the question a reviewer should ask of every new machine: which old idea did it cash in? Follow the three threads. The five seats stop being five topics and become one continuous argument — store bits, select with a decoder, and never trust a power-up.' },
  { kind: 'para', text: "The **register bloodline** is the oldest thread in the book. It begins in section 1.6, where the storage register was a row of flip-flops holding one word of bits — an idea so plain it barely seemed worth a name. Section 7.1 gave it a family. The parallel-load register added its mux law $d = L \\cdot I + L' \\cdot Q$ — the 32-row census of that seat — so a single load bit decides whether the bank obeys its inputs or holds its state. The shift register taught the same bank to walk: the witness word 1011, fed LSB-first as $SI = 1,1,0,1$, walked $0000 \\to 1000 \\to 1100 \\to 0110 \\to 1011$ in four pulses. The universal register fused the modes under two select bits. And the serial adder flagship — $0111 + 0011 = 1010$, with carries 1, 1, 1, 0 LSB-first — turned a shift register plus one carry flip-flop into an arithmetic machine. What 1.6 stored, 7.1 learned to steer." },
  { kind: 'para', text: 'Section 7.3 banked the register by the thousand, and the thread’s language barely changed. The RAM cell is one latch plus its select gate. The 8-row census showed $S = 0$ holding with the output gate closed, and $S = 1$ writing $I$ into the latch while the *same* select opens the read path. So a memory is a register farm whose gates are aimed by a decoder. The 4×3 flagship wrote 101, 011, 110 and 100 into its four addresses and read every word back intact in a different order. Why? Because each cell holds its own bits through every access to its neighbours. And the thread leaves the unit deliberately unfinished: Computer Organization and Architecture banks a handful of registers with their load gates exposed and calls the result the **register file** — the programmer’s visible state. The COA register file is 1.6’s idea wearing an address.' },
  { kind: 'para', text: 'The **decode bloodline** starts in section 5.3, where the decoder was pure combinational logic: read a $k$-bit code, raise exactly one of $2^k$ outputs. (A decoder is the careful librarian: many books, but it points at exactly one.) Section 7.3 made that gadget the door to memory. The address lines feed a $k$-to-$2^k$ decoder; exactly one word-select line rises; and the pinned literal law prices the door at $2^k \\cdot k$ gate-input literals — 8 for the 2-to-4, 24 for the 3-to-8, 64 for the 4-to-16. The expansion flagship ran the same arithmetic at shipping scale: a 16K×8 memory built from 4K×4 chips takes $(16K/4K) \\times (8/4) = 4 \\times 2 = 8$ chips — 131,072 bits on both ledgers — with the 14-bit address split as 12 chip-internal bits plus 2 row-select bits, a 2-to-4 decoder choosing among the banks.' },
  { kind: 'para', text: "Section 7.5 cashed the thread in again, smaller and sharper. A Johnson counter is a shift register walking a boundary, and each boundary state decodes with two literals — $Q_3Q_2'$ for 1000, $Q_2Q_1'$ for 1100, on down the pinned table — because each state’s 1-to-0 boundary is unique inside the cycle. The honesty ledger matters as much as the table. $Q_3Q_0'$ is *not* a Johnson decode: it fires on three cycle states plus the unused 1010, because a real decode must sit at the 1-to-0 boundary of its state. And the two uniform states admit no two-literal product at all — 0000 has no 1 to gate on, 1111 has no 0 — so their honest decodes are the four-literal $Q_3'Q_2'Q_1'Q_0'$ and $Q_3Q_2Q_1Q_0$. The skill never changed from 5.3 to 7.5. Only the price tag did." },
  { kind: 'para', text: 'The **lockout bloodline** is the unit’s conscience, and it began life as a duty in section 6.4: when a sequential circuit uses fewer states than its flip-flops can name, the designer owes every unused state an answer — where does it go? Section 7.2 paid the debt in public, in the BCD counter. All six unused codes were audited one by one: 10 goes to 9, 11 to 4, 13 to 4 and 15 to 8 in a single step, while 12 and 14 pass through 13 and reach 4 in two. The D-quartet self-corrects, and no garbage state survives past two pulses. The ripple BCD counter wears the same duty on its sleeve: after 9 the count passes through the 1010 transient for exactly one clear-delay before the gate drags it home to 0000. Correction is not an ornament. It is the difference between a counter and a counter-shaped accident.' },
  { kind: 'para', text: "Section 7.5 turned the duty into a census. Rotation preserves weight, so the sixteen states of the rotate-right map fall into six orbits of sizes 1, 1, 2, 4, 4 and 4. A ring counter that powers up holding the stray word 0110 can never reach its ring: 0110 has weight 2 and every ring state has weight 1. That is the lockout defect with a proof attached. The 4-bit Johnson counter splits the same sixteen states into exactly two 8-state orbits — the switch-tail complementarity — so half of all power-up states would lock out without correction. And the odd-count Johnson is the trap to keep for the exam: the 3-bit mod-6 flagship walks $000 \\to 100 \\to 110 \\to 111 \\to 011 \\to 001 \\to 000$, but the two excluded states form the stuck pair 010 ↔ 101. Only the forced reset — detect $Q_2Q_1'Q_0$ and clear — re-enters the main cycle at 000. Three seats, one lesson: a counter is not finished until you know where every state goes." },
  { kind: 'figure', caption: 'The bloodline ladder: three vertical strands through the unit’s nodes. The register thread (blue) runs from 1.6’s storage register through 7.1’s load/shift family and 7.3’s memory cell to the COA register file. The decode thread (violet) runs from 5.3’s decoders through 7.3’s memory decode — the $2^k \\cdot k$ literal law — to 7.5’s Johnson boundary decode. The lockout thread (amber) runs from 6.4’s unused-state duty through 7.2’s BCD self-correction to 7.5’s orbit censuses. Dashed borders mark the origins in earlier chapters and the continuation beyond the unit.', svg: dld7RLadderSvg() },
  { kind: 'callout', tone: 'insight', title: 'One loom, three threads', text: 'Every machine this unit built is woven on the same loom: flip-flops hold the state, gates choose the next state, and a decoder aims a signal at exactly one place. The three bloodlines are three standing questions you can now put to any such machine. *Where does it store?* — the register thread. *How does it select?* — the decode thread. *What happens if it wakes up wrong?* — the lockout thread. Ask all three of a design before an examiner does. A GATE counters-and-memory question is almost always one of these threads wearing a number — a settling time from the timing trade, a chip count from the literal law, an orbit census from the unused states’ conscience.' },
  { kind: 'table', caption: 'The three bloodlines and their pinned witnesses', head: ['Thread', 'Born in', 'Banked in the unit', 'Pinned witness', 'Leads to'], rows: [
    ['**Register**', '1.6 — the storage register', '7.1 the load/shift family; 7.3 the memory cell', 'the witness word 1011 walks in four pulses: $0000 \\to 1000 \\to 1100 \\to 0110 \\to 1011$', 'COA — the register file'],
    ['**Decode**', '5.3 — the decoder', '7.3 memory decode; 7.5 the Johnson boundary table', 'the literal law $2^k \\cdot k$: 8, 24 and 64 literals', 'ch.9 — the look-up table'],
    ['**Lockout**', '6.4 — the unused-state duty', '7.2 the BCD audit; 7.5 the orbit censuses', 're-entry within two pulses; two 8-state orbits; the stuck pair 010 ↔ 101', 'ch.8 — every race, named'],
  ] },
  { kind: 'para', text: 'A fourth thread runs through all three, quieter because it is made of notation rather than gates. Register-transfer language, the subject of 7.4, is the *lingua franca* the machine-threads speak when a design must be written down. Its cargo: the four-shift distinction on the witness word (shl gives 0110, shr 0101, cil 0111, cir 1101), the two-line doubling program $T_0: R_2 \\leftarrow R_1$, then $T_1: R_1 \\leftarrow R_1 + R_1$, and the truncation witness 10100 → 0100, where the lost MSB surfaces as the overflow flag. The bloodlines are the hardware. RTL is the sentence you write about the hardware — and ch.9 will compile those very sentences into HDL.' },
  { kind: 'example', title: 'Worked recap — one witness word, all three threads', steps: [
    'Take the register thread first. Feed the serial input $SI = 1,1,0,1$ — the witness word 1011, least-significant bit first — into a 4-bit shift register holding 0000. Four pulses walk $0000 \\to 1000 \\to 1100 \\to 0110 \\to 1011$. One wire, one bit per pulse: the serial price paid in full.',
    "Now take the parallel door on the same thread. Hold the register at 0110 with $Load = 1$ and the input 1011 present: the per-bit mux law $d = L \\cdot I + L' \\cdot Q$ loads 1011 in a single pulse. Same word, four wires, one pulse — the trade the unit kept making.",
    'So much for storing; now aim the word — the decode thread. A 2-bit address before a 2-to-4 decoder costs $2^2 \\cdot 2 = 8$ gate-input literals. Scale the memory to 16 words ($k = 4$) and the door alone costs $2^4 \\cdot 4 = 64$ literals — the price 7.3 pinned, and 7.5 paid again at the Johnson boundary.',
    'Now let the stored word rotate — the lockout thread. Circulate-right on 1011 gives $1011 \\to 1101 \\to 1110 \\to 0111 \\to 1011$: a closed 4-state tour, and no accident. The witness word has weight 3, rotation preserves weight, so 1011 lives inside the single-0 orbit of the census (orbit sizes 1, 1, 2, 4, 4, 4).',
    'Check the consequence a ring counter would feel: power up a 4-bit ring holding 1011 and it tours that weight-3 orbit forever. It can never reach the ring 1000 → 0100 → 0010 → 0001, whose states have weight 1. That is the lockout defect with a proof attached — and the reason 7.5 audits orbits and forces resets.',
    'Hence one witness word exercises all three bloodlines: the register thread stores it (four serial pulses or one parallel load), the decode thread aims it (8 literals at $k = 2$, 64 at $k = 4$), and the lockout thread asks where it wanders if it starts lost (the weight-3 orbit, forever).',
  ], answer: '1011: stored in four serial pulses or one parallel load, addressed through an 8-literal 2-to-4 decoder (64 literals at 16 words), and — rotated — locked into the weight-3 orbit for good.' },
  { kind: 'heading', text: 'The honest trades recap' },
  { kind: 'para', text: 'Every machine in this unit was bought, not found. The currency never changed: gates, delay, wires, time, flip-flops, literals. An honest review ends by re-pricing the five purchases — each as one sentence with its pinned numbers attached. Why? Because the arbitration, not the parts list, is what transfers to the exam hall and to every circuit you will design afterwards. Here is the ledger, trade by trade.' },
  { kind: 'para', text: '**Ripple versus synchronous: gates versus delay.** The ripple counter is the cheaper machine — no carry logic at all, each flip-flop clocked by its neighbour’s fall. The four-fall witness shows the mechanism: 0111 → 1000 complements all four flip-flops — A1 by the pulse itself, and A2, A3, A4 each by its neighbour’s 1-to-0 fall. The price is the wait. In the worst case the carries must walk the whole chain before the register settles: $4 \\times 50 = 200$ ns. The synchronous counter buys its speed with a little carry logic — one AND gate per stage. Every flip-flop decides in one flip-flop delay plus one gate delay, $50 + 20 = 70$ ns, all stages simultaneously. Two hundred against seventy: the same count, almost three times the wait, rescued by a handful of gates. Which one is *better* is not a question with an answer. Which one is better for this deadline and this gate budget — that is engineering.' },
  { kind: 'para', text: '**Serial versus parallel: wires versus time.** The parallel path moves a word on one pulse through as many wires as bits. The serial path moves it on one wire through as many pulses as bits. The witness word paid both prices in 7.1: four pulses down the single serial line — $0000 \\to 1000 \\to 1100 \\to 0110 \\to 1011$ — or one pulse across four input lines with $Load = 1$ and the mux law doing the steering. The same trade orders the timing trains of 7.5. The word-time law builds phases $T_0$ through $T_3$ from a 2-bit counter and a 2-to-4 decoder, each phase firing one pulse in four — duty 25%. ANDing a phase with CP yields the $f/4$ word-time train. Meanwhile the counter’s own bits divide the clock for free: over sixteen pulses $Q_0$ toggles 16 times ($f/2$), $Q_1$ 8 times ($f/4$), $Q_2$ 4 times ($f/8$) and $Q_3$ 2 times ($f/16$). That is the frequency-division census — the serial-parallel trade heard as music.' },
  { kind: 'para', text: '**Ring versus Johnson versus counter-plus-decoder: flip-flops versus decode literals.** The ring counter spends four flip-flops to buy four timing phases and needs no decoder at all — the single circulating 1 *is* the signal, walking 1000 → 0100 → 0010 → 0001 → 1000. The Johnson counter spends the same four flip-flops and buys $2n = 8$ states, paying two decode literals per boundary state to recover clean phase outputs — and four literals for each of the two uniform states, whose honesty the ledger prices. The counter-plus-decoder route spends two flip-flops and a 2-to-4 decoder (eight literals) for four phases, with the duty-25% word-time law riding on top. Flip-flops, literals, or a blend of both: three honest routes to timing signals, all pinned, all priced. The exam question is never *which is correct* — all three are. It is *which price the designer accepted*.' },
  { kind: 'para', text: "**Latch versus register: duration versus transition.** The latch is level-hearted. In the 7.3 RAM cell, $S = 1$ holds the door open for exactly as long as the select stays high — write for a microsecond and you have written for a microsecond — and the 8-row census showed read and write sharing that one select line. The register is edge-hearted. Its load is a transition, and what the mux law $d = L \\cdot I + L' \\cdot Q$ samples at the clock edge is what the bank keeps, however the inputs wobble afterwards. Data sheets call the difference level-triggered and edge-triggered. The unit calls it the difference between a cell that obeys a duration and a bank that obeys an instant — two souls that 6.1 named before the unit ever banked them." },
  { kind: 'para', text: '**RAM versus ROM: read-write versus read-only.** The 4×3 RAM flagship wrote 101, 011, 110 and 100 and read them back in a different order — 100, 011, 101, 110 from addresses 11, 01, 00, 10. A RAM cell must lose and regain its word on demand; rewritability is the feature, not the flaw. A ROM is the 5.4 idea — logic as memory — wearing the memory unit’s clothes: the address is a minterm, the stored word is a wired-in truth-table row, and the writing happened once, at manufacture. The trade is permanence versus flexibility. And the expansion arithmetic is shared by both: the 16K×8 flagship’s eight 4K×4 chips and its 14 = 12 + 2 address split would wire up identically for a read-only part.' },
  { kind: 'table', caption: 'The five honest trades and their pinned verdicts', head: ['The trade', 'You pay', 'You buy', 'Pinned verdict'], rows: [
    ['Ripple vs synchronous', 'settling time — the carries walk', 'the carry gates you never built', '$4 \\times 50 = 200$ ns against $50 + 20 = 70$ ns'],
    ['Serial vs parallel', 'pulses — time', 'wires', 'the word 1011: four pulses on one wire, or one pulse on four wires'],
    ['Ring vs Johnson vs counter-decoder', 'flip-flops', 'decode literals', '4 flip-flops, no decoder; 4 flip-flops, $2n = 8$ states, two-literal boundary decodes; 2 flip-flops plus a 2-to-4 decoder'],
    ['Latch vs register', 'a duration you must police', 'an instant you can trust', 'the RAM cell obeys $S = 1$ for as long as it lasts; the register obeys the clock edge'],
    ['RAM vs ROM', 'the write path', 'permanence', 'the 4×3 RAM reads its four words back in any order; the ROM is wired once'],
  ] },
  { kind: 'para', text: 'That is the unit’s ledger read back in trade language: five purchases, five honest prices, and every number is one the engine verified. The bloodlines tell you what the ideas were. The trades tell you what they cost. What remains is to prove that you own it cold — which is exactly what the self-test ladder on the next rung is for.' },
]

// ==================== seat 7R — part-dld7R-c.ts ====================

// ---------------------------------------------------------------------------
// Seat 7.R — part C (sections 5-7 + quiz + exercises): the ten-rung self-test
// ladder graded against the unit's engine-verified witnesses, the spaced-
// repetition schedule with its week plan, the doorstep to chapter 8, the quiz
// (key V-DLD7R: [4, 2, 3, 0, 1]) and the exercises. CS RUN 30.
// ---------------------------------------------------------------------------

// The week-plan schedule strip: a seven-day timeline with day 1, day 3, day 5
// and day 7 as accent nodes (day 2, 4 and 6 as muted rest marks), four task
// cards hanging under the active days — reread 7.1 + 7.2, the self-test cold,
// the L3 designs, the map from memory — above two bands: the amber
// forgettables (the boundary-decode table, the expansion arithmetic —
// re-derive weekly) and the green keepers (the shift traces, the
// ripple-vs-sync law — kept cold because they recur everywhere).
export function dld7RScheduleSvg(): string {
  const ink = '#1e293b', muted = '#64748b', acc = '#2563eb', ac2 = '#7c3aed',
    war = '#d97706', suc = '#059669', grid = '#94a3b8'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const f = (n: number) => (Math.round(n * 10) / 10).toString()
  const txt = (x: number, y: number, s: string, size: number, c: string, anchor = 'start', weight = '400') =>
    `<text x="${f(x)}" y="${f(y)}" ${font} font-size="${size}" font-weight="${weight}" fill="${c}" text-anchor="${anchor}" ${halo}>${s}</text>`
  const line = (x1: number, y1: number, x2: number, y2: number, c: string, w: number, dash?: string) =>
    `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}></line>`

  let s = ''
  s += `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 780 432" role="img" aria-label="The week plan as a schedule strip. A timeline carries seven day marks: day 1, day 3, day 5 and day 7 as accent nodes, with day 2, day 4 and day 6 as small muted rest marks. Four task cards hang under the active days. Day 1: reread 7.1 and 7.2 — the register family and the two counter families. Day 3: the self-test, cold — ten rungs on a blank sheet, graded against the pinned witnesses. Day 5: the L3 designs — the mod-10 Johnson route, the accumulator RTL, the unused-state audit. Day 7: the map, from memory — redraw the six nodes and name what each edge carries. Below the cards sit two bands. The amber forgettables band reads drill weekly, re-derive, never recite, with two chips: the boundary-decode table, six two-literal decodes plus the uniform-state honesty; and the expansion arithmetic, 64K over 8K times 16 over 8 equals 16 chips with 16 = 13 + 3. The green keepers band reads keep cold, they recur everywhere, with two chips: the shift traces, 1011 through the register LSB-first; and the ripple-versus-synchronous law, 200 ns versus 70 ns, the gate-versus-delay trade. A footer reads: four touches in seven days — spacing buys the retention that rereading never will." ${font}>`
  s += txt(390, 26, 'the week plan — four touches, spaced, each one a retrieval', 13, ink, 'middle', '600')
  s += txt(390, 44, 'day 1 reread 7.1 + 7.2 · day 3 self-test cold · day 5 the L3 designs · day 7 the map from memory', 10.5, muted, 'middle')
  // ---- the timeline: seven day marks, four of them active ----
  s += line(112, 78, 674, 78, muted, 1.4)
  s += `<polygon points="684,78 675,74.5 675,81.5" fill="${muted}"></polygon>`
  const restX = [220, 390, 560]
  restX.forEach(x => { s += `<circle cx="${x}" cy="78" r="2.5" fill="${grid}"></circle>` })
  const activeX = [135, 305, 475, 645]
  activeX.forEach(x => { s += `<circle cx="${x}" cy="78" r="4.5" fill="${acc}"></circle>` })
  s += txt(135, 64, 'day 1', 11, acc, 'middle', '700')
  s += txt(220, 64, 'day 2', 9.5, muted, 'middle')
  s += txt(305, 64, 'day 3', 11, acc, 'middle', '700')
  s += txt(390, 64, 'day 4', 9.5, muted, 'middle')
  s += txt(475, 64, 'day 5', 11, acc, 'middle', '700')
  s += txt(560, 64, 'day 6', 9.5, muted, 'middle')
  s += txt(645, 64, 'day 7', 11, acc, 'middle', '700')
  // ---- the four task cards ----
  const cards: { x: number; head: string; body: string[] }[] = [
    { x: 55, head: 'reread 7.1 + 7.2', body: ['the register family', 'and the two counter', 'families — the banks'] },
    { x: 225, head: 'self-test, cold', body: ['ten rungs on a blank', 'sheet, graded against', 'the pinned witnesses'] },
    { x: 395, head: 'the L3 designs', body: ['the mod-10 Johnson,', 'the accumulator RTL,', 'the unused-state audit'] },
    { x: 565, head: 'the map, from memory', body: ['redraw the six nodes', 'and name what each', 'edge carries'] },
  ]
  cards.forEach(c => {
    const cx = c.x + 80
    s += line(cx, 83, cx, 96, acc, 1.2)
    s += `<rect x="${f(c.x)}" y="96" width="160" height="100" rx="10" fill="${acc}" fill-opacity="0.07" stroke="${acc}" stroke-width="1.2"></rect>`
    s += txt(cx, 118, c.head, 12, ink, 'middle', '600')
    s += line(cx - 62, 128, cx + 62, 128, grid, 1.0, '2 3')
    s += txt(cx, 146, c.body[0], 10.5, muted, 'middle')
    s += txt(cx, 161, c.body[1], 10.5, muted, 'middle')
    s += txt(cx, 176, c.body[2], 10.5, muted, 'middle')
  })
  // ---- the forgettables band (amber) ----
  s += `<rect x="55" y="216" width="670" height="84" rx="10" fill="${war}" fill-opacity="0.06" stroke="${ink}" stroke-width="1.2"></rect>`
  s += txt(390, 238, 'drill weekly — the forgettables: re-derive, never recite', 12, ink, 'middle', '600')
  s += `<rect x="77" y="248" width="298" height="36" rx="8" fill="${war}" fill-opacity="0.1" stroke="${war}" stroke-width="1.2"></rect>`
  s += txt(226, 264, 'the boundary-decode table', 11, ink, 'middle', '600')
  s += txt(226, 277, 'six two-literal decodes + the uniform-state honesty', 9.5, muted, 'middle')
  s += `<rect x="405" y="248" width="298" height="36" rx="8" fill="${war}" fill-opacity="0.1" stroke="${war}" stroke-width="1.2"></rect>`
  s += txt(554, 264, 'the expansion arithmetic', 11, ink, 'middle', '600')
  s += txt(554, 277, '(64K/8K) × (16/8) = 16 chips, 16 = 13 + 3', 9.5, muted, 'middle')
  // ---- the keepers band (green) ----
  s += `<rect x="55" y="312" width="670" height="84" rx="10" fill="${suc}" fill-opacity="0.06" stroke="${ink}" stroke-width="1.2"></rect>`
  s += txt(390, 334, 'keep cold — the keepers: they recur everywhere', 12, ink, 'middle', '600')
  s += `<rect x="77" y="344" width="298" height="36" rx="8" fill="${suc}" fill-opacity="0.1" stroke="${suc}" stroke-width="1.2"></rect>`
  s += txt(226, 360, 'the shift traces', 11, ink, 'middle', '600')
  s += txt(226, 373, '1011 through the register, LSB-first', 9.5, muted, 'middle')
  s += `<rect x="405" y="344" width="298" height="36" rx="8" fill="${suc}" fill-opacity="0.1" stroke="${suc}" stroke-width="1.2"></rect>`
  s += txt(554, 360, 'the ripple-vs-sync law', 11, ink, 'middle', '600')
  s += txt(554, 373, '200 ns vs 70 ns — the gate-versus-delay trade', 9.5, muted, 'middle')
  // ---- the footer strip ----
  s += line(55, 406, 725, 406, grid, 1.0, '2 3')
  s += txt(390, 420, 'four touches in seven days — spacing buys the retention that rereading never will', 11, ink, 'middle', '600')
  return s + '</svg>'
}

export const blocks7Rc: Block[] = [
  // ======================================================================
  // SECTION 5 — THE SELF-TEST LADDER
  // ======================================================================
  { kind: 'heading', text: 'The self-test ladder — ten rungs, each graded against a witness' },
  { kind: 'para', text: 'A completion review can flatter, or it can measure. The census and the concept map above told you what the unit contains. The honest-trades recap told you what each choice costs. A flattering review would now repeat both in softer light and call it revision. This lesson chooses to measure. Close the chapter. Take a blank sheet. Climb the ladder below one rung at a time: **recall** (can you reproduce the unit’s engine-verified fixed points?), **combine** (can you weld two of them into one working move?), **synthesize** (can you take a sentence of plain English to a machine that works?). Four rungs of recall, three of combination, three of synthesis. And every number in every marking scheme below is either a pinned witness or a one-step derivation of one, stated as such. So a wrong answer never means opinion differs — it means re-derive this one.' },
  { kind: 'para', text: 'Work each rung in writing, not in your head. The paper’s purpose is to find the exact rung where your grip fails — and an answer rehearsed in your head hides that rung from you. Grade yourself against the full schemes printed beneath each question. An “almost right” is a rung missed. The ten tasks, in brief, are these:' },
  { kind: 'table', caption: 'The ten rungs at a glance — four of recall, three of combination, three of synthesis.', head: ['Rung', 'Level', 'The task'], rows: [
    ['Q1', 'L1 · recall', 'The four-port census — the universal register’s four select codes and their witnesses.'],
    ['Q2', 'L1 · recall', 'The two families of packaged counters — the clocking law and the timing verdict.'],
    ['Q3', 'L1 · recall', 'The $2^k$ law, the address-bit row, and the decoder literal bill.'],
    ['Q4', 'L1 · recall', 'The four shift types on the witness word 1011.'],
    ['Q5', 'L2 · combine', 'Trace 1011 into a shift register pulse by pulse; predict B after the serial transfer.'],
    ['Q6', 'L2 · combine', 'The 6-flip-flop ripple settle at 50 ns per flip-flop, against the synchronous route.'],
    ['Q7', 'L2 · combine', 'Size a 64K×16 memory from 8K×8 chips — count, split, decoder, both ledgers.'],
    ['Q8', 'L3 · synthesize', 'Design a mod-10 Johnson route — the walk, the odd-$n$ trap, the correction, the decodes.'],
    ['Q9', 'L3 · synthesize', 'Write the RTL for a 3-phase accumulator and trace it on the truncation witness.'],
    ['Q10', 'L3 · synthesize', 'Audit the up-down counter’s unused-state duty, connecting to 7.2’s BCD audit.'],
  ] },
  { kind: 'para', text: '**Rung L1 — recall.** Recall is the floor: the unit’s fixed points, reproducible cold. The four ports of the universal register, the two counter families, the address law, the four shifts — these are the multiplication tables of chapter 7, and every rung above leans on all of them. Each marking scheme below restates the counts the engine verified before a word of this book was typeset. That count is the difference between a law you own and a formula you half-remember.' },
  { kind: 'formula', name: 'The ripple settling law', latex: 't_{\\text{ripple}} = n \\times t_{pd}', note: 'The pinned witness: $n = 4$ flip-flops at 50 ns each give $4 \\times 50 = 200$ ns worst case — the four-fall transition $0111 \\to 1000$. The synchronous route pays one flip-flop delay plus one AND gate, $50 + 20 = 70$ ns.' },
  { kind: 'example', title: 'Self-test Q1 (L1 · recall). From memory: the four-port census — the universal register’s four select codes, the mode each one commands, and the engine witness for each.', steps: [
    'Take the select pair first: $s_1s_0$ chooses one of four ports through which the word can move — 00 hold, 01 shift-right, 10 shift-left, 11 parallel-load. The engine walked all 16 register states under all four codes: the 64-row census, $16 \\times 4 = 64$ rows, not one left to opinion.',
    'So, the hold port: $s_1s_0 = 00$ gates every flip-flop to its own state — the pinned witness keeps 0110 at 0110 across the pulse. The word simply waits.',
    'Now, the two shift ports: $s_1s_0 = 01$ with $SI_R = 1$ moves 0110 to 1011 — every bit one place right, the serial 1 entering at the left end, the LSB falling off the right end. And $s_1s_0 = 10$ with $SI_L = 0$ moves 1011 to 0110 — every bit one place left, a 0 entering at the right end, the MSB falling off the left end. The two witnesses close a loop: shift-right then shift-left returns the word.',
    'Check the load port: $s_1s_0 = 11$ opens the parallel path — the mux law $d = LI + L\'Q$ of 7.1 in select-code dress. The pinned witness loads 1001 into a register holding 0110. After the pulse it holds 1001 — the input wins outright.',
    'Hence the census in one breath: four ports, four codes, four engine witnesses — hold $0110 \\to 0110$, shift-right $0110 \\to 1011$, shift-left $1011 \\to 0110$, load $1001$ in — and the 64-row table behind them is the machine 7.1 built and Computer Organization will bank into register files.',
  ], answer: '$s_1s_0 = 00$ hold (0110 → 0110), 01 shift-right ($SI_R = 1$: 0110 → 1011), 10 shift-left ($SI_L = 0$: 1011 → 0110), 11 parallel-load (a register holding 0110 loads 1001 → 1001) — the 64-row census over all 16 states.' },
  { kind: 'example', title: 'Self-test Q2 (L1 · recall). Name the two families of packaged counters — the clocking law that separates them, and the timing verdict each one carries.', steps: [
    'Take the two families as the shelf offers them. The **ripple** (asynchronous) family: only the lowest flip-flop sees the count pulse, and each higher bit clocks off its neighbour’s $1 \\to 0$ fall. The **synchronous** family: every flip-flop shares the one clock, and combinational logic decides who toggles.',
    'So, the ripple law in one witness: the four-fall transition $0111 \\to 1000$ complements all four flip-flops — bit 0 by the pulse itself, bits 1, 2 and 3 each by its neighbour’s fall. The carries ripple through the chain, worst case $4 \\times 50 = 200$ ns.',
    'Now, the synchronous law: all flip-flops clock together, and bit $k$ toggles exactly when every lower bit is 1 — $T_k$ = the product of all lower bits — engine-verified on all 16/16 transitions. The new state is settled after one flip-flop delay plus one AND gate: $50 + 20 = 70$ ns.',
    'Check the verdict against the recap’s honest trade, gates versus delay: the ripple family saves the AND chain and pays 200 ns of rippling; the synchronous family pays the gates and settles in 70 ns. The BCD decade was built both ways — the ripple route showing the 1010 transient for one clear-delay, the synchronous D-quartet walking all 10/10 transitions clean.',
    'Hence the two families in one breath: ripple — neighbour-clocked, cheap, slow, transient-prone; synchronous — common-clocked, gated, fast, self-correcting. Every counter you will meet in chapter 8 and in Computer Organization is one of these two, or a hybrid of both.',
  ], answer: 'Ripple: each bit clocks off its neighbour’s fall — the four-fall witness $0111 \\to 1000$, $4 \\times 50 = 200$ ns worst case, plus the BCD 1010 transient. Synchronous: one common clock, $T_k$ = the product of all lower bits (16/16 transitions), $50 + 20 = 70$ ns — the trade is gates versus delay.' },
  { kind: 'example', title: 'Self-test Q3 (L1 · recall). State the $2^k$ law, the pinned address-bit row, and the decoder literal bill.', steps: [
    'Take the law: $k$ address bits select $2^k$ words. Memory size and address width are two costumes of the same number.',
    'So, the pinned row: 1K words need 10 address bits, 4K needs 12, 16K needs 14, 64K needs 16. Every doubling of the word count buys exactly one address bit.',
    'Now, the decoder that does the selecting costs $2^k \\cdot k$ gate-input literals — the pinned literal law: a 2-to-4 decoder bills 8, a 3-to-8 bills 24, a 4-to-16 bills 64.',
    'Check the coupling: the address width sets both bills at once — 64K words need 16 bits **and** a 16-output select if decoded flat. That is exactly why real memories split the decode: the coincident-current law lets two half-select lines each carry $I/2$, so only the crossed cell sees the full current, and the expansion flagship moves part of the select off-chip entirely.',
    'Hence the recall card: $2^k$ words from $k$ bits — 10/12/14/16 for 1K/4K/16K/64K — and $2^k \\cdot k$ literals for the flat decode — 8, 24, 64. Those are the two prices of banking a memory.',
  ], answer: '$k$ bits select $2^k$ words: 1K = 10 bits, 4K = 12, 16K = 14, 64K = 16; the flat decode costs $2^k \\cdot k$ literals: 8, 24, 64 for the 2-to-4, the 3-to-8 and the 4-to-16.' },
  { kind: 'example', title: 'Self-test Q4 (L1 · recall). The four shift types on the witness word 1011 — give each result, and say what each loses or wraps.', steps: [
    'Take the word 1011 and the four microoperations of the shift census: shl, shr, cil, cir.',
    'So, the logical pair: shl $1011 \\to 0110$ — the MSB 1 dies at the left end and a 0 enters at the right; shr $1011 \\to 0101$ — the LSB 1 dies at the right end and a 0 enters at the left. The logical shifts each lose a bit — and say nothing about the loss.',
    'Now, the circulate pair: cil $1011 \\to 0111$ — the MSB 1 wraps around to the LSB; cir $1011 \\to 1101$ — the LSB 1 wraps around to the MSB. Nothing is lost. A rotate preserves the word’s weight — which is exactly why the rotation-orbit census of 7.5 says a stray 0110 never reaches the ring. That is the lockout defect.',
    'Check the connections upward: doubling is shl (the two-line program’s second pulse), and rotate-right by $n$ restores the word — the circulation law behind rung L2’s serial transfer below.',
    'Hence the card: 0110, 0101, 0111, 1101 — lose-left-0-in-right, lose-right-0-in-left, wrap-left-to-right, wrap-right-to-left. Four moves, one word, every result engine-pinned.',
  ], answer: 'shl 1011 → 0110, shr 1011 → 0101, cil 1011 → 0111, cir 1011 → 1101 — the logical pair loses a bit and takes a 0 in; the circulate pair wraps it and loses nothing.' },
  { kind: 'para', text: '**Rung L2 — combine.** Recall gives you fixed points; combination welds two of them into one working move. The three tasks below are each a one-step derivation of a pinned witness — a trace plus a prediction, a timing law carried to a new width, a flagship expansion arithmetic carried to a new target. The marking scheme pays for the honesty of saying so: “derived from the pinned witness, one step up” is itself half the answer. An engineer who can name where a number comes from never misapplies it.' },
  { kind: 'example', title: 'Self-test Q5 (L2 · combine). Trace the witness word 1011 into a blank shift register, pulse by pulse. Then predict B after the serial transfer from A — and give A’s fate too.', steps: [
    'Take the feed: the word 1011 enters serially LSB-first, so the SI sequence is 1, 1, 0, 1 — the word read from its right end.',
    'So, the blank register’s walk — the pinned witness: pulse 1 loads the first 1, giving 1000; pulse 2 loads the next 1, giving 1100; pulse 3 loads 0, giving 0110; pulse 4 loads the final 1, giving 1011. Four pulses, one bit per pulse, and the register ends holding the whole word.',
    'Now, the serial transfer: A holds 1011, B starts 0000, A’s serial output feeds B’s serial input. B receives the same LSB-first stream and, by the pinned witness, after the same 4 pulses holds 1011 — A’s original word, copied bit by bit, none lost.',
    'Check A’s fate: wired to circulate — its own output looped back to its own input — A walks 1011 → 1101 → 1110 → 0111 → 1011, the pinned rotate-right trace. After $n = 4$ pulses A holds its own word again. The circulation law is what makes the transfer a copy rather than a move.',
    'Hence the prediction, both halves: B = 1011 after 4 pulses, A = 1011 by rotation — and the honest cost is time: four pulses for four bits, the serial-versus-parallel trade of the recap (wires versus time) priced exactly.',
  ], answer: 'SI walk: 0000 → 1000 → 1100 → 0110 → 1011; B = 1011 after the 4 pulses (received LSB-first); A circulates 1011 → 1101 → 1110 → 0111 → 1011 — a copy, not a move, at the price of one word time.' },
  { kind: 'example', title: 'Self-test Q6 (L2 · combine). A 6-flip-flop binary counter is built both ways from 50 ns flip-flops. The synchronous route adds one 20 ns AND gate. Compute both worst-case settling times, and name the pinned law you generalized.', steps: [
    'Take the worst case first: the transition that complements every flip-flop — the four-fall witness $0111 \\to 1000$ grown six wide, $011111 \\to 100000$ — bit 0 by the pulse, each higher bit by its neighbour’s $1 \\to 0$ fall.',
    'So, the ripple chain is six delays deep: $6 \\times 50 = 300$ ns worst case — one step up from the pinned 4-bit law $4 \\times 50 = 200$ ns.',
    'Now, the synchronous route: all six flip-flops clock on the same edge, so the new state is settled after one flip-flop delay plus one AND gate — $50 + 20 = 70$ ns, whatever the width. The pinned 70 ns does not grow with $n$.',
    'Check the generalization honestly: the ripple law is $n \\times 50$ ns — 200 ns at $n = 4$, 300 ns at $n = 6$ — while the synchronous law stays at 70 ns. The gap widens with every flip-flop added. That is the whole content of the gates-versus-delay trade.',
    'Hence the pair: 300 ns ripple against 70 ns synchronous — a six-deep chain versus one delay plus one gate — and the sentence to write on the paper is “the pinned witness, one step up.”',
  ], answer: 'Ripple: $6 \\times 50 = 300$ ns (the four-fall grown six wide); synchronous: $50 + 20 = 70$ ns — the pinned 200-versus-70 law generalized to width 6.' },
  { kind: 'example', title: 'Self-test Q7 (L2 · combine). Size a 64K×16 memory from 8K×8 chips: the chip count, the address split, the decoder bill, and the bit total on both ledgers.', steps: [
    'Take the two ratios as the expansion flagship taught: depth first — $64K/8K = 8$ rows of chips; width second — $16/8 = 2$ chips per row; so $8 \\times 2 = 16$ chips.',
    'So, the address split: the $2^k$ law says 64K words need 16 address bits; each 8K chip consumes 13 of them internally ($8K = 2^{13}$); the 8 rows need 3 select bits — $16 = 13 + 3$, the 3-to-8 decoder sitting on the high triple. One size up from the pinned flagship’s $14 = 12 + 2$.',
    'Now, the decoder bill, one step from the literal law: a 3-to-8 decoder costs $2^3 \\cdot 3 = 24$ gate-input literals — the pinned 24, now doing row-select duty.',
    'Check both ledgers, the flagship’s discipline: the target is $64K \\times 16 = 1{,}048{,}576$ bits; the parts deliver $16 \\times (8K \\times 8) = 16 \\times 65{,}536 = 1{,}048{,}576$ bits — the two books balance.',
    'Hence the answer in one line: 16 chips, $16 = 13 + 3$, a 24-literal 3-to-8 on the high bits, 1,048,576 bits on both ledgers — the expansion arithmetic the schedule below will tell you to re-derive weekly.',
  ], answer: '$(64K/8K) \\times (16/8) = 8 \\times 2 = 16$ chips; the 16 address bits split 13 internal + 3 row-select (the 3-to-8 decoder, $24$ literals); 1,048,576 bits on both ledgers.' },
  { kind: 'para', text: '**Rung L3 — synthesize.** Synthesis is the summit: a sentence of English in, a machine that works out. The three tasks are grown-ups of pinned flagships — the Johnson route one flip-flop up from the 3-bit mod-6, the accumulator built from the doubling program’s grammar, the audit run with 7.2’s own discipline — and each hides a trap that the unit named honestly. Name the trap in your answer: the odd-$n$ defect especially. The traps are where the marks live, and a designer who claims a clean machine where a stuck pair lurks has not finished the design.' },
  { kind: 'example', title: 'Self-test Q8 (L3 · synthesize). Design a mod-10 timing sequence as a 5-flip-flop Johnson (switch-tail) counter: the state walk, the honest trap, the correction, and the decode table’s honesty.', steps: [
    'Take the switch-tail law — the complement of the last stage feeds the first, all the others shift — and grow the pinned 4-bit walk by one flip-flop: 00000 → 10000 → 11000 → 11100 → 11110 → 11111 → 01111 → 00111 → 00011 → 00001 → back to 00000. That is $2n = 10$ timing states from $n = 5$ flip-flops: the mod-10 route.',
    'So, name the trap honestly: $n = 5$ is odd, and odd $n$ is the defect’s habitat — the pinned 3-bit mod-6 carries the stuck pair 010 ↔ 101 precisely because 3 is odd. Grown two bits, the alternating words 01010 and 10101 map into each other under the switch-tail law and form the same kind of stuck two-cycle. 10 of the 32 codes lie on the main cycle; 22 sit off it (one step: $32 - 10$). And a power-up landing on the trap pair never leaves.',
    'Now, the correction — the pinned forced reset, one size up: detect one trap word with the five-literal product $Q_4Q_3\'Q_2Q_1\'Q_0$ (the word 10101) and drive the register’s direct clear to 00000, which sits on the main cycle; after one correction the trap is unreachable. The 3-bit flagship’s detector $Q_2Q_1\'Q_0$ is the same idea at width 3.',
    'Check the decode table against the pinned honesty ledger: the eight boundary states (10000, 11000, 11100, 11110, 01111, 00111, 00011, 00001) each carry a two-literal decode $Q_a \\cdot Q_b\'$ sitting at the $1 \\to 0$ boundary — 10000 decodes as $Q_4Q_3\'$, 00001 as $Q_0Q_1\'$, and so on around the walk — while the two uniform states 00000 and 11111 admit no two-literal product at all: 00000 has no 1 to gate on, 11111 no 0. So their honest decodes are the five-literal $Q_4\'Q_3\'Q_2\'Q_1\'Q_0\'$ and $Q_4Q_3Q_2Q_1Q_0$.',
    'Hence the route: five switch-tail flip-flops, one five-literal trap detector wired to the direct clear, ten timing signals — eight two-literal boundary gates and two honest five-literal uniform gates — a mod-10 sequencer with its trap named and its correction wired.',
  ], answer: 'The 10-state walk above; the odd-$n$ trap 01010 ↔ 10101 (the pinned 010 ↔ 101 defect grown two bits) corrected by detecting $Q_4Q_3\'Q_2Q_1\'Q_0$ and clearing to 00000; boundary states decode in two literals, uniform states honestly in five.' },
  { kind: 'example', title: 'Self-test Q9 (L3 · synthesize). Write the register-transfer description of a 3-phase accumulator. Trace it on the pinned truncation witness, and say which timing machinery supplies the phases.', steps: [
    'Take the grammar of 7.4 — control function, colon, microoperation, the comma binding several microoperations to one pulse — and name the three phases: clear, absorb, absorb again with the flag honest.',
    'So, the program: T0: $ACC \\leftarrow 0000$ — clear the accumulator; T1: $ACC \\leftarrow ACC + X$ — absorb the addend; T2: $ACC \\leftarrow ACC + X,\\ V \\leftarrow c_{out}$ — absorb once more, and latch the adder’s carry-out into the overflow flag at the very pulse that loads the sum.',
    'Now, trace it on the truncation witness, $X = 1010$ (10): T0 leaves ACC = 0000; T1 computes $0000 + 1010 = 1010$; T2 computes $1010 + 1010 = 10100$ — twenty. The 4-bit register keeps the low four bits, 0100, while the lost weight-16 MSB arrives as $c_{out} = 1$ and lands in V. The program ends at 0100 with V = 1 — the truncation-overflow witness, with the confession wired in.',
    'Check the clean run for contrast, one step from the doubling law: with $X = 0111$ (7), T2 computes $0111 + 0111 = 1110$ (14). Doubling is shl, and 0111’s MSB is 0, so nothing is lost and V = 0 — the same three phases, clean.',
    'Hence the timing supply, honestly: the 2-bit counter plus 2-to-4 decoder of 7.5 produces four signals T0…T3, each firing one pulse in four — the 25% duty law; a 3-phase machine wires three of the four and leaves the fourth idle, and the pass repeats every four pulses — the word-time law.',
  ], answer: 'T0: $ACC \\leftarrow 0000$; T1: $ACC \\leftarrow ACC + X$; T2: $ACC \\leftarrow ACC + X,\\ V \\leftarrow c_{out}$ — on $X = 1010$: 0000 → 1010 → 0100 with V = 1 (the truncation witness); on $X = 0111$: 0000 → 0111 → 1110 with V = 0.' },
  { kind: 'example', title: 'Self-test Q10 (L3 · synthesize). Audit the unused-state duty of a 4-bit up-down counter, and connect the audit to 7.2’s BCD audit.', steps: [
    'Take the machine first as offered: the 4-bit up-down counter walks all $2^4 = 16$ codes in both modes — the pinned censuses: $M = 1$ counts 0 → 15 → 0, $M = 0$ counts 15 → 0 → 15, under the law $T_k = M \\cdot (\\text{all lower 1}) + M\' \\cdot (\\text{all lower 0})$.',
    'So, the honest first verdict: the binary up-down counter’s unused-state duty is **empty** — there are no unused states, all 16 codes lie on the one cycle in both modes, and no lockout is possible. An audit’s first sentence here is “nothing to audit.” A designer who invents six unused codes has audited the wrong machine.',
    'Now, do the real audit where the duty is real — the decade (BCD) variant, whose six clipped codes are the pinned 7.2 witness. Walk each unused code under the D-quartet equations: 10 → 9, 11 → 4, 13 → 4 and 15 → 8 in one step; 12 → 13 → 4 and 14 → 13 → 4 in two. All six re-enter the 10-state cycle within two pulses — the D-quartet self-corrects, and the duty is discharged.',
    'Check the caveat that makes the up-down question sharp: the mode line splits the audit in two — a decade up-down counter must have its six codes walked under $M = 1$ and again under $M = 0$, because the unused-state duty is a property of the whole state graph, not of one mode’s slice. 6.4’s discipline “audit every unused state” becomes “audit every unused state in every mode.”',
    'Hence the connected answer: binary up-down — empty duty, 16/16 codes on the cycle in both modes; BCD variant — the six codes walked and self-corrected within two pulses (the pinned up-mode audit); and the honest caveat that the mode line doubles the auditor’s walk.',
  ], answer: 'Binary: no unused states — all 16 codes lie on the cycle in both modes ($M = 1$: 0 → 15 → 0; $M = 0$: 15 → 0 → 15). BCD variant: the six clipped codes re-enter within two pulses (10 → 9, 11 → 4, 13 → 4, 15 → 8 one step; 12 → 13 → 4, 14 → 13 → 4 two steps) — and the mode line demands the walk per mode.' },
  { kind: 'para', text: 'Now convert the paper into a verdict. Count recall out of four (Q1–Q4), combine out of three (Q5–Q7), synthesize out of three (Q8–Q10). The pattern of the misses matters more than the total. A missed recall rung undermines everything above it — you cannot combine what you cannot reproduce — and it names 7.1 or 7.3 as the seat to reopen. A missed combine rung points at the witnesses themselves — the shift traces and the timing law — and at the recap’s honest prices. A missed synthesis rung points at the design seats, 7.2 and 7.5, and the doorstep to chapter 8 will feel exactly that much steeper. Whatever the verdict, one property of it is certain: a score, unlike an ability, decays within a week unless you schedule its upkeep. And that is the whole subject of the next section.' },

  // ======================================================================
  // SECTION 6 — THE SPACED-REPETITION SCHEDULE
  // ======================================================================
  { kind: 'heading', text: 'The spaced-repetition schedule — drill the forgettables, keep the keepers' },
  { kind: 'para', text: 'Honesty first: you will not keep this whole unit at full strength, and you should not want to. Unaided recall decays on the scale of days. The only reliable maintenance is retrieval at increasing intervals — once tomorrow, once at three days, once at a week. Why? Effort spent at the moment of near-forgetting buys the most retention. What the research does not decide for you is **what** to keep at full strength, and that is an engineering judgement. Chapter 7’s cargo splits into two sharply different kinds, the forgettables and the keepers. And the split is not about difficulty — it is about what re-learning costs and what losing it costs.' },
  { kind: 'para', text: 'The two forgettables are the boundary-decode table and the expansion arithmetic. The decode table: six boundary states with one verified two-literal decode each — 1000: $Q_3Q_2\'$, 1100: $Q_2Q_1\'$, 1110: $Q_1Q_0\'$, 0111: $Q_2Q_3\'$, 0011: $Q_1Q_2\'$, 0001: $Q_0Q_1\'$ — plus the uniform-state honesty: 0000 and 1111 admit no two-literal product at all and take the four-literal $Q_3\'Q_2\'Q_1\'Q_0\'$ and $Q_3Q_2Q_1Q_0$. And the ledger behind it: a two-literal decode is unique only **within** the cycle ($Q_3Q_2\'$ also fires on the unused 1001, 1010 and 1011), while $Q_3Q_0\'$ is not a Johnson decode at all — it fires on three cycle states plus the unused 1010. The expansion arithmetic likewise: $(64K/8K) \\times (16/8) = 8 \\times 2 = 16$ chips with $16 = 13 + 3$, beside the pinned 8-chip flagship $(16K/4K) \\times (8/4) = 4 \\times 2$ with $14 = 12 + 2$. Both are dense, numeric, and legitimately look-up-able in working life. So drill them lightly, by re-derivation rather than recitation: rebuild the decode table from the boundary idea (the decode sits at the $1 \\to 0$ boundary of each state) and the chip count from the two ratios — once this week and once the next.' },
  { kind: 'para', text: 'The two keepers are the shift traces and the ripple-versus-synchronous law, and they earn the opposite treatment. The traces on 1011 recur everywhere: the four shifts (0110, 0101, 0111, 1101), the serial-in walk 0000 → 1000 → 1100 → 0110 → 1011, and the serial transfer with B ending at 1011 and A rotating home. Every register argument, every serial machine, and the serial adder of 7.1 ($0111 + 0011 = 1010$ with carries 1, 1, 1, 0) is built from this one walk. The timing law likewise: $4 \\times 50 = 200$ ns against 70 ns, and its six-wide form $6 \\times 50 = 300$ ns — every timing argument in Computer Organization prices a chain exactly this way. Keepers are not drilled. Take them cold, once at day 3 inside the self-test and once more at day 7 — no rehearsal before, everything from memory. A keeper you can still produce cold is a keeper you own.' },
  { kind: 'callout', tone: 'insight', title: 'The honest reason for the split', text: 'The decode table and the chip arithmetic are reference craft — dense, factual, legitimately look-up-able, and regenerable in thirty seconds from one idea each: the $1 \\to 0$ boundary, and the two ratios. No career turns on reciting six decodes, because the boundary idea rebuilds all six. The shift traces and the timing law are structural thinking — they are the moves themselves, the atoms every later machine reuses, and structural moves do not regenerate on demand; they must be owned. Reference craft is drilled lightly by re-derivation. Structural law is kept cold by retrieval. Spend your minutes where the payoff lives.' },
  { kind: 'para', text: 'The week plan, then, is four touches, spaced. **Day 1: reread 7.1 and 7.2** — the register family and the two counter families, the unit’s banks, with the 64-row census and the four-fall witness re-read rather than re-derived. **Day 3: the self-test, cold** — all ten rungs on a blank sheet, graded against the witnesses, the keepers tested inside it. **Day 5: the L3 designs** — rebuild from blank paper the mod-10 Johnson route, the 3-phase accumulator’s RTL and the unused-state audit, traps named. **Day 7: the map, from memory** — redraw the six-node concept map edge by edge and say what each edge carries, which is the retention test of the whole unit, because a map reproduced from memory is a unit re-owned. The order is the ladder’s order — recall before combine before synthesize. And the spacing is the engine: each touch is a retrieval, and retrieval at the edge of forgetting is the cheapest retention there is.' },
  { kind: 'table', caption: 'The unit’s upkeep card — two forgettables drilled by re-derivation, two keepers quizzed cold.', head: ['Memory item', 'Kind', 'Day 1', 'Day 3', 'Day 5', 'Day 7'], rows: [
    ['The boundary-decode table', 'forgettable', 're-derive 6 rows', 're-derive 2 rows', 'spot-check 2 rows', 're-derive cold'],
    ['The expansion arithmetic', 'forgettable', 're-derive 16 chips', 'one ledger check', 'the 14 = 12 + 2 flagship', 'the 16 = 13 + 3 split'],
    ['The shift traces on 1011', 'keeper', '—', 'cold: the four shifts', '—', 'cold: the B transfer'],
    ['The ripple-vs-sync law', 'keeper', '—', 'cold: 200 vs 70', '—', 'cold: 300 vs 70'],
  ] },

  // ======================================================================
  // SECTION 7 — THE DOORSTEP
  // ======================================================================
  { kind: 'heading', text: 'The doorstep — chapter 8 and the wider machine' },
  { kind: 'para', text: 'Chapter 8, **Asynchronous and Pulse-Mode Circuits**, does the one thing this unit never dared: it removes the clock. 6.1 named the races this brings — the race-around condition a plain latch inherits when its input changes while the feedback is still settling — and chapter 8 inherits every one of them as daily weather. You have already met the weather in miniature: the ripple counter **is** asynchronous clocking, each bit clocked off a neighbour’s transition. Its settle-time law — 200 ns rippling through four flip-flops, 300 ns through six — is the price of a race run deliberately. The chapter builds the discipline instead of the accident: fundamental-mode operation, where one input changes at a time and the circuit must settle between changes; and pulse-mode operation, where inputs are gated into pulses shorter than the loop delay so the feedback cannot see its own output twice. Carry there the census you own: the four characteristic equations, the transition tables, and the habit — bought with the BCD transient 1010 — of always asking what happens during the settle.' },
  { kind: 'para', text: 'Chapter 9, **Programmable and Modern Logic**, industrializes the notation. The register-transfer language of 7.4 is the direct ancestor of the hardware description languages: the control function becomes the if test, the clock pulse becomes the always trigger, the transfer arrow becomes the nonblocking assignment, the microoperation becomes the right-hand expression — the same mapping, machine-checked, that the two-line doubling program wore in Verilog dress. And the gates become look-up tables: 5.4’s logic-as-memory idea returns as the LUT, where a $k$-input cell is a $2^k$-word one-bit memory — the $2^k$ law of 7.3 reborn per cell — banked by the thousand on a modern FPGA. Everything this book drew as gates — the universal register’s four ports, the counter’s T law, the memory’s decoder — becomes configuration bits in a look-up table. And the design conversation moves from wires to behaviour.' },
  { kind: 'para', text: 'Beyond the book, two doors. Computer Organization and Architecture takes the register-transfer machine and builds the processor: the register file is 7.3’s memory holding 7.1’s registers, the ALU is 4.2’s adder now flag-honest like the truncation witness, the control unit is 7.5’s timing sequences ordering phases exactly like the accumulator’s T0, T1, T2. Theory of Computation asks the question no chapter of this book asked: what can such machines **never** do? The answer is already in your hands in miniature. A finite register set holds finitely many states, every driven walk must repeat (the orbit censuses said so: six rotation orbits, two Johnson orbits, the stuck pair), and a machine that must repeat is a machine with a modulus. The lockout audits were the halting question wearing a technician’s coat. The theory course merely asks them of all machines at once.' },
  { kind: 'callout', tone: 'exam', title: 'The GATE radar', text: 'Counters, timing and memory expansion are repeat marks across the papers of the exam’s Digital Logic section. The ripple-versus-synchronous computation (200 versus 70 ns, and the 300 ns six-wide form) and the expansion arithmetic (16 chips, 16 = 13 + 3) are exactly the computed answers the papers pay marks for; the Johnson routes and the unused-state audits are exactly the design questions. Note the radar’s overlap with the schedule above: what the examination repeats is what the week plan keeps — the keepers cold, the forgettables re-derived. The upkeep card and the exam card are one card.' },

  // ======================================================================
  // THE QUIZ — key V-DLD7R: [4, 2, 3, 0, 1]
  // ======================================================================
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'A 6-flip-flop binary counter is built both ways from the same 50 ns flip-flops, the synchronous route adding one AND gate of 20 ns. What are the two worst-case settling times, honestly computed?',
      options: [
        'Ripple 300 ns, synchronous 300 ns — the two routes settle equally slowly, which is why both families survive on the shelf.',
        'Ripple 250 ns, synchronous 70 ns — the ripple chain pays only five delays, the first flip-flop toggling for free.',
        'Ripple 300 ns, synchronous 420 ns — the synchronous route is slower here, since all six flip-flops must wait for the gate.',
        'Ripple 200 ns, synchronous 70 ns — the ripple settles in four delays, exactly the pinned four-fall witness.',
        'Ripple 300 ns, synchronous 70 ns — the worst ripple transition complements all six flip-flops in sequence, while the sync route pays one flip-flop delay plus one gate.',
      ],
      answer: 4,
      explain: 'Correct — the worst case is the transition that complements every flip-flop: the four-fall witness $0111 \\to 1000$ grown six wide. Each toggle waits for its neighbour’s fall, so the chain is six delays deep, $6 \\times 50 = 300$ ns. The synchronous route clocks all six at once, so the new state is settled after one flip-flop delay plus one gate, $50 + 20 = 70$ ns. Option 0 erases the honest trade of gates versus delay that 7.2 built — the whole point of the pair is that the two numbers differ by more than four times. Option 1 counts a chain that does not exist: nothing toggles for free, the first flip-flop’s 50 ns is paid like all the others, so the depth is $6 \\times 50 = 300$ ns, not $5 \\times 50$. Option 2 multiplies the gate across all six flip-flops, but the gate sits in the common enable path and is paid once — the synchronous route never queues flip-flop delays. Option 3 quotes the pinned four-flip-flop law, $4 \\times 50 = 200$ ns — the right law at the wrong width: six flip-flops need six delays.',
    },
    {
      q: 'A 64K×16 memory is to be built from 8K×8 chips. How many chips are needed, and how do the 16 address bits split?',
      options: [
        '8 chips, with the 14 address bits split 12 internal + 2 row-select — the pinned flagship itself.',
        '16 chips, with the split 16 = 14 + 2 — two bits of row-select cover all the rows.',
        '16 chips, with the split 16 = 13 + 3 — each 8K chip takes 13 internal bits and the 3-to-8 decoder on the high triple picks the row.',
        '64 chips, one per kiloword of address space — the depth route demands one chip per K.',
        '2 chips, with no decoder at all — widening from 8 to 16 bits is the whole job.',
      ],
      answer: 2,
      explain: 'Correct — the depth factor is $64K/8K = 8$ rows, the width factor is $16/8 = 2$ columns, so $8 \\times 2 = 16$ chips. The $2^k$ law says 64K words need 16 address bits; each 8K chip consumes 13 internally ($8K = 2^{13}$), and the 8 rows need 3 select bits — $16 = 13 + 3$, the 3-to-8 decoder on the high triple, one size up from the pinned flagship’s 14 = 12 + 2. Option 0 is the pinned 16K×8 answer — $(16K/4K) \\times (8/4) = 4 \\times 2 = 8$ chips — the right method aimed at the wrong target. Option 1 gets the count but mangles the split: 14 internal bits would suit a 16K chip, and 2 select bits address only 4 rows when the depth factor is 8. Option 3 invents a chip per kiloword: the arithmetic is the two ratios, not the raw word count, and 64 chips would over-deliver by four times. Option 4 takes only the width factor, $16/8 = 2$, and forgets the depth factor entirely — the commonest expansion error on the papers.',
    },
    {
      q: 'The pinned word is 1011. Which row of the four-shift table is written correctly?',
      options: [
        'shl: 1011 → 0111 — the shift-left wraps the MSB around into the LSB.',
        'shr: 1011 → 1101 — the shift-right wraps the LSB around into the MSB.',
        'cil: 1011 → 0101 — the circulate-left loses the MSB and takes a 0 on the right.',
        'shl: 1011 → 0110 — the MSB 1 is lost at the left end and a 0 enters at the right.',
        'cir: 1011 → 0110 — the circulate-right moves every bit one place right with a 0 entering at the left.',
      ],
      answer: 3,
      explain: 'Correct — the logical shift-left drops the MSB on the floor and feeds a 0 in at the right: $1011 \\to 0110$, the pinned first row of the census. The full table: shr $1011 \\to 0101$ (the LSB lost, 0 in at the left), cil $1011 \\to 0111$ (the MSB 1 wraps to the LSB — circulate, nothing lost), cir $1011 \\to 1101$ (the LSB 1 wraps to the MSB). Option 0 hands shl the circulate-left result: 0111 is cil’s answer, where the 1 wraps instead of dying. Option 1 hands shr the circulate-right result: 1101 is cir’s answer. Option 2 accuses a circulate of losing a bit — the one thing no circulate ever does; 0101 is shr’s answer, the logical shift that genuinely loses the LSB. Option 4 accuses cir of feeding in an external 0 — 0110 is shl’s answer, and a rotate takes nothing from outside; that is exactly why rotation preserves the word’s weight.',
    },
    {
      q: 'Register A = 1011 transfers its word serially into B = 0000, one bit per pulse: A’s serial output feeds B’s serial input, and A’s output is also looped back into A’s own serial input. What do the two registers hold after 4 pulses?',
      options: [
        'B = 1011 — and A = 1011 too: B receives the word LSB-first while A, circulating, rotates home.',
        'B = 1101 — the bits arrive MSB-first and stack in that order.',
        'B = 0101 — four pulses deliver only half the word, so B keeps a fragment.',
        'B = 0000 — a serial transfer reads A without writing B; nothing ever loads.',
        'B = 1011 but A = 0000 — the transfer empties the source to fill the destination.',
      ],
      answer: 0,
      explain: 'Correct — the pinned serial-transfer witness: B starts 0000 and receives the SI sequence 1, 1, 0, 1 (the word 1011 read LSB-first), walking 0000 → 1000 → 1100 → 0110 → 1011 over the four pulses. Meanwhile A, looped home, walks 1011 → 1101 → 1110 → 0111 → 1011 — rotate-right by $n$ restores the word, no bit lost. Option 1 reverses the order of arrival: an MSB-first feed would stack to 1101, but the register takes the LSB first, which is exactly why the stream is 1, 1, 0, 1 and not 1, 0, 1, 1. Option 2 miscounts the pulses — one bit lands per pulse, so four pulses deliver the whole four-bit word, the shift-register law. Option 3 confuses the transfer with a read-only peek on a bus — B is loaded bit by bit through its serial input, and the witness says it ends holding the word. Option 4 claims the source is drained — the circulation law is precisely the cure for that: looping A’s output to its input rotates the word, and after $n$ pulses A holds its own word again, which is what makes serial transfer a copy rather than a move.',
    },
    {
      q: 'A mod-10 timing sequence is built as a 5-flip-flop Johnson (switch-tail) counter — $2n = 10$ states from $n = 5$. What is the honest trap, and the correction?',
      options: [
        'No trap: the cycle’s 10 states are all $2^5 = 32$ codes, so lockout is impossible.',
        'The alternating pair 01010 ↔ 10101 forms a stuck two-cycle — the odd-$n$ defect, the pinned 3-bit trap grown two bits — and the correction detects the trap word and forces the reset to 00000, re-entering the 10-state cycle.',
        'The trap is that $2n = 10$ exceeds the 16 codes five flip-flops offer, so the counter cannot be built at all.',
        'The trap pair exists only for even $n$ — odd $n$ is immune, since $2n = 10$ is an even number of states.',
        'The correction is a sixth flip-flop: a mod-12 Johnson avoids odd $n$ and needs no audit.',
      ],
      answer: 1,
      explain: 'Correct — five flip-flops offer 32 codes, the cycle carries 10 of them, and because $n = 5$ is odd the two alternating words 01010 and 10101 map into each other under the switch-tail law: a stuck two-cycle exactly like the pinned 3-bit pair 010 ↔ 101. The forced-reset correction detects one trap word (a five-literal product) and clears to 00000, which sits on the main cycle. Option 0 conflates the cycle with the whole code space — 10 of 32, so 22 codes sit off the cycle (one step: $32 - 10$), and power-up can land on any of them. Option 2 gets the width arithmetic backwards — five flip-flops offer 32 codes, not 16, and $10 < 32$: the build is easy, the danger is lockout, not impossibility. Option 3 inverts the law — the trap is the odd-$n$ defect: the pinned 3-bit mod-6 carries the 010 ↔ 101 stuck pair precisely because 3 is odd, while even $n$ splits the codes into two same-shape orbits. Option 4 changes the machine instead of correcting it — a sixth flip-flop gives $2n = 12$ states, a different modulus, and even-$n$ Johnson still leaves 52 of 64 codes off the cycle (one step: $64 - 12$), so the audit never retires.',
    },
  ] },

  // ======================================================================
  // THE EXERCISES — L1/L2/L3 with worked chains and solution figures
  // ======================================================================
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      {
        q: 'From memory: the four-port census. Write the universal register’s four select codes, the mode each commands, and the engine witness for each mode.',
        solution: [
          'Take the select pair: $s_1s_0$ commands one of four ports — 00 hold, 01 shift-right, 10 shift-left, 11 parallel-load. The engine walked all 16 register states under all four codes: the 64-row census, $16 \\times 4 = 64$ rows.',
          'So, the hold witness: $s_1s_0 = 00$ gates every flip-flop to its own state — 0110 stays 0110 across the pulse; the word waits.',
          'Now, the two shift witnesses: 01 with $SI_R = 1$ walks 0110 → 1011 — every bit one place right, the serial 1 entering at the left, the LSB falling off the right; 10 with $SI_L = 0$ walks 1011 → 0110 — every bit one place left, the 0 entering at the right, the MSB falling off the left. The pair closes a loop: shift-right then shift-left returns the word.',
          'Check the load witness: 11 opens the parallel path — the mux law $d = LI + L\'Q$ wearing a select code — and a register holding 0110 loads 1001, holding 1001 after the pulse.',
          'Hence the census card: 00 hold, 0110 → 0110; 01 shift-right, 0110 → 1011; 10 shift-left, 1011 → 0110; 11 load, 1001 in — four codes, four ports, four engine witnesses, 64 rows behind them.',
        ],
        answer: '00 hold (0110 → 0110), 01 shift-right with $SI_R = 1$ (0110 → 1011), 10 shift-left with $SI_L = 0$ (1011 → 0110), 11 parallel-load (0110 loads 1001 → 1001) — the 64-row census over all 16 states.',
      },
      {
        q: 'Reproduce the $2^k$ law row — the address bits for 1K, 4K, 16K and 64K words. Then size the 64K×16 memory from 8K×8 chips on both ledgers. And say where this item sits in the unit’s week plan: which band, which days, and why.',
        figures: [{ caption: 'The week plan as a schedule strip: the day-1, day-3, day-5 and day-7 touches with their tasks, and beneath them the amber forgettables band — the boundary-decode table and the expansion arithmetic, re-derived weekly — and the green keepers band, the shift traces and the ripple-vs-sync law.', svg: dld7RScheduleSvg() }],
        solution: [
          'Take the law: $k$ address bits select $2^k$ words — the pinned row reads 1K = 10 bits, 4K = 12, 16K = 14, 64K = 16.',
          'So, the chip arithmetic, from the two ratios: depth $64K/8K = 8$ rows; width $16/8 = 2$ columns; $8 \\times 2 = 16$ chips; the split: 16 address bits = 13 internal (each 8K = $2^{13}$ chip) + 3 row-select (the 3-to-8 decoder on the high triple), so $16 = 13 + 3$.',
          'Now, both ledgers, the flagship’s discipline: the target is $64K \\times 16 = 1{,}048{,}576$ bits; the parts deliver $16 \\times (8K \\times 8) = 16 \\times 65{,}536 = 1{,}048{,}576$ bits — the books balance.',
          'Check the decoder against the literal law: the 3-to-8 row decoder bills $2^3 \\cdot 3 = 24$ gate-input literals — one step up from the pinned 2-to-4’s 8.',
          'Hence the scheduling verdict: the expansion arithmetic is a forgettable — dense, numeric, look-up-able — so it lives in the week plan’s amber band, re-derived at the day-1, day-3, day-5 and day-7 touches rather than recited; the figure’s amber band is its home, and “re-derive weekly” is the whole policy.',
        ],
        answer: '1K = 10, 4K = 12, 16K = 14, 64K = 16 address bits; 16 chips with $16 = 13 + 3$ (the 3-to-8 decoder, 24 literals); 1,048,576 bits on both ledgers — a forgettable, re-derived weekly per the amber band of the week plan.',
      },
    ] },
    { level: 'L2', questions: [
      {
        q: 'Compute the worst-case settling time of a 6-flip-flop ripple counter built from 50 ns flip-flops. Compare it with the synchronous route (one flip-flop delay plus one 20 ns AND gate). And name the pinned 4-bit witness the computation generalizes.',
        solution: [
          'Take the worst case: the transition that complements every flip-flop — the four-fall witness $0111 \\to 1000$ grown six wide, $011111 \\to 100000$ — bit 0 by the pulse, each higher bit by its neighbour’s $1 \\to 0$ fall.',
          'So, the ripple chain is six delays deep: $6 \\times 50 = 300$ ns worst case — one step up from the pinned 4-bit law, $4 \\times 50 = 200$ ns.',
          'Now, the synchronous route: all six flip-flops share the clock, so the new state is settled after one flip-flop delay plus one AND gate — $50 + 20 = 70$ ns, the pinned figure, whatever the width.',
          'Check the generalization: the ripple law scales as $n \\times 50$ ns (200 at $n = 4$, 300 at $n = 6$) while the sync law stays at 70 ns. The gap widens with every flip-flop — the whole content of the gates-versus-delay trade.',
          'Hence the pair, honestly labelled: 300 ns ripple against 70 ns synchronous — the pinned witness, one step up — and the honest price of the clock paid in gates.',
        ],
        answer: 'Ripple: $6 \\times 50 = 300$ ns; synchronous: $50 + 20 = 70$ ns — the pinned $200$-versus-$70$ law generalized from four flip-flops to six, with the four-fall witness $0111 \\to 1000$ as the named ancestor.',
      },
      {
        q: 'Walk the serial transfer: A = 1011 wired to circulate (its serial output looped to its own serial input), B = 0000 with its serial input fed from A’s serial output. Give both registers after each of the 4 pulses, and state the two laws the walk witnesses.',
        solution: [
          'Take the serial stream first: read A LSB-first, so the bits leave in the order 1, 1, 0, 1 — the word 1011 read from its right end.',
          'So, B’s walk, one bit per pulse: 0000 → 1000 → 1100 → 0110 → 1011 — the pinned shift-register witness; B ends holding the whole word.',
          'Now, A’s walk, circulating: 1011 → 1101 → 1110 → 0111 → 1011 — the pinned rotate-right trace; after $n = 4$ pulses A holds its own word again, no bit lost.',
          'Check the two laws against the pins: after pulse 4, B = 1011 = A’s original word — the serial-transfer witness — and A’s return to 1011 is the circulation law, rotate-right by $n$ restores the word; together they make the transfer a copy, not a move.',
          'Hence the honest cost: four pulses for four bits — one word time — the serial-versus-parallel trade of the recap (wires versus time) priced exactly on this walk.',
        ],
        answer: 'B: 0000 → 1000 → 1100 → 0110 → 1011; A (circulating): 1011 → 1101 → 1110 → 0111 → 1011 — B receives the word LSB-first (the transfer law) and A rotates home (the circulation law): a copy at the price of one word time.',
      },
    ] },
    { level: 'L3', questions: [
      {
        q: 'Design a mod-10 timing sequence as a 5-flip-flop Johnson (switch-tail) counter, end to end: the state walk, the honest trap, the correction, and the decode table’s honesty — boundary states and uniform states both.',
        solution: [
          'Take the switch-tail law — the complement of the last stage feeds the first, all the others shift — and grow the pinned 4-bit walk by one flip-flop: 00000 → 10000 → 11000 → 11100 → 11110 → 11111 → 01111 → 00111 → 00011 → 00001 → 00000, giving $2n = 10$ timing states from $n = 5$ flip-flops.',
          'So, name the trap honestly: $n = 5$ is odd, and odd $n$ is the pinned defect’s habitat — the 3-bit mod-6’s stuck pair 010 ↔ 101. Grown two bits, the alternating words 01010 and 10101 map into each other and form the same stuck two-cycle, with 10 of the 32 codes on the main cycle and 22 off it (one step: $32 - 10$).',
          'Now, the correction — the pinned forced reset, one size up: detect the trap word 10101 with the five-literal product $Q_4Q_3\'Q_2Q_1\'Q_0$ and drive the direct clear to 00000, which sits on the main cycle; the 3-bit flagship’s detector $Q_2Q_1\'Q_0$ is the same idea at width 3.',
          'Check the decode table against the pinned honesty ledger: the eight boundary states (10000, 11000, 11100, 11110, 01111, 00111, 00011, 00001) each carry a two-literal decode $Q_a \\cdot Q_b\'$ at the $1 \\to 0$ boundary — 10000 is $Q_4Q_3\'$, 00001 is $Q_0Q_1\'$. But the uniform states 00000 and 11111 admit no two-literal product: they take the honest five-literal $Q_4\'Q_3\'Q_2\'Q_1\'Q_0\'$ and $Q_4Q_3Q_2Q_1Q_0$.',
          'Hence the route: five switch-tail flip-flops, one five-literal trap detector wired to the direct clear, ten timing signals — eight cheap two-literal boundary gates and two honest five-literal uniform gates — a mod-10 sequencer with its trap named and its correction wired.',
        ],
        answer: 'The 10-state walk above; the odd-$n$ trap 01010 ↔ 10101 corrected by detecting $Q_4Q_3\'Q_2Q_1\'Q_0$ and clearing to 00000; the eight boundary states decode in two literals, the two uniform states honestly in five.',
      },
      {
        q: 'Retention engineering. Rate the unit’s four cargoes — the boundary-decode table, the expansion arithmetic, the shift traces, the ripple-vs-sync law — as forgettables or keepers, justify each rating, and design the seven-day schedule that keeps all four alive.',
        figures: [{ caption: 'The week plan as designed in this solution: day 1 rereads 7.1 and 7.2, day 3 takes the self-test cold, day 5 redoes the L3 designs, day 7 redraws the map from memory — with the forgettables re-derived weekly in the amber band and the keepers kept cold in the green band.', svg: dld7RScheduleSvg() }],
        solution: [
          'Take the rating question as a cost question: what does re-learning the item cost, and what does losing it cost? The boundary-decode table and the expansion arithmetic are dense, numeric and look-up-able — reference craft. The shift traces and the ripple-vs-sync law are the structural moves every later machine reuses — structural law.',
          'So, the forgettables are drilled by re-derivation, never recitation: the decode table rebuilt weekly from the boundary idea (each decode $Q_a \\cdot Q_b\'$ sits at a $1 \\to 0$ boundary, plus the uniform-state honesty) and the chip arithmetic recomputed from the two ratios — $(64K/8K) \\times (16/8) = 8 \\times 2 = 16$ chips with $16 = 13 + 3$ — at the day-1, day-3, day-5 and day-7 touches.',
          'Now, the keepers are kept cold, because they recur everywhere: the 1011 traces (the four shifts, the SI walk 0000 → 1000 → 1100 → 0110 → 1011, the B transfer) and the timing law ($4 \\times 50 = 200$ ns against 70 ns, and the six-wide 300 ns). These return in every register, counter and memory argument of chapter 8 and Computer Organization — cold-test them at day 3, inside the self-test, and again at day 7.',
          'Check the week plan’s order against the ladder’s levels. Day 1 is recall (reread 7.1 and 7.2, the register family and the two counter families); day 3 is the whole ladder cold; day 5 is the three L3 designs rebuilt from blank paper (the mod-10 Johnson route, the accumulator RTL, the unused-state audit); day 7 is the map from memory — the six nodes and what each edge carries.',
          'Hence the policy on one card: drill the forgettables weekly by re-derivation, keep the keepers cold, and let a failed cold test demote its item into next week’s drill — the strip below is the whole schedule.',
        ],
        answer: 'Forgettables: the boundary-decode table and the expansion arithmetic — re-derived at days 1, 3, 5 and 7. Keepers: the shift traces and the ripple-vs-sync law — cold at day 3 (inside the self-test) and day 7. The week: day 1 reread 7.1 + 7.2; day 3 the self-test cold; day 5 the L3 designs; day 7 the map from memory.',
      },
    ] },
  ] },
]

// ---------------------------------------------------------------------------
// Lesson 7.R export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson7R: Lesson = {
  id: 'dld-unit-7-completion-review',
  number: '7.R',
  title: 'Unit 7 Completion Review',
  concepts: ['the unit census: five seats, five engine-verified flagships', 'the concept map: flip-flop to register to counter to memory to language to timing', 'the three bloodlines: register, decode, lockout', 'the honest trades recap: ripple versus sync, serial versus parallel, ring versus Johnson', 'the self-test ladder: L1 recall, L2 combine, L3 synthesize', 'the spaced-repetition schedule: forgettables against keepers', 'the doorstep: asynchronous circuits, HDL, the register-transfer machine'],
  objectives: ['recite the unit census out loud and match each flagship to its engine verdict', 'walk the concept map edge by edge and name what each edge carries', 'trace the three bloodlines through the unit and out to the shelf', 'take the ten-question self-test cold and grade yourself against the pinned witnesses', 'plan the week: drill the decode table and the expansion arithmetic, keep the traces'],
  prerequisites: ['dld-register-family-shift-registers', 'dld-ripple-versus-synchronous-counters', 'dld-memory-unit-logic-level', 'dld-register-transfer-language', 'dld-modulo-n-counter-timing'],
  sources: ['cs-dld-mano-ch7', 'cs-dld-nptel-seq'],
  blocks: [...blocks7Ra, ...blocks7Rb, ...blocks7Rc],
}

export const chapter7: Chapter = {
  number: 7,
  slug: 'registers-counters-memory',
  title: 'Registers, Counters and the Memory Unit',
  summary:
    'Now the little machines learn to move and to remember. Registers slide their bits along the row; counters ripple or march together (and the timing decides which); the memory unit keeps whole words of bits, one address at a time. And the register-transfer language writes it all down — the doorstep to Computer Organization and Architecture.',
  status: 'complete',
  lessons: [
    lesson71,
  lesson72,
  lesson73,
  lesson74,
  lesson75,
  lesson7R,
  ],
  plannedLessons: [],
}

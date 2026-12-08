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
import type { Block } from '../../../src/data/library/types'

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
  { kind: 'para', text: "Chapter 6 built the atom of storage. A flip-flop holds exactly one bit, presents it on Q with its complement on Q′, samples its D input at a clock transition, and holds what it sampled until the next transition permits a change. One atom holds one bit — but machines think in words. A processor must carry an instruction and a data word at once; the serial adder at the end of this lesson walks two numbers through one-bit slices; the memory unit of lesson 7.3 banks words by the thousand. So the first move of chapter 7 is to scale the atom up, and the scaling deserves a precise definition: a register is a group of $n$ flip-flops, together with the combinational gates that effect their transition. The trailing clause is the load-bearing wall. The flip-flops hold; the gates decide — when new information may enter, and in what pattern. Keep the definition deliberately broad, because the chapter's whole architecture lives inside it: wire a 2-to-1 multiplexer in front of every D and you have the parallel-load register of this lesson; wire each Q into the next D and you have the shift register; wire in toggle logic and you have the counter of lesson 7.2. Same atoms, different gating laws. Section 1.6 promised exactly this when it forecast storage registers as banks of binary cells — the promissory note is now payable, and the rest of the book spends it." },
  { kind: 'para', text: "The register sits inside a three-way classification that organises the entire chapter, and the classification comes straight from the packaging census of section 5.5: at medium scale of integration the canonical parts are registers, counters, and random-access memory. A register's business is the custody of a word — take it in, hold it under a control law, hand it back unchanged or transformed. A counter's business is time: it is a register wired so that each clock pulse advances it to the next code of a fixed sequence. A memory unit's business is capacity: registers by the thousand with an address decoder — the very decoder craft of section 5.3 — in front, so that any one word can be summoned by its number. Three families, one science: flip-flops banked behind three kinds of gating. The chapter walks that ladder in order — registers in 7.1, counters in 7.2, the memory unit in 7.3 — and then lesson 7.4 steps back and names what all three do in a single register-transfer language. Hold the classification loosely rather than as a taxonomy of packages: it is a census of functions, and one physical part can serve in several roles — a shift register wired in a loop IS a counter, as the ring counter of lesson 7.5 will demonstrate." },
  { kind: 'para', text: "One distinction must be drawn honestly before a single register is wired, because the field's everyday vocabulary blurs it. A latch is pulse-DURATION sensitive: it is transparent for as long as its enabling level is held, and what it stores is whatever its data happened to be at the moment the level fell. A register, in the strict sense this book keeps, is pulse-TRANSITION sensitive: its flip-flops are edge-triggered or master–slave, and they take exactly one sample per clock pulse — at the transition, not during the level. Chapter 6's triggering census showed why the difference is engineering rather than etiquette: the level-sensitive cell raced while CP stayed high; the master–slave pair cured the race by sampling on the rise and copying on the fall; the edge-triggered cell compressed the whole event into the transition itself. The practical rules follow directly. Latches are temporary storage — catching a bus value mid-cycle and holding it just long enough — and they must never sit inside a feedback path, because a transparent cell in a loop is the race-around hazard again, wearing a new label. Registers, being transition-sensitive, may sit in feedback paths — that is precisely what the shift register below is: a register feeding itself its own bits. When a datasheet says latch, read duration; when it says register or flip-flop, read transition. The register family of this chapter is built from transition-sensitive cells throughout." },
  { kind: 'terms', items: [
    { term: 'Register', def: "a group of $n$ flip-flops plus the combinational gates that effect their transition — the broadest definition of the chapter: the flip-flops hold the bits, the gates decide when and how new information enters." },
    { term: 'Latch', def: 'a pulse-duration-sensitive cell, transparent while its enabling level is held — fit for temporary storage, never for a feedback path.' },
    { term: 'Parallel load', def: "the control law that writes all $n$ bits of a new word into a register in a single clock pulse, using a 2-to-1 mux before every D input, all selected by one line $L$." },
    { term: 'Shift register', def: "a register whose gating wires each stage's $Q$ into the next stage's D, so that every pulse moves each bit one place along the chain — new bits enter at the serial input SI, old bits leave at SO." },
    { term: 'Clock skew', def: 'the defect in which flip-flops that should sample together see the same clock edge at different instants — the reason a clock is never gated in place of data-path gating.' },
    { term: 'MSI circuit', def: "medium-scale integration — the package class of section 5.5's census; registers, counters and memory units are its canonical parts." },
  ] },
  { kind: 'heading', text: 'The parallel-load law' },
  { kind: 'para', text: "State the requirement honestly before choosing a circuit: an $n$-bit register must accept a new word on command and must refuse every other offer the outside world makes — the bus may carry anything at all between loads, and none of it may stick. A first design suggests itself immediately: pulse the clock only when a new word is offered, and hold the clock still otherwise; nothing moves without a pulse, so nothing unwanted can be written. Before this section ends we will see that this design is an anti-pattern — the clock must never be gated — but it is worth building the alternative first, because the alternative IS the law. Run the clock freely, and put a 2-to-1 multiplexer in front of every D input. The mux's top input is the external bit $I_i$; its bottom input is the flip-flop's own output $Q_i$, fed back around the outside; its select is a single control line $L$, wired to all $n$ muxes at once. When $L = 1$, every D sees its input bit, and one pulse writes the whole word. When $L = 0$, every D sees its own $Q$ — and here is the heart of the design: holding is not the absence of a write. It is a write of the register's own word back into itself. The register never idles; every pulse performs a load. The only question the mux answers is whose word gets loaded." },
  { kind: 'figure', caption: "A 4-bit register with a 2-to-1 mux guarding every D input. The blue load path carries the offered bit $I_i$ into each mux; the green hold path feeds each flip-flop's own $Q_i$ back into the same mux; the single violet line $L$ selects for all four stages at once. Snapshot of the pinned witness: the register holds 0110, the bus offers 1011 and $L = 1$ — so the next pulse writes 1011, whereas $L = 0$ would leave 0110 standing. The amber CP line reaches every stage undelayed: the muxes gate the data, never the clock.", svg: dld71ParallelLoadSvg() },
  { kind: 'equation', latex: "d_i = L \\cdot I_i + L' \\cdot Q_i", note: "The parallel-load law, one mux per bit: $L = 1$ selects the offered word ($d_i = I_i$); $L = 0$ selects the held word ($d_i = Q_i$). One line $L$ wires to all $n$ muxes." },
  { kind: 'derivation', title: 'Reading the law off the mux', statement: "Show that the per-bit next-state equation of the guarded register is exactly the canonical sum of a 2-to-1 multiplexer — select $L$, top input $I_i$, bottom input $Q_i$.", steps: [
    { label: 'The mux identity', formula: "y = L \\cdot a + L' \\cdot b", explanation: "A 2-to-1 multiplexer passes its top input when the select is 1 and its bottom input when the select is 0 — the canonical sum of two one-literal products, the same two-minterm craft that built the data selectors of chapter 5." },
    { label: "Substitute the register wiring", formula: "d_i = L \\cdot I_i + L' \\cdot Q_i", explanation: "The external bit $I_i$ sits on the top input and the flip-flop's own $Q_i$ on the bottom, so the D pin sees exactly one of the two words, chosen by $L$ — never both, never neither." },
    { label: 'Split by the select', formula: "L = 1: d_i = I_i; L = 0: d_i = Q_i", explanation: "With $L = 1$ both products collapse to the first: every D sees its input bit, and the pulse writes the offered word. With $L = 0$ they collapse to the second: every D sees its own bit, and the pulse rewrites the held word in place." },
  ], result: "Load and hold are not two mechanisms but two settings of one: the law $d_i = L \\cdot I_i + L' \\cdot Q_i$ makes holding an explicit self-rewrite — which is why the design never races and never needs the clock touched." },
  { kind: 'para', text: "Before trusting a law, count with it. The engine built the full census on the smallest honest case, a 2-bit register: every present state (four of them) crossed with every value of $L$ (two) and every offered input word (four) gives $4 \\times 2 \\times 4 = 32$ rows, and each row predicts the complete next state of both bits. All 32 rows obey the same one-line rule — *next state = Load ? Input : State* — and the count is worth pausing on for what it does not contain. There are no exceptions, and, unlike the don't-care craft of section 3.4, there are no don't-cares at all: every input combination is a legal command, because a multiplexer is a total function. The census is boring in the best possible way. You can check a law exhaustively at $n = 2$ and then believe it at $n = 32$ or at any width a machine needs, because the register does not grow more interesting as it grows — bit 31's mux is bit 0's mux, repeated. That repetition is the engineering glory of the register family: the design of one bit-slice IS the design of the machine." },
  { kind: 'para', text: "The pinned witnesses bring the census to life at $n = 4$. First witness: the register holds $0110$ while the outside world presents $1011$ on the input bus, and $L = 1$ — at the next pulse the register holds $1011$, every bit taken from the bus, the old word gone without a trace. Second witness: restore the register to $0110$, keep that very same $1011$ sitting on the bus, drive $L = 0$, and pulse — the register still holds $0110$; the hold path won. Read the pair closely, because the two runs differ in exactly one variable. In both, the input word was present at the pins; in both, the clock pulsed; the only difference was $L$. The input bus is an offer, not a command, and the register never even sees the bus — it sees the mux outputs, and the muxes see $L$. This is data-path control in miniature, and its division of labour is worth memorising whole: the clock decides WHEN anything at all may be written, the control line decides WHAT gets written, and the data itself decides nothing. Every register in the rest of this book — the counter's mode inputs, the memory unit's write enable — reuses that exact division." },
  { kind: 'callout', tone: 'warn', title: 'Never gate the clock — gate what the clock samples', text: "The tempting alternative to $n$ muxes is to gate the clock: AND the master clock with a load strobe, so the flip-flops receive pulses only when a load is intended. It looks cheaper, and it is a defect. The gating gate adds its own delay to the clock branch, and different branches acquire different delays, so flip-flops that should sample as one end up sampling at slightly different instants — clock skew. A skewed register can tear a word: some bits capture the new value while others, a fraction of an edge later, still capture the old. The mux design keeps the master clock raw and identical at every flip-flop, and moves the choosing into the data path, where the mux settles long before the active edge arrives. The commandment holds for the whole book: the clock reaches every flip-flop undelayed; all gating happens in front of D." },
  { kind: 'para', text: "The right mental picture is a pump. The master clock is its beat: CP runs to every flip-flop in the machine, raw, undelayed, indifferent — it never slows down, never pauses, never takes instructions. At each beat, every flip-flop samples whatever its D pin happens to hold; the beat itself decides nothing except that NOW is a permissible instant. The mux in front of each D is the valve: it decides what this beat will swallow — the new bit from the bus, or the held bit fed back around the loop. Nothing is ever done to the clock; everything is done to the data. This is why the synchronous machines of chapter 6 scaled at all, and why the registers of this chapter will scale into the thousand-banked memory unit of lesson 7.3: a thousand valves may hang off one pump, each with its own control law, and the timing discipline stays exactly the one chapter 6 built. When the counter of lesson 7.2 and the RAM of 7.3 arrive, they arrive as more valves on the same pump — never as new pumps." },
  { kind: 'callout', tone: 'insight', title: 'One atom, three machines', text: "Bank the chapter 6 flip-flop behind three different gating laws and you get the three MSI families of section 5.5's census. A mux before every D gives the parallel-load register — this lesson. A wire from each Q to the next D gives the shift register — this lesson. Toggle gates in front of the D pins give the counter — lesson 7.2. The flip-flop never changes; only the gates that effect its transition do. That is why the definition of a register carries its gating clause so seriously." },
  { kind: 'heading', text: 'A first look at the other entrance: the shift' },
  { kind: 'para', text: "The parallel-load law lets a whole word in through $n$ wires at once. The family's other entrance is stingier and, for exactly that reason, more interesting: one wire, one bit per pulse. Change the gating law in front of the D pins from a mux to a plain cascade — wire the $Q$ of each stage into the D of its right-hand neighbour, so that $d_i = Q_{i+1}$ — and let a single serial input, SI, drive the head stage at the MSB end, with the serial output SO at the tail. Each pulse now moves every bit one place along the chain: whatever enters at SI stands at the head after this pulse, one place further along after the next, and so on down the line, until the oldest bit falls out of the tail. To load the word $1011$ this way, offer its bits least-significant first — the pulse train $1, 1, 0, 1$ — because the first bit offered travels furthest: it will be shifted right three more times before coming to rest at the tail $Q_0$, while the last bit offered stops at the head $Q_3$. Four pulses later the whole word sits in the register, and it arrived over a single wire." },
  { kind: 'figure', caption: "Top: the cascade — SI enters at the MSB end, each stage's Q feeds the next stage's D, and every CP pulse moves every bit one place toward SO. Bottom: the witness walk — the SI train 1, 1, 0, 1 (the word 1011 fed LSB-first) drives $0000 \\to 1000 \\to 1100 \\to 0110 \\to 1011$; the tinted cell is the bit SI just wrote, and only 0s ever fall out at SO.", svg: dld71ShiftChainSvg() },
  { kind: 'example', title: 'Illustration 1. The witness-word shift walk, pulse by pulse', steps: [
    "Take a zeroed 4-bit register — the word $0000$ — and the word $1011$ that must arrive over one wire. So the serial input must offer the bits least-significant first: the pulse train $1, 1, 0, 1$.",
    "Now the first pulse, with SI = 1: the head stage takes the new bit, every stored bit steps one place right, and the register reads $0000 \\to 1000$ — the entered 1 sits at $Q_3$, and a 0 fell out at SO.",
    "So the second pulse, SI = 1 again: the stored 1 steps right to $Q_2$, the new 1 takes the head, and the register reads $1000 \\to 1100$.",
    "Now the third pulse, SI = 0: both stored 1s step right once more while a 0 enters the head — $1100 \\to 0110$. Check the exit ledger: SO has delivered a 0 each time, so nothing of value has been lost yet.",
    "Hence the fourth pulse, SI = 1: $0110 \\to 1011$. The first-offered bit has travelled furthest and rests at $Q_0$; the last-offered bit stopped at the head $Q_3$; the register holds the whole word $1011$.",
  ], answer: "Four pulses, one wire: $0000 \\to 1000 \\to 1100 \\to 0110 \\to 1011$ — the word arrives intact because only 0s ever fell out at SO." },
  { kind: 'para', text: "That walk — one wire, four pulses, not a bit lost — is the serial economy in miniature, and it opens the rest of the lesson. The next sections widen the entrance census: which of the two port kinds, serial and parallel, a given register actually exposes (the SISO, SIPO, PISO and PIPO quartet), then the serial transfer of a whole word between two registers — with the rotation law that brings the sender's word home after $n$ pulses — and the universal register, which packs hold, shift-right, shift-left and parallel load behind two select lines and a 64-row mode census. The lesson then builds its flagship, the serial adder: one full adder and one carry flip-flop performing the section 4.3 shift-and-add discipline one bit at a time. Beyond the lesson the ladder keeps climbing — lesson 7.2 wires registers into counters, 7.3 banks them into the memory unit, 7.4 names their manoeuvres in a register-transfer language, and Computer Organization and Architecture will read these same registers as a machine's register file. For the GATE examination, shift-register traces and mode tables are reliable, quick marks — and you have now walked the trace from first principles." },
]

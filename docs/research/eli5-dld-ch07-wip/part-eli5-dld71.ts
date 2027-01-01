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

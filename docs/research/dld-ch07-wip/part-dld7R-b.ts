import type { Block } from '../../../src/data/library/types'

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
  { kind: 'para', text: 'A census lists what was built; a map shows how the pieces touch. Neither, on its own, explains what the unit was *about*. For that you need the third view — the bloodlines: three long threads spun back in chapters one, five and six, each running straight through the middle of this unit and gathering strength at every seat it passes. A bloodline is the honest answer to the question a reviewer should ask of every new machine: which old idea did it cash in? Follow the three threads, and the five seats stop being five topics and become one continuous argument — store bits, select with a decoder, and never trust a power-up.' },
  { kind: 'para', text: "The **register bloodline** is the oldest thread in the book, and it begins in section 1.6, where the storage register was a row of flip-flops holding one word of bits — an idea so plain it barely seemed worth a name. Section 7.1 gave it a family. The parallel-load register added its mux law $d = L \\cdot I + L' \\cdot Q$ — the 32-row census of that seat — so that a single load bit decides whether the bank obeys its inputs or holds its state. The shift register taught the same bank to walk: the witness word 1011, fed LSB-first as $SI = 1,1,0,1$, walked $0000 \\to 1000 \\to 1100 \\to 0110 \\to 1011$ in four pulses. The universal register fused the modes under two select bits, and the serial adder flagship — $0111 + 0011 = 1010$, with carries 1, 1, 1, 0 LSB-first — turned a shift register plus one carry flip-flop into an arithmetic machine. What 1.6 stored, 7.1 learned to steer." },
  { kind: 'para', text: 'Section 7.3 banked the register by the thousand, and the thread’s language barely changed. The RAM cell is one latch plus its select gate — the 8-row census showed $S = 0$ holding with the output gate closed, and $S = 1$ writing $I$ into the latch while the *same* select opens the read path — so a memory is a register farm whose gates are aimed by a decoder. The 4×3 flagship wrote 101, 011, 110 and 100 into its four addresses and read every word back intact in a different order, because each cell holds its own bits through every access to its neighbours. And the thread leaves the unit deliberately unfinished: Computer Organization and Architecture banks a handful of registers with their load gates exposed and calls the result the **register file** — the programmer’s visible state. The COA register file is 1.6’s idea wearing an address.' },
  { kind: 'para', text: 'The **decode bloodline** starts in section 5.3, where the decoder was pure combinational logic: read a $k$-bit code, raise exactly one of $2^k$ outputs. Section 7.3 made that gadget the door to memory. The address lines feed a $k$-to-$2^k$ decoder; exactly one word-select line rises; and the pinned literal law prices the door at $2^k \\cdot k$ gate-input literals — 8 for the 2-to-4, 24 for the 3-to-8, 64 for the 4-to-16. The expansion flagship ran the same arithmetic at shipping scale: a 16K×8 memory built from 4K×4 chips takes $(16K/4K) \\times (8/4) = 4 \\times 2 = 8$ chips — 131,072 bits on both ledgers — with the 14-bit address split as 12 chip-internal bits plus 2 row-select bits, a 2-to-4 decoder choosing among the banks.' },
  { kind: 'para', text: "Section 7.5 cashed the thread in again, smaller and sharper. A Johnson counter is a shift register walking a boundary, and each boundary state decodes with two literals — $Q_3Q_2'$ for 1000, $Q_2Q_1'$ for 1100, on down the pinned table — because each state’s 1-to-0 boundary is unique inside the cycle. The honesty ledger matters as much as the table. $Q_3Q_0'$ is *not* a Johnson decode: it fires on three cycle states plus the unused 1010, because a real decode must sit at the 1-to-0 boundary of its state. And the two uniform states admit no two-literal product at all — 0000 has no 1 to gate on, 1111 has no 0 — so their honest decodes are the four-literal $Q_3'Q_2'Q_1'Q_0'$ and $Q_3Q_2Q_1Q_0$. The skill never changed from 5.3 to 7.5; only the price tag did." },
  { kind: 'para', text: 'The **lockout bloodline** is the unit’s conscience, and it began life as a duty in section 6.4: when a sequential circuit uses fewer states than its flip-flops can name, the designer owes every unused state an answer — where does it go? Section 7.2 paid the debt in public, in the BCD counter. All six unused codes were audited one by one: 10 goes to 9, 11 to 4, 13 to 4 and 15 to 8 in a single step, while 12 and 14 pass through 13 and reach 4 in two — the D-quartet self-corrects, and no garbage state survives past two pulses. The ripple BCD counter wears the same duty on its sleeve: after 9 the count passes through the 1010 transient for exactly one clear-delay before the gate drags it home to 0000. Correction is not an ornament; it is the difference between a counter and a counter-shaped accident.' },
  { kind: 'para', text: "Section 7.5 turned the duty into a census. Rotation preserves weight, so the sixteen states of the rotate-right map fall into six orbits of sizes 1, 1, 2, 4, 4 and 4 — and a ring counter that powers up holding the stray word 0110 can never reach its ring, because 0110 has weight 2 and every ring state has weight 1. That is the lockout defect with a proof attached. The 4-bit Johnson counter splits the same sixteen states into exactly two 8-state orbits — the switch-tail complementarity — so half of all power-up states would lock out without correction. And the odd-count Johnson is the trap to keep for the exam: the 3-bit mod-6 flagship walks $000 \\to 100 \\to 110 \\to 111 \\to 011 \\to 001 \\to 000$, but the two excluded states form the stuck pair 010 ↔ 101, and only the forced reset — detect $Q_2Q_1'Q_0$ and clear — re-enters the main cycle at 000. Three seats, one lesson: a counter is not finished until you know where every state goes." },
  { kind: 'figure', caption: 'The bloodline ladder: three vertical strands through the unit’s nodes. The register thread (blue) runs from 1.6’s storage register through 7.1’s load/shift family and 7.3’s memory cell to the COA register file; the decode thread (violet) runs from 5.3’s decoders through 7.3’s memory decode — the $2^k \\cdot k$ literal law — to 7.5’s Johnson boundary decode; the lockout thread (amber) runs from 6.4’s unused-state duty through 7.2’s BCD self-correction to 7.5’s orbit censuses. Dashed borders mark the origins in earlier chapters and the continuation beyond the unit.', svg: dld7RLadderSvg() },
  { kind: 'callout', tone: 'insight', title: 'One loom, three threads', text: 'Every machine this unit built is woven on the same loom: flip-flops hold the state, gates choose the next state, and a decoder aims a signal at exactly one place. The three bloodlines are the three standing questions you can now put to any such machine. *Where does it store?* — the register thread. *How does it select?* — the decode thread. *What happens if it wakes up wrong?* — the lockout thread. Ask all three of a design before an examiner does: a GATE counters-and-memory question is almost always one of these threads wearing a number — a settling time from the timing trade, a chip count from the literal law, an orbit census from the unused states’ conscience.' },
  { kind: 'table', caption: 'The three bloodlines and their pinned witnesses', head: ['Thread', 'Born in', 'Banked in the unit', 'Pinned witness', 'Leads to'], rows: [
    ['**Register**', '1.6 — the storage register', '7.1 the load/shift family; 7.3 the memory cell', 'the witness word 1011 walks in four pulses: $0000 \\to 1000 \\to 1100 \\to 0110 \\to 1011$', 'COA — the register file'],
    ['**Decode**', '5.3 — the decoder', '7.3 memory decode; 7.5 the Johnson boundary table', 'the literal law $2^k \\cdot k$: 8, 24 and 64 literals', 'ch.9 — the look-up table'],
    ['**Lockout**', '6.4 — the unused-state duty', '7.2 the BCD audit; 7.5 the orbit censuses', 're-entry within two pulses; two 8-state orbits; the stuck pair 010 ↔ 101', 'ch.8 — every race, named'],
  ] },
  { kind: 'para', text: 'A fourth thread runs through all three, quieter because it is made of notation rather than gates. Register-transfer language, the subject of 7.4, is the *lingua franca* the machine-threads speak when a design must be written down: the four-shift distinction on the witness word (shl gives 0110, shr 0101, cil 0111, cir 1101), the two-line doubling program $T_0: R_2 \\leftarrow R_1$, then $T_1: R_1 \\leftarrow R_1 + R_1$, and the truncation witness 10100 → 0100, where the lost MSB surfaces as the overflow flag. The bloodlines are the hardware; RTL is the sentence you write about the hardware — and ch.9 will compile those very sentences into HDL.' },
  { kind: 'example', title: 'Worked recap — one witness word, all three threads', steps: [
    'Take the register thread first. Feed the serial input $SI = 1,1,0,1$ — the witness word 1011, least-significant bit first — into a 4-bit shift register holding 0000. Four pulses walk $0000 \\to 1000 \\to 1100 \\to 0110 \\to 1011$: one wire, one bit per pulse, the serial price paid in full.',
    "Now take the parallel door on the same thread. Hold the register at 0110 with $Load = 1$ and the input 1011 present: the per-bit mux law $d = L \\cdot I + L' \\cdot Q$ loads 1011 in a single pulse. Same word, four wires, one pulse — the trade the unit kept making.",
    'So much for storing; now aim the word, the decode thread. A 2-bit address before a 2-to-4 decoder costs $2^2 \\cdot 2 = 8$ gate-input literals; scale the memory to 16 words ($k = 4$) and the door alone costs $2^4 \\cdot 4 = 64$ literals — the price 7.3 pinned and 7.5 paid again at the Johnson boundary.',
    'Now let the stored word rotate, the lockout thread. Circulate-right on 1011 gives $1011 \\to 1101 \\to 1110 \\to 0111 \\to 1011$ — a closed 4-state tour, and no accident: the witness word has weight 3, rotation preserves weight, so 1011 lives inside the single-0 orbit of the census (orbit sizes 1, 1, 2, 4, 4, 4).',
    'Check the consequence a ring counter would feel: power up a 4-bit ring holding 1011 and it tours that weight-3 orbit forever — it can never reach the ring 1000 → 0100 → 0010 → 0001, whose states have weight 1. That is the lockout defect with a proof attached, and the reason 7.5 audits orbits and forces resets.',
    'Hence one witness word exercises all three bloodlines: the register thread stores it (four serial pulses or one parallel load), the decode thread aims it (8 literals at $k = 2$, 64 at $k = 4$), and the lockout thread asks where it wanders if it starts lost (the weight-3 orbit, forever).',
  ], answer: '1011: stored in four serial pulses or one parallel load, addressed through an 8-literal 2-to-4 decoder (64 literals at 16 words), and — rotated — locked into the weight-3 orbit for good.' },
  { kind: 'heading', text: 'The honest trades recap' },
  { kind: 'para', text: 'Every machine in this unit was bought, not found, and the currency never changed: gates, delay, wires, time, flip-flops, literals. An honest review ends by re-pricing the five purchases, each as one sentence with its pinned numbers attached — because the arbitration, not the parts list, is what transfers to the exam hall and to every circuit you will design afterwards. Here is the ledger, trade by trade.' },
  { kind: 'para', text: '**Ripple versus synchronous: gates versus delay.** The ripple counter is the cheaper machine — no carry logic at all, each flip-flop clocked by its neighbour’s fall. The four-fall witness shows the mechanism: 0111 → 1000 complements all four flip-flops, A1 by the pulse itself and A2, A3, A4 each by its neighbour’s 1-to-0 fall. The price is the wait. In the worst case the carries must walk the whole chain before the register settles: $4 \\times 50 = 200$ ns. The synchronous counter buys its speed with a little carry logic — one AND gate per stage, so every flip-flop decides in one flip-flop delay plus one gate delay, $50 + 20 = 70$ ns, all stages simultaneously. Two hundred against seventy: the same count, almost three times the wait, rescued by a handful of gates. Which one is *better* is not a question with an answer; which one is better for this deadline and this gate budget is engineering.' },
  { kind: 'para', text: '**Serial versus parallel: wires versus time.** The parallel path moves a word on one pulse through as many wires as bits; the serial path moves it on one wire through as many pulses as bits. The witness word paid both prices in 7.1: four pulses down the single serial line — $0000 \\to 1000 \\to 1100 \\to 0110 \\to 1011$ — or one pulse across four input lines with $Load = 1$ and the mux law doing the steering. The same trade orders the timing trains of 7.5. The word-time law builds phases $T_0$ through $T_3$ from a 2-bit counter and a 2-to-4 decoder, each phase firing one pulse in four — duty 25% — and ANDing a phase with CP yields the $f/4$ word-time train. Meanwhile the counter’s own bits divide the clock for free: over sixteen pulses $Q_0$ toggles 16 times ($f/2$), $Q_1$ 8 times ($f/4$), $Q_2$ 4 times ($f/8$) and $Q_3$ 2 times ($f/16$) — the frequency-division census, which is the serial-parallel trade heard as music.' },
  { kind: 'para', text: '**Ring versus Johnson versus counter-plus-decoder: flip-flops versus decode literals.** The ring counter spends four flip-flops to buy four timing phases and needs no decoder at all — the single circulating 1 *is* the signal, walking 1000 → 0100 → 0010 → 0001 → 1000. The Johnson counter spends the same four flip-flops and buys $2n = 8$ states, paying two decode literals per boundary state to recover clean phase outputs — and four literals for each of the two uniform states, whose honesty the ledger prices. The counter-plus-decoder route spends two flip-flops and a 2-to-4 decoder (eight literals) for four phases, with the duty-25% word-time law riding on top. Flip-flops, literals, or a blend of both: three honest routes to timing signals, all pinned, all priced. The exam question is never *which is correct* — all three are — it is *which price the designer accepted*.' },
  { kind: 'para', text: "**Latch versus register: duration versus transition.** The latch is level-hearted. In the 7.3 RAM cell, $S = 1$ holds the door open for exactly as long as the select stays high — write for a microsecond and you have written for a microsecond — and the 8-row census showed read and write sharing that one select line. The register is edge-hearted. Its load is a transition, and what the mux law $d = L \\cdot I + L' \\cdot Q$ samples at the clock edge is what the bank keeps, however the inputs wobble afterwards. Data sheets call the difference level-triggered and edge-triggered; the unit calls it the difference between a cell that obeys a duration and a bank that obeys an instant — two souls that 6.1 named before the unit ever banked them." },
  { kind: 'para', text: '**RAM versus ROM: read-write versus read-only.** The 4×3 RAM flagship wrote 101, 011, 110 and 100 and read them back in a different order — 100, 011, 101, 110 from addresses 11, 01, 00, 10 — because a RAM cell must lose and regain its word on demand; rewritability is the feature, not the flaw. A ROM is the 5.4 idea — logic as memory — wearing the memory unit’s clothes: the address is a minterm, the stored word is a wired-in truth-table row, and the writing happened once, at manufacture. The trade is permanence versus flexibility, and the expansion arithmetic is shared by both: the 16K×8 flagship’s eight 4K×4 chips and its 14 = 12 + 2 address split would wire up identically for a read-only part.' },
  { kind: 'table', caption: 'The five honest trades and their pinned verdicts', head: ['The trade', 'You pay', 'You buy', 'Pinned verdict'], rows: [
    ['Ripple vs synchronous', 'settling time — the carries walk', 'the carry gates you never built', '$4 \\times 50 = 200$ ns against $50 + 20 = 70$ ns'],
    ['Serial vs parallel', 'pulses — time', 'wires', 'the word 1011: four pulses on one wire, or one pulse on four wires'],
    ['Ring vs Johnson vs counter-decoder', 'flip-flops', 'decode literals', '4 flip-flops, no decoder; 4 flip-flops, $2n = 8$ states, two-literal boundary decodes; 2 flip-flops plus a 2-to-4 decoder'],
    ['Latch vs register', 'a duration you must police', 'an instant you can trust', 'the RAM cell obeys $S = 1$ for as long as it lasts; the register obeys the clock edge'],
    ['RAM vs ROM', 'the write path', 'permanence', 'the 4×3 RAM reads its four words back in any order; the ROM is wired once'],
  ] },
  { kind: 'para', text: 'That is the unit’s ledger read back in trade language: five purchases, five honest prices, every number one the engine verified. The bloodlines tell you what the ideas were; the trades tell you what they cost. What remains is to prove that you own it cold — which is exactly what the self-test ladder on the next rung is for.' },
]

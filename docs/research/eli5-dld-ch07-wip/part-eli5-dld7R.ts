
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

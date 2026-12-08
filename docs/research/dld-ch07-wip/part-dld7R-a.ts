import type { Block } from '../../../src/data/library/types'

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
  { kind: 'para', text: "Chapter 7 made one promise and kept it in five seated movements: bank the atoms of chapters 1 through 6 into machines. The flip-flop of 6.1 holds a single bit; seat 7.1 banked those bits into the register family — load it, shift it, do arithmetic through it; seat 7.2 let the bank walk and priced the two ways of walking; seat 7.3 banked the registers by the thousand behind a decoder and called the result the memory unit; seat 7.4 wrote the register-transfer notation that describes every move such machines make; seat 7.5 turned time itself into the signal that orders the moves. This completion review counts what the unit holds, connects it into a single map, and then — in the sections that follow — hands you the bloodlines, the honest trades, a self-test ladder, a spaced-repetition schedule and the doorstep to chapter 8." },
  { kind: 'para', text: "One honesty rule carried all five seats, and it deserves its own paragraph before any recitation: nothing in this unit is a claim — every number is a receipt. Each flagship was pushed through a verification engine, census row by census row and witness by witness, before it was allowed onto the page: the 32-row mux law and the 64-row universal register of 7.1, the 16/16 binary walk and the BCD quartet’s 10/10 transitions of 7.2, the 8-row RAM cell and the 8-chip expansion of 7.3, the four-shift distinction and the truncation witness of 7.4, the two-orbit Johnson census of 7.5. The engine’s final line reads ALL GREEN. The census below recites exactly what was checked, seat by seat, so your revision stands on audited ground rather than an author’s assurance — and so you can re-derive any line yourself, which is the only revision that survives an examination hall." },
  { kind: 'heading', text: 'The unit census — five seats, five engine-verified flagships' },
  { kind: 'para', text: "A census is stricter than a summary: it counts, it names, and it delivers verdicts. The banner below lays the five engine-verified flagships in one row, one column per seat — 7.1’s serial adder, 7.2’s four-fall witness, 7.3’s memory expansion, 7.4’s four shifts of the word 1011, 7.5’s Johnson walk — and each column ends in the engine count that stands behind the verdict. Read the banner once left to right; the paragraphs then walk the five seats in order, and the table at the end recites the whole census in one breath." },
  { kind: 'figure', caption: "The census banner: five columns, one per seat, each carrying its flagship verdict and its engine count — 7.1 the serial adder $0111 + 0011 = 1010$ riding the 32-row and 64-row censuses; 7.2 the four-fall witness $0111 \\to 1000$ under the 200-vs-70 ns law; 7.3 the eight-chip $16K \\times 8$ expansion with the $14 = 12 + 2$ split; 7.4 the four shifts of 1011 with the truncation witness; 7.5 the Johnson walk with its two-orbit census.", svg: dld7RCensusSvg() },
  { kind: 'para', text: "Seat 7.1 — the register family — gave 1.6’s storage-register idea its teeth. A parallel-load register is a bank of D flip-flops with one two-line mux in front of every bit, and the per-bit law is a single line of algebra: $d = L \\cdot I + L' \\cdot Q$ — load the input when $L = 1$, hold the state when $L = 0$. The engine tabled that law as a 32-row census — both states, both values of $L$, both input values, no row skipped. The witnesses are one line each: a register holding 0110 with $L = 1$ and the input 1011 present ends holding 1011; leave 1011 present but drop to $L = 0$ and the register keeps 0110 — the hold path wins. The bank then learns to move: feeding the serial input 1, 1, 0, 1 — the word 1011, LSB first — walks 0000 → 1000 → 1100 → 0110 → 1011 in four pulses. The universal register completes the family on a 64-row census — $s_1s_0$ = 00 holds, 01 shifts right, 10 shifts left, 11 loads, over all sixteen states — with four mode witnesses: 0110 shifts right into 1011, 1011 shifts left into 0110, hold keeps 0110, load stores 1001." },
  { kind: 'para', text: "The seat’s flagship is the serial adder, and it is where three chapters meet: one full adder from 4.2, one carry flip-flop from 6.1, and the shift discipline of 4.3’s shift-and-add. Run $0111 + 0011$ LSB first: the sum bits emerge 0, 1, 0, 1 while the carries march 1, 1, 1, 0, and after four pulses register A holds 1010 — ten, the sum — with the carry flip-flop resting at 0. The overflow witness completes the law: $1011 + 0110 = 10001$, seventeen, is five bits wide, so the 4-bit register ends holding 0001 while the carry flip-flop keeps the fifth bit at 1 — nothing is lost, the register is simply too narrow, and the flip-flop says so. The same rails carry the seat’s transfer laws: a second register B starting at 0000 receives A’s word LSB first and ends holding 1011, while A itself circulates — 1011 → 1101 → 1110 → 0111 → 1011, home after four pulses, no bit lost." },
  { kind: 'para', text: "Seat 7.2 — ripple versus synchronous — is the unit’s economics lesson. The ripple counter chains T flip-flops so that bit $k+1$ clocks on bit $k$’s $1 \\to 0$ fall, and the engine walked the full census: sixteen states, 0000 through 1111, then the wrap 1111 → 0000 home. Its witness is the four-fall: from 0111 to 1000 every flip-flop complements — the first by the pulse itself, the other three each by its neighbour’s fall — and that cascade is the cost. Worst case, the change ripples through all four flip-flops before the count can be trusted: $4 \\times 50 = 200$ ns of settling. The BCD ripple counter shows the same disease as a visible glitch: it counts 0 through 9 honestly, then dwells in the 1010 transient for one clear-delay before the asynchronous clear lands and the counter arrives at 0000 — a state that exists for only nanoseconds, yet one a fast downstream gate can still read and act on." },
  { kind: 'para', text: "The synchronous route gives every flip-flop the same clock and computes the toggles in advance — $T_k$ is the product of all the lower bits, 6.4’s law, engine-verified here on 16 of 16 transitions — so the worst-case route is one flip-flop delay plus one AND gate: $50 + 20 = 70$ ns. The same discipline builds the seat’s BCD flagship, a D-quartet — $D_0 = Q_0'$, $D_1 = Q_3'(Q_1 \\oplus Q_0)$, $D_2 = Q_2 \\oplus (Q_1Q_0)$, $D_3 = Q_3Q_0' + Q_2Q_1Q_0$ — that walks 0000 through 1001 and returns 1001 → 0000 on 10 of 10 transitions. Its audit is the unit’s finest receipt: all six unused codes re-enter the legal cycle within two pulses — 1010 → 1001, 1011 → 0100, 1101 → 0100 and 1111 → 1000 in one step, 1100 and 1110 via 1101 in two — the D-quartet self-corrects. The mode census extends the family ($M = 1$ walks up through 15 and home, $M = 0$ walks down; from 0, three ups reach 3 and two downs return to 1), and the load witness closes it: load 1100, count three times through 1101, 1110, 1111, and the ripple-carry output $RCO = \\mathrm{Count} \\cdot Q_3Q_2Q_1Q_0$ fires exactly at 1111 to announce the wrap." },
  { kind: 'formula', name: 'The ripple-versus-synchronous settling law', latex: 't_{\\mathrm{ripple}} = 4 \\times 50\\ \\mathrm{ns} = 200\\ \\mathrm{ns} \\qquad t_{\\mathrm{sync}} = t_{pd} + t_{AND} = 50 + 20 = 70\\ \\mathrm{ns}', note: "Engine-verified on the four-fall witness $0111 \\to 1000$: the ripple carries cascade through all four flip-flops; the synchronous route pays one flip-flop delay plus one AND gate." },
  { kind: 'para', text: "Seat 7.3 — the memory unit — begins where 5.4’s ‘logic as memory’ left off: a latch you can address. The RAM cell is a few of chapter 2’s gates arranged into an 8-row law: with select $S = 0$ the cell holds its bit and its output gate is closed — the read line carries 0; with $S = 1$ the write path stores $I$ into the latch and the same select opens the output gate to pass $Q$. Read and write share the select; that economy is the cell’s whole character, and the engine pressed all eight rows of it. Four words of three bits make the write/read witness: store 101, 011, 110 and 100 into addresses 00 through 11, then read back in the shuffled order 11, 01, 00, 10 — the engine returns 100, 011, 101, 110. Any order, no loss: that is what random access means, verified rather than asserted." },
  { kind: 'para', text: "Scaling is arithmetic, and the seat pins it. The $2^k$ law: $k$ address bits select $2^k$ words — 1K words need 10 address bits, 4K needs 12, 16K needs 14, 64K needs 16. The decoder literal law prices the selection: a $k$-to-$2^k$ decoder costs $2^k \\cdot k$ gate-input literals — 8 for a 2-to-4, 24 for a 3-to-8, 64 for a 4-to-16. Then the expansion flagship: build a $16K \\times 8$ memory from 4K×4 chips — $(16K/4K) \\times (8/4) = 4 \\times 2 = 8$ chips, 131,072 bits on both ledgers — and split the 14-bit address as 12 chip-internal bits plus 2 row-select bits feeding a 2-to-4 decoder that chooses the bank. The coincident-current law closes the seat: two half-select lines each carry $I/2$, and only the crossed cell sees $I/2 + I/2 = I$. This expansion arithmetic is a repeat mark in the GATE examination’s Digital Logic section, and it is pure bookkeeping once the two splits are second nature." },
  { kind: 'formula', name: 'The memory expansion law', latex: '\\mathrm{chips} = \\frac{16K}{4K} \\times \\frac{8}{4} = 4 \\times 2 = 8 \\qquad 14 = 12 + 2', note: "Both ledgers agree at 131,072 bits; the $2^k$ law reads 1K = 10 address bits, 4K = 12, 16K = 14, 64K = 16, and the decoder literal law prices selection at $2^k \\cdot k$." },
  { kind: 'para', text: "Seat 7.4 — register-transfer — is the naming lesson. The four-shift distinction on the single word 1011 is the seat’s drill: shift left and the MSB dies — shl gives 0110; shift right and the LSB dies — shr gives 0101; circulate left and the MSB wraps to the far end — cil gives 0111; circulate right and the LSB wraps — cir gives 1101. Four operators, four verdicts, one word. The arithmetic census runs alongside: $0110 + 0011 = 1001$, and subtraction by the 2’s-complement route — complement 0011 to 1100, add one for 1101, then $0110 + 1101 = 10011$, drop the carry, read 0011 — six minus three is three, exactly as the machine must. The logic census completes the bench on the same pair of words: AND 0010, OR 0111, XOR 0101." },
  { kind: 'para', text: "Then the seat writes programs. The two-line flagship: $T_0$: R2 ← R1 copies 0101 into R2; $T_1$: R1 ← R1 + R1 doubles R1 to 1010 — and doubling is shl wearing arithmetic’s coat, the bridge between the seat’s two halves. The truncation witness is the honesty lesson: $1010 + 1010 = 10100$, twenty, is five bits wide, so the 4-bit register keeps 0100 and the lost MSB stands as the overflow flag — the register cannot hold 20, and the flag is how it confesses. The bus census sets the stage for every register file ever built: two select bits steer one of four source registers onto the bus — sel 10 puts 1010 on the wires. This notation is not bookkeeping for its own sake: chapter 9 compiles it into HDL, and Computer Organization and Architecture builds the register-transfer machine it describes." },
  { kind: 'para', text: "Seat 7.5 — timing sequences — makes time itself a signal. The ring counter walks its single 1 — 1000 → 0100 → 0010 → 0001 → 1000 — and the circulating 1 is the timing signal, no decoder needed. Its weakness is orbital, and the engine counted it: the sixteen states of the rotate-right map fall into six orbits — one of size 1 at 0000, one of size 1 at 1111, one of size 2 (1010 and 0101), and three of size 4 (the single-1 states, the single-0 states, the adjacent-pair states) — and because rotation preserves weight, a stray 0110 never reaches the ring: lockout by arithmetic. The Johnson switch-tail doubles the harvest: feed the complement of the last bit into the first and four flip-flops give $2n = 8$ states — 0000 → 1000 → 1100 → 1110 → 1111 → 0111 → 0011 → 0001 → 0000. But the Johnson census counts orbits as well: those same sixteen states split into exactly two 8-state orbits, so half of all power-up states would lock out without correction." },
  { kind: 'para', text: "The decode honesty ledger is the seat’s sharpest tool. Each of the six boundary states owns a two-literal decode — $Q_3Q_2'$ for 1000, $Q_2Q_1'$ for 1100, $Q_1Q_0'$ for 1110, $Q_2Q_3'$ for 0111, $Q_1Q_2'$ for 0011, $Q_0Q_1'$ for 0001 — but the two uniform states admit no two-literal product at all: 0000 has no 1 to gate on and 1111 has no 0, so their honest decodes are the four-literal $Q_3'Q_2'Q_1'Q_0'$ and $Q_3Q_2Q_1Q_0$. And a decode must be checked, not admired: $Q_3Q_0'$ fires on three cycle states plus the unused 1010 — it is not a Johnson decode. The 3-bit mod-6 flagship compresses the seat into one machine: 000 → 100 → 110 → 111 → 011 → 001 → 000, six timing states from three flip-flops, with the two excluded states caught in the odd-$n$ trap — 010 ↔ 101, a stuck two-cycle — until the forced reset detects $Q_2Q_1'Q_0$ (101) and clears the bank back into the main cycle at 000. The word-time law and the frequency-division census close the seat: a 2-bit counter with a 2-to-4 decoder issues $T_0$ through $T_3$, each firing one pulse in four — 25% duty — ANDing $T_0$ with CP yields the f/4 word-time train, and over sixteen pulses Q0 toggles 16 times (f/2), Q1 8 (f/4), Q2 4 (f/8), Q3 2 (f/16)." },
  { kind: 'table', caption: 'The unit census, recited: each seat’s flagship beside its engine verdict.', head: ['Seat', 'Flagship', 'Engine verdict'], rows: [
    ["7.1", "the register family: the 32-row mux law $d = L \\cdot I + L' \\cdot Q$; the witness word 1011; the serial adder $0111 + 0011 = 1010$ with carries 1, 1, 1, 0", "mux census 32 rows · universal register 64 rows · shift witness 4 pulses · serial adder green"],
    ['7.2', 'ripple versus synchronous: the four-fall witness $0111 \\to 1000$; the 200-vs-70 ns law; the BCD D-quartet with the two-pulse self-correction', 'binary census 16/16 states · BCD walk 10/10 · six unused codes re-enter within two pulses'],
    ['7.3', 'the memory unit: the 8-row cell census; the 4×3 write/read witness; the 8-chip $16K \\times 8$ expansion with $14 = 12 + 2$', 'cell census 8/8 · read-back any order, no loss · expansion $4 \\times 2 = 8$ chips · 131,072 bits'],
    ['7.4', 'register-transfer: the four-shift distinction on 1011; the doubling program; the truncation witness $10100 \\to 0100$ plus overflow', 'shl, shr, cil, cir 4/4 · arithmetic $0110 + 0011 = 1001$ · bus census green at sel 10'],
    ['7.5', 'the modulo-n timing example: the Johnson 8-state walk; the two-orbit census; the 3-bit mod-6 with the $010 \\leftrightarrow 101$ trap and the forced reset', 'Johnson walk 8/8 · two orbits of 8 · boundary decodes verified · mod-6 correction green'],
    ['7.R', 'this census and the map that follows', 'every ch.7 pin engine-verified — ALL GREEN'],
  ] },
  { kind: 'heading', text: 'The concept map — every edge walked' },
  { kind: 'para', text: "A list of five seats is a table of contents; a concept map is a machine. Redraw the unit as six nodes and five directed edges and the structure shows through: the flip-flop of 6.1 at the source; the register banked from it; the counter, which is a register fed back into itself; the memory unit, which is registers banked by the thousand behind a decoder; the register-transfer language, which names every transfer any of them makes; and the timing sequences, which order the transfers in time. The figure below is that map, and the paragraphs that follow walk it edge by edge. Each edge is a sentence you should eventually be able to say aloud without the book — that is what it means to own a unit." },
  { kind: 'figure', caption: "The unit concept map: the six-node edge-labelled walk from the flip-flop (ch. 6.1) to the timing sequences (7.5). Each arrow carries the added capability — banking + gating, the walking rule, addressing at scale, the naming edge, the ordering edge. Dashed strands mark the heritages — 1.6’s storage register, 6.4’s T law, 5.3’s decoders — and the doorstep beyond: ch. 8 removes the clock, ch. 9 turns RTL into HDL.", svg: dld7RMapSvg() },
  { kind: 'para', text: "The first edge — flip-flop to register — carries banking and gating. A single flip-flop from 6.1 holds one bit and answers one clock; a register is that flip-flop banked, $n$ of them sharing the clock line, with a gate in front of each input to choose the update rule. The house gate is the mux law $d = L \\cdot I + L' \\cdot Q$ — load the bank or hold it — and the shift wiring takes the same edge one step further, letting each bit hand itself to its neighbour so the word 1011 can enter serially over four pulses. This is 1.6’s storage-register idea, which chapter 1 could only name, now built and audited. The capability the arrow carries is scale under discipline: many bits, one rule, one clock." },
  { kind: 'para', text: "The second edge — register to counter — carries the walking rule. Wire the bank’s next state back from its own outputs and it no longer waits for the outside world: it walks. 6.4’s T law is the canonical wiring — $T_k$ the product of all the lower bits — and a counter is exactly a register that walks a sequence, 0000 through 1111 and home, sixteen states the engine visited one by one. The ripple version takes the feedback through the clock pins, the synchronous version computes it ahead of the pulse, and the 200-vs-70 ns verdict prices the two wirings. Add a mode input and it walks up or down; add the load gate and it can enter the walk mid-stride — load 1100, three pulses to 1111, and home." },
  { kind: 'para', text: "The third edge — counter to memory unit — carries addressing at scale. One register banked is a register; a thousand banked is a memory, and nobody hangs a mux on a thousand words — you decode instead. 5.3’s decoder returns here as the memory’s front door: $k$ address bits select one of $2^k$ words, the literal bill is $2^k \\cdot k$, and the cell behind the decoder reads and writes on the same select. The counter feeds the unit twice over — address counters walk the words in sequence, and the register’s load law becomes the memory’s write. What the arrow carries is random access at scale: any word, any order, no loss, exactly as the 4×3 witness verified." },
  { kind: 'para', text: "The fourth edge — memory unit to register-transfer language — carries naming. Once machines are banks of registers moving words, the substance of design moves to the transfers themselves, and RTL is the notation that describes all of them: R2 ← R1 says copy; R1 ← R1 + R1 says double; shl, shr, cil and cir name the four ways a word can move; the control function $T_0, T_1$ names when. The register file of Computer Organization and Architecture is this edge’s destination — a memory small enough to sit inside the processor — and chapter 9 compiles the same notation into hardware description languages. The edge carries description: one line of RTL stands for a whole banked machine, and a program is the lines in order." },
  { kind: 'para', text: "The fifth edge — register-transfer language to timing sequences — carries ordering. Transfers that share registers and buses must not collide, so the unit’s last machine orders them into phases: $T_0$, then $T_1$, then $T_2$ — each phase a signal from a ring counter, a Johnson counter or a counter-plus-decoder, with the f/4 word-time train at 25% duty as the pinned witness. The doubling program is complete only when its lines are phased: $T_0$ copies, $T_1$ doubles. The edge carries sequence — time made a signal — and it is the unit’s last word on the clocked world, because the doorstep beyond removes the clock: chapter 8’s asynchronous circuits inherit every race 6.1 ever named, chapter 9 turns RTL into HDL and gates into look-up tables, and Computer Organization and Architecture builds the register-transfer machine into a processor." },
  { kind: 'callout', tone: 'insight', title: 'One atom, five machines', text: "Every machine in this unit is the 6.1 flip-flop, banked differently. Banked and gated it is a register; banked and fed back it is a counter; banked by the thousand and decoded it is a memory; banked and named it is the register file that RTL describes; banked and phased it is the timing sequence itself. When an examination question names a machine, ask first how its flip-flops are banked — the answer usually is the question." },
  { kind: 'callout', tone: 'exam', title: 'What the GATE exam reuses from this unit', text: "Counter timing — expect to price a worst-case ripple settle like $4 \\times 50 = 200$ ns against the $50 + 20 = 70$ ns synchronous route; memory expansion — the chips arithmetic and the address split, the $16K \\times 8$ flagship with its $14 = 12 + 2$; and shift-register traces — walk a word through four pulses and predict the register — are repeat marks across the papers’ Digital Logic sections. The census above is the arsenal: every number in it is engine-verified, so reciting it is revision with receipts." },
  { kind: 'terms', items: [
    { term: 'Register', def: "a bank of flip-flops sharing one clock and one update rule; the parallel-load law per bit is $d = L \\cdot I + L' \\cdot Q$ — load or hold, chosen by the mux." },
    { term: 'Universal register', def: "the four-mode register: $s_1s_0$ = 00 holds, 01 shifts right, 10 shifts left, 11 loads — a 64-row census over all sixteen states." },
    { term: 'Serial adder', def: "one full adder, one carry flip-flop and two shift registers; $0111 + 0011$ ends with A holding 1010 and the carry flip-flop at 0." },
    { term: 'Ripple counter', def: "T flip-flops chained so bit $k+1$ clocks on bit $k$’s $1 \\to 0$ fall; worst-case settling $4 \\times 50 = 200$ ns, with the BCD 1010 transient as the visible glitch." },
    { term: 'Synchronous counter', def: "every flip-flop on the same clock, $T_k$ the product of the lower bits; the route costs one flip-flop delay plus one AND gate — 70 ns." },
    { term: 'Ripple-carry output', def: "the terminal-count signal $\\mathrm{Count} \\cdot Q_3Q_2Q_1Q_0$ — fires exactly at 1111 so the next pulse can wrap the counter home." },
    { term: 'Memory unit', def: "registers banked by the thousand behind a decoder; $k$ address bits select $2^k$ words, and read and write share the select." },
    { term: 'Address split', def: "the 14-bit address of the $16K \\times 8$ expansion divides as 12 chip-internal bits plus 2 bits on a 2-to-4 decoder that picks the bank of 8 chips." },
    { term: 'Register-transfer', def: "the notation that names any transfer — R2 ← R1 copies, R1 ← R1 + R1 doubles — with a control function ordering the lines." },
    { term: 'Lockout', def: "the failure where a power-up state sits on an orbit the walk never leaves: the rotation census’s six orbits, the Johnson two, the mod-6 stuck pair $010 \\leftrightarrow 101$ — cured by the forced reset." },
    { term: 'Johnson counter', def: "the switch-tail ring: $2n$ states from $n$ flip-flops, boundary states decoded in two literals, uniform states honestly needing four." },
    { term: 'Timing sequence', def: "the ordered phases $T_0, T_1, \\ldots$ from a ring, a Johnson or a counter-plus-decoder; the word-time train runs at f/4 with 25% duty." },
  ] },
]

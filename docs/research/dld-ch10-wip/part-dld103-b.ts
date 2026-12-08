import type { Block } from '../../../src/data/library/types'

// ---------------------------------------------------------------------------
// Seat 10.3 part B (sections 4-5): the seven transfer verbs — the machine's
// complete micro-operation vocabulary — and the doubling flagship program
// (M[0] LDA 6, M[1] SHL, M[2] STA 8, M[3] HLT, M[6] = 0000 1011; 17 pulses
// from reset to halt; the truncation witness 1011 + 1011 = 10110, AC = 0110,
// E = 1) — then the control states: the 3-flip-flop ring T0..T7 (used T0-T4,
// spares T5-T7 herded home), the 3-to-8 opcode decode (24 literals), the five
// instruction paths and the trap for the spares 000, 110, 111. Builders
// defined here per the registry: dld103SevenTransferSvg, dld103ControlStatesSvg.
// ---------------------------------------------------------------------------

// The seven verbs: one row per micro-operation sentence, each with its type,
// a mini datapath sketch (source box, bus arrow, destination box), and the
// chapter craft it banks. The increment row shows the +1 circle between the
// boxes; the footer names the full stop, run ← 0, which is control.
function dld103SevenTransferSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed'
  const fam = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 880 604" role="img" aria-label="The seven transfer verbs, one row each: the sentence, its type, a mini datapath sketch with source box, arrow and destination box, and the chapter craft it banks — plus a footer naming the full stop run arrow 0, which is control, not transfer.">`)
  parts.push(`<defs><marker id="dld103bArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="${accent}"/></marker></defs>`)
  parts.push(`<text x="30" y="24" font-family="${fam}" font-size="13" font-weight="600" fill="${ink}">The seven verbs — the doorstep machine’s complete transfer vocabulary</text>`)
  parts.push(`<text x="30" y="42" font-family="${fam}" font-size="10.5" fill="${muted}">every micro-operation the machine speaks, each a banked chapter craft — plus the full stop, run ← 0, which is control, not transfer</text>`)
  const rows: { s: string; t: string; src: string; dst: string; lab: string; tag: string; note: string }[] = [
    { s: '1 · AR ← PC', t: 'register-to-register — the move', src: 'PC', dst: 'AR', lab: 'the bus', tag: '7.4’s basic transfer', note: 'one source, one destination' },
    { s: '2 · IR ← M[AR]', t: 'the read — memory to register', src: 'M', dst: 'IR', lab: 'read port', tag: '7.3’s read micro-op', note: 'address first, word after' },
    { s: '3 · PC ← PC + 1', t: 'the increment — arithmetic outside the ALU', src: 'PC', dst: 'PC', lab: 'enable + count', tag: '7.2’s counter craft', note: 'the fetch steps itself' },
    { s: '4 · AR ← IR(4:0)', t: 'the extract — the address field peeled off', src: 'IR', dst: 'AR', lab: 'wires only', tag: 'the cheapest verb — free', note: 'IR(7:5) goes to decode' },
    { s: '5 · DR ← M[AR]', t: 'the operand read — the same verb, aimed at data', src: 'M', dst: 'DR', lab: 'read port', tag: 'the read verb reused', note: 'the operand’s journey' },
    { s: '6 · E,AC ← AC + DR', t: 'the arithmetic — 4.2’s adder at machine scale', src: 'AC + DR', dst: 'E,AC', lab: 'the ALU', tag: 'the truncation law', note: 'the lost MSB lands in E' },
    { s: '7 · M[AR] ← AC', t: 'the write — the read’s dual', src: 'AC', dst: 'M', lab: 'write port', tag: '2.2’s duality, wired', note: 'read and write: one swap' },
  ]
  rows.forEach((R, i) => {
    const y0 = 64 + i * 70
    if (i % 2 === 0) {
      parts.push(`<rect x="30" y="${y0}" width="820" height="62" rx="8" fill="${ink}" fill-opacity="0.04"/>`)
    }
    parts.push(`<text x="44" y="${y0 + 26}" font-family="${fam}" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>${R.s}</text>`)
    parts.push(`<text x="44" y="${y0 + 46}" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>${R.t}</text>`)
    parts.push(`<rect x="310" y="${y0 + 16}" width="64" height="30" rx="5" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.2"/>`)
    parts.push(`<text x="342" y="${y0 + 36}" text-anchor="middle" font-family="${fam}" font-size="10.5" font-weight="600" fill="${ink}" ${halo}>${R.src}</text>`)
    parts.push(`<rect x="560" y="${y0 + 16}" width="64" height="30" rx="5" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.2"/>`)
    parts.push(`<text x="592" y="${y0 + 36}" text-anchor="middle" font-family="${fam}" font-size="10.5" font-weight="600" fill="${ink}" ${halo}>${R.dst}</text>`)
    if (R.s.startsWith('3 ·')) {
      parts.push(`<circle cx="466" cy="${y0 + 31}" r="15" fill="${accent2}" fill-opacity="0.12" stroke="${accent2}" stroke-width="1.4"/>`)
      parts.push(`<text x="466" y="${y0 + 35}" text-anchor="middle" font-family="${fam}" font-size="11" font-weight="600" fill="${ink}" ${halo}>+1</text>`)
      parts.push(`<line x1="374" y1="${y0 + 31}" x2="448" y2="${y0 + 31}" stroke="${accent}" stroke-width="1.5" marker-end="url(#dld103bArrow)"/>`)
      parts.push(`<line x1="481" y1="${y0 + 31}" x2="556" y2="${y0 + 31}" stroke="${accent}" stroke-width="1.5" marker-end="url(#dld103bArrow)"/>`)
      parts.push(`<text x="516" y="${y0 + 22}" text-anchor="middle" font-family="${fam}" font-size="9" fill="${muted}" ${halo}>${R.lab}</text>`)
    } else {
      parts.push(`<line x1="374" y1="${y0 + 31}" x2="556" y2="${y0 + 31}" stroke="${accent}" stroke-width="1.5" marker-end="url(#dld103bArrow)"/>`)
      parts.push(`<text x="466" y="${y0 + 22}" text-anchor="middle" font-family="${fam}" font-size="9" fill="${muted}" ${halo}>${R.lab}</text>`)
    }
    parts.push(`<text x="650" y="${y0 + 26}" font-family="${fam}" font-size="10.5" font-weight="600" fill="${accent2}" ${halo}>${R.tag}</text>`)
    parts.push(`<text x="650" y="${y0 + 46}" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>${R.note}</text>`)
  })
  parts.push(`<text x="30" y="568" font-family="${fam}" font-size="10.5" font-weight="600" fill="${ink}" ${halo}>verbs 1-4 are the fetch every instruction shares; the decoded instruction owns verbs 5-7 — and chooses among them.</text>`)
  parts.push(`<text x="30" y="586" font-family="${fam}" font-size="10" fill="${muted}" ${halo}>the full stop is not a transfer: run ← 0 — 6.1’s direct inputs clear the ring, and the doorstep machine sleeps.</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

// The control states: the fetch spine T0 → T1 → T2 with the transfer under
// each circle, the decode fan from T2 into the five instruction boxes (LDA
// and ADD ride T3-T4; STA, SHL and HLT finish at T3; the spares 000, 110,
// 111 take the halt path), the return rail carrying every path back to T0,
// and the three spare states T5, T6, T7 below, herded home by the
// don't-care decode.
function dld103ControlStatesSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', danger = '#dc2626'
  const fam = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 880 572" role="img" aria-label="The control state diagram: the fetch spine T0, T1, T2 with transfers named beneath, the decode fan from T2 into five instruction boxes — LDA and ADD riding T3 and T4, STA, SHL and HLT finishing at T3 — a return rail carrying every path back to T0, and the three spare states T5, T6, T7 herded home by the don't-care decode.">`)
  parts.push(`<defs><marker id="dld103cInk" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="${ink}"/></marker></defs>`)
  parts.push(`<text x="30" y="24" font-family="${fam}" font-size="13" font-weight="600" fill="${ink}">The control states — one heartbeat, five instruction paths, every spare herded home</text>`)
  parts.push(`<text x="30" y="42" font-family="${fam}" font-size="10.5" fill="${muted}">the ring’s 3 flip-flops own 8 states; 5 are used — the longest instruction rides T0-T4 — and T5-T7 return to T0 by the don’t-care decode</text>`)
  // the fetch spine
  const spine: [number, string][] = [[110, 'T0'], [240, 'T1'], [370, 'T2']]
  spine.forEach((s) => {
    parts.push(`<circle cx="${s[0]}" cy="140" r="22" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.8"/>`)
    parts.push(`<text x="${s[0]}" y="145" text-anchor="middle" font-family="${fam}" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>${s[1]}</text>`)
  })
  parts.push(`<line x1="132" y1="140" x2="214" y2="140" stroke="${ink}" stroke-width="1.8" marker-end="url(#dld103cInk)"/>`)
  parts.push(`<line x1="262" y1="140" x2="344" y2="140" stroke="${ink}" stroke-width="1.8" marker-end="url(#dld103cInk)"/>`)
  parts.push(`<text x="110" y="176" text-anchor="middle" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>AR ← PC</text>`)
  parts.push(`<text x="240" y="176" text-anchor="middle" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>IR ← M[AR]</text>`)
  parts.push(`<text x="240" y="190" text-anchor="middle" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>PC ← PC + 1</text>`)
  parts.push(`<text x="370" y="176" text-anchor="middle" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>AR ← IR(4:0)</text>`)
  parts.push(`<text x="370" y="190" text-anchor="middle" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>decode IR(7:5)</text>`)
  // the decode fan from T2
  parts.push(`<path d="M 392 134 Q 470 70 514 70" fill="none" stroke="${ink}" stroke-width="1.5" marker-end="url(#dld103cInk)"/>`)
  parts.push(`<line x1="392" y1="140" x2="514" y2="140" stroke="${ink}" stroke-width="1.5" marker-end="url(#dld103cInk)"/>`)
  parts.push(`<path d="M 392 146 Q 470 210 514 210" fill="none" stroke="${ink}" stroke-width="1.5" marker-end="url(#dld103cInk)"/>`)
  parts.push(`<path d="M 392 146 Q 470 280 514 280" fill="none" stroke="${ink}" stroke-width="1.5" marker-end="url(#dld103cInk)"/>`)
  parts.push(`<path d="M 392 146 Q 470 350 514 350" fill="none" stroke="${ink}" stroke-width="1.5" marker-end="url(#dld103cInk)"/>`)
  parts.push(`<text x="280" y="210" text-anchor="middle" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>the decode branch — 5.3’s 24 literals</text>`)
  // the five instruction boxes
  const boxes: { yc: number; t: string; sub: string; halt?: boolean }[] = [
    { yc: 70, t: 'LDA — opcode 001', sub: 'T3: DR ← M[AR] · T4: AC ← DR' },
    { yc: 140, t: 'ADD — opcode 010', sub: 'T3: DR ← M[AR] · T4: E,AC ← AC + DR' },
    { yc: 210, t: 'STA — opcode 011', sub: 'T3: M[AR] ← AC' },
    { yc: 280, t: 'SHL — opcode 100', sub: 'T3: E,AC ← shl(AC)' },
    { yc: 350, t: 'HLT — opcode 101', sub: 'T3: run ← 0 — halt', halt: true },
  ]
  boxes.forEach((B) => {
    const top = B.yc - 24
    const col = B.halt ? danger : accent
    parts.push(`<rect x="520" y="${top}" width="190" height="48" rx="7" fill="${col}" fill-opacity="${B.halt ? '0.08' : '0.10'}" stroke="${col}" stroke-width="1.5"/>`)
    parts.push(`<text x="534" y="${B.yc - 4}" font-family="${fam}" font-size="11" font-weight="600" fill="${ink}" ${halo}>${B.t}</text>`)
    parts.push(`<text x="534" y="${B.yc + 14}" font-family="${fam}" font-size="9.5" fill="${ink}" ${halo}>${B.sub}</text>`)
    parts.push(`<line x1="710" y1="${B.yc}" x2="744" y2="${B.yc}" stroke="${ink}" stroke-width="1.5"/>`)
  })
  parts.push(`<text x="534" y="392" font-family="${fam}" font-size="9.5" fill="${danger}" ${halo}>and the spares 000 · 110 · 111 — the same halt path</text>`)
  // the return rail
  parts.push(`<path d="M 748 70 V 440 H 48 V 140 H 84" fill="none" stroke="${ink}" stroke-width="1.5" marker-end="url(#dld103cInk)"/>`)
  parts.push(`<text x="400" y="430" text-anchor="middle" font-family="${fam}" font-size="10" fill="${muted}" ${halo}>every path returns to T0 — the next fetch</text>`)
  // the spare states
  const spares: [number, string][] = [[170, 'T5'], [245, 'T6'], [320, 'T7']]
  spares.forEach((s) => {
    parts.push(`<line x1="${s[0]}" y1="483" x2="${s[0]}" y2="444" stroke="${muted}" stroke-width="1.2"/>`)
    parts.push(`<circle cx="${s[0]}" cy="505" r="20" fill="${muted}" fill-opacity="0.08" stroke="${muted}" stroke-width="1.5"/>`)
    parts.push(`<text x="${s[0]}" y="510" text-anchor="middle" font-family="${fam}" font-size="11" font-weight="600" fill="${muted}" ${halo}>${s[1]}</text>`)
  })
  parts.push(`<text x="368" y="498" font-family="${fam}" font-size="10.5" font-weight="600" fill="${ink}" ${halo}>the spare states T5 · T6 · T7 —</text>`)
  parts.push(`<text x="368" y="514" font-family="${fam}" font-size="10" fill="${muted}" ${halo}>3.4’s don’t-cares, herded home to T0:</text>`)
  parts.push(`<text x="368" y="530" font-family="${fam}" font-size="10" fill="${muted}" ${halo}>6.4’s audit at machine scale</text>`)
  parts.push(`<text x="30" y="556" font-family="${fam}" font-size="10" fill="${muted}">the census: 8 states from 3 flip-flops (2³ = 8 — 7.5’s mod-8) · five paths · LDA and ADD ride T0-T4 · STA, SHL and HLT finish at T3</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks103b: Block[] = [
  // ======================================================================
  // SECTION 4 — the seven verbs: the transfer language
  // ======================================================================
  { kind: 'heading', text: 'Seven verbs: the machine’s transfer language' },
  { kind: 'para', text: 'Strip the doorstep machine down to its doings and ask what is actually left. Not the boxes — the sentences. Every behaviour the machine will ever exhibit is a register transfer: a source, an operation, a destination, spoken on a pulse. 7.4 taught you the arrow; a machine is what happens when the arrow gets a vocabulary. Count the vocabulary honestly and it comes to **seven verbs** — seven micro-operation forms, listed in full in the figure below, from which every instruction the machine knows is composed. Not seventy, not seven hundred: seven. A stored-program computer of any size is the same seven sentences, spoken in longer registers with a bigger decoder choosing among them. That is the first honest census of computer science, and you can check it by hand on a machine small enough to hold.' },
  { kind: 'para', text: 'The first four verbs are the fetch quartet, and you have already walked them. **The move** — AR ← PC — is 7.4’s basic transfer, register to register over the bus: one source, one destination, no arithmetic. **The read** — IR ← M[AR] — is 7.3’s read micro-operation, the memory’s word flowing into a register: address first, word after. **The increment** — PC ← PC + 1 — is the quiet surprise: an adder that is not the ALU. The counter craft of 7.2 is wired into the program counter itself, because counting must happen at fetch speed and cannot queue for the arithmetic unit; an enabled counter with its own toggle logic is the machine’s arithmetic outside the arithmetic. **The extract** — AR ← IR(4:0) — is the cheapest verb in the machine: the address field is already sitting on IR’s wires, and peeling five of them costs nothing but copper. In the fabric census of section six, the extract is the only verb that bills zero logic.' },
  { kind: 'para', text: 'The decoded instruction owns the last three. **The operand read** — DR ← M[AR] — is the read verb reused, aimed at data instead of code: the same port, the same verb, a different meaning, exactly as the von Neumann economy promised. **The arithmetic** — E,AC ← AC + DR — is 4.2’s adder at machine scale: the nibble adder you built in chapter 4, writing its answer back into the accumulator with the carry flip-flop E catching whatever a 4-bit answer cannot hold. **The write** — M[AR] ← AC — is the read’s mirror: swap source and destination and the same port, the same bus, the same control shape serves the other direction. And then the list stops, honestly: the full stop, run ← 0, is not a transfer at all — it is 6.1’s direct inputs clearing the heartbeat, control in its purest form, and it gets no number.' },
  { kind: 'figure', caption: 'The seven verbs, one row each: the transfer sentence, its type, a mini datapath sketch — source box, bus arrow, destination box; the increment row shows the +1 circle between its boxes — and the chapter craft each verb banks. Verbs 1-4 are the fetch every instruction shares; the decoded instruction chooses among verbs 5-7.', svg: dld103SevenTransferSvg() },
  { kind: 'terms', items: [
    { term: 'Transfer verb', def: 'one of the seven micro-operation forms of the doorstep machine — move, read, increment, extract, operand read, arithmetic, write — from which every instruction is composed.' },
    { term: 'Opcode', def: 'the 3-bit verb field of the instruction word, held in the register IR’s high positions: eight codes, five verbs, and three spares routed to the halt trap.' },
    { term: 'Operand', def: 'the word a verb acts on, named by the 5-bit address field of the instruction — fetched through the address register and the data register before it reaches the accumulator.' },
    { term: 'Program', def: 'a list of instruction words in consecutive memory addresses, walked by the program counter — data that the machine reads as its own instructions, the stored-program property.' },
  ] },
  { kind: 'para', text: 'Seven verbs need a flagship program, and the book has been rehearsing one since chapter 7: the doubling program. 7.4 banked it as a two-line register-transfer exercise — load a word, add it to itself, watch a 4-bit register fail to hold the double. The doorstep machine runs the same idea as stored code, four instruction words at addresses 0 through 3: **LDA 6** loads the witness word from M[6]; **SHL** doubles it in place — the doubling-is-shl law banked in 7.4; **STA 8** stores the answer at M[8]; **HLT** stops the heartbeat. The data word at M[6] is $0000\\;1011$ — the witness word 1011, the same four bits that crossed 7.1’s shift register LSB-first and rode every transfer census since. A program, at machine scale, is just this: eight words of code beside eight words of data, in one store, distinguished only by which pointer names them.' },
  { kind: 'table', caption: 'The doubling program as stored — four instruction words at addresses 0-3, the witness word at 6, the destination at 8. The opcode field names the verb; the address field names the operand; the two single-operand verbs ignore their field, and the honest listing says so.', head: ['Address', 'Word', 'Opcode · address', 'The meaning'], rows: [
    ['00000 (0)', '001 00110', 'LDA · 00110', 'AC ← M[6] — load the witness word 1011'],
    ['00001 (1)', '100 00000', 'SHL · —', 'E,AC ← shl(AC) — double it; the field is ignored'],
    ['00010 (2)', '011 01000', 'STA · 01000', 'M[8] ← AC — store the answer'],
    ['00011 (3)', '101 00000', 'HLT · —', 'run ← 0 — stop the heartbeat'],
    ['00110 (6)', '0000 1011', 'data', 'the witness word, 1011 — the operand'],
    ['01000 (8)', '0000 0000', 'data', 'the destination, ends 0000 0110'],
  ] },
  { kind: 'example', title: 'Illustration 2. Run the doubling program end to end', steps: [
    'Take the reset state: PC = 00000, the program stored as the table lists it, M[8] clear, the ring in T0 and the run flag set — the machine will speak seventeen pulses before it sleeps.',
    'So, the LDA: five pulses, T0 through T4. The fetch fills IR with $001\\;00110$ and steps PC to 00001; T3 reads $0000\\;1011$ from word 6 into DR; T4 lands the low nibble: AC = 1011.',
    'Now, the SHL: four pulses. The fetch fills IR with $100\\;00000$, steps PC to 00010, decodes 100; at T3 the verb speaks — E,AC ← shl(AC): 1011 becomes 0110, and the lost MSB lands in the flag: E = 1.',
    'Then, the STA: four pulses. The fetch steps PC to 00011 and decodes 011; the address field 01000 has already been peeled into AR at T2, and at T3 the write verb speaks: M[8] ← AC, so word 8 now holds $0000\\;0110$.',
    'Check the HLT: four pulses. The fetch steps PC to 00100, decodes 101, and at T3 the full stop falls — run ← 0 — the ring clears and the machine halts with its ledger settled.',
    'Hence the census: 5 + 4 + 4 + 4 = 17 pulses from reset to halt, and the final ledger reads PC = 00100, AC = 0110, E = 1, M[8] = $0000\\;0110$.',
    'Verify the arithmetic the honest way: 1011 is eleven, doubled is twenty-two, $10110$ — and the 4-bit register keeps $0110$ with the fifth bit standing in E. The program has executed the banked truncation witness: the register cannot hold the double, and the flag says so.',
  ], answer: 'Seventeen pulses: LDA 5 (AC = 1011), SHL 4 (AC = 0110, E = 1), STA 4 (M[8] = 0000 0110), HLT 4 (run ← 0). The program doubles the witness word and stores the truncated answer with its lost bit flagged.' },
  { kind: 'para', text: 'The truncation moment deserves its own paragraph, because it is the first time in this book that a *program* — not a circuit — has produced an overflow. When SHL executes, the arithmetic is one shift long: $1011 \\to 0110$ with the departing MSB caught by E. The same law priced the banked witness of 7.4, where doubling 1010 gave $10100$, register 0100, the lost bit flagged — and one step from that pin sits our case: $1011 + 1011 = 10110$, so AC = 0110 and E = 1. Two readings, one event. Read as arithmetic, E is the carry out of the adder — 4.2’s carry, one bit wide. Read as information, E is the machine’s honesty: a 4-bit register cannot hold twenty-two, and rather than lie silently it sets a flag and keeps the low nibble. Every overflow check in every language you will ever use descends from this flip-flop.' },
  { kind: 'formula', name: 'The truncation law', latex: '1011 + 1011 = 10110 \\;\\Rightarrow\\; AC = 0110,\\; E = 1', note: 'The 4-bit register keeps the low nibble and the lost MSB lands in the carry flag — the fifth bit of the answer lives in E. One step from the banked witness 1010 + 1010 = 10100 with register 0100: doubling is shl, and the loss is the same loss, one shift long.' },
  { kind: 'derivation', title: 'The doubling program, priced in pulses', statement: 'How much machine time does a four-instruction program cost? Count it the way the ring does, pulse by pulse.', steps: [
    { label: 'Price the shared fetch', formula: '3\\ \\text{pulses per instruction}', explanation: 'every instruction pays the T0-T2 toll before its verb begins: point the memory, read the word, step the counter. Four instructions, twelve pulses — pointing and reading, over and over.' },
    { label: 'Price the verbs', formula: 'LDA: 2,\\; SHL: 1,\\; STA: 1,\\; HLT: 1', explanation: 'the LDA rides T3 and T4 — read the operand, land it in AC — while SHL, STA and HLT each finish at their single T3. The verb bill is five pulses in all.' },
    { label: 'Total the run', formula: '12 + 5 = 17\\ \\text{pulses}', explanation: 'seventeen pulses from reset to halt: the whole program’s cost in machine time, and the fetch toll is twelve of them — the honest price of stored code.' },
    { label: 'Check against the ring', formula: 'T0..T4 \\Rightarrow 5,\\;\\; T0..T3 \\Rightarrow 4', explanation: 'the longest path any instruction walks is five states, and the ring owns eight: three states spare, which the next section must audit rather than ignore.' },
  ], result: 'A four-instruction program costs seventeen pulses — twelve of pointing and reading, five of actual verbs. Stored code pays a fetch toll on every word, and the toll is the machine’s heartbeat made visible.' },
  { kind: 'callout', tone: 'insight', title: 'Read and write are duals', text: 'Look at verbs 2 and 7 in the panel and swap the box labels, the way 2.2’s duality craft swaps $+$ with $\\cdot$ and 0 with 1: the read IR ← M[AR] becomes the write M[AR] ← AC, source for destination, one swap, both lawful. One set of bus wires serves both because wires have no direction — the control decides who speaks and who listens. The theorem factory of chapter 2 built twin theorems for free; the port factory of chapter 7 builds twin transfers on the same terms, and the doorstep machine cashes the duality as a real saving: one bus, one port, two verbs.' },
  { kind: 'para', text: 'Hold the section’s ledger before moving on, because it is the lesson’s first complete census. Seven verbs, four of them the shared fetch; four instruction words and two data words in one 32-word store; seventeen pulses; one truncation flagged. Everything the machine did was one of those sentences, spoken once, on a pulse, in order. Which leaves the question the section has carefully not answered: who speaks them? Something chose LDA’s path over ADD’s at T2; something timed AC ← DR for T4 and not T3; something cleared the run flag and stopped everything. That something is the control, and it is a state machine you already know how to design.' },

  // ======================================================================
  // SECTION 5 — the control states
  // ======================================================================
  { kind: 'heading', text: 'The control states: the machine’s heartbeat' },
  { kind: 'para', text: 'The control unit is 6.2’s state machine, and it is small enough to design completely. Its state register is the timing ring: three flip-flops, making a mod-8 counter in 7.5’s own style — eight states, T0 through T7, each high exactly one pulse in eight, duty 1/8. The ring walks T0, T1, T2 in the same order for every instruction: that is the fetch spine, and the transfers beneath it in the figure below are the same four moves you walked in section three. At T2 the spine branches. The opcode field IR(7:5) has been sitting in the instruction register since T1; a 5.3 3-to-8 decoder — $2^3 \\cdot 3 = 24$ gate-input literals — reads it and steers the ring’s next state onto one of five paths. LDA and ADD walk on through T4; STA, SHL and HLT finish at T3; and every path returns home to T0, where the next fetch begins.' },
  { kind: 'para', text: 'The design discipline is exactly 6.4’s counter procedure, one scale up. Fix the sequence: the fetch spine plus five paths, seventeen states of walk for the flagship program. Count the flip-flops: $\\lceil \\log_2 8 \\rceil = 3$, and the ring is a mod-8 counter. Build the next-state function: the ring’s flip-flops take their excitation from two inputs only — the present state and the decoder’s path choice — so the excitation maps of chapter 6 shrink to a handful of product terms, with the don’t-cares of 3.4 doing their usual quiet work. And settle the fate of every unused state: no instruction path passes T4, so T5, T6 and T7 never occur on purpose — and their fate, like the fate of every spare in this book from 3.4 onward, must be chosen, not ignored.' },
  { kind: 'figure', caption: 'The control states: the fetch spine T0 → T1 → T2 with each state’s transfers named beneath it, the decode branch from T2 — 5.3’s 3-to-8 decoder on IR(7:5), 24 gate-input literals — fanning into the five instruction paths: LDA and ADD ride T3 and T4, STA, SHL and HLT finish at T3. The return rail carries every path back to T0, and below it the three spare states T5, T6 and T7 herd home by the don’t-care decode.', svg: dld103ControlStatesSvg() },
  { kind: 'para', text: 'Read the diagram as a timing chart and the paths’ lengths fall out as a census. Every instruction enters at T0 and leaves the spine at T2. The two-verb instructions — LDA with its read-then-land pair, ADD with its read-then-add pair — need both T3 and T4, five pulses in all. The three one-verb instructions — STA’s write, SHL’s shift, HLT’s full stop — finish at T3, four pulses each. The spares need a decision, and the figure prints it: the three unused opcodes 000, 110 and 111 decode to the halt path — a stray word fetched as an instruction stops the machine rather than running a nonsense verb — while the three unused timing states T5, T6 and T7 are herded home to T0 by the don’t-care decode. Two different kinds of spare, two different cures, one discipline: audit every code the registers can hold.' },
  { kind: 'table', caption: 'The path census — pulse counts per instruction, the state span each walks, and the verb’s own moves. The fetch toll of three pulses is paid identically in every row; only the verb differs.', head: ['Path', 'States', 'Pulses', 'The verb’s own moves'], rows: [
    ['LDA — opcode 001', 'T0-T4', '5', 'DR ← M[AR], then AC ← DR'],
    ['ADD — opcode 010', 'T0-T4', '5', 'DR ← M[AR], then E,AC ← AC + DR'],
    ['STA — opcode 011', 'T0-T3', '4', 'M[AR] ← AC'],
    ['SHL — opcode 100', 'T0-T3', '4', 'E,AC ← shl(AC)'],
    ['HLT — opcode 101', 'T0-T3', '4', 'run ← 0 — then the machine sleeps'],
    ['the spares 000 · 110 · 111', 'T0-T3', '4', 'the trap: decoded to the halt path'],
  ] },
  { kind: 'example', title: 'Illustration 3. Audit the spares at machine scale', steps: [
    'Take the two leftover ledgers the anatomy left open: the opcode field holds $2^3 = 8$ codes and five verbs — three spares; the ring holds $2^3 = 8$ states and no path passes T4 — three more spares. The 6.4 law says both ledgers must close.',
    'So, close the opcode ledger first: the spares are 000, 110 and 111. The choice is ours, and the machine chooses the trap — all three decode to the halt path, so a glitch that fetches a stray word as an instruction stops the machine instead of executing a verb that was never designed.',
    'Now, close the state ledger: T5, T6 and T7 never occur on purpose, so they enter the excitation maps as 3.4’s don’t-cares — free simplification — and the don’t-care decode sets next(T5) = next(T6) = next(T7) = T0. Herded home in one pulse.',
    'Check the echo across the chapter: 10.2’s binary mod-6 spare pair 110/111 healed home in two steps for free, while the Johnson cousin’s pair $010 \\leftrightarrow 101$ stuck and needed a forced reset. Our two herds are the same discipline one scale up — choose the spares’ fate before the glitch chooses it for you.',
    'Hence the closed machine: all eight opcodes decided — five verbs and one trap — and all eight states decided — five used and three herded. Nothing the registers can hold is left to chance, which is the only state in which a machine deserves to be trusted.',
  ], answer: 'Opcodes 000, 110 and 111 → the halt trap; states T5, T6 and T7 → T0 by the don’t-care decode. Every code and every state has a designed fate: five verbs, one trap, three herds — the 6.4 audit at machine scale.' },
  { kind: 'para', text: 'The comparison with 10.2’s counters is worth one more look, because it is the book’s last word on spare states — and its most honest. For the binary mod-6, the spare pair healed itself for free: the code chose the equations and the equations chose kindness. For the Johnson mod-6, the same flip-flop count in a different code trapped a pair forever, and a guard gate had to be bought. Here, designing at machine scale, we did not wait to find out which kind of spares we had: we *assigned* their behaviour at design time, trap for the codes, herd for the states. That is 6.3’s lesson worn as policy — the code you choose for your states chooses your traps — and it is the difference between a circuit that happens to work and a machine that can be trusted.' },
  { kind: 'callout', tone: 'warn', title: 'The spares you must audit', text: 'The doorstep machine has two leftover ledgers — three opcode codes and three ring states — and both are landmines if skipped. An unaudited spare opcode means a glitch can fetch a stray data word as an instruction and the machine will happily decode it into a verb: doubling program or not, M[6] = 0000 1011 would decode as opcode 000 — spare — and run whatever the wiring happened to implement. An unaudited spare state means a power-up glitch can park the ring in T6 and the machine freezes or loops. The audit is cheap here — one decoder row and three don’t-cares — and the discipline is absolute: every code a register can hold gets a designed behaviour, in a counter, a Johnson ring or a control unit alike.' },
  { kind: 'para', text: 'The control states close the design of the machine on paper. Every box of figure 1 is now accounted for: the registers hold, the verbs move, the heartbeat sequences, the spares are settled, and one program has been walked from reset to halt with every pulse counted — seventeen of them, five for the load, four each for the shift, the store and the stop. What remains is the last costume change. The machine on this page is boxes and arrows on paper; the same machine exists a second time as cells on the fabric of 9.2’s ladder — flip-flop cells, look-up tables and one carry chain — and the census you can tally by hand is the same census the synthesis flow reports in silicon. That panel, and the close of the whole book, are the last section’s work.' },
]

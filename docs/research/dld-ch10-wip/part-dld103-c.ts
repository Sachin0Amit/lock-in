import type { Block } from '../../../src/data/library/types'

// ---------------------------------------------------------------------------
// Seat 10.3 part C (sections 6-7 + quiz + exercises): the fabric panel — the
// doorstep machine priced in the cells of 9.2's ladder (35 flip-flop cells,
// 13 four-input LUTs, one carry chain, the 6.8 ns register-to-register
// budget 1.2 + 2.4 + 2.4 + 0.8) — then the close of the whole book: the
// closing census, the handover to Computer Organization, the last bridge
// sentence. The V-DLD103 quiz is pinned to the key [3, 1, 2, 4, 3]; the
// exercise sets run L1/L2/L3 with every number from the lesson's pinned
// census (32 x 8 memory, 3 + 5 instruction split, 17 pulses, the witness
// words 1011 and 1010, the truncation law AC = 0110 or 0100 with E = 1,
// 256 = 32 x 8 distributed-ROM bits = 16 LUTs, 13 + 16 = 29 LUTs).
// Builder defined here per the registry: dld103FabricPanelSvg.
// ---------------------------------------------------------------------------

// The fabric panel: a strip of 35 flip-flop cells and a strip of 13 LUT
// cells along the top, then three columns — the register column (the eight
// banks and their tally), the logic ledger (the LUT census with the shl's
// honest zero) and the timing witness (the 6.8 ns budget) — with the
// census-echo band beneath.
function dld103FabricPanelSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', success = '#059669'
  const fam = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 880 560" role="img" aria-label="The fabric panel: a strip of 35 flip-flop cells and a strip of 13 LUT cells along the top, then three columns — the register column with the eight banks, the logic ledger with the LUT census, and the timing witness with the 6.8 nanosecond budget — and a census-echo band beneath.">`)
  parts.push(`<text x="30" y="24" font-family="${fam}" font-size="13" font-weight="600" fill="${ink}">The fabric panel — the doorstep machine on 9.2’s top rung</text>`)
  parts.push(`<text x="30" y="42" font-family="${fam}" font-size="10.5" fill="${muted}">the census the synthesis flow would report: 35 flip-flop cells, 13 four-input LUTs, one carry chain — the whole machine, priced</text>`)
  for (let i = 0; i < 35; i++) {
    parts.push(`<rect x="${60 + i * 13}" y="64" width="11" height="11" rx="2" fill="${success}" fill-opacity="0.16" stroke="${success}" stroke-width="1.2"/>`)
  }
  parts.push(`<text x="60" y="95" font-family="${fam}" font-size="10" fill="${muted}" ${halo}>35 flip-flop cells — PC 5 · AR 5 · DR 8 · IR 8 · AC 4 · E 1 · ring 3 · run 1</text>`)
  for (let i = 0; i < 13; i++) {
    parts.push(`<rect x="${560 + i * 13}" y="64" width="11" height="11" rx="2" fill="${accent}" fill-opacity="0.18" stroke="${accent}" stroke-width="1.2"/>`)
  }
  parts.push(`<text x="560" y="95" font-family="${fam}" font-size="10" fill="${muted}" ${halo}>13 LUTs — all the machine’s combination</text>`)
  // the register column
  parts.push(`<rect x="60" y="126" width="230" height="252" rx="8" fill="none" stroke="${muted}" stroke-width="1.2"/>`)
  parts.push(`<text x="74" y="150" font-family="${fam}" font-size="12" font-weight="600" fill="${ink}" ${halo}>the register column</text>`)
  const banks: string[] = ['PC — 5 cells', 'AR — 5 cells', 'DR — 8 cells', 'IR — 8 cells', 'AC — 4 cells', 'E — 1 cell', 'timing ring — 3 cells', 'run flag — 1 cell']
  banks.forEach((b, i) => {
    parts.push(`<text x="74" y="${172 + i * 20}" font-family="${fam}" font-size="10" fill="${ink}" ${halo}>${b}</text>`)
  })
  parts.push(`<text x="74" y="340" font-family="${fam}" font-size="11" font-weight="600" fill="${success}" ${halo}>total — 35 flip-flop cells</text>`)
  // the logic ledger
  parts.push(`<rect x="320" y="126" width="260" height="252" rx="8" fill="none" stroke="${muted}" stroke-width="1.2"/>`)
  parts.push(`<text x="334" y="150" font-family="${fam}" font-size="12" font-weight="600" fill="${ink}" ${halo}>the logic ledger — 13 LUTs</text>`)
  const luts: string[] = ['adder (4.2) — 4 LUTs', '+ the dedicated carry chain', 'incrementer (7.2) — 5 LUTs', 'opcode decode (5.3) — 1 LUT', 'next-state logic (6.4) — 3 LUTs', 'shl (7.1) — 0 LUTs: rewiring']
  luts.forEach((l, i) => {
    parts.push(`<text x="334" y="${172 + i * 18}" font-family="${fam}" font-size="10" fill="${ink}" ${halo}>${l}</text>`)
  })
  parts.push(`<text x="334" y="292" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>a 4-input LUT stores 2⁴ = 16 bits —</text>`)
  parts.push(`<text x="334" y="308" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>5.4’s logic-as-memory, per cell</text>`)
  // the timing witness
  parts.push(`<rect x="610" y="126" width="220" height="252" rx="8" fill="none" stroke="${muted}" stroke-width="1.2"/>`)
  parts.push(`<text x="624" y="150" font-family="${fam}" font-size="12" font-weight="600" fill="${ink}" ${halo}>the timing witness</text>`)
  const timing: [string, string][] = [
    ['the register-to-register', '10'],
    ['budget of 9.3:', '10'],
    ['LUT stage — 2.4 ns', '10'],
    ['LUT stage — 2.4 ns', '10'],
    ['the net — 1.2 ns', '10'],
    ['the FF setup — 0.8 ns', '10'],
    ['total — 6.8 ns', '11b'],
    ['the 200-vs-70 law,', '9.5m'],
    ['priced per path', '9.5m'],
  ]
  timing.forEach((t, i) => {
    const y = 172 + i * 18
    const isBold = t[1].endsWith('b')
    const isMut = t[1].endsWith('m')
    parts.push(`<text x="624" y="${isBold ? y + 6 : y}" font-family="${fam}" font-size="${isBold ? '11' : isMut ? '9.5' : '10'}" ${isBold ? 'font-weight="600" ' : ''}fill="${isBold ? accent : isMut ? muted : ink}" ${halo}>${t[0]}</text>`)
  })
  // the census-echo band
  parts.push(`<rect x="60" y="412" width="770" height="88" rx="12" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.5"/>`)
  parts.push(`<text x="76" y="438" font-family="${fam}" font-size="11.5" font-weight="600" fill="${ink}" ${halo}>the census echo, one last time</text>`)
  parts.push(`<text x="76" y="458" font-family="${fam}" font-size="10.5" fill="${ink}" ${halo}>a 4-input LUT stores 2⁴ = 16 bits — the map’s 16 cells, the mux’s 8 inputs, the LUT’s 16 bits: one table, three costumes.</text>`)
  parts.push(`<text x="76" y="478" font-family="${fam}" font-size="10.5" fill="${muted}" ${halo}>the tool’s report is the book’s own arithmetic — 3.2’s grouping, 4.2’s adder, 6.1’s cells — placed, routed and timed.</text>`)
  parts.push(`<text x="60" y="532" font-family="${fam}" font-size="10" fill="${muted}">the paper machine and the silicon machine — one census, two costumes: 35 FF · 13 LUTs · 1 carry chain · 32 × 8 memory</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks103c: Block[] = [
  // ======================================================================
  // SECTION 6 — the fabric panel
  // ======================================================================
  { kind: 'heading', text: 'The fabric panel: the machine on silicon' },
  { kind: 'para', text: 'The machine you have built exists twice. On paper it is boxes and arrows — the doorstep machine of figure 1, every craft wearing its chapter number. On silicon it is cells: the flip-flop columns and look-up tables of 9.2’s ladder, its top rung, connected by place-and-route. The synthesis flow of 9.3 is the bridge between the two costumes: hand it the machine as RTL — 9.1’s notation, which is 7.4’s arrow wearing syntax — and it elaborates the registers, maps the combination onto LUTs, places, routes and closes timing. The census it reports is the census you can tally by hand, and doing so is the last proof the book owes you: that the modern arc did not replace the craft, it placed it. So tally it, bank by bank and gate by gate.' },
  { kind: 'para', text: 'The register column first, because state is the machine’s skeleton. Every bank of the paper machine becomes flip-flop cells in a slice column: PC’s five, AR’s five, DR’s eight, IR’s eight, AC’s four, E’s one, the ring’s three, the run flag’s one. The tally is $5 + 5 + 8 + 8 + 4 + 1 + 3 + 1 = 35$ — thirty-five flip-flop cells, every one a 6.1 cell with its clock port on the global heartbeat, banked exactly as 7.1 taught. That number is worth staring at for one honest moment: the entire state of a machine that fetches, decodes, executes and halts — a stored-program computer in miniature — is thirty-five bits. Everything else the machine will ever do is combination aimed at those bits.' },
  { kind: 'figure', caption: 'The fabric panel: the strip of 35 flip-flop cells and the strip of 13 LUT cells along the top, then the register column with its eight banks tallied, the logic ledger with the LUT census — adder 4 plus the dedicated carry chain, incrementer 5, decode 1, next-state 3, and the shl’s honest zero — and the timing witness with the 6.8 ns register-to-register budget. The census-echo band beneath says the one table three costumes line one last time.', svg: dld103FabricPanelSvg() },
  { kind: 'para', text: 'The logic ledger next, and it holds the panel’s one genuine surprise. The adder maps to four LUTs and the dedicated carry chain — 4.2’s architecture surviving the mapping, exactly the report the book quoted when it said the tool answers in its own dialect. The incrementer bills five LUTs, the five-bit toggle logic of 7.2 that lets PC count without queueing for the ALU. The opcode decode bills one LUT, and the ring’s next-state logic three — 6.4’s excitation maps, minimised by 3.2’s grouping law inside the mapping step, landing as three cells. And the shift verb bills **zero**: a fixed shift is pure rewiring — 7.1’s shift register was always flip-flops and copper, and the fabric agrees at no charge. Four plus five plus one plus three is **thirteen LUTs**, one carry chain, and the machine’s entire combinational census is closed.' },
  { kind: 'table', caption: 'The machine in two costumes — every box of the paper machine and the cells that realise it, with the census line each banks. The total reads 35 flip-flop cells, 13 four-input LUTs and one carry chain; the store adds 256 LUT bits if banked as distributed ROM.', head: ['On paper (the doorstep machine)', 'On the fabric', 'The census'], rows: [
    ['the memory, 32 words × 8 bits', 'a block RAM — or 256 LUT bits as distributed ROM', '$32 \\times 8 = 256$ bits'],
    ['six registers, the ring, the run flag', 'flip-flop cells in the slice columns', '35 FF cells'],
    ['the adder and its arithmetic verb', '4 LUTs + the dedicated carry chain', '4 LUTs + 1 chain'],
    ['the counter craft inside PC', 'the incrementer: 5 LUTs', '5 LUTs'],
    ['the decode and the next state', '1 + 3 LUTs', '4 LUTs'],
    ['the shift verb', '0 LUTs — a shift is a rewiring', '0 LUTs'],
  ] },
  { kind: 'example', title: 'Illustration 4. Tally the fabric census by hand', steps: [
    'Take the state first: PC 5, AR 5, DR 8, IR 8, AC 4, E 1, the ring 3, the run flag 1 — so $5 + 5 + 8 + 8 + 4 + 1 + 3 + 1 = 35$ flip-flop cells, the skeleton of the whole machine.',
    'So, the combination: the adder’s four LUTs (one per sum bit, with the carries riding the dedicated chain), the incrementer’s five, the decoder’s one and the next-state logic’s three — $4 + 5 + 1 + 3 = 13$ four-input LUTs.',
    'Now, the zero that proves the census honest: the shl verb bills no LUTs at all, because a fixed shift is a rewiring — the LSB-out line of AC simply routes to E’s input, and 7.1’s shift register was copper and flip-flops all along.',
    'Check the memory costume: 32 words of 8 bits is $32 \\times 8 = 256$ bits — as distributed ROM at 16 stored bits per LUT that is $256/16 = 16$ LUTs more, or one block RAM, the memory unit’s own array, instead.',
    'Hence the report: **35 flip-flop cells, 13 four-input LUTs, one carry chain** — plus the store in whichever costume the design chooses. Every line is a chapter banked: 6.1’s cells, 4.2’s adder, 7.2’s counter, 5.3’s decode, 3.2’s minimisation inside the mapping.',
  ], answer: '35 flip-flop cells; 13 four-input LUTs (adder 4, incrementer 5, decode 1, next-state 3 — the shl bills 0); one carry chain; the store adds 256 LUT bits — 16 LUTs — if banked as distributed ROM.' },
  { kind: 'para', text: 'The third column of the panel prices time, and it is 9.3’s witness wearing this machine’s clothes. The critical path is a register-to-register hop: AC through the adder’s LUT stages, across the routed net, into AC’s flip-flop setup. The budget pattern the flow reports for such a path is the banked witness — a 1.2 ns net, two 2.4 ns LUT stages, a 0.8 ns setup — totalling 6.8 ns. That is the 200-versus-70 law of 7.2 priced per path, with the tool doing the bookkeeping you once did by hand: every register pair in the machine gets this budget checked against the clock, and the design closes only if every path fits. Timing closure is not a modern invention bolted onto old logic; it is the oldest trade in the book — how long the arithmetic takes — measured automatically at last.' },
  { kind: 'formula', name: 'The register-to-register budget', latex: 't_{path} = 1.2 + 2.4 + 2.4 + 0.8 = 6.8\\ \\text{ns}', note: 'The banked witness of 9.3, read as the doorstep machine’s critical hop: two LUT stages through the adder, the routed net between them, and the flip-flop’s setup at the far end. The tool checks this budget on every register pair — the ripple-versus-synchronous trade of 7.2, priced per path.' },
  { kind: 'callout', tone: 'insight', title: 'Two costumes, one machine', text: 'Say the census echo one final time, because it is the book’s deepest habit. A 4-input function: 16 cells on 3.1’s map, an 8-input 3-select reach by 5.2’s mux law, 16 stored bits in a 9.2 LUT — geometry, routing, memory, one table in three costumes. This lesson added the fourth costume: the whole machine is that table twice over — 13 LUTs of combination, 35 cells of state — and the paper machine and the silicon machine agree on every number. When the flow reports the doorstep machine, it is quoting the book’s own arithmetic back, placed and routed.' },
  { kind: 'terms', items: [
    { term: 'Fabric census', def: 'the machine priced in cells of the programmable ladder’s top rung — here 35 flip-flop cells, 13 four-input LUTs and one carry chain, every line a banked chapter craft.' },
    { term: 'Carry chain', def: 'the dedicated fast path between slices that the adder rides — the reason 4.2’s carry architecture survives the LUT mapping intact.' },
    { term: 'Timing closure', def: 'the flow’s per-path check that every register-to-register hop fits the clock budget — the 6.8 ns witness pattern applied to every pair of flip-flops in the machine.' },
    { term: 'Distributed ROM', def: 'memory built from LUT bits — 5.4’s logic-as-memory at cell scale: the 32 × 8 store costs 256 bits, sixteen four-input LUTs.' },
  ] },

  // ======================================================================
  // SECTION 7 — the close
  // ======================================================================
  { kind: 'heading', text: 'The close: the doorstep crossed' },
  { kind: 'para', text: 'Set the whole lesson on one page, the way 10.2 set the five crafts on one page, because this is the last page the book will build. The store: 32 words of 8 bits behind a 5-bit address — the 2-to-the-k law at doorway scale. The instruction: a 3-bit opcode and a 5-bit address, eight codes’ worth of grammar, five verbs deep. The registers: thirty-five flip-flop cells in eight banks. The doings: seven transfer verbs, four of them the fetch every instruction shares. The heartbeat: eight states on three flip-flops, duty one-eighth. The decode: a 3-to-8 of twenty-four gate-input literals. The flagship: seventeen pulses from reset to halt, doubling the witness word 1011 into 0110 with the lost bit standing in E. The fabric: 35 cells, 13 LUTs, one carry chain, 6.8 ns per critical hop. If you can rebuild that table from memory, you own the machine — and the table fits on an index card.' },
  { kind: 'table', caption: 'The closing census — the whole lesson on one page, every number pinned to a law the book has already proved. This is the index card you carry across the doorstep.', head: ['What', 'The census', 'The law behind it'], rows: [
    ['the store', '32 words × 8 bits, 5-bit address', 'the 2-to-the-k law of 7.3'],
    ['the instruction', '3-bit opcode + 5-bit address', 'eight codes’ worth of grammar'],
    ['the registers', '35 flip-flop cells in 8 banks', '6.1’s cell, banked by 7.1'],
    ['the verbs', '7 transfers — 4 shared + 3 decoded', '7.4’s notation as a vocabulary'],
    ['the heartbeat', '8 states on 3 flip-flops, duty 1/8', '7.5’s mod-8 word-time law'],
    ['the decode', '3-to-8: 24 gate-input literals', '5.3’s literal law'],
    ['the flagship run', '17 pulses; 1011 → 0110 with E = 1', 'the truncation law'],
    ['the fabric', '35 FF · 13 LUTs · 1 carry chain', 'the census echo of 9.2'],
  ] },
  { kind: 'para', text: 'And the doorstep itself — what exactly is on the far side? Computer Organization and Architecture takes this machine and grows it in every direction at once, and it is worth naming the directions now, so the next book’s first chapters feel like homecomings rather than arrivals. Five growings carry almost all of it.' },
  { kind: 'list', marker: 'disc', items: [
    '**The instruction set at scale** — five verbs become hundreds: addressing modes, register files, condition codes, interrupts. The grammar you learned here — opcode as verb, address as object — never changes shape.',
    '**The pipeline** — overlapping the fetch of one instruction with the execute of the last: the T0-T4 walk of section three, stretched into a factory line. The hazards it breeds are the races of chapter 8 returned at machine scale.',
    '**The cache** — 7.3’s memory unit wearing a hierarchy: fast words near the processor, slow words behind them. Every level is still an address, a word and a read port.',
    '**Microcode versus hardwired control** — our ring is hardwired logic; the alternative stores the control words themselves in a memory, which is 5.4’s logic-as-memory becoming the controller.',
    '**The memory hierarchy** — registers, cache, memory, storage: one census of latencies, from the 6.8 ns hop to the milliseconds of a disk. The register-to-register budget of section six is simply its fastest rung.',
  ] },
  { kind: 'para', text: 'Now the last bridge sentence, in the currency 10.1 established: what did the whole book add, and what did it leave for the next? It added the machine. The arc can be said in one breath: a wire that can say one of two things (1.1); the laws those wires obey (2.1); the drawings that shrink the laws (3.1); the discipline that turns drawings into circuits (4.1); the blocks that bank the discipline (5.1); the loop that makes circuits remember (6.1); the banks, units and notations that make memory useful (7.1-7.4); the honest audit of the clockless edge (8.1); the languages and fabrics that automate it all (9.1-9.3); and now the assembly — registers, verbs and a heartbeat, computing a stored program on a machine whose every part you can name. What it left is equally honest: *scale*. The next book does not add new physics; it adds organisation — the same thirty-five flip-flops’ worth of ideas, grown a millionfold and arranged for speed.' },
  { kind: 'para', text: 'So the book closes where it opened, with a small thing said carefully. You began with a wire at one of two levels, and the promise that the restraint was the value. You end with a machine of thirty-five cells and thirteen tables that loads a word, doubles it, stores it and stops — every pulse of it countable, every gate of it chaptered, every number of it on this page. Somewhere between those two sentences you learned the habit this book has tried hardest to teach: census everything, audit the spares, price the time, and never mistake assembly for magic. The doorstep machine is a small machine. It is also, if you have followed the count, every machine — wearing the smallest coat it could honestly wear. Cross the doorstep; you are carrying the whole book with you.' },
  { kind: 'callout', tone: 'exam', title: 'The GATE lens: the register-level machine', text: 'Register-level questions are repeat marks, and the doorstep machine is their template. Expect: fetch-cycle traces — name each interval’s transfers and the register ledger, and remember the trap that PC has already stepped; micro-operation censuses — count the verbs and the pulses (our flagship: 17); instruction-word splits — opcode and address fields, and the fate of the spare codes; and timing budgets — the 6.8 ns witness pattern applied to a named path. The method never changes: census the parts, walk the pulses, audit the spares, price the path.' },

  // ======================================================================
  // QUIZ — V-DLD103 pinned key [3, 1, 2, 4, 3]
  // ======================================================================
  { kind: 'heading', text: 'Check yourself' },
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'At the ring’s T1 pulse, what does the doorstep machine do?',
      options: [
        'AR ← PC — the address of the instruction is carried onto the memory’s address port.',
        'AC ← M[AR] — the operand is read straight from memory into the accumulator.',
        'PC ← PC + 1 only — the counter steps while the instruction waits another pulse to be read.',
        'IR ← M[AR] and PC ← PC + 1 — the instruction word is read in while the counter steps to the next.',
        'AR ← IR(4:0) and the decode — the address field is peeled off and the verb chosen.',
      ],
      answer: 3,
      explain: 'Correct — T1 is the fetch’s double move: the read verb fills IR with the word at M[0] = 001 00110 while the 7.2 counter craft steps PC from 00000 to 00001 in the same interval — the machine is aimed at the next instruction before this one executes, which is what makes PC a *program* counter. Option 0 is T0’s move: pointing at the word without reading it — pointing is not speaking. Option 1 is LDA’s execute side, and it is wrong twice over: the operand read lands in DR, not AC, and it happens at T3. Option 2 forgets the read: T1 speaks twice, and the word must be in IR before T2 can peel and decode anything. Option 4 is T2’s move — the extract verb and the decode branch that chooses the instruction’s path.',
    },
    {
      q: 'Which of the seven verbs is the cheapest in the machine — and why?',
      options: [
        'IR ← M[AR] — the read needs no gates, since the memory already holds the word.',
        'AR ← IR(4:0) — the address field is already sitting on IR’s wires; the transfer is a peeling and bills no logic at all.',
        'PC ← PC + 1 — the increment rides the ring’s own pulses, so the counter comes free.',
        'M[AR] ← AC — the write reuses the read port, and a reused port is an unbilled port.',
        'E,AC ← AC + DR — the arithmetic is shared by every instruction, so its cost is amortised away.',
      ],
      answer: 1,
      explain: 'Correct — the extract: the five address bits are a subset of IR’s eight output wires, so peeling them into AR costs copper and nothing else — the fabric panel’s census prices it at zero LUTs, the only verb so priced. Option 0 forgets what stands behind a read: the memory’s own decode obeys the 2-to-the-k law, and the address must travel through AR first — the read is a port with a price. Option 2 has the price backwards: the increment is the one fetch move that owns real logic — five LUTs on the fabric — arithmetic outside the ALU, deliberately built so the counter never queues. Option 3 is right that read and write are duals of one port, but a port is not free; duality saves a second port, not the logic. Option 4 amortises nothing: the adder is four LUTs and the carry chain every single time it is counted, and only two instructions use it at all.',
    },
    {
      q: 'The control ring owns eight states, T0 through T7. Which states do the longest instructions use, and what happens to the rest?',
      options: [
        'All eight — every instruction walks the full ring, one state per pulse, and the spares are a myth.',
        'T0 through T6 — the ring is a mod-7 counter, and T7 serves as the power-up state.',
        'T0 through T4 — LDA and ADD ride five states; T5, T6 and T7 are herded home to T0 by the don’t-care decode.',
        'T0 through T3 only — every instruction finishes by T3, and T4-T7 are unused.',
        'T0 through T4 plus T7 — the halt state parks the ring after HLT executes.',
      ],
      answer: 2,
      explain: 'Correct — the census: LDA and ADD are the two-verb instructions, read at T3 then land-or-add at T4, so the longest path is five states T0-T4, five pulses; STA, SHL and HLT finish at their single T3. The three leftovers T5-T7 enter the excitation maps as 3.4’s don’t-cares, and the decode herds every one of them home to T0 — 6.4’s audit run at machine scale. Option 0 denies the audit: no instruction path passes T4, which is exactly why the audit exists. Option 1 invents a mod-7 ring — three flip-flops make $2^3 = 8$ states, the mod-8 of 7.5’s word-time law, and power-up is the run flag’s job, not a state’s. Option 3 forgets the two-verb instructions: AC ← DR and E,AC ← AC + DR both live at T4. Option 4 gives halt a parking state the ring never had — halting is the run flag clearing by 6.1’s direct inputs, not a place the ring sits.',
    },
    {
      q: 'The synthesis flow maps the doorstep machine onto the fabric of 9.2. What does the census report?',
      options: [
        '35 LUTs and 13 flip-flops — the registers dominate the logic by almost three to one.',
        '8 flip-flops and 8 LUTs — one cell per register bank and one per verb.',
        '48 flip-flops and 24 LUTs — the decoder literal law prices the control at 24.',
        '13 flip-flops and 35 LUTs — one flip-flop per state and one LUT per literal of the decode.',
        '35 flip-flop cells and 13 four-input LUTs, plus one carry chain — and the shift verb bills zero LUTs, because a fixed shift is a rewiring.',
      ],
      answer: 4,
      explain: 'Correct — the tally: the banks are PC 5, AR 5, DR 8, IR 8, AC 4, E 1, the ring 3 and the run flag 1, for 35 flip-flop cells; the combination is the adder’s 4 LUTs on the dedicated carry chain, the incrementer’s 5, the decode’s 1 and the next-state logic’s 3 — 13 LUTs; and shl bills zero, the rewiring. Option 0 swaps the census’s two columns — 35 is the cell count, 13 the LUT count. Option 1 counts banks, not cells: eight banks hold thirty-five flip-flops between them. Option 2 double-counts on both sides: the literal law’s 24 prices a flat 5.3 gate decode, not the LUT mapping, and no register count in the machine reaches 48. Option 3 inverts the tally and invents a per-literal LUT the fabric does not sell.',
    },
    {
      q: 'The doubling program runs: LDA 6 loads the witness word 1011 into AC, then SHL executes. What do AC and E hold afterwards?',
      options: [
        'AC = 1011, E = 0 — the shift is a rotation, and rotation loses nothing.',
        'AC = 0110, E = 0 — the shift moves the bits but the flag stays clear, since no carry was generated.',
        'AC = 10110, E = 0 — the register grows a fifth bit to hold the doubled word, twenty-two.',
        'AC = 0110, E = 1 — the lost MSB lands in the carry flag: the truncation law at work.',
        'AC = 0100, E = 1 — the doubling of the banked witness 1010, not of our word 1011.',
      ],
      answer: 3,
      explain: 'Correct — 1011 is eleven, doubled is twenty-two, $10110$ in binary; the 4-bit register keeps the low nibble 0110 and the lost MSB stands in E — the truncation law, the same law as the banked witness 1010 + 1010 = 10100 with register 0100, one word over. Option 0 confuses the verbs: rotation is 7.4’s circulate — cil 1011 → 0111 wraps the bit around — while shl hands it to the flag. Option 1 loses the flag: the departing MSB is exactly what E exists to catch, and no other mechanism reports the loss. Option 2 forgets the width: AC is four flip-flops, four cells, four bits; the fifth bit of the answer lives in E and nowhere else. Option 4 quotes the banked cousin’s numbers — the word 1010 doubling to 0100 — but our program loads the witness word 1011 from M[6], and its doubled nibble is 0110.',
    },
  ] },

  // ======================================================================
  // EXERCISES — L1/L2/L3 with worked chains and solution figures
  // ======================================================================
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      {
        q: 'Walk the fetch of the program’s third instruction — the word at M[2] is 011 01000, the STA 8 — pulse by pulse: name each interval’s transfers and give the register ledger after T2, then say what T3 does.',
        solution: [
          'Take the state after the previous instruction: PC = 00010, the ring in T0, the machine about to fetch word 2 — every fetch begins identically, which is the point of the shared spine.',
          'So, T0 speaks AR ← PC: AR = 00010, the memory’s address port aimed at word 2. T1 speaks twice: IR ← M[AR] loads $011\\;01000$ and PC ← PC + 1 counts to 00011 — the machine is already aimed at the HLT word.',
          'Now, T2 peels and decodes: AR ← IR(4:0) loads 01000 — decimal 8, the destination address — and the 3-to-8 decoder reads IR(7:5) = 011: the STA path.',
          'Check the ledger after T2: PC = 00011, AR = 01000, IR = $011\\;01000$ — the fetch complete, the verb chosen, the address already staged.',
          'Hence T3, the verb’s single pulse: M[AR] ← AC writes the accumulator into word 8, and the ring returns to T0 for the HLT fetch — four pulses for the whole instruction.',
        ],
        answer: 'After T2: PC = 00011, AR = 01000, IR = 011 01000. At T3 the write verb M[AR] ← AC stores AC into word 8; the STA path is T0-T3, four pulses.',
      },
      {
        q: 'Price the seven verbs. Which fetch move owns arithmetic of its own, and what does it bill on the fabric? Which verb bills zero? Which two verbs share one port, and under which chapter’s law?',
        solution: [
          'Take the fetch quartet first: the move (AR ← PC) and the read (IR ← M[AR]) are routing, not arithmetic; the extract (AR ← IR(4:0)) is wiring.',
          'So, the one fetch move with arithmetic is the increment, PC ← PC + 1 — the 7.2 counter craft wired into the program counter so counting never queues for the ALU; the fabric panel bills it 5 LUTs.',
          'Now, the zero: the extract bills no logic at all — the address field is a subset of IR’s output wires, pure copper, 0 LUTs.',
          'Check the shared port: the read (IR ← M[AR], DR ← M[AR]) and the write (M[AR] ← AC) are duals — swap source and destination, the way 2.2’s duality craft swaps $+$ with $\\cdot$, and one port serves both directions.',
          'Hence the prices: one verb at 5 LUTs, one at 0, one port serving two verbs — and the arithmetic verb E,AC ← AC + DR at 4 LUTs plus the carry chain, reserved for the decoded instructions.',
        ],
        answer: 'The increment PC ← PC + 1 — 5 LUTs of counter craft outside the ALU; the extract AR ← IR(4:0) bills 0 LUTs; the read and write share the one memory port as 2.2-duals.',
      },
    ] },
    { level: 'L2', questions: [
      {
        q: 'Swap the data word: let M[6] hold 0000 1010 — the banked cousin witness — with the program unchanged (M[0] LDA 6, M[1] SHL, M[2] STA 8, M[3] HLT). Trace the run and give the final ledger and the pulse count.',
        solution: [
          'Take the program as stored: only word 6 changes — the code is untouched, which is the whole lesson of the stored program: data and code live in one store, and changing the data changes nothing else.',
          'So, the LDA — five pulses T0-T4: the fetch loads $001\\;00110$ and steps PC to 00001; T3 reads $0000\\;1010$ into DR; T4 lands AC = 1010.',
          'Now, the SHL — four pulses: the fetch loads $100\\;00000$, PC steps to 00010, decode 100; at T3, E,AC ← shl(AC): 1010 → 0100 with E = 1 — the banked truncation witness 1010 + 1010 = 10100, register 0100, played as a program.',
          'Check the STA — four pulses: fetch loads $011\\;01000$, PC steps to 00011, AR ← 01000; at T3, M[8] ← AC stores $0000\\;0100$.',
          'Hence the HLT — four pulses: fetch loads $101\\;00000$, PC steps to 00100; at T3, run ← 0. Final ledger: PC = 00100, AC = 0100, E = 1, M[8] = $0000\\;0100$; the run cost 5 + 4 + 4 + 4 = 17 pulses, unchanged.',
        ],
        answer: 'AC = 0100 with E = 1 — the banked truncation witness executed; M[8] = 0000 0100, PC ends 00100, and the run still costs 17 pulses: the program is untouched by its data.',
      },
      {
        q: 'Audit two glitches. First: a power-up irregularity fetches the data word 0000 1100 as an instruction — what does the machine do? Second: the ring itself powers up in state T6 — where does the machine go, and when?',
        solution: [
          'Take the first glitch: the stray word 0000 1100 enters IR, and the decoder reads IR(7:5) = 000 — a spare opcode, one of the three the design audited.',
          'So, its fate is the trap: all three spares — 000, 110 and 111 — decode to the halt path, so at T3 the run flag clears instead of any verb firing: the machine stops rather than execute a nonsense instruction. Glitch contained in one instruction cycle.',
          'Now, the second glitch: the ring in T6, a state no path visits. The don’t-care decode set next(T5) = next(T6) = next(T7) = T0, so on the very next pulse the ring walks home to T0.',
          'Check the recovery: from T0 the machine fetches whatever PC names — the program begins mid-stream if PC was also scrambled, which is why real machines reset PC too, by the same direct-input ritual of 6.1 that HLT uses.',
          'Hence both audits pay off: no code the registers can hold is undecided — the opcode trap stops a stray word, the state herd returns a stray pulse, and neither glitch can make the machine run a verb that was never designed.',
        ],
        answer: 'The stray word decodes to the spare opcode 000 — the trap: halt at T3, no verb runs. The stray state T6 herds home: one pulse to T0, then a normal fetch; both spares were decided at design time.',
      },
    ] },
    { level: 'L3', questions: [
      {
        q: 'Rebuild the fabric census from the anatomy: tally the flip-flop cells bank by bank, then the LUTs function by function, and justify the zero that the shift verb bills.',
        figures: [{ caption: 'The fabric panel: the 35 flip-flop cells and 13 LUT cells in strips, the register column, the logic ledger with the shl’s honest zero, and the 6.8 ns timing witness — the doorstep machine priced as the synthesis flow would report it.', svg: dld103FabricPanelSvg() }],
        solution: [
          'Take the state first, bank by bank: PC 5, AR 5, DR 8, IR 8, AC 4, E 1, the timing ring 3, the run flag 1 — the skeleton is $5 + 5 + 8 + 8 + 4 + 1 + 3 + 1 = 35$ flip-flop cells.',
          'So, the combination, function by function: the adder is 4 LUTs — one per sum bit — with the carries riding the dedicated chain that keeps 4.2’s architecture intact; the incrementer is 5, one per PC bit; the opcode decode is 1; the ring’s next-state logic is 3 — 6.4’s excitation maps minimised inside the mapping.',
          'Now, the zero: the shift verb bills 0 LUTs because a fixed shift is a rewiring — AC’s MSB line routes to E’s input and the rest shift by copper, exactly as 7.1’s shift register was always flip-flops and wires.',
          'Check the total: $4 + 5 + 1 + 3 + 0 = 13$ four-input LUTs, one carry chain, 35 cells — and the store rides apart as a block RAM or as $32 \\times 8 = 256$ distributed bits.',
          'Hence the report the tool would print: 35 FF, 13 LUTs, 1 carry chain — every line a banked chapter: 6.1’s cells, 4.2’s adder, 7.2’s counter, 5.3’s decode, 3.2’s minimisation.',
        ],
        answer: '35 flip-flop cells; 13 four-input LUTs — adder 4 + carry chain, incrementer 5, decode 1, next-state 3 — and the shl bills 0 because a fixed shift is pure rewiring; the store is a block RAM or 256 LUT bits.',
      },
      {
        q: 'The memory’s second costume: bank the 32 × 8 store as distributed ROM built from LUT bits instead of a block RAM. How many bits, how many four-input LUTs, and what does the machine’s whole census become? Say which chapter’s idea the costume is.',
        figures: [{ caption: 'The fabric panel again, for the ledger it starts: 13 LUTs of combination beside 35 flip-flop cells — the distributed-ROM costume adds its LUT bits to the left column’s census.', svg: dld103FabricPanelSvg() }],
        solution: [
          'Take the store’s size: 32 words of 8 bits — $32 \\times 8 = 256$ stored bits, every one of which must live somewhere on the fabric if there is no block RAM.',
          'So, price the costume: a four-input LUT stores $2^4 = 16$ bits — the census echo one last time — so the store costs $256/16 = 16$ LUTs as distributed ROM.',
          'Now, grow the census: the machine’s combination was 13 LUTs; the store adds 16 more, and the whole machine becomes $13 + 16 = 29$ four-input LUTs plus the 35 flip-flop cells.',
          'Check the trade: the block RAM costume keeps the 13-LUT census and hides the store in the memory unit’s own array — 7.3’s architecture; the distributed costume spends fabric to keep the store visible as logic.',
          'Hence the idea the costume wears: 5.4’s logic-as-memory, at cell scale — the ROM that stored a truth table in chapter 5 and the LUT that stored a function in chapter 9 are the same device now storing the program itself.',
        ],
        answer: '256 LUT bits — $32 \\times 8 = 256$ — which is 16 four-input LUTs at 16 stored bits each; the whole census grows to 29 LUTs (13 + 16) beside the 35 flip-flop cells: 5.4’s logic-as-memory, storing the program itself.',
      },
    ] },
  ] },
]

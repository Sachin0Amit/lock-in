
// ==================== seat 103 — part-dld103-a.ts ====================

// ---------------------------------------------------------------------------
// Seat 10.3 part A (sections 1-3): the doorstep framing, the anatomy of the
// doorstep machine (memory 32 x 8, registers PC/AR/DR/IR/AC/E, the ALU, the
// control unit) and the fetch walk of one instruction. Builders defined here
// per the registry: dld103DoorstepMachineSvg, dld103FetchWalkSvg.
// Pinned census of this lesson: 32 words x 8 bits (32 = 2 · 2 · 2 · 2 · 2, 5-bit address),
// 8-bit instruction = 3-bit opcode IR(7:5) + 5-bit address IR(4:0); opcodes
// LDA 001, ADD 010, STA 011, SHL 100, HLT 101, spares 000, 110, 111; the
// ring 3 flip-flops -> T0..T7 (duty 1/8), used T0..T4; flip-flop tally
// 5+5+8+8+4+1+3+1 = 35; flagship program M[0] = 001 00110 (LDA 6),
// M[1] = 100 00000 (SHL), M[2] = 011 01000 (STA 8), M[3] = 101 00000 (HLT),
// M[6] = 0000 1011 (the witness word); run 17 pulses from reset to halt.
// ---------------------------------------------------------------------------

// The doorstep machine: memory 32 x 8 with the program and the data word
// printed, the register row (AR, DR, IR above; PC below), the one internal
// bus, AC + E and the ALU beneath, and the control unit at the bottom with
// the timing ring, the opcode decoder and the run flip-flop. Data stubs are
// solid blue; control lines are dashed amber.
function dld103DoorstepMachineSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed', success = '#059669', warn = '#d97706'
  const fam = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 880 660" role="img" aria-label="The doorstep machine: a memory of 32 words by 8 bits holding the doubling program, registers AR, DR, IR and PC above one internal bus, the accumulator AC with carry flag E and an ALU below the bus, and a control unit at the bottom carrying a 3-flip-flop timing ring, an opcode decoder and a run flip-flop; control lines dashed amber.">`)
  parts.push(`<defs><marker id="dld103aArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="${accent}"/></marker><marker id="dld103aCtrl" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="${warn}"/></marker></defs>`)
  parts.push(`<text x="30" y="24" font-family="${fam}" font-size="13" font-weight="600" fill="${ink}">The doorstep machine — every box is a banked chapter craft</text>`)
  parts.push(`<text x="30" y="42" font-family="${fam}" font-size="10.5" fill="${muted}">a 4-bit data machine with an 8-bit instruction word — 32 words of memory, six working registers, one ALU, one 3-flip-flop heartbeat</text>`)
  parts.push(`<line x1="714" y1="24" x2="742" y2="24" stroke="${accent}" stroke-width="2"/>`)
  parts.push(`<text x="748" y="28" font-family="${fam}" font-size="10" fill="${ink}">data</text>`)
  parts.push(`<line x1="714" y1="44" x2="742" y2="44" stroke="${warn}" stroke-width="1.5" stroke-dasharray="5 4"/>`)
  parts.push(`<text x="748" y="48" font-family="${fam}" font-size="10" fill="${ink}">control</text>`)
  // the memory: 32 x 8, with the program and the witness word printed
  parts.push(`<rect x="54" y="64" width="200" height="176" rx="8" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.5"/>`)
  parts.push(`<text x="66" y="88" font-family="${fam}" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>memory — 32 words × 8 bits</text>`)
  parts.push(`<text x="66" y="104" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>5-bit address in from AR</text>`)
  parts.push(`<text x="66" y="118" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>7.3’s unit at doorway scale</text>`)
  const words: [string, string][] = [
    ['M[0]', '001 00110 · LDA 6'],
    ['M[1]', '100 00000 · SHL'],
    ['M[2]', '011 01000 · STA 8'],
    ['M[3]', '101 00000 · HLT'],
    ['M[6]', '0000 1011 · data'],
  ]
  words.forEach((w, i) => {
    parts.push(`<text x="66" y="${140 + i * 17}" font-family="${fam}" font-size="9.5" fill="${ink}" ${halo}>${w[0]}  ${w[1]}</text>`)
  })
  // the working registers
  const regs: { x: number; y: number; w: number; name: string; l1: string; l2: string }[] = [
    { x: 290, y: 64, w: 110, name: 'AR', l1: 'address register', l2: '5 bits — 7.3’s pointer' },
    { x: 420, y: 64, w: 110, name: 'DR', l1: 'data register', l2: '8 bits — the word' },
    { x: 550, y: 64, w: 170, name: 'IR', l1: 'instruction register — 8 bits', l2: 'opcode(7:5) · address(4:0)' },
    { x: 290, y: 140, w: 110, name: 'PC', l1: 'program counter', l2: '5 bits — 7.2’s craft' },
  ]
  regs.forEach((R) => {
    parts.push(`<rect x="${R.x}" y="${R.y}" width="${R.w}" height="54" rx="6" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.5"/>`)
    parts.push(`<text x="${R.x + 12}" y="${R.y + 22}" font-family="${fam}" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>${R.name}</text>`)
    parts.push(`<text x="${R.x + 12}" y="${R.y + 38}" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>${R.l1}</text>`)
    parts.push(`<text x="${R.x + 12}" y="${R.y + 50}" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>${R.l2}</text>`)
  })
  // the address arrow AR -> memory
  parts.push(`<line x1="290" y1="97" x2="256" y2="97" stroke="${accent}" stroke-width="1.5" marker-end="url(#dld103aArrow)"/>`)
  // the one internal bus and its stubs
  parts.push(`<line x1="90" y1="300" x2="800" y2="300" stroke="${accent}" stroke-width="2"/>`)
  parts.push(`<text x="555" y="292" text-anchor="middle" font-family="${fam}" font-size="10" fill="${muted}" ${halo}>7.4’s internal bus</text>`)
  const stubs: [number, number, number, number][] = [
    [154, 240, 154, 300],
    [475, 118, 475, 300],
    [635, 118, 635, 300],
    [345, 194, 345, 300],
    [365, 300, 365, 344],
    [575, 300, 575, 336],
  ]
  stubs.forEach((s) => parts.push(`<line x1="${s[0]}" y1="${s[1]}" x2="${s[2]}" y2="${s[3]}" stroke="${accent}" stroke-width="1.5"/>`))
  parts.push(`<path d="M 290 118 H 272 V 300" fill="none" stroke="${accent}" stroke-width="1.5"/>`)
  // AC + E and the ALU
  parts.push(`<rect x="290" y="344" width="150" height="66" rx="6" fill="${success}" fill-opacity="0.12" stroke="${success}" stroke-width="1.5"/>`)
  parts.push(`<text x="302" y="366" font-family="${fam}" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>AC + E</text>`)
  parts.push(`<text x="302" y="382" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>accumulator — 4 bits</text>`)
  parts.push(`<text x="302" y="396" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>E: the carry flag (1 bit)</text>`)
  parts.push(`<rect x="470" y="336" width="210" height="76" rx="8" fill="${accent2}" fill-opacity="0.12" stroke="${accent2}" stroke-width="1.5"/>`)
  parts.push(`<text x="482" y="358" font-family="${fam}" font-size="14" font-weight="600" fill="${ink}" ${halo}>ALU</text>`)
  parts.push(`<text x="482" y="376" font-family="${fam}" font-size="10" fill="${ink}" ${halo}>E,AC ← AC + DR — 4.2’s adder</text>`)
  parts.push(`<text x="482" y="392" font-family="${fam}" font-size="10" fill="${ink}" ${halo}>E,AC ← shl(AC) — 7.1’s bank</text>`)
  parts.push(`<text x="482" y="406" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>two verbs, both banked</text>`)
  parts.push(`<line x1="470" y1="371" x2="442" y2="371" stroke="${accent}" stroke-width="1.5" marker-end="url(#dld103aArrow)"/>`)
  parts.push(`<text x="456" y="361" text-anchor="middle" font-family="${fam}" font-size="9" fill="${muted}" ${halo}>result</text>`)
  // the control unit
  parts.push(`<rect x="140" y="452" width="560" height="160" rx="10" fill="${warn}" fill-opacity="0.10" stroke="${warn}" stroke-width="1.5"/>`)
  parts.push(`<text x="158" y="478" font-family="${fam}" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>control unit — 6.2’s state machine sequencing 7.4’s transfers</text>`)
  parts.push(`<rect x="170" y="494" width="150" height="100" rx="6" fill="none" stroke="${muted}" stroke-width="1.2"/>`)
  parts.push(`<text x="182" y="516" font-family="${fam}" font-size="11.5" font-weight="600" fill="${ink}" ${halo}>timing ring</text>`)
  parts.push(`<text x="182" y="534" font-family="${fam}" font-size="9.5" fill="${ink}" ${halo}>3 flip-flops — 7.5’s law</text>`)
  parts.push(`<text x="182" y="548" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>T0..T7 — eight phases</text>`)
  parts.push(`<text x="182" y="562" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>duty 1/8 each</text>`)
  parts.push(`<text x="182" y="576" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>T0..T4 used · T5-T7 spare</text>`)
  parts.push(`<rect x="360" y="494" width="150" height="100" rx="6" fill="none" stroke="${muted}" stroke-width="1.2"/>`)
  parts.push(`<text x="372" y="516" font-family="${fam}" font-size="11.5" font-weight="600" fill="${ink}" ${halo}>opcode decode</text>`)
  parts.push(`<text x="372" y="534" font-family="${fam}" font-size="9.5" fill="${ink}" ${halo}>5.3’s 3-to-8 decoder</text>`)
  parts.push(`<text x="372" y="548" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>2³ · 3 = 24 literals</text>`)
  parts.push(`<text x="372" y="562" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>used: 001 010 011 100 101</text>`)
  parts.push(`<text x="372" y="576" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>spare: 000 110 111 — trap</text>`)
  parts.push(`<rect x="540" y="494" width="140" height="100" rx="6" fill="none" stroke="${muted}" stroke-width="1.2"/>`)
  parts.push(`<text x="552" y="516" font-family="${fam}" font-size="11.5" font-weight="600" fill="${ink}" ${halo}>run flip-flop</text>`)
  parts.push(`<text x="552" y="534" font-family="${fam}" font-size="9.5" fill="${ink}" ${halo}>6.1’s direct inputs</text>`)
  parts.push(`<text x="552" y="548" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>HLT clears it —</text>`)
  parts.push(`<text x="552" y="562" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>the ring stops,</text>`)
  parts.push(`<text x="552" y="576" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>the doorstep sleeps</text>`)
  parts.push(`<line x1="200" y1="452" x2="200" y2="304" stroke="${warn}" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#dld103aCtrl)"/>`)
  parts.push(`<text x="208" y="396" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>load enables —</text>`)
  parts.push(`<text x="208" y="410" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>who listens</text>`)
  parts.push(`<line x1="610" y1="452" x2="610" y2="416" stroke="${warn}" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#dld103aCtrl)"/>`)
  parts.push(`<text x="618" y="438" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>verb select</text>`)
  parts.push(`<text x="30" y="644" font-family="${fam}" font-size="10" fill="${muted}">every register a 7.1 bank of 6.1 cells · the ALU is 4.2’s adder · the controller a 6.2 machine · the memory 7.3’s unit — nothing new, only assembly</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

// The fetch walk: six columns — power-up, then one column per pulse T0..T4 —
// with a row per register and the value it holds after each interval; the
// register that changes in a column is tinted. The word fetched is
// M[0] = 001 00110 (LDA 6); the witness word 1011 waits at M[6].
function dld103FetchWalkSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', grid = '#94a3b8'
  const fam = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const x0 = 150, cw = 112
  const gx = (j: number) => x0 + j * cw
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 880 470" role="img" aria-label="The fetch of one instruction walked pulse by pulse: six columns for power-up and the pulses T0 through T4, with rows for PC, AR, IR, DR and AC showing the value each register holds after each interval; the changing register is highlighted in each column.">`)
  parts.push(`<text x="30" y="24" font-family="${fam}" font-size="13" font-weight="600" fill="${ink}">The fetch of one instruction — LDA 6 walked pulse by pulse</text>`)
  parts.push(`<text x="30" y="42" font-family="${fam}" font-size="10.5" fill="${muted}">the common fetch at T0-T2, the LDA execute at T3-T4; each column is one clock pulse, and the register that changes is highlighted</text>`)
  const cols: { t: string; moves: string[] }[] = [
    { t: 'power-up', moves: ['reset state'] },
    { t: 'T0', moves: ['AR ← PC'] },
    { t: 'T1', moves: ['IR ← M[AR]', 'PC ← PC + 1'] },
    { t: 'T2', moves: ['AR ← IR(4:0)', 'decode IR(7:5)'] },
    { t: 'T3', moves: ['DR ← M[AR]', 'the LDA execute'] },
    { t: 'T4', moves: ['AC ← DR', 'then back to T0'] },
  ]
  cols.forEach((c, j) => {
    const cx = gx(j) + cw / 2
    parts.push(`<text x="${cx}" y="72" text-anchor="middle" font-family="${fam}" font-size="11.5" font-weight="600" fill="${ink}" ${halo}>${c.t}</text>`)
    c.moves.forEach((m, k) => {
      parts.push(`<text x="${cx}" y="${88 + k * 13}" text-anchor="middle" font-family="${fam}" font-size="9" fill="${muted}" ${halo}>${m}</text>`)
    })
  })
  for (let j = 0; j <= 6; j++) {
    parts.push(`<line x1="${gx(j)}" y1="62" x2="${gx(j)}" y2="390" stroke="${grid}" stroke-width="0.75" stroke-opacity="0.35"/>`)
  }
  const rows: { name: string; w: string; vals: string[]; hl: boolean[] }[] = [
    { name: 'PC', w: '5 bits', vals: ['00000', '00000', '00001', '00001', '00001', '00001'], hl: [false, false, true, false, false, false] },
    { name: 'AR', w: '5 bits', vals: ['—', '00000', '00000', '00110', '00110', '00110'], hl: [false, true, false, true, false, false] },
    { name: 'IR', w: '8 bits', vals: ['—', '—', '001 00110', '001 00110', '001 00110', '001 00110'], hl: [false, false, true, false, false, false] },
    { name: 'DR', w: '8 bits', vals: ['—', '—', '—', '—', '0000 1011', '0000 1011'], hl: [false, false, false, false, true, false] },
    { name: 'AC', w: '4 bits', vals: ['—', '—', '—', '—', '—', '1011'], hl: [false, false, false, false, false, true] },
  ]
  rows.forEach((r, i) => {
    const rt = 116 + i * 56
    parts.push(`<text x="138" y="${rt + 20}" text-anchor="end" font-family="${fam}" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>${r.name}</text>`)
    parts.push(`<text x="138" y="${rt + 34}" text-anchor="end" font-family="${fam}" font-size="9" fill="${muted}" ${halo}>${r.w}</text>`)
    r.vals.forEach((v, j) => {
      if (r.hl[j]) {
        parts.push(`<rect x="${gx(j) + 2}" y="${rt + 2}" width="${cw - 4}" height="40" rx="5" fill="${accent}" fill-opacity="0.13" stroke="${accent}" stroke-width="1.2"/>`)
      } else {
        parts.push(`<rect x="${gx(j) + 2}" y="${rt + 2}" width="${cw - 4}" height="40" rx="5" fill="none" stroke="${grid}" stroke-width="0.75" stroke-opacity="0.5"/>`)
      }
      parts.push(`<text x="${gx(j) + cw / 2}" y="${rt + 27}" text-anchor="middle" font-family="${fam}" font-size="11" font-weight="${r.hl[j] ? '700' : '400'}" fill="${r.hl[j] ? ink : muted}" ${halo}>${v}</text>`)
    })
  })
  parts.push(`<text x="30" y="414" font-family="${fam}" font-size="10" fill="${muted}">the four fetch moves are shared by every instruction — SHL, STA and HLT enter the same T0-T2 walk before their own T3.</text>`)
  parts.push(`<text x="30" y="432" font-family="${fam}" font-size="10" fill="${muted}">PC already counts 00000 → 00001 during the fetch — the machine steps toward the next instruction while reading this one.</text>`)
  parts.push(`<text x="30" y="450" font-family="${fam}" font-size="10" fill="${muted}">M[0] holds 001 00110 — opcode 001 (LDA), address 00110 (6); the witness word 1011 waits at M[6] as data.</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks103a: Block[] = [
  // ======================================================================
  // SECTION 1 — the doorstep (the opening)
  // ======================================================================
  { kind: 'heading', text: 'The doorstep' },
  { kind: 'para', text: 'You opened this book with a wire that could say one of two things, and you close it standing on a doorstep. The doorstep is a place, not a metaphor. On this side of it sits everything you have proved — ten chapters, fifty-two lessons, from the two levels of 1.1 to the synthesis flow of 9.3. On the far side sits the subject the doorstep leads into, Computer Organization and Architecture, where machines grow pipelines, caches and operating systems. The step across is smaller than you have been led to fear. It is one machine, small enough to audit line by line, built from nothing you do not already own: a memory of stored words, a handful of registers, an adder, and a state machine that says when. This lesson builds that machine — the **doorstep machine** — and walks one program across it from reset to halt. When the last pulse falls, you will have crossed.' },
  { kind: 'para', text: 'Every machine that computes, however vast, answers exactly two questions. In five-year-old words: the datapath is the toys and the wagons; the control is the friend who says when to push them. **Where does the data sit, and how does it move?** — that is the datapath: registers, the wires between them, the arithmetic that rides those wires. **When does each move happen?** — that is the control: the timed commands that say which register loads on which pulse. The whole of 10.1’s map was arranged so you would recognise those two questions on sight: the datapath is layer 4’s blocks banked into 7.1’s registers and wired by 7.4’s transfers; the control is 6.2’s state machines wearing 7.5’s timing phases. And the whole of 10.2’s census said your hands can already make every part. What neither lesson has done — what no lesson in the book has done — is put the parts in one room and close the door. That is this lesson’s single job.' },
  { kind: 'para', text: 'Begin with the honest census, because a machine that pretended to be new would betray the book. The memory is 7.3’s unit: words behind an address, a read port and a write port. Every register is 7.1’s bank — flip-flops of 6.1 clocked as one word. The arithmetic is 4.2’s adder, with the shift craft of 7.1 standing beside it. The control is a 6.2 state machine, its heartbeat a 7.5 mod-8 ring, its decode a 5.3 decoder, its excitation minimised on 3.2’s map with 3.4’s don’t-cares. The notation is 7.4’s register-transfer language, the same arrow you have written since chapter 7. Nothing on the page is new. What is new is only the assembly — and the assembly, it turns out, is the subject.' },
  { kind: 'callout', tone: 'insight', title: 'Why a doorstep, and not a summit', text: 'Because the book refuses to sell you a romance. This lesson does not build a computer; it builds the smallest machine that is honestly a machine — one that fetches instructions, decodes them, executes them and halts, with every number auditable by hand. A summit would need a summit’s tools, and those belong to the next book. A doorstep needs only what you carry: the census of 10.1 and the five crafts of 10.2. Cross it and the same machine appears on the far side wearing a bigger name — the stored-program computer — but it will be this machine, grown.' },
  { kind: 'terms', items: [
    { term: 'Register-level machine', def: 'a machine described at the scale of registers and the transfers between them — every register a banked flip-flop word, every operation a transfer sentence, every behaviour a timed sequence of both; the scale at which digital logic becomes computer organization.' },
    { term: 'Micro-operation', def: 'one elementary register transfer — a source, an operation, a destination — spoken once, on one clock pulse, under one control signal; the machine’s smallest unit of doing.' },
    { term: 'Instruction cycle', def: 'the repeating walk every machine shares: fetch the instruction word, decode its opcode field, execute its verb — timed here by the control ring’s states T0 through T4.' },
    { term: 'The doorstep', def: 'this lesson’s name for the seam between the two books: the register-level machine this book can assemble from its own banked crafts, carried across into Computer Organization and Architecture.' },
  ] },
  { kind: 'para', text: 'The lesson moves in three stretches, and each ends where the next begins. First the anatomy: the parts laid out and named, register by register, with the chapter each one came from printed on its coat — and with the whole pinned in one figure you should be able to redraw from memory. Second the fetch: how the machine reads an instruction, pulse by pulse, because the fetch is the move every program shares and the place where the stored-program idea lives. Third — carrying the whole of parts b and c of this lesson — the language and the heartbeat: the seven transfer verbs the machine speaks, the control states that sequence them, and finally the panel that shows the same machine priced in the cells of 9.2’s fabric. The close, the book’s close, says what the next book owes this one.' },

  // ======================================================================
  // SECTION 2 — the anatomy
  // ======================================================================
  { kind: 'heading', text: 'The anatomy: the doorstep machine' },
  { kind: 'para', text: 'Start with the store, because the store is what makes it a machine rather than a circuit. The doorstep machine owns a memory of 32 words, each 8 bits wide, and 7.3’s law fixes the address width: $k$ address bits select $2^k$ words, so 32 words need exactly $k = 5$. Five bits is small enough to watch every value, and the word width of 8 bits is the classic byte — the smallest width that holds a decimal pair in 1.5’s BCD or a program instruction here. The memory does one thing at a time: given an address, it returns a word on a read and accepts a word on a write. It has no opinion about what its words mean. That innocence — a store that cannot tell code from data — is the single property the whole next book stands on, and the derivation at the end of this section says why.' },
  { kind: 'formula', name: 'The doorway memory law', latex: 'k = 5 \\;\\Rightarrow\\; 2^{5} = 32\\ \\text{words},\\ \\text{each } 8\\ \\text{bits}', note: 'The 2-to-the-k law of 7.3, sized for a doorway: five address bits walk 00000 through 11111 and select 32 words. The banked census runs the same law at 1K = 10 bits and 16K = 14 — the doorstep is the same arithmetic, small enough to hold in your head.' },
  { kind: 'para', text: 'The instruction word is the memory’s most important kind of content, and its shape is a design decision you should make consciously once and never revisit: 8 bits, split as a 3-bit opcode in the high positions $IR(7..5)$ and a 5-bit address in the low positions $IR(4..0)$. Three opcode bits name $2^3 = 8$ verbs — more than enough for a teaching machine, and the leftover codes become an honest audit, exactly as leftover counter codes did in 6.4. Five address bits reach all 32 words, so any word can be an operand and any word can be an instruction. The split is the machine’s grammar: **the opcode is the verb, the address is the object of the verb**, and a program is nothing but a list of such sentences laid out in consecutive words.' },
  { kind: 'para', text: 'Around the memory stand six working registers, and each earns its place. The **program counter** PC — 5 bits, the counter craft of 7.2 — holds the address of the next instruction; it counts, it can be steered, and nothing else. The **address register** AR — 5 bits — is the memory’s address port: PC speaks through it during a fetch, and the instruction’s address field speaks through it during an operand read. The **data register** DR — 8 bits — is the word last read, a full memory word, whether that word is an instruction or an operand. The **instruction register** IR — 8 bits — holds the word being executed; its opcode field steers control, its address field steers AR. The **accumulator** AC — 4 bits, one nibble — is the arithmetic crossroads, and the **carry flag E** — 1 bit, the serial-adder’s carry flip-flop from 7.1 — catches whatever overflows a 4-bit answer. Six registers, thirty-one flip-flops between them, every one a 6.1 cell.' },
  { kind: 'table', caption: 'The register census — six working registers, the timing ring and the run flag: eight banks, thirty-five flip-flops in all. Every width is pinned by a law already banked; every role is a sentence this lesson will say aloud.', head: ['Bank', 'Bits', 'The craft it banks', 'Its role in the machine'], rows: [
    ['PC', '5', 'the 7.2 counter craft', 'the address of the next instruction — it counts on its own'],
    ['AR', '5', '7.3’s address pointer', 'the memory’s address port, fed by PC or by the instruction’s field'],
    ['DR', '8', '7.1’s bank', 'the word last read — instruction or operand'],
    ['IR', '8', '7.1’s bank + 5.3’s decode', 'the word being executed; its fields steer the control'],
    ['AC', '4', 'a 6.1 nibble bank', 'the arithmetic register — every verb’s crossroads'],
    ['E', '1', '6.1’s carry cell', 'the lost MSB — the truncation flag of the arithmetic'],
    ['the ring', '3', '7.5’s mod-8', 'the heartbeat: T0..T7, one phase per pulse, duty 1/8'],
    ['the run flag', '1', '6.1’s direct inputs', 'the off switch — HLT clears it and the machine sleeps'],
  ] },
  { kind: 'figure', caption: 'The doorstep machine in one page: the 32 × 8 memory with the doubling program stored in words 0-3 and the witness word 1011 at word 6; the registers AR, DR, IR and PC above the one internal bus — 7.4’s census: shared wires, one transfer at a time; AC with its carry flag E and the two-verb ALU below it; and the control unit at the bottom — a 3-flip-flop timing ring, the 3-to-8 opcode decoder and the run flip-flop. Solid blue is data, dashed amber is control.', svg: dld103DoorstepMachineSvg() },
  { kind: 'para', text: 'Read the figure the way you will build it: top to bottom is a dependency, not a drawing order. The registers and the memory meet on **one internal bus** — 7.4’s census, not a luxury: one set of shared wires means one transfer at a time, which means the control never has to referee two speakers. Below the bus sits the arithmetic: the ALU is 4.2’s adder with 7.1’s shift standing beside it, and both verbs write their answer back into AC, with E catching the bit a 4-bit answer cannot hold. At the bottom sits the only part that is genuinely more than the sum of its banked crafts: the control unit, a 6.2 state machine whose three flip-flops make a 7.5 mod-8 ring — eight phases T0 through T7, each on exactly one pulse in eight, duty 1/8 — and whose decode is a 5.3 3-to-8 decoder costing $2^3 \\cdot 3 = 24$ gate-input literals. The dashed amber lines are its voice: load enables deciding which register listens, and the verb select deciding what the ALU does.' },
  { kind: 'callout', tone: 'historical', title: 'The stored program, 1945', text: 'The property that makes the doorstep machine a machine — code and data in one addressable store — is the von Neumann architecture, named for John von Neumann’s 1945 First Draft of a Report on the EDVAC, written while the ENIAC was still rewired by hand for every new problem. The report’s quiet revolution was exactly this lesson’s economy: one memory, one read verb, one counter, and the machine reads its own program. Every computer you have ever used descends from that sentence; the doorstep machine is the sentence built from 6.1’s flip-flops.' },
  { kind: 'para', text: 'Close the anatomy with the honest size, because small is the point. Thirty-five flip-flops hold the whole machine state — the census table above tallies them, and part c will price them again in silicon. One decoder, one adder and one shifter make the entire combinational heart, and the next parts of this lesson will count those gates too: the fabric panel of section six will report the whole machine as 35 flip-flop cells and 13 four-input LUTs. A commercial processor’s census runs to billions of each, and the doorstep machine’s honest claim is not scale but completeness. It has a store, a state, arithmetic, timing and a stop — the five things without which no arrangement of gates deserves the word machine. The anatomy is finished; nothing in it moves yet. What moves first, in every machine ever built, is the fetch.' },

  // ======================================================================
  // SECTION 3 — the fetch walk
  // ======================================================================
  { kind: 'heading', text: 'The fetch walk: reading an instruction' },
  { kind: 'para', text: 'The machine is reset, all registers clear, the run flag set. The ring sits in T0. What happens next is the most repeated four-move sequence in computing, and this machine’s version is small enough to hold whole. **T0:** AR ← PC — the program counter’s word is carried to the memory’s address port, so the memory knows which word to speak. **T1:** IR ← M[AR] — the read verb returns the instruction word into the instruction register; and in the same interval PC ← PC + 1 — the counter steps, so the machine is already pointing at the *next* instruction before it has understood this one. **T2:** AR ← IR(4:0) — the address field is peeled off into the address register — and the opcode field IR(7:5) is put through the decoder, choosing which path the ring walks from here. Four moves, three pulses, shared by every instruction the machine knows.' },
  { kind: 'algorithm', title: 'The fetch, as the ring speaks it', lines: [
    { code: 'T0:  AR ← PC', note: 'point the memory at the next instruction word' },
    { code: 'T1:  IR ← M[AR],   PC ← PC + 1', note: 'read the word in; step the counter — the 7.2 craft, not the ALU' },
    { code: 'T2:  AR ← IR(4:0), decode IR(7:5)', note: 'peel the address field; the 5.3 decoder chooses the path' },
    { code: 'T3-T4: the verb’s own moves', note: 'LDA and ADD ride two more pulses; STA, SHL and HLT finish at T3' },
    { code: 'then: back to T0', note: 'the ring returns home — the next fetch begins the next cycle' },
  ] },
  { kind: 'para', text: 'Now walk one fetch with real words in the registers, because the census spirit of this book demands numbers, not arrows. The memory holds the doubling program — the flagship of section four, stored here so the fetch has something true to read. The word at M[0] is $001\\;00110$: opcode 001, the LDA verb, address 00110 — decimal 6. The word at M[6] is $0000\\;1011$: the witness word 1011, the same four bits that crossed 7.1’s shift register and rode 7.4’s transfers, waiting as data. Reset clears everything: PC = 00000, all other registers empty. T0 carries 00000 into AR. T1 reads M[0] into IR — the word $001\\;00110$ — while PC counts 00000 → 00001. T2 peels 00110 into AR and decodes 001: the LDA path. Two pulses later the verb’s own moves have AC holding 1011, loaded through DR, and the first instruction of the program is complete.' },
  { kind: 'figure', caption: 'The fetch of LDA 6 pulse by pulse: six columns — power-up, then T0 through T4 — with a row per register and its value after each interval. The tinted cell in each column is the register that changed: AR at T0, IR and PC together at T1, AR again at T2, DR at T3, AC at T4. The PC column tells the quiet story — it steps to 00001 during the fetch, before the verb executes.', svg: dld103FetchWalkSvg() },
  { kind: 'example', title: 'Illustration 1. Walk the fetch ledger pulse by pulse', steps: [
    'Take the reset state: PC = 00000, every other register empty, the ring in T0, the run flag set — the machine is a held breath.',
    'So, T0 speaks AR ← PC: AR = 00000, and the memory’s address port now names the first word of the program. Nothing has been read yet — pointing is not speaking.',
    'Now, T1 speaks twice: IR ← M[AR] loads the word $001\\;00110$ — the LDA verb with address 6 — and PC ← PC + 1 counts the program counter to 00001. The machine has its instruction and is already aimed at the next one.',
    'Then T2 peels and decodes: AR ← IR(4:0) puts 00110 — decimal 6, the operand address — into AR, and the decoder reads IR(7:5) = 001: the LDA path, the ring continuing T3, T4.',
    'Check the verb’s pulses: at T3, DR ← M[AR] reads $0000\\;1011$ from word 6 into DR; at T4, AC ← DR carries the low nibble across, and AC = 1011. The fetch plus the verb is five pulses, T0 through T4.',
    'Hence the ledger: after five pulses PC = 00001, AR = 00110, IR = $001\\;00110$, DR = $0000\\;1011$, AC = 1011 — the first instruction executed, the machine one word into its program, aimed at the second.',
  ], answer: 'Five pulses: T0 AR = 00000; T1 IR = 001 00110, PC = 00001; T2 AR = 00110, decode LDA; T3 DR = 0000 1011; T4 AC = 1011. The fetch is the shared four moves; LDA’s verb adds the fifth pulse.' },
  { kind: 'derivation', title: 'Why the machine can read its own program', statement: 'The fetch looks like a special circuit. It is not — it is the read verb pointed at a word the counter names, and the economy deserves one careful look.', steps: [
    { label: 'Words are words', formula: 'M[0] = 001\\;00110', explanation: 'the first instruction is a word in memory exactly like the datum at M[6] — 8 bits at an address, and the memory of 7.3 does not know or care what its words mean; it stores and returns them.' },
    { label: 'The read verb is blind', formula: 'IR \\leftarrow M[AR]', explanation: 'the read micro-operation is the same read whether AR holds an instruction address or a data address: one verb, two duties. The machine did not build a second port for code; it re-uses the only one it has, and saves an entire memory that way.' },
    { label: 'The counter is the difference', formula: 'PC: 00000 \\to 00001', explanation: 'what makes a word an instruction is that PC pointed at it. The counter’s walk decides which words are fetched as code, and the instruction’s address field decides which words are touched as data — the two roles are decided by pointers, not by physics.' },
    { label: 'Hence the stored program', formula: '\\text{code} \\;\\text{and}\\; \\text{data} \\subset M', explanation: 'because code lives in the same store as data, a program can be loaded like data, copied like data, even written like data — the property that makes software possible at all.' },
  ], result: 'The fetch is not a special circuit: it is the read verb, the address pointer and one counter — the von Neumann economy of 1945, and the reason the six-register anatomy was enough.' },
  { kind: 'callout', tone: 'warn', title: 'The classic trap: the PC has already moved', text: 'When the LDA verb executes at T3 and T4, PC holds 00001 — the address of the *next* instruction, not this one. The fetch stepped the counter at T1, one full interval before the verb ran. Examiners love this: any question that asks for the register ledger during an execute must be answered with the post-fetch PC, and any design that reuses PC during an execute without re-loading it will read the wrong word on the next fetch. The counter is always one step ahead of the machine’s understanding — that is what makes it a program counter.' },
  { kind: 'para', text: 'Notice, before moving on, what the fetch did not do. It did not add, it did not shift, it did not touch AC — it only pointed, read and counted, and those three abilities were banked in chapters 7.2 and 7.3 long before any instruction existed to use them. Every instruction the machine knows will pay this same three-pulse toll before its own work begins, which is why a four-instruction program costs seventeen pulses and not four — the arithmetic of that census belongs to the next section. The fetch is also, quietly, the proof that the machine is honest: it treats its own program as data until the decode names it code. What the decode does with the words it names — the verbs, and the states that sequence them — is the middle of the lesson.' },
]

// ==================== seat 103 — part-dld103-b.ts ====================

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
  { kind: 'para', text: 'Strip the doorstep machine down to its doings and ask what is actually left. Not the boxes — the sentences. Every behaviour the machine will ever exhibit is a register transfer: a source, an operation, a destination, spoken on a pulse. 7.4 taught you the arrow. A machine is what happens when the arrow gets a vocabulary. Count the vocabulary honestly and it comes to **seven verbs** — seven micro-operation forms, listed in full in the figure below, from which every instruction the machine knows is composed. In five-year-old words: the whole computer talks using only seven little sentences. Not seventy, not seven hundred: seven. A stored-program computer of any size is the same seven sentences, spoken in longer registers with a bigger decoder choosing among them. That is the first honest census of computer science, and you can check it by hand on a machine small enough to hold.' },
  { kind: 'para', text: 'The first four verbs are the fetch quartet, and you have already walked them. **The move** — AR ← PC — is 7.4’s basic transfer, register to register over the bus: one source, one destination, no arithmetic. **The read** — IR ← M[AR] — is 7.3’s read micro-operation, the memory’s word flowing into a register: address first, word after. **The increment** — PC ← PC + 1 — is the quiet surprise: an adder that is not the ALU. The counter craft of 7.2 is wired into the program counter itself. Counting must happen at fetch speed and cannot queue for the arithmetic unit; an enabled counter with its own toggle logic is the machine’s arithmetic outside the arithmetic. **The extract** — AR ← IR(4:0) — is the cheapest verb in the machine: the address field is already sitting on IR’s wires, and peeling five of them costs nothing but copper. In the fabric census of section six, the extract is the only verb that bills zero logic.' },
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
  { kind: 'para', text: 'The truncation moment deserves its own paragraph, because it is the first time in this book that a *program* — not a circuit — has produced an overflow. When SHL executes, the arithmetic is one shift long: $1011 \\to 0110$ with the departing MSB caught by E. The same law priced the banked witness of 7.4, where doubling 1010 gave $10100$, register 0100, the lost bit flagged — and one step from that pin sits our case: $1011 + 1011 = 10110$, so AC = 0110 and E = 1. Two readings, one event. Read as arithmetic, E is the carry out of the adder — 4.2’s carry, one bit wide. Read as information, E is the machine’s honesty. A 4-bit register cannot hold twenty-two, and rather than lie silently it sets a flag and keeps the low nibble. Every overflow check in every language you will ever use descends from this flip-flop.' },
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

// ==================== seat 103 — part-dld103-c.ts ====================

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
  { kind: 'para', text: 'Now the last bridge sentence, in the currency 10.1 established: what did the whole book add, and what did it leave for the next? It added the machine. The arc can be said in one breath: a wire that can say one of two things (1.1); the laws those wires obey (2.1); the drawings that shrink the laws (3.1); the discipline that turns drawings into circuits (4.1); the blocks that bank the discipline (5.1); the loop that makes circuits remember (6.1); the banks, units and notations that make memory useful (7.1-7.4); the honest audit of the clockless edge (8.1); the languages and fabrics that automate it all (9.1-9.3); and now the assembly — registers, verbs and a heartbeat, computing a stored program on a machine whose every part you can name. What it left is equally honest: *scale*. The next book does not add new physics; it adds organisation. The same thirty-five flip-flops’ worth of ideas, grown a millionfold and arranged for speed.' },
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

// ---------------------------------------------------------------------------
// Lesson 10.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson103: Lesson = {
  id: 'dld-the-doorstep-register-level-machines',
  number: '10.3',
  title: 'The Doorstep: Register-Level Machines',
  concepts: ['the register census: PC, IR, MAR, MDR, ACC plus the ALU and the control unit', 'the fetch cycle’s four register transfers walked transfer by transfer', 'the seven-transfer add-from-memory census', 'the control unit as a state machine at machine scale', 'the encoding-width census and the hardwired-versus-microcoded trade', 'the machine on the flow: the same machine in an HDL, mapped to fabric', 'the doorstep census: COA, ToC, the C book, the OS book'],
  objectives: ['name every register of the doorstep machine and its ch.7 job', 'walk the fetch cycle transfer by transfer, naming the gates that open', 'count and time the add instruction’s register transfers', 'build the control unit’s state diagram from the transfer sequence', 'read a small machine’s RTL description and say what the flow does with it', 'state honestly where each shelf book takes this machine'],
  prerequisites: ['dld-the-map-from-axioms-to-data-paths', 'dld-register-transfer-language', 'dld-memory-unit-logic-level'],
  sources: ['cs-dld-mano-ch5', 'cs-dld-proglogic-census'],
  blocks: [...blocks103a, ...blocks103b, ...blocks103c],
}

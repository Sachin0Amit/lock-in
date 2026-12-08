import type { Block } from '../../../src/data/library/types'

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
  { kind: 'para', text: 'You opened this book with a wire that could say one of two things, and you close it standing on a doorstep. The doorstep is a place, not a metaphor: on this side of it sits everything you have proved — ten chapters, fifty-two lessons, from the two levels of 1.1 to the synthesis flow of 9.3 — and on the far side sits the subject the doorstep leads into, Computer Organization and Architecture, where machines grow pipelines, caches and operating systems. The step across is smaller than you have been led to fear. It is one machine, small enough to audit line by line, built from nothing you do not already own: a memory of stored words, a handful of registers, an adder, and a state machine that says when. This lesson builds that machine — the **doorstep machine** — and walks one program across it from reset to halt. When the last pulse falls, you will have crossed.' },
  { kind: 'para', text: 'Every machine that computes, however vast, answers exactly two questions. **Where does the data sit, and how does it move?** — that is the datapath: registers, the wires between them, the arithmetic that rides those wires. **When does each move happen?** — that is the control: the timed commands that say which register loads on which pulse. The whole of 10.1’s map was arranged so you would recognise those two questions on sight: the datapath is layer 4’s blocks banked into 7.1’s registers and wired by 7.4’s transfers; the control is 6.2’s state machines wearing 7.5’s timing phases. And the whole of 10.2’s census said your hands can already make every part. What neither lesson has done — what no lesson in the book has done — is put the parts in one room and close the door. That is this lesson’s single job.' },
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
  { kind: 'para', text: 'Close the anatomy with the honest size, because small is the point. Thirty-five flip-flops hold the whole machine state — the census table above tallies them, and part c will price them again in silicon. One decoder, one adder and one shifter make the entire combinational heart, and the next parts of this lesson will count those gates too: the fabric panel of section six will report the whole machine as 35 flip-flop cells and 13 four-input LUTs. A commercial processor’s census runs to billions of each, and the doorstep machine’s honest claim is not scale but completeness: it has a store, a state, arithmetic, timing and a stop — the five things without which no arrangement of gates deserves the word machine. The anatomy is finished; nothing in it moves yet. What moves first, in every machine ever built, is the fetch.' },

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

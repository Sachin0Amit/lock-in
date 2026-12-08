import type { Block } from '../../../src/data/library/types'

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
  { kind: 'heading', text: 'The doubling program flagship — two lines, one machine, one honest limit' },
  { kind: 'para', text: "Sections 2 through 4 built the vocabulary: the grammar that binds a control function to a microoperation with a colon, the shared bus that moves one word at a time between registers, and the arithmetic–logic–shift census of operations a register can host. Vocabulary alone is not design, though — a language proves itself in sentences. The flagship of this lesson is therefore the smallest complete program the notation can carry: a two-line machine that doubles a number while keeping the original safe. It has everything a real register-transfer description has — timing signals, conditional transfers, an adder summoned mid-program — and it is short enough to trace by hand in full, pulse by pulse, which is exactly what we will do." },
  { kind: 'algorithm', title: 'The doubling program',
    lines: [
      { code: 'T0:  R2 ← R1', note: 'copy the word — the source R1 is unchanged' },
      { code: 'T1:  R1 ← R1 + R1', note: 'double it — the adder computes R1 + R1 and the pulse loads the sum back' },
    ],
    note: 'Two control signals, two microoperations, one program: T0 and T1 name two clock pulses, one apart.' },
  { kind: 'para', text: "The labels T0 and T1 are the timing signals — consecutive pulses, exactly the single-circulating-1 sequence that 7.5's ring counter manufactures, borrowed here as names. Start the machine at the pinned witness: $R_1 = 0101$ (5) and $R_2 = 0000$. When pulse T0 arrives, its control function is 1, so the copy fires: R2 loads 0101 while R1 keeps 0101 — a transfer never damages its source, the same non-destructive copy the bus census of section 3 demonstrated. When pulse T1 arrives, the adder of 4.2 is summoned: $0101 + 0101 = 1010$, and R1 loads the sum. The machine ends with R1 = 1010 (10) and R2 = 0101 (5): doubled and preserved, in two pulses." },
  { kind: 'para', text: "Look again at that result, because it hides an identity worth carrying forward. 1010 is exactly 0101 moved one place left with a 0 entering at the right — the left shift of section 4's census. Doubling IS a left shift: adding a binary number to itself pushes every bit one position up, precisely as multiplying by 2 appends a zero in decimal notation. But section 4's four-shift table already showed the warning face of the same fact — shl 1011 → 0110, where the MSB 1 fell off the left end — and that face returns here. A left shift loses its MSB exactly when that bit is 1, so a 4-bit doubling overflows exactly when the register's MSB is 1. Our first run was clean because 0101's leading bit was 0. The second run is not so lucky." },
  { kind: 'table', caption: 'The doubling program on R1 = 0101 (5), R2 = 0000 — pulse by pulse',
    head: ['When', 'Statement', 'R1', 'R2', 'What the pulse did'],
    rows: [
      ['start', '—', '0101', '0000', 'the word to double sits in R1'],
      ['after T0', '$R_2 \\leftarrow R_1$', '0101', '0101', 'the copy lands in R2; the source keeps its word'],
      ['after T1', '$R_1 \\leftarrow R_1 + R_1$', '1010', '0101', 'the double lands in R1: 5 → 10, a left shift with 0 in'],
    ] },
  { kind: 'example', title: 'Illustration 3. the two-line program traced pulse by pulse',
    figures: [{ caption: "The two-line program as a timeline: the CP trace with its two pulses T0 and T1; from R1 = 0101 and R2 = 0000, pulse T0 writes the copy into R2 (highlighted) and pulse T1 writes the double into R1 (highlighted); below, the truncation run from R1 = 1010 — 1010 + 1010 = 10100, the register keeps 0100 and the lost MSB sets the overflow flag V = 1.", svg: dld74DoublingSvg() }],
    steps: [
      "Take the machine as pinned: $R_1 = 0101$ (5), $R_2 = 0000$, and the program T0: $R_2 \\leftarrow R_1$ then T1: $R_1 \\leftarrow R_1 + R_1$ — two control functions, one pulse each, nothing else in the machine.",
      "So, at pulse T0 the control function T0 is live: the copy fires — R2 loads 0101 while R1 keeps 0101, because a transfer never damages its source.",
      "Now, at pulse T1 the adder of 4.2 is summoned: $0101 + 0101 = 1010$, R1 loads the sum, and R2 keeps its copy of 0101 untouched.",
      "Check the arithmetic two ways: $1010 = 10 = 2 \\times 5$, and bit by bit, 1010 is 0101 moved one place left with 0 entering at the right — the doubling is the left shift, and since 0101's MSB was 0, no bit was lost.",
      "Hence the two-line program is a complete machine: in two pulses it computes the double and keeps the original word safe in R2 — copy, then double, the whole design.",
    ],
    answer: "After T0: R2 = 0101; after T1: R1 = 1010 (10) with R2 = 0101 (5) — the double lands, the original survives." },
  { kind: 'para', text: "Now reset the machine to the second pinned witness: R1 = 1010 (10), and let pulse T1 fire. The adder does its honest work: $1010 + 1010 = 10100$ — twenty, in five bits. But the register is wired four bits wide, and a 4-bit register holds only the 16 values 0…15. It keeps the low four bits, 0100; the fifth bit — the MSB, weight 16 — has nowhere to land. The honest machine does not discard it silently: that bit is the carry-out of 4.2's MSB stage, and it is wired to a one-bit register called the overflow flag, V. After the pulse, R1 = 0100 and V = 1 — the machine's own confession that the true answer was 20 and the register could not hold 20. This is the truncation-overflow witness: the honest limit of fixed-width arithmetic." },
  { kind: 'para', text: "The witness has ancestors in earlier chapters, and both deserve a bow. Chapter 1's complements taught the fixed-width circle: a 4-bit register computes modulo 16, so 20 wraps to $20 - 16 = 4$ — which is precisely why the register keeps 0100. Chapter 4's full adder always produced that carry-out; the sum of 4.2 was never really four bits, we simply had nowhere to put the fifth. And the serial adder of 7.1 met this exact fifth bit before: $1011 + 0110 = 10001$ left the register holding 0001 and the carry flip-flop holding the 1 — the same lost MSB, latched in a one-bit home. What register-transfer notation adds is the discipline of naming: if the overflow bit is not written into a statement, it is lost; if it is, every later statement can read it." },
  { kind: 'equation', latex: 'R_1 \\leftarrow (R_1 + R_1) \\bmod 16, \\qquad V \\leftarrow c_{out}',
    note: 'The 4-bit doubling law: the register keeps the low four bits of the true sum; the carry-out of the MSB stage is the overflow flag V — the lost bit, named.' },
  { kind: 'callout', tone: 'warn', title: 'The truncation-overflow law',
    text: "A 4-bit register holds the 16 values 0…15; any microoperation whose true result leaves that range keeps only the low four bits — unless the carry-out of the MSB stage is wired to a flag. Doubling is the cleanest detector, because it overflows exactly when the MSB is 1. From 0101 (MSB 0): $0101 + 0101 = 1010$, clean — the double is a left shift that loses nothing. From 1010 (MSB 1): $1010 + 1010 = 10100$, the register keeps 0100, and the lost weight-16 bit sets V = 1 — the register cannot hold 20. In the examination's language: predict the register AND the flag; a clean answer with no width check is half an answer." },
  // ======================================================================
  // SECTION 6 — the design-describing honesty
  // ======================================================================
  { kind: 'heading', text: 'The design-describing honesty — what the notation is for' },
  { kind: 'para', text: "So what is the notation FOR? Three answers, and the first is checkability. A machine described as a set of conditional transfers can be desk-walked: each statement is one pulse's worth of behaviour, with pinned before-and-after values — exactly the pulse-by-pulse trace we just performed on the two-line program. Nothing hides in a register-transfer description: no wire you forgot to follow, no gate whose fan-in you miscounted. And every statement checks against hardware, because every destination register is 7.1's clocked register wearing its parallel-load law — $d = L \\cdot I + L' \\cdot Q$ — so each conditional transfer compiles to a known circuit: a source on the bus of section 3, a load enable driven by the control function, and the register itself. The description and the circuit audit one another, statement by statement." },
  { kind: 'para', text: "The second answer is teachability. Show a student a wall of several dozen gates and wires — 2.4's gate-census language exists precisely because such walls stop communicating — and the lesson dies on the page. Show them the two-line program and the whole machine fits in the mind at once: this is the one-page machine, the honest scale at which register-transfer description operates. A small sequential machine — a handful of registers, one adder, a timing unit, and the conditional transfers that command them — is a page of RTL: declarations, timing signals, statements, flags. The same machine as a logic diagram is a page of boxes whose behaviour you must simulate gate by gate to recover what two statements said outright. Notation compresses, and compression is how one person holds a processor in mind." },
  { kind: 'para', text: "The third answer is translatability, and it is the one with the industrial afterlife. Verilog and VHDL — the hardware description languages every design house and every chapter 9 toolchain speaks — are register-transfer notation's direct descendants. The correspondence is line for line: the control function becomes the if test, the clock-pulse semantics becomes the always @(posedge CP) trigger, the transfer arrow becomes the nonblocking assignment, and the microoperation becomes the right-hand expression. Our T1 statement — $R_1 \\leftarrow R_1 + R_1$ — is, in Verilog dress, if (T1) R1 <= R1 + R1; inside an always block; ancestor and descendant even agree that the transfer waits for the clock. When chapter 9 hands you a real HDL you will not be learning a new language — you will be learning RTL's grown-up grammar, where continuous assignments and procedural blocks are microoperations wearing modern syntax." },
  { kind: 'para', text: "And the honesty has a boundary, which deserves its own paragraph before the notation gets oversold. Register-transfer description fixes structure and timing: which registers exist, which paths connect them, which microoperations fire at which pulses. It does not fix placement — which register sits beside which on the die, how the wires route, which gate family realises each multiplexer — and it does not choose the netlist: many gate-level circuits satisfy the same page of transfers. That work is synthesis, and it is chapter 9's business, not the notation's. RTL is the contract; the synthesis flow is the contractor. Nor does the notation shrink verification: a real processor is thousands of statements, and each must still be walked or simulated — the two-line program is honest because it is small enough to check in your head, which is exactly why we traced it by hand." },
  { kind: 'terms', items: [
    { term: 'Register-transfer program', def: 'a numbered list of conditional transfers executed pulse by pulse; the two-line doubling program — T0: $R_2 \\leftarrow R_1$, T1: $R_1 \\leftarrow R_1 + R_1$ — is the pinned example.' },
    { term: 'Overflow flag', def: 'a one-bit register wired to the carry-out of the adder\u2019s MSB stage; it latches the bit a fixed-width register could not hold — V = 1 marks the truncation.' },
    { term: 'Truncation', def: 'keeping the low four bits of a true result that needed five: $1010 + 1010 = 10100$ keeps 0100 and truncates the weight-16 MSB into the flag.' },
    { term: 'Hardware description language (HDL)', def: 'Verilog, VHDL — the industrial descendants of register-transfer notation, in which a guarded nonblocking assignment plays the part of a conditional transfer.' },
    { term: 'Synthesis', def: 'the tool flow that turns a description into a gate-level netlist and physical layout — chapter 9\u2019s business, deliberately outside the notation.' },
  ] },
  // ======================================================================
  // SECTION 7 — the close
  // ======================================================================
  { kind: 'heading', text: 'The close — notation is compression' },
  { kind: 'para', text: "Notation is compression. The two-line machine, built from parts, is two 4-bit registers with their load logic, a 4-bit adder of four full adders (4.2), the shared bus wiring of section 3, and a control unit that raises T0 then T1 — call it a page of gates and wires. The same machine in register-transfer language is two lines, and the two lines are the ones that explain it. That is what the machine language of design buys: not fewer gates, but a description one person can hold in mind at once. The chapter's census — 7.1's registers and their load law, 4.2's adders, 5.3's decoders, the memory unit of 7.3 — is the dictionary; RTL is the sentence you write with it." },
  { kind: 'para', text: "Three doors lead out of this lesson. Chapter 8 removes the clock — asynchronous circuits — and the state thinking survives the amputation: analysing an asynchronous circuit is still walking states and their transitions, just without the pulse that ordered them. Chapter 9 gives the notation its industrial body: HDL, simulation, synthesis — the register-transfer description becomes executable, and the contract-and-contractor split becomes a real tool flow. And Computer Organization and Architecture builds the whole machine on top of this page: an instruction is a named packet of microoperations, and the machine cycle — fetch, decode, execute — is a timing sequence T0, T1, T2… wearing bigger shoes. When COA says a LOAD moves memory into a register, you already know the sentence underneath: a control function, a colon, and a transfer." },
  { kind: 'para', text: "For the examination, this lesson's repeat mark is the trace: given a program and pinned initial values, predict every register after every pulse. The method is four moves, and they never change. First, read each statement's control function — a statement fires at a pulse only when its control is 1. Second, apply only the live statements; everything else holds. Third, writes land in destinations only — sources are never damaged, which is why R2 kept the pre-double copy 0101 while R1 became 1010. Fourth, audit the width: if the true result needs a fifth bit, the register keeps the low four and the lost MSB sets the flag — from 1010, doubling keeps 0100 and V = 1. Two pulses, two registers, one flag: the examiner's version of this lesson fits in a margin, and the exercises below are its rehearsal." },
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
      explain: "Correct — pulse T0 fires the copy first: R2 loads 0101 while R1 keeps 0101, because a transfer never damages its source. Then pulse T1 fires the add: $0101 + 0101 = 1010$ lands in R1 while R2 keeps its copy. So R1 = 1010 (10) and R2 = 0101 (5). Option 0 forgot that T1 ever fired — the second half of the program is not optional; its control function is live at its own pulse. Option 1 forgot the copy: T0 wrote R2, and no statement ever clears it, so R2 cannot still be 0000. Option 2 doubles the wrong register — T1 writes R1, not R2, and R1 does not revert to 0101 after being overwritten. Option 4 writes R2 twice — the only statement touching R2 is T0, and it copies the pre-double word 0101, not the sum 1010.",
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
      explain: "Correct — $1010 + 1010 = 10100$ (20), but a 4-bit register holds only the 16 values 0…15: it keeps the low four bits, 0100, and the weight-16 MSB — the carry-out of 4.2's MSB stage — is wired to the overflow flag, so V = 1. Option 0 invents elasticity: the register is wired four flip-flops wide, and no microoperation grows hardware. Option 2 anthropomorphises the machine: the pulse fires and the adder adds — hardware has no notion of 'too large', which is exactly why the flag must be wired. Option 3 confuses the witnesses: 0101 is the word that doubles cleanly to 1010; it is the start of the clean run, not the truncation of 1010. Option 4 invents a clear-on-overflow behaviour no statement commands — the register keeps 0100, not 0000; the flag remembers what the register cannot.",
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
      explain: "Correct — the always block owns the pulse: its trigger list says @(posedge CP), so the statements inside wake only on the clock's rising edge; within that guard, if (T1) plays the control function. Together they are exactly the two-part timing law — control function 1 AND a clock pulse — that 7.1's clocked register discipline fixes. Option 0 carries only half the law: the if test is the control function, but without the always trigger it would evaluate continuously, which is the level-sensitive behaviour the clocked register was built to remove. Option 1 is the microoperation itself — grammar, not timing. Option 2 is punctuation: it ends the statement and carries no scheduling meaning at all. Option 3 names the destination register — which register is written says nothing about when the write is allowed to happen.",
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
      explain: "Correct — the colon binds a control function to a microoperation, and the semantics are 7.1's clocked register: the load enable needs the control function 1 AND a pulse; between pulses the register holds no matter what P does. Option 1 describes a level-sensitive load — the very transparency the master clocked discipline exists to remove. Option 2 deletes the control function entirely: an ungated pulse train would copy R1 into R2 every pulse, a different and useless machine. Option 3 inverts the guard — P = 0 means the statement is simply off; the designer who wants the complemented condition writes it with a bar in the control function, not by hoping the hardware inverts it. Option 4 confuses the transfer with edge logic on the source — the destination's clocking is its own pulse discipline, and R1's value is irrelevant to when the load fires.",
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
      explain: "Correct — the honest boundary: RTL names registers, paths, microoperations and their pulse timing — the what and the when — and deliberately stops there; which gates realise each multiplexer, and where the cells sit, is synthesis, chapter 9's business. Option 0 claims a power the notation never had: placement is a physical-design output, not a statement's content. Option 1 over-trusts: checkable is not self-checking — the two-line program still had to be desk-walked pulse by pulse, and the truncation overflow was found exactly by checking, not by trusting the notation. Option 3 re-opens the timing law and gets it backwards — the clock is the semantics of every transfer, not an optional decoration. Option 4 is the reverse of the truth: the conditional transfer (control function, colon, microoperation) is the heart of the grammar — the two-line program is nothing but conditionals.",
    },
  ] },
  // ======================================================================
  // EXERCISES — L1/L2/L3 with worked chains and solution figures
  // ======================================================================
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      {
        q: "Run the two-line program from the pinned start $R_1 = 0101$ (5) and $R_2 = 0000$: give the contents of both registers after each pulse, show why the double is also a clean left shift, and state the overflow flag at the end.",
        figures: [{ caption: "The clean run of the timeline: after pulse T0 the copy has written R2 = 0101 (highlighted) while R1 still holds 0101; after pulse T1 the adder has written R1 = 1010 (highlighted) while R2 keeps the copy — this run stays above the truncation panel, because no bit is lost.", svg: dld74DoublingSvg() }],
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
        q: "Now start the same machine at $R_1 = 1010$ (10) and fire pulse T1 alone: $R_1 \\leftarrow R_1 + R_1$. What does the register end holding, what happens to the fifth bit, and why is this the honest limit of fixed-width arithmetic?",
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
        q: "Translate the two-line program into Verilog-style HDL: write the always block that realises T0: $R_2 \\leftarrow R_1$ and T1: $R_1 \\leftarrow R_1 + R_1$, and annotate which HDL construct carries which part of each register-transfer statement.",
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
        q: "A bus-fed variant: four source registers hold 0000, 0101, 1010 and 1111, and the 2-select-bit multiplexer of section 3 steers one of them onto the shared bus with select code 10. The program then runs T0: $R_1 \\leftarrow$ bus; T1: $R_1 \\leftarrow R_1 + R_1$. What does the bus carry, and how does the program end — register and flag?",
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
        q: "The adder's double and the shifter's shl agree on 0101 — both leave 1010. Show the agreement, then take the pinned word 1011: what does each microoperation leave in the register, and what exactly does the add give you that the bare shl does not?",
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
        q: "Rewrite the doubling program so the truncation can never pass silently: replace T1 with a two-microoperation statement (the comma of section 2's grammar) that doubles R1 AND latches the carry-out into the overflow flag V. Write the new program, trace both pinned runs — from $R_1 = 0101$ and from $R_1 = 1010$ — and say what later statements gain.",
        solution: [
          "Take the grammar first: section 2's comma lets one control function command several microoperations at the same pulse — they fire together or not at all.",
          "So, the rewrite: T1: $R_1 \\leftarrow R_1 + R_1,\\ V \\leftarrow c_{out}$ — the adder's MSB-stage carry-out is copied into the one-bit flag at the very pulse that loads the sum.",
          "Now, trace the clean run: from R1 = 0101, T0 gives R2 = 0101, then T1 loads $0101 + 0101 = 1010$ with $c_{out} = 0$ — so V = 0: doubled, preserved, and certified clean.",
          "Check the overflow run: from R1 = 1010, T1 computes $1010 + 1010 = 10100$, loads 0100, and the weight-16 MSB arrives as $c_{out} = 1$ — so V = 1: the register confesses the truncation instead of hiding it.",
          "Hence what later statements gain: V is now a readable signal, and a control function can test it — the conditional statement of section 2 is exactly the tool — so the very next line could refuse to double when V = 1, or route the word to a wider register: the flag turns a silent wrap into a decision.",
        ],
        answer: "T0: $R_2 \\leftarrow R_1$; T1: $R_1 \\leftarrow R_1 + R_1,\\ V \\leftarrow c_{out}$ — from 0101: R1 = 1010, V = 0; from 1010: R1 = 0100, V = 1, and every later control function can read the confession.",
      },
    ] },
  ] },
]

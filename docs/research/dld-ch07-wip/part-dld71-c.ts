// ---------------------------------------------------------------------------
// Seat 7.1 — part C (sections 6-7 + quiz + exercises): the serial-adder
// flagship and the close. CS RUN 30 swarm. Carries Illustration 3 (the
// 0111 + 0011 walk with every carry narrated), the two assigned solution
// figures (the serial-adder bit-slice and the four-port family strip),
// quiz V-DLD71 (pinned key [1, 3, 0, 4, 2]) and the lesson exercises.
// ---------------------------------------------------------------------------
import type { Block } from '../../../src/data/library/types'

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
  { kind: 'para', text: 'Chapter 4 built the full adder and then chased speed: 4.2 chained one adder per bit position into the parallel ripple, and 4.3 showed a column-at-a-time walk through the shift-and-add discipline. The serial adder takes the second road to its end, and it is the flagship application of this whole lesson — the construction the exam returns to year after year. The machine has exactly two parts: ONE full adder and ONE carry D flip-flop. Two shift registers hold the operands, A and B, and both shift right one position per pulse, so the least significant bits present themselves to the single full adder first. As A spends each bit at its LSB end, the freshly computed sum bit re-enters at the MSB end of A: the first operand is consumed from the bottom while the answer is built from the top, and when the walk ends, A holds the sum where its first operand used to live.' },
  { kind: 'para', text: 'The single flip-flop is the whole trick, so be precise about what it must remember. A carry-out belongs to the NEXT column of the addition — but in a serial machine the next column does not exist yet; it arrives one pulse later. So the carry-out is banked in a D flip-flop whose Q output feeds straight back as the carry-in: the debt owed to the coming column is held for exactly one pulse. On every pulse the bit-slice evaluates the two equations of 4.2 — $S = x \\oplus y \\oplus C_{in}$ and $C_{out} = xy + xC_{in} + yC_{in}$ — on whatever bits the registers happen to be presenting; then one clock edge does three things at once: A and B shift, the sum bit slides into the top of A, and the flip-flop loads the new carry. That shared edge is not a convenience — it is the machine\'s correctness, and the exercises will put it on trial.' },
  { kind: 'formula', name: 'The serial-adder step law', latex: 'S_i = x_i \\oplus y_i \\oplus c_i, \\qquad c_{i+1} = x_i y_i + x_i c_i + y_i c_i', note: 'One column of the addition per pulse; the carry flip-flop banks each carry-out and presents it as the very next pulse\'s carry-in.' },
  { kind: 'para', text: 'Now walk the pinned flagship with the ledger open. A starts at 0111 (7), B at 0011 (3), and the carry flip-flop is cleared to 0. Four pulses later A holds the sum — read the "A after" column of the table and watch the answer assemble itself from the top down, one bit per pulse. Notice especially pulse 2, where three ones meet at once: both operand bits and the banked carry in a single column.' },
  { kind: 'table', caption: 'The pinned serial-adder walk — 0111 + 0011, four pulses, every bit and carry on show.', head: ['Pulse', 'A before', 'B before', 'Carry in', 'Sum bit S', 'Carry out', 'A after'], rows: [
    ['1', '$0111$', '$0011$', '0', '$0$', '$1$', '$0011$'],
    ['2', '$0011$', '$0001$', '1', '$1$', '$1$', '$1001$'],
    ['3', '$1001$', '$0000$', '1', '$0$', '$1$', '$0100$'],
    ['4', '$0100$', '$0000$', '1', '$1$', '$0$', '$1010$'],
  ] },
  { kind: 'example', title: 'Illustration 3. The serial-adder walk 0111 + 0011 = 1010 — every carry narrated', steps: [
    'Take the starting position: A = 0111, B = 0011, carry flip-flop 0 — and the LSBs face the adder first: a 1 from A and a 1 from B.',
    'So, pulse 1: $1 + 1 + 0 = 10$ — sum bit 0, carry-out 1. The 0 slides into A4 while A\'s own bits step down; A = 0011, B = 0001, and the flip-flop now holds 1.',
    'Now, pulse 2: $1 + 1 + 1 = 11$ — sum bit 1, carry-out 1. Three ones at once: the column overflows, and the flip-flop\'s banked carry is the third input. A = 1001, B = 0000.',
    'Now, pulse 3: $1 + 0 + 1 = 10$ — sum bit 0, carry-out 1. B has drained to zero, so the addition continues on A\'s remaining bits and the carried debt alone. A = 0100.',
    'Check pulse 4: $0 + 0 + 1 = 1$ — sum bit 1, carry-out 0. The debt is paid; the last column leaves nothing to bank, and the flip-flop ends at 0.',
    'Hence the sum bits arrived LSB-first as 0, 1, 0, 1 and landed top-down in A, so A ends holding $1010 = 10$ with the carry flip-flop reading 0 — the machine computed 7 + 3 = 10 and stopped clean.',
  ], answer: 'A ends holding 1010 = 10 with the carry flip-flop at 0; the sum bits were 0, 1, 0, 1 LSB-first and the carries-out 1, 1, 1, 0.' },
  { kind: 'para', text: 'Now make the answer too big for the register and watch the machine stay honest. Take A = 1011 (11) and B = 0110 (6): the true sum is 17, and 17 in binary is 10001 — five bits, one too many for a four-bit register. The same four pulses run as before: the sum bits come out LSB-first as 1, 0, 0, 0 with carries-out 0, 1, 1, 1, so A ends holding 0001 — and the final carry-out, a 1, stands in the carry flip-flop. Nothing was truncated: the register holds the low four bits and the flip-flop holds the fifth, and read together they spell 10001 = 17. An examiner\'s favourite question — where did the overflow go? — is answered in advance: the serial adder never loses the fifth bit, because after the last pulse the carry flip-flop IS the fifth bit.' },
  { kind: 'para', text: 'The lineage deserves one paragraph of precision. From 4.2 comes the bit-slice itself — the full adder, pins unchanged: x and y from the two registers, the carry-in from the flip-flop, the sum back into A. From 4.3 comes the discipline: shift-and-add processed one column per step with a running result held in a register, and the serial adder is that discipline compressed into one bit-slice — addition is the shift-and-add walk with the running result arriving bit by bit at the top of A. The parallel ripple and this machine compute the same ledger, column by column; the difference is where each carry travels. The ripple chains its carries through space — one full adder per column, carry wires between them — while the serial adder chains its carries through time — one adder, each carry parked in a flip-flop for exactly one pulse. That is the whole trade: hardware for clock cycles, four full adders against four pulses, and the word time of section 4 returning as the rent.' },
  { kind: 'callout', tone: 'exam', title: 'The serial adder — the exam repeat', text: 'This machine is a GATE favourite because one small diagram carries three testable ideas. First the composition: one full adder plus one carry D flip-flop — know it cold, and know WHY one adder suffices (only one column exists per pulse). Second the walk: rehearse 0111 + 0011 until the ledger is reflex — sum bits 0, 1, 0, 1 LSB-first, carries-out 1, 1, 1, 0, A ending at 1010 with the flip-flop at 0. Third the overflow reading: for 1011 + 0110 = 10001 the register ends at 0001 and the carry flip-flop holds the fifth bit — the answer is split, not lost, and the option claiming the register itself holds 10001 is the planted trap. Practise drawing the block diagram from memory: two right-shifting registers, the full adder, the carry loop, the sum line back into A at the MSB.' },
  // ------------------------------------------------------------- section 7
  { kind: 'heading', text: 'The close: registers are the working memory' },
  { kind: 'para', text: 'Step back and the whole lesson is one idea wearing six costumes. A register is n flip-flops plus the gates that decide when and how new information enters — the atoms of 6.1 banked into words. The parallel-load law $d_i = L \\cdot I_i + L\' \\cdot Q_i$ is the door policy: a mux stands in front of every D pin, so the clock alone never decides anything. The shift chain is motion: fed the witness word 1011 LSB-first, the zeroed register walked 0000 → 1000 → 1100 → 0110 → 1011. Serial transfer is motion between machines: A circulated 1011 home in four pulses — the rotation law, n pulses restore the word — while B received it bit by bit. The universal register bundled every maneuver onto two select lines, and the serial adder put the family to work on arithmetic. Together they are the working memory of a machine: what is being computed right now lives in registers — small, fast, and few.' },
  { kind: 'para', text: 'The next lessons bank this working memory into ever larger machines. Lesson 7.2 wires registers to walk their own code — a counter is a register whose next state is computed from its present one, the design pipeline of 6.4 turned into silicon. Lesson 7.3 multiplies registers by the thousand and addresses them: the memory unit is the parallel-load law at scale, selected by the decoders of 5.3, granting the read-only fabrics of 5.4 the write line they always lacked. Lesson 7.4 names the moves in a register-transfer language — the loads, shifts and adds of this lesson become the operators of a notation that every later machine speaks; Computer Organization and Architecture then photographs the same family from the programmer\'s side as the register file. Beyond, chapter 8 removes the clock and asks what survives, and chapter 9 writes it all in HDL — the shift register is the first RTL module every FPGA engineer meets. The atoms became machines in this chapter; the machines become a memory next.' },
  { kind: 'callout', tone: 'exam', title: 'The GATE lens', text: 'Shift-register traces and mode tables are among the fastest marks in the Digital Logic section — recall speed, not invention. Drill four things until they are reflex. The witness feed: SI pulses 1, 1, 0, 1 on a zeroed register must produce 0000 → 1000 → 1100 → 0110 → 1011 without a pause. The mode table: $s_1s_0$ = 00 hold, 01 shift-right, 10 shift-left, 11 load — translate on sight, and remember that the serial input enters at the end opposite the leaving bit. The serial-adder pair of witnesses: the clean walk 0111 + 0011 ending 1010 with carry 0, and the overflow 1011 + 0110 ending 0001 with the fifth bit in the flip-flop. And the four-port census: SISO, SIPO, PISO, PIPO — name the two ports of each, in order. Every one of these is a table you already own.' },
  // ------------------------------------------------------------------- quiz
  { kind: 'heading', text: 'Check yourself' },
  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'A four-bit register holds 0110 while its parallel input bus carries 1011. The control line reads Load = 1 and one clock pulse arrives. What does the register hold afterwards?', options: [
      '0110 — the hold path wins whenever an input word is present',
      '1011 — with Load = 1 the mux before each D pin steers the input bit onto the data path',
      '0011 — the register XORs the input word onto its contents',
      '1011, but only after a second pulse — the mux needs one pulse to notice L',
      'undefined — asserting Load with an input present is a conflict the register cannot resolve',
    ], answer: 1, explain: 'The parallel-load law is $d_i = L \\cdot I_i + L\' \\cdot Q_i$: with $L = 1$ every mux output equals its input bit, so the pulse writes 1011 — the engine\'s first witness, option 1. Option 0 inverts the control sense: the hold path wins when $L = 0$, which is the engine\'s second witness (input 1011 present, register still 0110). Option 2 invents an XOR the wiring does not contain — the mux selects, it never combines. Option 3 mistakes the mux for a clocked element: it is combinational, so L acts on the very pulse it is present for. Option 4 imagines a conflict; the law resolves every case, and that exhaustiveness is exactly why the 32-row census closes green.' },
    { q: 'A display driver must capture a word that arrives one bit per pulse down a single wire, then present all four bits at once. Which register type is the job, and how long does the capture take?', options: [
      'SISO — it can hold the word, but the display would still read one bit at a time',
      'PISO — it loads a word in one pulse, but its output door is serial, so the display still reads bit by bit',
      'PIPO — its outputs are parallel, but it has no serial input door for the arriving wire',
      'SIPO — the word enters bit by bit, and after 4 pulses all four bits stand on the parallel outputs together',
      'SISO with a decoder on its serial output — the decoder rebuilds the four bits in a single pulse',
    ], answer: 3, explain: 'The census names each type by its two ports, in order: SIPO is serial-in, parallel-out — the serial-to-parallel converter the job asks for — and a four-bit word takes 4 pulses to enter, the word time: option 3. Option 0: SISO stores the word, but its only door out is SO, so the display could never see all four bits at once. Option 1 names the opposite converter — PISO turns a parallel word into a serial stream, which serves the transmitter, not the receiver. Option 2 fails on the input side: PIPO loads all bits at once, which a single serial wire cannot deliver. Option 4 confuses space with time: a decoder selects among wires that all carry values NOW, while a serial stream\'s bits exist at different times — no combinational circuit can gather them, and that gathering is precisely the register\'s four pulses. (The universal register of section 5 contains an SIPO among its modes — the census type is the dedicated, pure form.)' },
    { q: 'The serial adder of the flagship walk is built from —', options: [
      'one full adder and one carry D flip-flop',
      'four full adders and no flip-flops',
      'one half adder and one carry D flip-flop',
      'one full adder and four carry flip-flops',
      'two shift registers alone — the carries need no memory',
    ], answer: 0, explain: 'Because the operands present one bit position per pulse, a single full adder serves every column in turn; and because each carry-out must survive exactly one pulse to meet the next column, one D flip-flop — D wired to the carry-out, Q wired back as the carry-in — is the entire carry memory: option 0. Option 1 is chapter 4.2\'s parallel ripple, all columns at once — the very hardware the serial machine exists to avoid. Option 2\'s half adder has no carry-in pin, so the banked carry could never re-enter the addition. Option 3 keeps the parallel mindset: the same flip-flop is reused every pulse — time is doing the work that four flip-flops would do in space. Option 4 deletes the memory and with it the addition: without carries the machine computes $0111 \\oplus 0011 = 0100 = 4$, not $1010 = 10$.' },
    { q: 'The machine runs 1011 (11) + 0110 (6). After the fourth pulse, register A and the carry flip-flop read —', options: [
      'A = 10001 — the register grew a fifth cell for the answer',
      'A = 0001 with the carry flip-flop at 0 — seventeen fits in four bits',
      'A = 0000 with the carry flip-flop at 1 — seventeen wraps to zero, the carry flagging it',
      'A = 1010 with the carry flip-flop at 1 — the first walk\'s answer with a stray carry',
      'A = 0001 with the carry flip-flop at 1 — together they spell 10001 = 17, the fifth bit kept',
    ], answer: 4, explain: 'The columns run 1 + 0 + 0 = 1, then 1 + 1 + 0 = 10, then 0 + 1 + 1 = 10, then 1 + 0 + 1 = 10: sum bits LSB-first 1, 0, 0, 0 and carries-out 0, 1, 1, 1 — so A ends at 0001 and the last carry-out stands in the flip-flop: option 4, the pinned overflow witness. Option 0 asks silicon to stretch: four cells hold four bits, always. Option 1 quietly loses the fifth bit and would read the answer as 1. Option 2 describes a modulo-16 counter, not an adder — the register-plus-carry pair keeps all of 17; nothing wrapped. Option 3 splices the two pinned walks together: 1010 with carry 0 was the 7 + 3 result, while this walk\'s register genuinely ends at 0001 with a genuine 1 in the flip-flop.' },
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
      { q: 'Run the flagship on paper. The serial adder starts with A = 0111 (7), B = 0011 (3) and the carry flip-flop cleared. (a) For each of the four pulses, write the two operand bits, the carry-in, the sum bit and the carry-out. (b) What do A and the carry flip-flop hold after the fourth pulse? (c) Where has B gone, and why?', solution: [
        'Take the starting ledger: A = 0111, B = 0011, carry flip-flop 0. The registers present LSBs first, so pulse 1 adds A\'s 1 to B\'s 1 with carry-in 0.',
        'So, run the columns: pulse 1 computes $1 + 1 + 0 = 10$ — sum 0, carry-out 1; pulse 2 computes $1 + 1 + 1 = 11$ — sum 1, carry-out 1; pulse 3 computes $1 + 0 + 1 = 10$ — sum 0, carry-out 1; pulse 4 computes $0 + 0 + 1 = 1$ — sum 1, carry-out 0.',
        'Now, follow register A as the sum bits re-enter at A4: the trace is 0111 → 0011 → 1001 → 0100 → 1010, while B drains 0011 → 0001 → 0000 → 0000 as zeros fill in behind it.',
        'Check the assembly order: the sum bits were computed LSB-first as 0, 1, 0, 1 and they landed top-down in A, so A\'s final word reads 1010 — with the carry flip-flop left holding the final carry-out, 0.',
        'Hence (a) the four columns above — sum bits 0, 1, 0, 1 with carries-out 1, 1, 1, 0; (b) A = 1010 = 10 and the carry flip-flop reads 0, the machine having computed 7 + 3 = 10; (c) B has drained to 0000 — it was consumed one bit per pulse from the LSB end, every bit of it having passed through the full adder.',
      ], answer: 'A ends at 1010 = 10 with the carry flip-flop at 0; the sum bits arrived LSB-first as 0, 1, 0, 1 with carries-out 1, 1, 1, 0, and B drained to 0000.', figures: [
        { caption: 'The bit-slice at the start of the walk: A = 0111 and B = 0011 present their LSBs — 1 and 1 — to the single full adder while the cleared carry flip-flop supplies 0; the sum line S loops back into A at A4.', svg: dld71SerialAdderSvg() },
      ] },
      { q: 'The four-port census, both directions. (a) Which register type converts a serial stream into a parallel word, and which does the reverse? (b) A PISO register is parallel-loaded with 1011 in one pulse and then clocked four times with 0 entering behind. List the bits that leave SO in order, and the register\'s contents after each pulse. (c) What does the SISO type buy, given that it has neither parallel door?', solution: [
        'Take the census literally — each type is named by its ports, in order: SIPO is serial-in, parallel-out, the serial-to-parallel door; PISO is parallel-in, serial-out, the reverse.',
        'So, load the PISO: one pulse writes 1011 into the four cells — the parallel-load law doing in one pulse what the shift chain did in four in section 3.',
        'Now, drain it: SO serves the LSB first, so the bits leave in the order 1, 1, 0, 1 — the same LSB-first order in which the witness word entered the shift register — and the register walks 1011 → 0101 → 0010 → 0001 → 0000.',
        'Check the census line for the SISO: neither parallel port exists, so the word must leave the way it came — but the register stores it meanwhile, and its pin bill is one SI, one SO and the clock.',
        'Hence (a) SIPO and PISO; (b) SO emits 1, 1, 0, 1 LSB-first and the register drains 1011 → 0101 → 0010 → 0001 → 0000; (c) the SISO buys the serial economy at its purest — storage for the minimum of wires, the same trade section 4 priced as fewer wires, more time.',
      ], answer: '(a) SIPO converts serial to parallel, PISO the reverse; (b) SO emits 1, 1, 0, 1 LSB-first and the register drains to 0000; (c) storage with the fewest pins — the serial economy in its purest form.', figures: [
        { caption: 'The four-port family strip: the witness word 1011 held in each of SISO, SIPO, PISO and PIPO, the existing ports drawn as arrows, and the port census line — SI, SO, PI, PO — beneath each panel.', svg: dld71FamilyStripSvg() },
      ] },
    ] },
    { level: 'L2', questions: [
      { q: 'The overflow witness. Run the serial adder on A = 1011 (11) and B = 0110 (6), carry flip-flop cleared. (a) Write each column — operand bits, carry-in, sum bit, carry-out. (b) What do A and the carry flip-flop hold after pulse 4? (c) Read the machine\'s complete answer and say why nothing was lost.', solution: [
        'Take the ledger: A = 1011, B = 0110, carry flip-flop 0 — the LSBs 1 and 0 meet first.',
        'So, the columns: pulse 1 computes $1 + 0 + 0 = 1$ — sum 1, carry-out 0; pulse 2 computes $1 + 1 + 0 = 10$ — sum 0, carry-out 1; pulse 3 computes $0 + 1 + 1 = 10$ — sum 0, carry-out 1; pulse 4 computes $1 + 0 + 1 = 10$ — sum 0, carry-out 1.',
        'Now, assemble: the sum bits arrived LSB-first as 1, 0, 0, 0, so A ends holding 0001 — while the fourth carry-out, a 1, stands in the carry flip-flop with no column left to serve.',
        'Check against arithmetic: 11 + 6 = 17 = 10001, a five-bit answer — and the machine holds precisely that: 0001 in the register and the leading 1 in the flip-flop.',
        'Hence (a) sum bits 1, 0, 0, 0 with carries-out 0, 1, 1, 1; (b) A = 0001 and the carry flip-flop reads 1; (c) the full answer is 10001 = 17 — the fifth bit was never at risk, because the carry flip-flop is a standing home for it: the serial adder overflows loudly, not silently.',
      ], answer: 'A = 0001 with the carry flip-flop at 1 — together 10001 = 17; the sum bits were 1, 0, 0, 0 LSB-first with carries-out 0, 1, 1, 1.', figures: [
        { caption: 'The same bit-slice under the overflow walk: the LSBs 1 and 0 meet at the full adder on pulse 1, and four pulses later the register holds 0001 while the carry flip-flop keeps the leading 1 of 10001.', svg: dld71SerialAdderSvg('1011', '0110') },
      ] },
      { q: 'The universal register, audited pulse by pulse (exam style). The register holds 0110. Four pulses arrive: (1) $s_1s_0$ = 01 with $SI_R$ = 1; (2) $s_1s_0$ = 10 with $SI_L$ = 0; (3) $s_1s_0$ = 00; (4) $s_1s_0$ = 11 with parallel input 1001. (a) Write the register\'s contents after each pulse. (b) Name each pulse\'s mode. (c) Argue that hold, shift-right, shift-left and parallel load form a complete set — what would a "rotate" mode add?', solution: [
        'Take the mode table as the law: 00 holds, 01 shifts right with $SI_R$ entering at the MSB, 10 shifts left with $SI_L$ entering at the LSB, 11 loads the parallel word in one pulse.',
        'So, pulse 1: the word steps right and the given 1 lands at the MSB — 0110 → 1011. Pulse 2: the word steps left, the leading 1 falls off the top and the given 0 enters at the bottom — 1011 → 0110. Pulse 3: hold — 0110 stays 0110. Pulse 4: load — the register takes 1001.',
        'Now, read the trace as one sentence: 0110 → 1011 → 0110 → 0110 → 1001 — four different verbs on one piece of hardware, the pinned witness exactly.',
        'Check completeness: any maneuver on a stored word keeps it (hold), moves it (either direction), or replaces it (load) — and the maneuver that seems missing, rotate, is a shift with the serial output wired back to the serial input: the circulation law of section 4 is exactly that feedback. Even the serial adder is shift-right with a bit-slice inserted in the loop.',
        'Hence (a) 0110 → 1011 → 0110 → 0110 → 1001; (b) shift-right, shift-left, hold, parallel load; (c) nothing is missing — rotate is shift plus feedback, so the quartet already covers it.',
      ], answer: 'The trace is 0110 → 1011 → 0110 → 0110 → 1001 under shift-right, shift-left, hold, parallel load; rotate needs no mode — it is a shift with the output fed back.' },
    ] },
    { level: 'L3', questions: [
      { q: 'The carry flip-flop on trial. (a) Suppose the serial adder\'s carry flip-flop were removed and the full adder\'s carry-in tied to 0. What would the machine compute on A = 0111, B = 0011? (b) Write the characteristic the carry memory must satisfy, and name the cell that satisfies it natively. (c) The carry flip-flop must move on the same clock edge as the two registers — what exactly goes wrong if it is clocked half a pulse late?', solution: [
        'Take the crippled machine: with carry-in pinned at 0, each column computes only $x + y$ — pulse 1: $1 + 1 = 10$, sum 0, carry discarded; pulse 2: $1 + 1 = 10$, sum 0; pulse 3: $1 + 0 = 1$, sum 1; pulse 4: $0 + 0 = 0$, sum 0.',
        'So, the sum bits arrive LSB-first as 0, 0, 1, 0 and A ends holding 0100 = 4 — which is exactly $0111 \\oplus 0011$: without carry memory the machine is an XOR device, not an adder.',
        'Now, the requirement: the memory must hold this column\'s carry-out and present it as the next column\'s carry-in — $Q(t+1) = C_{out}(t)$ — and that is verbatim the D law $Q(t+1) = D$ with the D pin wired to the full adder\'s carry-out. The D cell satisfies it natively; an SR would need the conversion craft of 6.1, and a T would toggle on a signal that must sometimes hold.',
        'Check the timing: on the shared edge, the registers shift — presenting column k + 1\'s bits — at the same instant the flip-flop loads column k\'s carry: one consistent snapshot. If the carry is latched half a pulse late, column k + 1\'s bits meet the OLD carry: pulse 2 would compute $1 + 1 + 0 = 10$ instead of $1 + 1 + 1 = 11$, and every sum bit after the first would be wrong.',
        'Hence (a) the machine computes $0111 \\oplus 0011 = 0100 = 4$, not 1010 = 10; (b) the carry needs $Q(t+1) = C_{out}$ — the D law, one wire; (c) a late carry makes column k + 1 read column k\'s carry-in, corrupting the walk from the second sum bit on.',
      ], answer: '(a) $0111 \\oplus 0011 = 0100 = 4$ — an XOR machine, not an adder; (b) $Q(t+1) = C_{out}$, the D law natively; (c) the new bit pair would meet the stale carry, and the walk derails from the second sum bit on.' },
      { q: 'The economy audit. (a) Count the adder hardware in the serial machine for four-bit words, and count the pulses one addition takes. (b) Chapter 4.2\'s parallel route adds the same words in one pass — count its full adders. (c) State the trade in one sentence, and name the situation in which the serial machine wins.', solution: [
        'Take the bill of materials: one full adder, one carry D flip-flop, and the two operand registers — the arithmetic hardware is one bit wide, whatever the word length is.',
        'So, count the time: the operands meet one column per pulse, LSB first, so a four-bit addition takes 4 pulses — the word time again, the price section 4 attached to every serial economy.',
        'Now, the parallel route: 4.2\'s ripple stacks one full adder per column — four of them for four-bit words — with the carry wired straight from each adder to the next, and the answer settles in one pass.',
        'Check that both machines deliver the same mathematics: both compute 0111 + 0011 = 1010, and both expose the fifth bit of 1011 + 0110 = 10001 — the serial one keeping it in the carry flip-flop — so nothing computational is at stake, only the rent.',
        'Hence (a) one full adder and one carry D flip-flop, 4 pulses per addition; (b) 4 full adders; (c) the trade is space for time — and the serial machine wins when wires, pins and silicon are scarcer than clock cycles: long words, slow clocks, and the shift-and-add discipline of 4.3 compressed into one reusable bit-slice.',
      ], answer: '(a) One full adder plus one carry D flip-flop, and 4 pulses per addition; (b) 4 full adders; (c) space traded for time — serial wins where pins and silicon are scarcer than clock cycles.' },
    ] },
  ] },
]

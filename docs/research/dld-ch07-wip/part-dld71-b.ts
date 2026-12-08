import type { Block } from '../../../src/data/library/types'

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
  { kind: 'heading', text: 'The shift register: the cascade chain' },
  { kind: 'para', text: 'A shift register is a bank of flip-flops with a new ambition: to move information through *space* as well as time. The wiring is the simplest cascade in this book — the $Q$ output of each stage feeds the $D$ input of the next, and one clock line is shared by every stage, so a single pulse tells the whole row to copy its neighbour at once. A bit entered at one end walks one seat per pulse, and after enough pulses it walks out the other end: the register now remembers not just a word but the *order of arrival*. Nothing else is needed — no mux, no load control, not a gate in the chain. The storage register of 1.6 and the D flip-flop of 6.1, plus a chain of wires, are what made 4.3’s shift-and-add multiplier a row of one-bit slices; the same economy is about to become this chapter’s moving parts.' },
  { kind: 'para', text: 'Fix the convention once and draw it honestly. Our registers are drawn $[Q_3\\ Q_2\\ Q_1\\ Q_0]$ with the MSB on the left — the reading order of every trace in this book. A **right shift** moves each bit one seat toward the LSB end of the drawing: the value in $Q_3$ lands in $Q_2$, $Q_2$ lands in $Q_1$, $Q_1$ lands in $Q_0$, and $Q_0$’s old value is pushed off the end entirely — out of the register at the **serial output** SO. The vacated MSB seat is refilled from the **serial input** SI, which is why every register diagram in this house draws SI entering at the left end and SO leaving at the right. That is also why the drawing law for register diagrams insists that arrows point in the shift direction: the picture and the algebra agree, seat by seat, left to right.' },
  { kind: 'equation', latex: 'Q_k^{+} = Q_{k+1} \\;\\; (k = 0, 1, 2), \\qquad Q_3^{+} = SI, \\qquad SO = Q_0', note: 'The right-shift law for the drawn register $[Q_3\\ Q_2\\ Q_1\\ Q_0]$, where $+$ reads as “the state after the pulse”: each bit slides one seat toward the LSB end, SI refills the MSB seat, and the oldest bit — the one that has been in the register longest — exits at SO.' },
  { kind: 'para', text: 'Now feed it a word and watch, pulse by pulse. The witness word is 1011, and the honest way to deliver it is **LSB-first**: hold SI at 1 for the first pulse, 1 again for the second, 0 for the third, 1 for the fourth — the SI sequence 1, 1, 0, 1 — into a register cleared to 0000. The four pictures are pinned: $0000 \\to 1000 \\to 1100 \\to 0110 \\to 1011$. Notice the geometry of the arrival, because it never changes: **the first bit in travels farthest**. The first 1 — the LSB — crosses the entire register and comes to rest at $Q_0$; the last bit in — the MSB — arrives last and lands at $Q_3$ without ever having moved. After exactly four pulses, one per bit, the register reads 1011 left to right: the word sits correctly in its seats precisely because the feeding order was chosen to match the seats.' },
  { kind: 'para', text: 'Here is an honesty that diagrams hide and examiners love: *right* and *left* are statements about the drawing, not about the silicon. Walk around the board and look at this same register from the other side — SI now enters at what you would call the right end, and the bits march toward what you would call the left end — and the machine has become a left-shift register without one wire being moved. What is invariant is the structure: SI enters at one end, every bit walks one seat per pulse toward the other end, and SO exits there. This mirror ambiguity is exactly why the universal register of Section 5 names its serial inputs after their *ends* — $SI_R$ and $SI_L$ — rather than after compass directions, and why 7.4’s register-transfer language pins its shift verbs to the drawn word, not to the room.' },
  { kind: 'para', text: 'A register, then, has four possible doors: a **serial input** and a **serial output** — one bit per pulse, at the two ends — and a **parallel input** and a **parallel output** — all $n$ bits at once, as in the load register of Section 2 and every storage register since 1.6. Which doors a part wires to its pins decides what the part is *for*, and the census of useful combinations is four rows long:' },
  { kind: 'table', caption: 'The four-port census — which doors each register type wires out. A door marked (✓) exists on the die but is not part of the type’s definition; Section 5’s universal register wires out every door at once.', head: ['Type', 'Serial in', 'Serial out', 'Parallel in', 'Parallel out', 'The job it does'], rows: [
    ['**SISO**', '✓', '✓', '—', '—', 'a delay line: $n$ pulses in, the same bits out one word time later'],
    ['**SIPO**', '✓', '(✓)', '—', '✓', 'the receiving end: a word arrives bit by bit and is presented all at once'],
    ['**PISO**', '—', '✓', '✓', '—', 'the transmitting end: load the whole word, then shift it out bit by bit'],
    ['**PIPO**', '—', '—', '✓', '✓', 'pure storage: the all-at-once register of Section 2'],
  ] },
  { kind: 'para', text: 'Two footnotes keep that census honest. First, every shift register *has* a last stage, and its $Q$ pin exists on the die whether or not it is advertised: wire it out and a SIPO gains a serial output for free — which is exactly how the transfer of the next section can chain a receiving register onward to a further one. The census lists the doors a part advertises, not the doors the silicon contains. Second — and this is the point the census is quietly making — the four types are not four machines but four *export policies* for one machine. Any shift register that also has Section 2’s parallel-load mux already contains a PIPO, a SIPO and a PISO, with the control lines deciding which role it plays on each pulse; a part that wired out every door and chose its role per pulse would be universal, and Section 5 builds exactly that.' },
  { kind: 'para', text: 'Why move bits one seat at a time when Section 2 moved all four in one pulse? Because wires, pins and patience are priced differently in different places. A serial link between two boards spends one data wire instead of $n$ — and 5.5’s package census counted what pins cost — but pays for the saving in time, as the next section prices exactly: one word costs $n$ pulses to send. Inside one machine, a SISO chain of $n$ stages is a delay line: a bit that enters now walks out $n$ pulses later, in exactly the order bits arrived, which is the physical meaning of first-in-first-out at the bit level — and the reason a serial receiver, a digital filter and the pipeline stages of Computer Organization and Architecture all begin life as shift registers.' },
  { kind: 'heading', text: 'Serial transfer: the rotation law' },
  { kind: 'para', text: 'The classic two-register transfer shows the whole idea in one figure. Register A holds the word to be moved; register B is cleared to receive it; both are shift-right registers and both share one clock line, so both shift one seat on the same edge. The economy is in the wiring: A’s SO is connected to *two* destinations at once — back into A’s own SI, so that A circulates its word instead of losing it, and forward into B’s SI, so that B receives a copy of whatever A emits. One serial line, one shared clock, and the numbered arrows in the figure trace a single pulse: the bit leaving A0 is duplicated at the junction — one copy re-enters A at A3, the other lands in B at B3.' },
  { kind: 'figure', caption: 'Serial transfer with circulation. Register A (holding 1011) rotates — its SO loops back to its own SI — while the same serial line feeds B’s SI; both registers share one CP. The numbered arrows trace one pulse: the bit leaving A0 (1) is duplicated onto the serial line, re-entering A at SI (2) and landing in B at SI (3). The strip walks all four pulses: A rotates 1011 → 1101 → 1110 → 0111 → 1011 — home again — while B fills 0000 → 1000 → 1100 → 0110 → 1011 and ends holding A’s original word.', svg: dld71SerialTransferSvg() },
  { kind: 'para', text: 'Follow A alone and ignore B entirely. From 1011 the pinned trace is $1011 \\to 1101 \\to 1110 \\to 0111 \\to 1011$: each pulse performs a rotate-right, because the bit that falls off the LSB end is wired straight back in at the MSB end — nothing is lost, ever. Four pulses, one per bit, and the word is home: the **rotation law**. State the law with its honesty intact: $n$ pulses always restore an $n$-bit word, and *at most* $n$ are needed — a word like 1011, whose three other rotations 1101, 1110 and 0111 are all distinct from it, uses all four, but 7.5’s orbit census will meet words that come home sooner. While you are watching, check the conservation: every state of that trace holds exactly three 1s, because rotation is a permutation of seats, and a permutation cannot change how many seats are occupied — the same orbit thinking 6.3 used to group assignment states, here running in hardware.' },
  { kind: 'callout', tone: 'insight', title: 'The rotation law — nothing is lost', text: 'Wire a shift register’s SO back to its own SI and the machine stops being a conveyor and becomes a carousel: the bit that falls off the LSB end is the very bit re-inserted at the MSB end, so an $n$-bit word is always home within $n$ pulses — our 1011 needs all four, because its three other rotations, 1101, 1110 and 0111, are all different from it. The closed loop is why a serial transfer can leave its source intact: A can lend its word to B indefinitely without ever spending it, so the transfer is a copy, not a move. Load the same loop with a single 1 and it is the ring counter of 7.5; rewire it switch-tail and it is the Johnson counter. One wire of feedback turns storage into sequencing.' },
  { kind: 'para', text: 'Now follow B alone. B starts cleared at 0000 and shifts in whatever the serial line presents, and the line presents A’s SO bit: 1, then 1, then 0, then 1 — A’s word 1011 emitted LSB-first, the very sequence 1, 1, 0, 1 that loaded the witness register of Section 3. So B’s four pictures are not merely similar to Section 3’s; they *are* Section 3’s pictures: $0000 \\to 1000 \\to 1100 \\to 0110 \\to 1011$. The order is not a convention anyone chose — it is forced by the wiring. Whichever bit A ejects first travels farthest inside B, and the farthest seat in a shift register is the LSB, so the first bit out of A is necessarily the first bit deep into B, landing at B’s LSB. Serial transfer between right-shifters is LSB-first because the deep end of one register is the deep end of the other.' },
  { kind: 'example', title: 'Illustration 2. The serial-transfer walk, narrated pulse by pulse', steps: [
    'Take the wiring of the figure: A and B are four-bit shift-right registers sharing one CP, and A’s SO feeds two destinations — A’s own SI (the circulation loop) and B’s SI (the transfer line). A starts holding 1011; B starts cleared at 0000.',
    'So, pulse 1: A’s oldest bit — the LSB, $A_0 = 1$ — leaves at SO and is duplicated onto the serial line: one copy re-enters A at SI, the other lands in B at SI. A becomes 1101; B becomes 1000.',
    'Now, pulse 2: A holds 1101, so its next emitted bit is again 1 — the old $A_0$. A becomes 1110; B becomes 1100.',
    'Now, pulse 3: A holds 1110 and emits 0. A becomes 0111; B becomes 0110. The 0 crosses the line exactly as the 1s did — a wire carries whatever bit it is handed, meaning or no meaning.',
    'Now, pulse 4: A holds 0111 and emits 1. A becomes 1011 — home, the rotation law verified on the spot: four pulses, four seats, no bit lost. B becomes 1011.',
    'Check the receiving order: B’s SI sequence was 1, 1, 0, 1 — A’s word emitted LSB-first — which is exactly the feeding sequence of Section 3’s witness, so B’s four pictures are those same pictures: $0000 \\to 1000 \\to 1100 \\to 0110 \\to 1011$.',
    'Hence after $n = 4$ pulses A is restored to 1011 and B holds a faithful copy of A’s original word — the transfer is complete, and it was a copy all along: A was never emptied.',
  ], answer: 'A ends at 1011, restored by rotation; B ends at 1011, A’s original word received LSB-first; the transfer cost 4 pulses — one full word time.' },
  { kind: 'para', text: 'Price the transfer honestly and a law falls out. Four bits moved on one wire took four pulses; an $n$-bit word on a serial link takes $n$ pulses — one **word time** — no matter how clever the register is. That is the standing bargain of serial economy: wires and pins traded for clock cycles. The parallel route of Section 2 moves the same $n$ bits in a single pulse but spends $n$ data lines and a load control to do it; the serial route spends one line and patience. Neither side of the bargain is free — 5.5’s package census prices the pins, and 7.5’s timing sequences will price the pulses, where word times are generated on purpose by a counter and a decoder. Keep the number visible: one serial transfer of an $n$-bit word costs $n$ pulses, and GATE questions have been known to consist of exactly that sentence with a number attached.' },
  { kind: 'heading', text: 'The universal register: one mux, four modes' },
  { kind: 'para', text: 'Section 2 gave each bit a two-way choice — load the new input, or hold the old value — and spent one control line and one 2-to-1 mux per bit to buy it; the engine verified that little law on a 32-row census. Grow the mux two sizes and the whole family of this lesson collapses into one part: a 4-to-1 mux before every $D$ input, steered by two select lines $s_1 s_0$ and decoded exactly as 5.3’s decoder atom decodes any two-bit code. Four modes come out, no more and no fewer, and the completeness is not luck — it is the census argument at the end of this section:' },
  { kind: 'list', items: [
    '**00 · hold.** Every bit keeps its seat: the pulse arrives and nothing moves. Section 2’s hold path, standing alone.',
    '**01 · shift right.** $SI_R$ enters at the MSB end, every bit slides one seat toward the LSB end, and the old LSB leaves at SO. Section 3’s machine, as drawn.',
    '**10 · shift left.** $SI_L$ enters at the LSB end, every bit slides one seat toward the MSB end, and the old MSB leaves at SO. Section 3’s machine seen from the other side of the board.',
    '**11 · parallel load.** All $n$ input bits enter at once — Section 2’s load path, standing alone.',
  ] },
  { kind: 'para', text: 'Written as one line per bit, the law is Section 2’s mux law four times over — four product terms, one per mode, each term the select code ANDed with its data source:' },
  { kind: 'equation', latex: "D_i = s_1'\\,s_0'\\,Q_i + s_1'\\,s_0\\,Q_{i+1} + s_1\\,s_0'\\,Q_{i-1} + s_1\\,s_0\\,I_i", note: 'The per-bit law of the universal register: four product terms, one per mode — Section 2’s load-or-hold mux law grown two sizes wider. At the end seats the neighbour is replaced by the serial input: bit 3 takes $SI_R$ where the law writes $Q_{i+1}$, and bit 0 takes $SI_L$ where it writes $Q_{i-1}$.' },
  { kind: 'para', text: 'The engine walks the full census — all sixteen 4-bit states under all four modes, 64 rows — and the table is boring in the best possible way: every row obeys one of the four laws, every mode does something definite with every state, and not one don’t-care remains. That last clause deserves a pause, because it inverts 3.4’s habit. There, don’t-cares were *savings* — input combinations the specification let us ignore; here the two select lines are fully decoded on purpose, so there is no unspecified input to save on. A universal register has no don’t-care rows because a data path cannot afford an instruction that does nothing in particular.' },
  { kind: 'para', text: 'Numbers beat adjectives, so walk the pinned mixed-mode witness — four pulses, four different modes, one register. The register starts at 0110. Pulse 1, $s_1s_0 = 01$ with $SI_R = 1$: shift right — the 1 enters at bit 3, everything slides down one seat, and 0110 becomes 1011. Pulse 2, $s_1s_0 = 10$ with $SI_L = 0$: shift left — a 0 enters at bit 0 and 1011 becomes 0110. Pulse 3, $s_1s_0 = 00$: hold — the pulse arrives and nothing moves, 0110 stays 0110. Pulse 4, $s_1s_0 = 11$ with parallel input 1001: load — 0110 becomes 1001, all four bits in one pulse. The four pictures $0110 \\to 1011 \\to 0110 \\to 0110 \\to 1001$ are pinned, and the middle holds a small honesty: the right-then-left pair returns to 0110 only because the serial inputs happened to match the bits pushed out — the 0 that fell off the right end was replaced by $SI_L = 0$, and the 1 that entered at bit 3 fell back out at the top. Undo-by-accident is a property of this trace; the guaranteed round trip is circulation, which needs the loop closed.' },
  { kind: 'figure', caption: 'The universal register as a wiring diagram. One bit-slice: a 4-to-1 mode mux feeds $D_i$ of flip-flop $Q_i$, with its four inputs colour-matched to the four modes the $s_1s_0$ decode issues — $Q_i$ (00, hold), the right neighbour $Q_{i+1}$ (01, shift-right), the left neighbour $Q_{i-1}$ (10, shift-left), the parallel bit $I_i$ (11, load); at the end seats, bit 3 takes $SI_R$ and bit 0 takes $SI_L$. The strip runs the pinned mixed-mode witness: 0110 shifts right to 1011, shifts left back to 0110, holds, then loads 1001.', svg: dld71UniversalSvg() },
  { kind: 'para', text: 'Why call it universal? Because every row of the four-port census is a standing configuration of this one part, and so is every manoeuvre of this lesson. Park the select lines at 00 between loads and it is a PIPO storage register. Load 11 once, then read all four Q’s after four 01 pulses and it is a SIPO receiver — Section 3’s witness, played on a different instrument. Load 11 once, then pulse 10 four times and it is a PISO transmitter. Wire its SO back to its SI as in Section 4 and mode 01 becomes rotate-right — the rotation law is the universal register with one feedback wire. And because the mode is chosen *per pulse*, manoeuvres compose into programs: copy, rotate, serialize, deserialize, exchange two words through a third — each is a short sequence of four-symbol instructions, which is exactly the register-transfer idea that 7.4 formalises into a language, that Computer Organization and Architecture banks as the register file, and that chapter 9 will type as HDL shift operators. The price of the quartet is one 4-to-1 mux per bit — a modest gate bill by 2.4’s census — and it buys every data-path verb the machine has.' },
  { kind: 'callout', tone: 'warn', title: 'Two ends, two serial inputs — do not swap them', text: 'The universal register has a serial input at each end: $SI_R$ enters at the MSB side and belongs to shift-right; $SI_L$ enters at the LSB side and belongs to shift-left. Feed your line into the wrong end and every word arrives mirrored — a 1011 delivered LSB-first to the wrong end is read out as 1101, its left-to-right reversal. The same discipline governs the select lines: $s_1 s_0$ must be stable at the clock edge, exactly the setup requirement of 6.1’s triggering census — a mode changed mid-pulse is a race between gates, and a race is won by whichever wire happens to be shortest. The exam habit is worth forming now: before touching any register problem, write down which end is which.' },
  { kind: 'para', text: 'One more habit before the flagship, and it is the one this section has been quietly teaching: read a mode table by asking what the *select lines* do, never what the register wants — the register is always willing; the select lines decide. The next section exercises that habit at speed. It wires one full adder of 4.2 and one carry flip-flop of 6.1 between two shifting registers and lets the machine add serially — one bit, one carry, one pulse at a time — 4.3’s shift-and-add discipline compressed into a single bit-slice, with an overflow witness that shows where the fifth bit goes when four seats are full.' },
]

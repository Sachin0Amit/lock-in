import type { Block } from '../../../src/data/library/types'

function dld102TimingLadderSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const warn = '#d97706'
  const fam = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const label = (t: string, x: number | string, y: number, size: number, fill: string, anchor: string, extra = ''): string =>
    `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${extra === '' ? '' : ' ' + extra}>${t}</text>`
  const tri = (tx: number, ty: number, ang: number, fill: string): string => {
    const a = (ang * Math.PI) / 180
    const dx = Math.cos(a)
    const dy = Math.sin(a)
    const px = -dy
    const py = dx
    const x1 = tx - 9 * dx + 3.6 * px
    const y1 = ty - 9 * dy + 3.6 * py
    const x2 = tx - 9 * dx - 3.6 * px
    const y2 = ty - 9 * dy - 3.6 * py
    return `<path d="M ${tx.toFixed(1)} ${ty.toFixed(1)} L ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${fill}"/>`
  }
  const stages = [
    { w: 86.4, ns: '1.2 ns', name: 'inverter', col: accent },
    { w: 172.8, ns: '2.4 ns', name: '2-input AND', col: accent },
    { w: 172.8, ns: '2.4 ns', name: '2-input AND', col: accent },
    { w: 57.6, ns: '0.8 ns', name: 'register setup', col: accent2 },
  ]
  const tickX = [150, 236.4, 409.2, 582, 639.6]
  const tickL = ['0', '1.2', '3.6', '6.0', '6.8 ns']
  let out =
    '<svg viewBox="0 0 760 456" role="img" aria-label="The timing ladder: a register-to-register path of four serial terms — inverter 1.2 ns, two 2-input AND stages at 2.4 ns each, and register setup 0.8 ns — summing to 6.8 ns, so the period is at least 6.8 ns and the frequency at most about 147 MHz; beneath it, the banked 200-versus-70 nanosecond ripple-versus-synchronous law of chapter 7 with its honest reading.">'
  out += label('Craft 3 — the timing ladder: four serial terms, one sum', 24, 32, 14, ink, 'start', 'font-weight="600"')
  out += label('the register-to-register witness of the census, priced term by term', 24, 54, 11.5, muted, 'start')
  out += `<line x1="150" y1="100" x2="150" y2="232" stroke="${muted}" stroke-width="1.2" stroke-dasharray="4 3"/>`
  out += label('launch edge — t = 0', 150, 92, 10, muted, 'middle', halo)
  out += `<line x1="639.6" y1="100" x2="639.6" y2="232" stroke="${success}" stroke-width="1.4" stroke-dasharray="4 3"/>`
  out += label('capture edge', 639.6, 92, 10, success, 'middle', halo)
  let x = 150
  for (const s of stages) {
    out += `<rect x="${x}" y="150" width="${s.w}" height="60" fill="${s.col}" fill-opacity="0.12" stroke="${s.col}" stroke-width="1.4"/>`
    out += label(s.ns, (x + s.w / 2).toFixed(1), 186, 14, ink, 'middle', halo + ' font-weight="700"')
    out += label(s.name, (x + s.w / 2).toFixed(1), 232, 10.5, muted, 'middle', halo)
    x += s.w
  }
  for (let i = 0; i < tickX.length; i++) {
    out += `<line x1="${tickX[i]}" y1="118" x2="${tickX[i]}" y2="130" stroke="${ink}" stroke-width="1.2"/>`
    out += label(tickL[i], tickX[i], 112, 10, muted, 'middle')
  }
  out += `<rect x="36" y="150" width="96" height="60" rx="8" fill="${muted}" fill-opacity="0.10" stroke="${ink}" stroke-width="1.4"/>`
  out += label('register Q', 84, 174, 12, ink, 'middle', halo + ' font-weight="600"')
  out += label('launches the', 84, 191, 9.5, muted, 'middle', halo)
  out += label('path at t = 0', 84, 203, 9.5, muted, 'middle', halo)
  out += `<line x1="132" y1="180" x2="144" y2="180" stroke="${ink}" stroke-width="1.5"/>`
  out += tri(146, 180, 0, ink)
  out += `<rect x="652" y="150" width="100" height="60" rx="8" fill="${muted}" fill-opacity="0.10" stroke="${ink}" stroke-width="1.4"/>`
  out += label('register D', 702, 174, 12, ink, 'middle', halo + ' font-weight="600"')
  out += label('needs the answer', 702, 191, 9.5, muted, 'middle', halo)
  out += label('settled early', 702, 203, 9.5, muted, 'middle', halo)
  out += `<line x1="642" y1="180" x2="646" y2="180" stroke="${ink}" stroke-width="1.5"/>`
  out += tri(649, 180, 0, ink)
  out += label('1.2 ns + 2.4 ns + 2.4 ns + 0.8 ns', 150, 272, 13, ink, 'start', 'font-weight="600"')
  out += label('= 6.8 ns', 392, 272, 15, success, 'start', 'font-weight="700"')
  out += label('— the clock must wait for the whole chain', 490, 272, 11, muted, 'start')
  out += label('T ≥ 6.8 ns → f ≤ 1/6.8 ns ≈ 147 MHz — one division after the sum', 150, 296, 11.5, muted, 'start')
  out += `<rect x="24" y="320" width="712" height="128" rx="12" fill="none" stroke="${muted}" stroke-width="1.2" stroke-dasharray="6 4"/>`
  out += label('the banked 200-vs-70 law of 7.2 — the honest reading', 40, 344, 12, ink, 'start', 'font-weight="600"')
  out += label('census witnesses, not datasheet constants — the structure is the law', 40, 360, 10, muted, 'start')
  out += label('ripple', 40, 385, 11, ink, 'start', 'font-weight="600"')
  out += `<rect x="110" y="372" width="560" height="18" rx="4" fill="${warn}" fill-opacity="0.18" stroke="${warn}" stroke-width="1.2"/>`
  out += label('≈ 200 ns — the bucket line: stage delays stack', 122, 385, 10.5, ink, 'start', halo)
  out += label('sync', 40, 415, 11, ink, 'start', 'font-weight="600"')
  out += `<rect x="110" y="402" width="196" height="18" rx="4" fill="${success}" fill-opacity="0.18" stroke="${success}" stroke-width="1.2"/>`
  out += label('≈ 70 ns — one shared edge: the slowest stage + wiring', 314, 415, 10.5, ink, 'start')
  out += label('speed is bought with the shared clock; simplicity with patience — price it with whatever constants you are handed', 40, 438, 10, muted, 'start')
  out += '</svg>'
  return out
}

function dld102ComplementSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const danger = '#dc2626'
  const fam = 'ui-sans-serif, system-ui, sans-serif'
  const mono = 'ui-monospace, SFMono-Regular, Menlo, monospace'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const label = (t: string, x: number, y: number, size: number, fill: string, anchor: string, extra = ''): string =>
    `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${extra === '' ? '' : ' ' + extra}>${t}</text>`
  const bit = (t: string, x: number, y: number, size: number, fill: string, anchor: string, extra = ''): string =>
    `<text x="${x}" y="${y}" font-family="${mono}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${extra === '' ? '' : ' ' + extra}>${t}</text>`
  const tri = (tx: number, ty: number, ang: number, fill: string): string => {
    const a = (ang * Math.PI) / 180
    const dx = Math.cos(a)
    const dy = Math.sin(a)
    const px = -dy
    const py = dx
    const x1 = tx - 9 * dx + 3.6 * px
    const y1 = ty - 9 * dy + 3.6 * py
    const x2 = tx - 9 * dx - 3.6 * px
    const y2 = ty - 9 * dy - 3.6 * py
    return `<path d="M ${tx.toFixed(1)} ${ty.toFixed(1)} L ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${fill}"/>`
  }
  let out =
    '<svg viewBox="0 0 760 464" role="img" aria-label="The subtraction panel: on the left the negation ladder for 3 — 0011, invert to 1100, add one to reach 1101 — beside the two banked negation witnesses 0101 becoming 1011 and 1010 becoming 0110; on the right, the addition 0111 plus 1101 column by column with all four carries printed, the raw result (1)0100, the discarded carry crossed out in red, and the register answer 0100 = 4.">'
  out += label('Craft 4 — the subtraction panel: 7 − 3 on a four-bit register', 24, 32, 14, ink, 'start', 'font-weight="600"')
  out += label('subtraction rides the adder — negate, add, and let the smuggled 16 fall off the edge', 24, 54, 11.5, muted, 'start')
  out += `<line x1="312" y1="78" x2="312" y2="446" stroke="${muted}" stroke-width="1" stroke-dasharray="4 4"/>`
  out += `<rect x="40" y="92" width="250" height="34" rx="8" fill="none" stroke="${ink}" stroke-width="1.3"/>`
  out += bit('3 = 0011', 165, 114, 14, ink, 'middle', 'font-weight="600"')
  out += `<line x1="165" y1="126" x2="165" y2="146" stroke="${ink}" stroke-width="1.5"/>`
  out += tri(165, 148, 90, ink)
  out += label('invert every bit', 178, 140, 10, muted, 'start')
  out += `<rect x="40" y="152" width="250" height="34" rx="8" fill="${muted}" fill-opacity="0.06" stroke="${muted}" stroke-width="1.2"/>`
  out += bit('1100', 80, 174, 14, muted, 'middle', 'font-weight="600"')
  out += label("the 1's complement", 130, 174, 9.5, muted, 'start')
  out += `<line x1="165" y1="186" x2="165" y2="206" stroke="${ink}" stroke-width="1.5"/>`
  out += tri(165, 208, 90, ink)
  out += label('add one', 178, 200, 10, muted, 'start')
  out += `<rect x="40" y="212" width="250" height="36" rx="8" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1.4"/>`
  out += bit('1101 = −3', 105, 235, 15, ink, 'middle', halo + ' font-weight="700"')
  out += label("the two's complement", 165, 235, 9.5, accent2, 'start', halo)
  out += label('the same craft on the banked nibbles', 24, 284, 12, ink, 'start', 'font-weight="600"')
  out += bit('0101', 40, 312, 13, ink, 'start', 'font-weight="600"')
  out += label('= +5', 80, 312, 9.5, muted, 'start')
  out += label('→', 122, 312, 12, muted, 'middle')
  out += bit('1010', 136, 312, 13, muted, 'start')
  out += label('→', 186, 312, 12, muted, 'middle')
  out += bit('1011 = −5', 200, 312, 13, ink, 'start', 'font-weight="700"')
  out += label('invert', 122, 326, 8.5, muted, 'middle')
  out += label('add 1', 186, 326, 8.5, muted, 'middle')
  out += bit('1010', 40, 350, 13, ink, 'start', 'font-weight="600"')
  out += label('= −6', 80, 350, 9.5, muted, 'start')
  out += label('→', 122, 350, 12, muted, 'middle')
  out += bit('0101', 136, 350, 13, muted, 'start')
  out += label('→', 186, 350, 12, muted, 'middle')
  out += bit('0110 = +6', 200, 350, 13, ink, 'start', 'font-weight="700"')
  out += label('invert', 122, 364, 8.5, muted, 'middle')
  out += label('add 1', 186, 364, 8.5, muted, 'middle')
  out += label('each pair sums to (1)0000, leaving 0000:', 24, 392, 10.5, muted, 'start')
  out += label('a number plus its negation is nothing but the carry', 24, 408, 10.5, muted, 'start')
  out += label('the complement of the complement walks home:', 24, 428, 10, muted, 'start')
  out += label('1011 → 0100 → 0101, and 0110 → 1001 → 1010', 24, 444, 10, muted, 'start')
  out += label('the flagship addition — every column carries', 336, 92, 12, ink, 'start', 'font-weight="600"')
  out += label('carries:', 336, 126, 10, muted, 'start')
  out += label('1', 552, 134, 11, muted, 'middle', halo)
  out += label('1', 516, 134, 11, muted, 'middle', halo)
  out += label('1', 480, 134, 11, muted, 'middle', halo)
  out += label('7 =', 340, 164, 12, ink, 'start')
  out += bit('0', 480, 164, 19, ink, 'middle', 'font-weight="600"')
  out += bit('1', 516, 164, 19, ink, 'middle', 'font-weight="600"')
  out += bit('1', 552, 164, 19, ink, 'middle', 'font-weight="600"')
  out += bit('1', 588, 164, 19, ink, 'middle', 'font-weight="600"')
  out += label('+', 452, 194, 15, ink, 'middle', 'font-weight="700"')
  out += label('−3 =', 340, 194, 12, ink, 'start')
  out += bit('1', 480, 194, 19, ink, 'middle', 'font-weight="600"')
  out += bit('1', 516, 194, 19, ink, 'middle', 'font-weight="600"')
  out += bit('0', 552, 194, 19, ink, 'middle', 'font-weight="600"')
  out += bit('1', 588, 194, 19, ink, 'middle', 'font-weight="600"')
  out += `<line x1="420" y1="204" x2="620" y2="204" stroke="${ink}" stroke-width="1.6"/>`
  out += bit('0', 480, 236, 19, ink, 'middle', 'font-weight="700"')
  out += bit('1', 516, 236, 19, ink, 'middle', 'font-weight="700"')
  out += bit('0', 552, 236, 19, ink, 'middle', 'font-weight="700"')
  out += bit('0', 588, 236, 19, ink, 'middle', 'font-weight="700"')
  out += `<rect x="428" y="218" width="40" height="28" rx="6" fill="${danger}" fill-opacity="0.08" stroke="${danger}" stroke-width="1.5" stroke-dasharray="5 4"/>`
  out += bit('(1)', 448, 238, 15, danger, 'middle', halo + ' font-weight="700"')
  out += `<line x1="433" y1="241" x2="463" y2="223" stroke="${danger}" stroke-width="2.2"/>`
  out += label('discarded — worth 16', 448, 262, 9.5, danger, 'middle', halo)
  out += `<rect x="428" y="276" width="220" height="30" rx="8" fill="${success}" fill-opacity="0.10" stroke="${success}" stroke-width="1.4"/>`
  out += label('the register keeps 0100 = 4', 538, 296, 12.5, success, 'middle', halo + ' font-weight="700"')
  out += label('in five bits the sum is 10100 = 20 = 16 + 4 — the method added the 16', 336, 330, 10.5, muted, 'start')
  out += label('the 16 the complement smuggled in comes back off on the carry line', 336, 346, 10.5, muted, 'start')
  out += label('the register keeps 0100, which reads 4 — no subtractor ever ran', 336, 362, 10.5, ink, 'start')
  out += label('the range check first: four bits name −8..+7, so −3 and 4 both fit', 336, 392, 10, muted, 'start')
  out += label('the honest boundary: 1011 + 0110 = (1)0001 keeps its carry — that sum', 336, 410, 10, muted, 'start')
  out += label('earned its five bits; a smuggle is not an answer bit', 336, 428, 10, muted, 'start')
  out += '</svg>'
  return out
}

// ======================================================================
// SECTION 4 — Craft 3: timing analysis
// ======================================================================
export const blocks102b: Block[] = [
  { kind: 'heading', text: 'Craft 3 — timing analysis' },
  {
    kind: 'para',
    text: "The examiner owns a stopwatch, and this is the craft that pays for it. Every timing question in the subject is one sentence wearing different clothes: **when is the answer ready?** The tool is 7.2's delay arithmetic, and it fits in a line — a register-to-register path is ready only after every serial stage on it has resolved, and the receiving register still demands to be shown the answer early. Sum the delays of every stage the signal crosses, add the setup time of the register that catches it, and set the total against the clock's period: $T \\ge t_{path}$, so the maximum clock frequency is $1/t_{path}$. That single inequality is the whole craft. Everything else is bookkeeping — and honesty about where the numbers came from, which is exactly where this craft's trap lives.",
  },
  {
    kind: 'para',
    text: "Before our own witness, the banked law — stated in chapter 7, restated on 10.1's map, and now due its honest reading. A ripple counter walks its carry from flip-flop to flip-flop like a bucket line: no shared clock edge on the stages, gloriously simple wiring, but the delays stack — about 200 ns to settle in the census example. Its synchronous cousin clocks every flip-flop together and waits only for the slowest single stage plus the wiring — about 70 ns. Ripple is simpler to build; synchronous is faster to settle. That is the 200-vs-70 law. Now read it the honest way, because this book has never once sold you a romance: the two constants are census witnesses from one worked example of chapter 7, not physical constants of counters everywhere. A different machine on a different technology prints different numbers — and an examiner who wants the craft will hand you fresh ones on purpose.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The honest reading of 200-vs-70',
    text: "What generalizes is the structure of the trade, never the constants. Ripple's settle time grows with every added stage, because delays in series add — that is the bucket line's whole character. Synchronous settle time is set by the slowest single stage plus the wiring, because one shared edge carries every stage at once — adding stages does not stack it higher. Speed is bought with a shared clock line and the logic to drive it; simplicity is bought with patience. So quote the trade, price it with whatever constants you are handed, and never inherit a number that was not given to you. The book's 200 and 70 are witnesses to a shape, and the shape — stacked versus shared — is the law.",
  },
  {
    kind: 'para',
    text: "Now our own worked witness, at gate scale — the same craft, one register apart instead of four flip-flops apart. A launching register feeds one inverter, whose delay is 1.2 ns; the inverter's output feeds a first 2-input AND stage at 2.4 ns; that output feeds a second 2-input AND stage at 2.4 ns; and the second AND's output arrives at the D input of a receiving register whose setup requirement is 0.8 ns. Four numbers, one chain — and the examiner's ask writes itself: what is the minimum clock period, and what is the maximum clock frequency this path permits? The figure prices the chain term by term, and the illustration makes you do the arithmetic once by hand, the way the paper will.",
  },
  {
    kind: 'figure',
    caption: "The timing ladder: the witness path priced term by term — inverter 1.2 ns, two serial 2-input AND stages at 2.4 ns each, and the receiving register's setup at 0.8 ns — summing to 6.8 ns between the launch edge and the capture edge, so $T \\ge 6.8$ ns and $f \\le 1/(6.8\\ \\text{ns}) \\approx 147$ MHz. Beneath: the banked 200-vs-70 ns law of 7.2 in its honest reading.",
    svg: dld102TimingLadderSvg(),
  },
  {
    kind: 'formula',
    name: 'The register-to-register path sum',
    latex: 't_{path} = t_{inv} + t_{AND_1} + t_{AND_2} + t_{setup} = 1.2 + 2.4 + 2.4 + 0.8 = 6.8\\ \\text{ns}',
    note: "Every term is serial — each stage's output is the next stage's input, so the delays add — and the setup is the receiving register's price for a safe capture, not a gate delay. The clock must respect the whole sum: $T \\ge 6.8$ ns, hence $f \\le 1/(6.8\\ \\text{ns}) \\approx 147$ MHz.",
  },
  {
    kind: 'example',
    title: 'Illustration 3. Price the witness path',
    steps: [
      "Take the path exactly as drawn: register $Q$ through an inverter at 1.2 ns, into a first 2-input AND at 2.4 ns, into a second 2-input AND at 2.4 ns, arriving at register $D$ whose setup is 0.8 ns.",
      "So, sum the combinational stages first: the inverter resolves at 1.2 ns, the first AND cannot settle before its input does and resolves at $1.2 + 2.4 = 3.6$ ns, the second AND resolves at $3.6 + 2.4 = 6.0$ ns. Six nanoseconds of gates.",
      "Now, add the register's demand: $D$ must see the settled answer 0.8 ns before its capturing edge, so that edge cannot come earlier than $6.0 + 0.8 = 6.8$ ns after the launch.",
      "Check for anything forgotten: all four terms are serial — no two stages overlap, because each feeds the next — and the setup belongs on the path because the register is part of the path. A fuller datasheet would add the launching register's clk-to-$Q$ delay; this census keeps four terms, and a paper that wants the fifth will hand you its number.",
      "Hence $T \\ge 6.8$ ns and $f \\le 1/(6.8\\ \\text{ns}) \\approx 147$ MHz — one division, and that division is the arithmetic the examiner actually grades.",
    ],
  },
  {
    kind: 'derivation',
    title: 'Why the setup belongs in the sum',
    statement: "The 0.8 ns term is not a gate delay — it is the receiving register's price for a safe capture, and the path is not done until it is paid.",
    steps: [
      {
        label: 'Launch at the edge',
        formula: 't = 0: \\text{register } Q \\text{ launches}',
        explanation: "the clock edge fires the launching register, and from this instant the combinational chain owns the signal — 6.1's edge-triggering is what makes the instant a single, nameable point.",
      },
      {
        label: 'Resolve stage by stage',
        formula: '1.2 \\to 3.6 \\to 6.0\\ \\text{ns}',
        explanation: 'each stage resolves only after its input is stable: the inverter at 1.2 ns, the first AND at 3.6 ns, the second at 6.0 ns — 7.2\u2019s bucket line at gate scale.',
      },
      {
        label: 'Pay the setup',
        formula: '6.0 + 0.8 = 6.8\\ \\text{ns}',
        explanation: "the receiving register samples its D input at the capturing edge only if that input has been stable for 0.8 ns before it, so the earliest lawful capture sits 6.8 ns after launch.",
      },
    ],
    result: 'The minimum period is 6.8 ns — the combinational chain plus the register\u2019s price — and the maximum frequency is about 147 MHz.',
  },
  {
    kind: 'table',
    caption: "The term ledger of the witness path — and what the careless sum prints when each term is dropped. Every dropped term is a machine that fails at an edge it was promised it could meet.",
    head: ['The term', 'Delay', 'Why it is serial', 'If you drop it, you print'],
    rows: [
      ['the inverter', '1.2 ns', "its output is the first AND's input — nothing starts until it resolves", '5.6 ns — a path that fails at the first edge'],
      ['the first AND (2-input)', '2.4 ns', "its output is the second AND's input", '4.4 ns ($1.2 + 2.4 + 0.8$) — half the logic vanished'],
      ['the second AND (2-input)', '2.4 ns', "its output is the register's D", '4.4 ns ($1.2 + 2.4 + 0.8$) — the answer arrives before it exists'],
      ['the register setup', '0.8 ns', 'the capture needs the answer stable before the edge', '6.0 ns ($1.2 + 2.4 + 2.4$) — the classic forgotten term'],
      ['the whole path', '6.8 ns', 'serial terms add, and the budget must cover them all', '$T \\ge 6.8$ ns, so $f \\le 1/(6.8\\ \\text{ns}) \\approx 147$ MHz'],
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The forgotten term and the parallel eyes',
    text: "The classic timing death is not misadding — it is a term that never reaches the paper. Setup is the favourite casualty: a path summed without its 0.8 ns prints 6.0 ns, a clock gets chosen off the wrong number, and the machine fails exactly at the edge it was supposed to meet, silently, once in every while. The mirror error is just as fatal: adding stages that run in parallel. Only the chain of stages that actually feed each other counts — two ANDs fed from the same node and merged by an OR contribute one AND's delay, because the slowest branch prices the path, not the sum of branches. The discipline never changes: draw the path as a chain, label every link with its delay, add the chain, then divide. 7.2's law prices the trade at counter scale, this ledger prices it at gate scale, and 9.3's timing report will price it per path with a slack column — the same arithmetic three times, and the machine does the last one for you.",
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Critical path',
        def: 'the slowest register-to-register chain in a machine — the one the clock must wait for; every other path finishes early, and its margin is called slack.',
      },
      {
        term: 'Setup time',
        def: 'the stretch before the capturing edge for which a register\u2019s input must be stable — the last term of the path sum, the classic forgotten one, and the price of 6.1\u2019s edge-triggering.',
      },
      {
        term: 'Maximum clock frequency',
        def: 'the reciprocal of the critical path\u2019s period bound, $f \\le 1/t_{path}$ — for the census witness, $1/(6.8\\ \\text{ns}) \\approx 147$ MHz.',
      },
      {
        term: 'Ripple-versus-synchronous trade',
        def: 'the banked 200-vs-70 ns law of 7.2: stacked stage delays against one shared clock edge — the constants are census witnesses, the stacking-versus-sharing structure is the law.',
      },
    ],
  },
  {
    kind: 'para',
    text: "Three crafts banked — the map, the counter, the clock's arithmetic. The fourth is the fastest money in the subject: the examiner writes two binary words and a minus sign, and ninety seconds later you should be writing a single nibble. It is also the oldest craft in the book — chapter 1 taught it before chapter 2 knew what a gate was — and it earns its place in the census because no later chapter ever repealed it: the ALU of 10.1's machine subtracts by this very method, every cycle of its life.",
  },
  // ======================================================================
  // SECTION 5 — Craft 4: number-system arithmetic
  // ======================================================================
  { kind: 'heading', text: 'Craft 4 — number-systems arithmetic' },
  {
    kind: 'para',
    text: "The tool is 1.3's complement method, and its law is one line: to negate an $n$-bit word, invert every bit and add one; to subtract, add the negation and let the carry fall off the register. In symbols, $A - B = A + \\overline{B} + 1$ on an $n$-bit register. The register's width is the whole secret: an $n$-bit word can name $2^n$ values, and two's complement spends them as $-2^{n-1}$ through $+2^{n-1} - 1$ — for four bits, $-8$ through $+7$. Subtraction then needs no subtractor: 4.2's adder does all the work, which is exactly why the ALU's heart on 10.1's data path is an adder and nothing else.",
  },
  {
    kind: 'formula',
    name: 'The complement method',
    latex: 'A - B \\;=\\; A + \\overline{B} + 1 \\pmod{2^n}',
    note: 'Negate by invert-plus-one, add, and discard the carry-out: on an $n$-bit register the discarded carry is worth $2^n$ — the amount the method smuggled in to turn subtraction into addition. For 4-bit words the smuggle is 16.',
  },
  {
    kind: 'para',
    text: "Run the negation law twice on the banked nibbles before the flagship — the examiner's warm-up, and the census's own witnesses. To negate 0101: invert to 1010, add one, and 1011 is the answer — which reads $-5$, and checks itself: $0101 + 1011 = (1)0000$, a number plus its negation leaving nothing but the carry. To negate 1010: invert to 0101, add one, and 0110 is the answer — which reads $+6$, because 1010 was already the name of $-6$; negating a negative hands back a positive, and the register never noticed. Both checks land on the same nothing: the two witnesses pass through each other's front rooms — 0101's intermediate 1010 is the second witness's starting word — and that symmetry is not a coincidence; it is the complement of the complement walking home.",
  },
  {
    kind: 'para',
    text: "Now the flagship: $7 - 3$ in 4-bit two's complement, every intermediate printed, because the examiner does not ask you to believe the method — the method shows its books. Negate the 3: it is 0011; inverted it is 1100; plus one it is 1101, which is $-3$'s lawful four-bit name, and the range check passes before anything moves ($-8 \\le -3 \\le +7$). Then add the operands: $0111 + 1101$. Column by column every position carries — 1 and 1 make 10; 1, 0 and 1 make 10; 1, 1 and 1 make 11; 0, 1 and 1 make 10 — and the raw five-bit truth is $(1)0100$. The register is four bits wide. The carry-out is worth sixteen, sixteen is exactly what the method smuggled in, so discard it — and the register reads 0100, which is 4. Seven minus three is four, and the machine never subtracted at all.",
  },
  {
    kind: 'figure',
    caption: "The subtraction panel: left, the negation ladder for 3 — 0011, invert to 1100, add one to reach 1101 — beside the two banked negation witnesses, 0101 → 1011 and 1010 → 0110, each pair summing to (1)0000; right, the flagship addition $0111 + 1101$ column by column with every carry printed, the raw result $(1)0100$, the discarded carry — worth $2^4 = 16$ — crossed out, and the register's answer 0100 = 4.",
    svg: dld102ComplementSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 4. Run 7 − 3 with the books open',
    steps: [
      'Take the subtrahend first: $3 = 0011$ in four bits.',
      "So, negate it: invert to 1100 — that is the 1's complement, one step short — then add one: 1101. That is $-3$ in 4-bit two's complement, and the range check passes before anything moves: $-8 \\le -3 \\le +7$.",
      'Now, add: $0111 + 1101$, column by column from the right — $1+1$ carries, $1+0+1$ carries, $1+1+1$ carries, $0+1+1$ carries — every column produces a carry, and the raw sum is $(1)0100$.',
      'Check the discard honestly: in full width the sum is $10100 = 20 = 16 + 4$; the method added 16 (the $2^4$ the complement smuggled in), so the 16 comes back off on the carry line and the four-bit register keeps 0100.',
      'Hence $0100 = 4 = 7 - 3$, done entirely by an adder — the reason 4.2\u2019s adder sits at the ALU\u2019s heart, with 5.2\u2019s mux tree only choosing what feeds it.',
    ],
  },
  {
    kind: 'derivation',
    title: 'Why discarding the carry is lawful — and when it is not',
    statement: 'The discarded carry is not a trick; it is modular arithmetic. But it is lawful only when the method put it there.',
    steps: [
      {
        label: 'The smuggle',
        formula: '\\overline{B} + 1 = 2^n - B',
        explanation: 'inverting an $n$-bit word gives $2^n - 1 - B$, and adding one gives $2^n - B$: adding the complement is adding $2^n$ in disguise — for four bits, 16.',
      },
      {
        label: 'The register counts mod 16',
        formula: 'A + (2^n - B) \\equiv A - B \\pmod{2^n}',
        explanation: 'an $n$-bit register cannot tell $A - B$ from $A - B + 2^n$; the extra $2^n$ rides the carry-out, and dropping it is not losing information but refusing to store a zero.',
      },
      {
        label: 'The honest boundary',
        formula: '1011 + 0110 = (1)0001',
        explanation: "chapter 7's serial-adder witness: as unsigned words, $1011 + 0110$ is seventeen, and the carry-out is the answer's fifth bit — there, keeping the carry is the duty, because the sum genuinely earned five bits. Discard the carry when the method smuggled it in; keep it when the arithmetic earned it.",
      },
    ],
    result: 'Discard the carry because it is $2^n$ and the register counts modulo $2^n$; keep it when the true answer has $n+1$ bits. The range polices the rest: four bits name $-8$ through $+7$, and a landing outside that window is overflow — the one result the method cannot hide.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Where complement marks die',
    text: "Two deaths account for nearly every lost mark in this craft, and both are bookkeeping slips rather than idea failures. Death one: stop at the 1's complement — negate 3 as 1100 and the sum runs $0111 + 1100 = (1)0011$, which reads 3: you have computed $7 - 4$, because 1100 is minus four, not minus three; the missing +1 is the whole difference. Death two: keep the carry — read $(1)0100$ as twenty and hand the examiner a five-bit answer to a four-bit question; sixteen of those twenty is the smuggle coming home, not part of the result. Write the ritual as a fixed chain — invert, add one, add, discard — and the deaths cannot happen: the ritual is the craft, and it runs in ninety seconds.",
  },
  {
    kind: 'terms',
    items: [
      {
        term: "Two's complement",
        def: 'the $n$-bit naming that spends $2^n$ codes as $-2^{n-1}$ through $+2^{n-1} - 1$ — for four bits, −8 through +7; negate by inverting and adding one.',
      },
      {
        term: "One's complement",
        def: 'inversion alone, $2^n - 1 - B$ — the intermediate stop, one step short of negation and the census\u2019s favourite trap: 1100 is the 1\u2019s complement of 0011, worth −4, not −3.',
      },
      {
        term: 'Discarded carry',
        def: 'the carry-out worth $2^n$ that the complement method smuggled in; dropping it on an $n$-bit register is bookkeeping, not loss — the 16 leaves the four-bit witness exactly as it entered.',
      },
      {
        term: 'Overflow',
        def: 'a result outside the width\u2019s range — four bits name −8 through +7 in two\u2019s complement, and a landing outside that window cannot be represented; the honest answer names it rather than hiding it.',
      },
    ],
  },
  {
    kind: 'para',
    text: "Four crafts are banked, and the census has one arm left — the modern one, where the paper stops handing you circuits and starts handing you descriptions. There the questions are not 'what does this gate do' but 'what does this sentence become, and what does the report say it cost?' — and the answer runs through the stations of 9.3, each with its verifier standing guard. The fifth craft closes the census, and the close assembles all five onto a single page you should be able to rebuild from memory.",
  },
]

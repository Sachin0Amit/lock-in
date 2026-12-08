import type { Block } from '../../../src/data/library/types'

// ---------------------------------------------------------------------------
// Seat 7.5 — part A (sections 1-2 of the arc): the timing problem stated
// (control units need distinguishable one-interval phases); the ring counter —
// the pinned trace 1000 -> 0100 -> 0010 -> 0001 -> 1000, the zero-decoder
// economy, the duty law, the honest lockout audit (the 6-orbit census
// 1, 1, 2, 4, 4, 4) and the clear-then-preset ritual.
// Builders defined here: dld75RingSvg (PLACED in this part) and
// dld75JohnsonSvg (placed by part b, which CALLS it). CS RUN 30 swarm.
// ---------------------------------------------------------------------------

// The ring trace panel: CP with pulses 0..7 numbered, and the four flip-flop
// outputs Q3..Q0 on the shared x-grid — the single stored 1 walks one stage
// per pulse, so each output is high exactly one interval in four. The inset
// sorts all sixteen words into the six orbits of the rotate-right map
// (sizes 1, 1, 2, 4, 4, 4), with the ring orbit boxed and the adjacent-pair
// orbit — where a stray 0110 circulates forever — flagged.
export function dld75RingSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const grid = '#94a3b8'
  const warn = '#d97706'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const x0 = 72, x1 = 558, iw = 54 // 9 columns: the preset interval + 8 pulse intervals
  const wave = (highs: [number, number][], yH: number, yL: number): string => {
    let p = `M ${x0} ${yL}`
    for (const [a, b] of highs) p += ` H ${a} V ${yH} H ${b} V ${yL}`
    return p + ` H ${x1}`
  }
  const rise = (k: number) => x0 + iw * (k + 1) // rising edge of pulse k
  let s = ''
  s += `<svg viewBox="0 0 880 470" role="img" aria-label="Ring counter timing chart: CP with pulses 0 to 7 numbered, and outputs Q3, Q2, Q1, Q0 on a shared grid — the single stored 1 walks 1000 to 0100 to 0010 to 0001 and back to 1000, each output high exactly one interval in four; the inset lists the six orbits of the rotate-right map, sizes 1, 1, 2, 4, 4 and 4, with the ring orbit highlighted and the adjacent-pair orbit containing 0110 flagged">`
  s += `<text x="315" y="22" text-anchor="middle" ${font} font-size="13" font-weight="600" fill="${ink}" ${halo}>The ring counter — one circulating 1, four phases</text>`
  s += `<text x="315" y="39" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>each Q is high exactly one interval in four — the duty law, drawn</text>`
  // shared grid: one boundary per column edge
  for (let k = 0; k <= 8; k++) {
    const gx = x0 + iw * k
    s += `<line x1="${gx}" y1="44" x2="${gx}" y2="292" stroke="${grid}" stroke-width="0.75" stroke-opacity="0.35"></line>`
  }
  // CP: step squares, high 27 px per pulse
  let cp = `M ${x0} 82`
  for (let k = 0; k < 8; k++) {
    const x = rise(k)
    cp += ` H ${x} V 46 H ${x + 27} V 82`
  }
  cp += ` H ${x1}`
  s += `<path d="${cp}" fill="none" stroke="${ink}" stroke-width="1.8" stroke-linejoin="round"></path>`
  for (let k = 0; k < 8; k++) {
    s += `<text x="${rise(k) + 13}" y="100" text-anchor="middle" ${font} font-size="10.5" font-weight="600" fill="${ink}" ${halo}>${k}</text>`
    s += `<circle cx="${rise(k)}" cy="64" r="3.2" fill="${accent}"></circle>`
  }
  // flip-flop waveforms, top to bottom Q3..Q0 — the 1 walks down the panel
  const traces: { label: string; yH: number; yL: number; highs: [number, number][] }[] = [
    { label: 'Q3 · T0', yH: 126, yL: 162, highs: [[x0, 126], [288, 342], [504, 558]] },
    { label: 'Q2 · T1', yH: 168, yL: 204, highs: [[126, 180], [342, 396]] },
    { label: 'Q1 · T2', yH: 210, yL: 246, highs: [[180, 234], [396, 450]] },
    { label: 'Q0 · T3', yH: 252, yL: 288, highs: [[234, 288], [450, 504]] },
  ]
  for (const t of traces) {
    s += `<path d="${wave(t.highs, t.yH, t.yL)}" fill="none" stroke="${ink}" stroke-width="1.8" stroke-linejoin="round"></path>`
    s += `<text x="64" y="${(t.yH + t.yL) / 2 + 4}" text-anchor="end" ${font} font-size="12.5" font-weight="600" fill="${ink}" ${halo}>${t.label}</text>`
  }
  s += `<text x="64" y="68" text-anchor="end" ${font} font-size="12.5" font-weight="600" fill="${ink}" ${halo}>CP</text>`
  // the register word under each column — the pinned trace, twice round
  s += `<text x="64" y="312" text-anchor="end" ${font} font-size="11.5" font-style="italic" fill="${muted}" ${halo}>state</text>`
  const states = ['1000', '0100', '0010', '0001', '1000', '0100', '0010', '0001', '1000']
  for (let k = 0; k < 9; k++) {
    s += `<text x="${x0 + iw * k + iw / 2}" y="312" text-anchor="middle" ${font} font-size="10.5" font-weight="600" fill="${ink}" ${halo}>${states[k]}</text>`
  }
  s += `<text x="315" y="338" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>one phase high in every interval — the four phases partition the clock</text>`
  // ---- inset: the orbit census of the rotate-right map ----
  s += `<rect x="576" y="34" width="292" height="414" rx="10" fill="${accent}" fill-opacity="0.05" stroke="${accent}" stroke-opacity="0.35" stroke-width="1"></rect>`
  s += `<text x="722" y="60" text-anchor="middle" ${font} font-size="13" font-weight="600" fill="${ink}" ${halo}>Orbit census — the rotate-right map</text>`
  s += `<text x="722" y="78" text-anchor="middle" ${font} font-size="10.5" fill="${muted}" ${halo}>16 states, 6 orbits — sizes 1, 1, 2, 4, 4, 4</text>`
  const orbits: { badge: string; walk: string; note: string; style: 'base' | 'ring' | 'warn' }[] = [
    { badge: 'size 1', walk: '0000', note: 'weight 0 — a fixed point', style: 'base' },
    { badge: 'size 1', walk: '1111', note: 'weight 4 — a fixed point', style: 'base' },
    { badge: 'size 2', walk: '1010 → 0101', note: 'the alternating pair', style: 'base' },
    { badge: 'size 4', walk: '1000 → 0100 → 0010 → 0001', note: 'single 1 — the ring itself', style: 'ring' },
    { badge: 'size 4', walk: '1110 → 0111 → 1011 → 1101', note: 'single 0 — the ring’s mirror', style: 'base' },
    { badge: 'size 4', walk: '1100 → 0110 → 0011 → 1001', note: 'adjacent pairs — 0110 is stranded', style: 'warn' },
  ]
  for (let i = 0; i < orbits.length; i++) {
    const o = orbits[i]
    const ry = 90 + 51 * i
    const fill = o.style === 'ring' ? accent : o.style === 'warn' ? warn : muted
    const fo = o.style === 'ring' ? 0.1 : o.style === 'warn' ? 0.08 : 0.05
    const so = o.style === 'ring' ? 1 : o.style === 'warn' ? 0.8 : 0.45
    const sw = o.style === 'ring' ? 1.4 : o.style === 'warn' ? 1.2 : 1
    s += `<rect x="588" y="${ry}" width="268" height="46" rx="6" fill="${fill}" fill-opacity="${fo}" stroke="${o.style === 'base' ? grid : fill}" stroke-opacity="${so}" stroke-width="${sw}"></rect>`
    s += `<rect x="596" y="${ry + 10}" width="46" height="26" rx="6" fill="none" stroke="${o.style === 'base' ? grid : fill}" stroke-opacity="${o.style === 'base' ? 0.7 : 0.9}" stroke-width="1.1"></rect>`
    s += `<text x="619" y="${ry + 27}" text-anchor="middle" ${font} font-size="9.5" font-weight="600" fill="${o.style === 'base' ? muted : fill}" ${halo}>${o.badge}</text>`
    s += `<text x="650" y="${ry + 22}" ${font} font-size="11" font-weight="600" fill="${ink}" ${halo}>${o.walk}</text>`
    s += `<text x="650" y="${ry + 39}" ${font} font-size="10" fill="${o.style === 'warn' ? warn : muted}" ${halo}>${o.note}</text>`
  }
  s += `<text x="722" y="412" text-anchor="middle" ${font} font-size="11.5" font-weight="600" fill="${ink}" ${halo}>1 + 1 + 2 + 4 + 4 + 4 = 16 states</text>`
  s += `<text x="722" y="430" text-anchor="middle" ${font} font-size="10" font-style="italic" fill="${muted}" ${halo}>rotation preserves weight — orbits never mix</text>`
  s += `</svg>`
  return s
}

// The Johnson switch-tail staircase: CP with pulses 0..15 numbered and the
// four outputs Q3..Q0 on the shared grid — with SI = Q0′ the register walks
// 0000, 1000, 1100, 1110, 1111, 0111, 0011, 0001 and back to 0000, so each
// stage rises one pulse after the one above it: a staircase, two laps drawn.
// Defined here per the registry; PLACED by part b of this seat.
export function dld75JohnsonSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const grid = '#94a3b8'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const x0 = 84, x1 = 866, iw = 46 // 17 columns: the 0000 interval + 16 pulse intervals
  const wave = (highs: [number, number][], yH: number, yL: number): string => {
    let p = `M ${x0} ${yL}`
    for (const [a, b] of highs) p += ` H ${a} V ${yH} H ${b} V ${yL}`
    return p + ` H ${x1}`
  }
  const rise = (k: number) => x0 + iw * (k + 1) // rising edge of pulse k
  let s = ''
  s += `<svg viewBox="0 0 880 356" role="img" aria-label="Johnson switch-tail timing chart over 16 pulses: CP numbered 0 to 15 and outputs Q3, Q2, Q1, Q0 on a shared grid — each stage rises one pulse after the one above it, walking 0000, 1000, 1100, 1110, 1111, 0111, 0011, 0001 and back to 0000, two full laps drawn">`
  s += `<text x="475" y="22" text-anchor="middle" ${font} font-size="13" font-weight="600" fill="${ink}" ${halo}>The Johnson switch-tail — the staircase walk</text>`
  s += `<text x="475" y="39" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>SI = Q0′: the complement of the tail feeds the head — 8 states per lap, two laps drawn</text>`
  for (let k = 0; k <= 16; k++) {
    const gx = x0 + iw * k
    s += `<line x1="${gx}" y1="44" x2="${gx}" y2="292" stroke="${grid}" stroke-width="0.75" stroke-opacity="0.35"></line>`
  }
  let cp = `M ${x0} 82`
  for (let k = 0; k < 16; k++) {
    const x = rise(k)
    cp += ` H ${x} V 46 H ${x + 23} V 82`
  }
  cp += ` H ${x1}`
  s += `<path d="${cp}" fill="none" stroke="${ink}" stroke-width="1.8" stroke-linejoin="round"></path>`
  for (let k = 0; k < 16; k++) {
    s += `<text x="${rise(k) + 11.5}" y="100" text-anchor="middle" ${font} font-size="10.5" font-weight="600" fill="${ink}" ${halo}>${k}</text>`
    s += `<circle cx="${rise(k)}" cy="64" r="3.2" fill="${accent}"></circle>`
  }
  const traces: { label: string; yH: number; yL: number; highs: [number, number][] }[] = [
    { label: 'Q3', yH: 126, yL: 162, highs: [[130, 314], [498, 682]] },
    { label: 'Q2', yH: 168, yL: 204, highs: [[176, 360], [544, 728]] },
    { label: 'Q1', yH: 210, yL: 246, highs: [[222, 406], [590, 774]] },
    { label: 'Q0', yH: 252, yL: 288, highs: [[268, 452], [636, 820]] },
  ]
  for (const t of traces) {
    s += `<path d="${wave(t.highs, t.yH, t.yL)}" fill="none" stroke="${ink}" stroke-width="1.8" stroke-linejoin="round"></path>`
    s += `<text x="76" y="${(t.yH + t.yL) / 2 + 4}" text-anchor="end" ${font} font-size="12.5" font-weight="600" fill="${ink}" ${halo}>${t.label}</text>`
  }
  s += `<text x="76" y="68" text-anchor="end" ${font} font-size="12.5" font-weight="600" fill="${ink}" ${halo}>CP</text>`
  s += `<text x="76" y="312" text-anchor="end" ${font} font-size="11.5" font-style="italic" fill="${muted}" ${halo}>state</text>`
  const words = ['0000', '1000', '1100', '1110', '1111', '0111', '0011', '0001', '0000', '1000', '1100', '1110', '1111', '0111', '0011', '0001', '0000']
  for (let k = 0; k < 17; k++) {
    s += `<text x="${x0 + iw * k + iw / 2}" y="312" text-anchor="middle" ${font} font-size="10" font-weight="600" fill="#475569" ${halo}>${words[k]}</text>`
  }
  s += `<text x="475" y="338" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>each Q rises one pulse after the one above it — every trace is high 4 of every 8 pulses</text>`
  s += `</svg>`
  return s
}

export const blocks75a: Block[] = [
  { kind: 'heading', text: '7.5 Why Machines Need Timed Phases' },
  { kind: 'para', text: 'Lesson 7.4 ended with a program. Two lines of register-transfer language — $T_0$: $R2 \\leftarrow R1$, then $T_1$: $R1 \\leftarrow R1 + R1$ — copied a word and then doubled it, and the doubling was pure arithmetic: $0101 + 0101 = 1010$. But the two lines were written against a promise the book had not yet cashed: where do $T_0$ and $T_1$ come from? A control unit is the same promise at scale. To run any program it must fetch, then decode, then execute, then write the result back — step 1, then step 2, then step 3, in that order, lap after lap — and each step is a bundle of micro-operations that must be commanded on at its moment and commanded off before the next step begins. The machine needs a row of signals that take turns, and this lesson builds them.' },
  { kind: 'para', text: 'State the requirements precisely, because the precision decides the hardware. A **timing signal** — call them $T_0, T_1, T_2, \\ldots$ — must be *on for exactly one clock interval*: one full pulse of the master clock, so that a micro-operation is commanded once and completely, never twice and never half-way. It must be *distinguishable* from its neighbours: $T_0$ high while $T_1$ and $T_2$ stay low, so that no two steps of the program fire together. And it must *repeat*: the phases come back in the same order every lap, because programs are loops. The fraction of its period that a signal spends high is its **duty cycle** — on time divided by period — and a phase generator is duty-poor by design: with $n$ phases taking turns, each carries duty $1/n$. The problem of this lesson is therefore fixed: manufacture $n$ such phases from the least hardware, and then audit the machine honestly.' },
  { kind: 'para', text: 'Two instruments solve it, and they rhyme with everything the chapter has built. The first is the **ring family**: a shift register — 7.1’s row of flip-flops, shifting one stage per pulse — closed into a circle by feeding the serial output back to the serial input, so that a single stored 1 circulates forever and every stage’s output is directly one phase. The second is the **counter-plus-decoder family**: 7.2’s counter walks a register through its codes while 5.3’s decoder stands beside it, translating each code into exactly one asserted output line. The ring spends flip-flops to save gates; the counter-plus-decoder spends gates to save flip-flops. The chapter’s title word lands here: a machine that repeats a cycle of length $n$ is a modulo-$n$ machine, and the timing designer’s first act is to choose $n$ — how many phases the program needs — and only then to choose the family that manufactures them.' },
  { kind: 'list', items: [
    '**The ring family — flip-flops as phases:** close 7.1’s shift register into a circle, preset one 1, and each of the $n$ flip-flop outputs is directly one timing signal: $n$ phases, zero decode gates, duty $1/n$ each.',
    '**The counter-plus-decoder family — codes as phases:** 7.2’s binary counter walks the same four flip-flops through all 16 codes while 5.3’s decoder picks each code apart: up to 16 phases, bought at the decoder’s pinned price — 64 gate-input literals for the 4-to-16 decode.',
    '**The question that organises this lesson:** how many phases does a flip-flop buy, and what does a phase cost to decode? The ring and the decoder sit at the two ends of that ledger; the Johnson switch-tail of the next section lands between them.',
  ] },
  { kind: 'heading', text: 'The ring counter: the shift register that tells time' },
  { kind: 'para', text: 'Build the ring. Take the four-flip-flop serial shift register of 7.1 — stages $Q_3\\,Q_2\\,Q_1\\,Q_0$, shifting right — and close the loop: connect the serial output $Q_0$ back to the serial input, so the tail feeds the head and nothing is ever shifted out and lost. The register now executes circulate-right on every pulse: it is exactly the rotation hardware of 7.1’s serial-transfer law, in which the witness word $A = 1011$ returned home after 4 pulses because a rotation loses no bits — the same law will keep our timing word circulating for as long as the power holds. Now store exactly one 1: preset $Q_3Q_2Q_1Q_0 = 1000$. From that state the machine has no further choice — each pulse walks the 1 one stage to the right, and the pinned trace follows: $1000 \\to 0100 \\to 0010 \\to 0001$, and then the fourth pulse carries the 1 out of $Q_0$ and straight back into $Q_3$ through the feedback wire: $1000$ again.' },
  { kind: 'para', text: 'Now the economy, which is the entire sales pitch. Read the four outputs as they stand. $Q_3$ is high during the $1000$ interval and low for the other three; $Q_2$ exactly during $0100$; $Q_1$ exactly during $0010$; $Q_0$ exactly during $0001$. So name the phases after the flip-flops that produce them — $T_0 = Q_3$, $T_1 = Q_2$, $T_2 = Q_1$, $T_3 = Q_0$ — and the timing-signal problem is solved outright: **each flip-flop output is a timing signal, with no decoder at all**. The register needs no translator because its state is its own decode. Contrast the family it beats on gates: 5.3’s literal law prices a 4-to-16 decoder at 64 gate-input literals, and even the modest 2-to-4 decode of the closing section costs 8. The ring pays zero.' },
  { kind: 'para', text: 'The duty law falls straight out of the walk. Each phase is asserted during exactly one interval of the 4-pulse lap, so each runs duty 1 in 4 — 25% — and the four phases partition the clock: exactly one of them is high at any moment, which is precisely what a control unit wants when its steps must not overlap. Generalise: $n$ flip-flops in a ring give $n$ phases, each of duty $1/n$. The phases-per-flip-flop yield is the ring’s weak axis, because 7.2’s counter extracts 16 distinguishable codes from the same four flip-flops — a decoder’s worth of phases hiding behind four bits. Seen in the frequency domain, each phase line emits one pulse per lap, one every 4 clock pulses; the closing section ANDs such a phase with CP to clock a serial transfer, which is 7.1’s shift chain riding a timed phase.' },
  { kind: 'formula', name: 'The ring duty law', latex: '\\text{duty}(T_i) = \\frac{\\text{on time}}{\\text{period}} = \\frac{1}{n}', note: 'An $n$-flip-flop ring manufactures $n$ phases, each asserted exactly one pulse in every $n$: duty $1/n$ — one in four, 25%, for the 4-stage ring of this section.' },
  { kind: 'table', caption: 'The ring’s four phases: each is a flip-flop output, each is asserted during exactly one of the four states of the lap, and the four together partition the clock. The state column is the pinned trace.', head: ['Phase', 'Produced by', 'Register state during the phase', 'Duty'], rows: [
    ['$T_0$', '$Q_3$', '$1000$', '1 pulse in 4 (25%)'],
    ['$T_1$', '$Q_2$', '$0100$', '1 pulse in 4 (25%)'],
    ['$T_2$', '$Q_1$', '$0010$', '1 pulse in 4 (25%)'],
    ['$T_3$', '$Q_0$', '$0001$', '1 pulse in 4 (25%)'],
  ] },
  { kind: 'figure', caption: 'The ring counter timing panel: CP with pulses 0 to 7 numbered, and the flip-flop outputs $Q_3$, $Q_2$, $Q_1$, $Q_0$ aligned on the shared grid — the single stored 1 walks one stage per pulse through $1000 \\to 0100 \\to 0010 \\to 0001 \\to 1000$, each output high exactly one interval in four (duty 25%). The inset sorts all 16 words into the six orbits of the rotate-right map — sizes 1, 1, 2, 4, 4, 4 — with the ring’s orbit boxed and the adjacent-pair orbit, where a stray $0110$ circulates forever, flagged.', svg: dld75RingSvg() },
  { kind: 'para', text: 'Read the panel against the census inset. Along the timing grid the four traces never overlap and never idle: in every column exactly one of $Q_3, Q_2, Q_1, Q_0$ is high, and which one steps to the right pulse after pulse — the 1 leaves $Q_3$ at pulse 0, returns at pulse 3, leaves again at pulse 4. The accent dots mark the counted edges: every rising edge of CP is a shift, and the walk is locked to them. In the inset, the same sixteen words are sorted into their six orbits; the ring’s orbit is boxed, and the orbit holding $0110$ is flagged, because that is where a careless power-up strands the machine. The figure is the section in one image — on the left, timing made visible; on the right, the honest price.' },
  { kind: 'example', title: 'Illustration 1. The ring walk, narrated pulse by pulse', steps: [
    'Take the ring exactly as the preset ritual leaves it: $Q_3Q_2Q_1Q_0 = 1000$, so $T_0 = Q_3$ is asserted and $T_1$, $T_2$, $T_3$ are silent — step 1 of whatever program this control unit runs is live.',
    'So, pulse 0 arrives: every stage loads its left neighbour’s value and $Q_3$ loads the feedback wire $SI = Q_0 = 0$. The 1 leaves $Q_3$ and lands in $Q_2$ — the register reads $0100$, and phase $T_1$ takes over from $T_0$ exactly on the counted edge.',
    'Now, pulse 1 walks the 1 into $Q_1$: the register reads $0010$, $T_2$ asserted. Pulse 2 walks it into $Q_0$: $0001$, $T_3$ asserted — three pulses, three clean hand-offs, no overlap anywhere.',
    'Hence pulse 3 closes the lap: the tail feeds the head, $SI = Q_0 = 1$, so $Q_3$ loads a 1 while $Q_2$, $Q_1$ and $Q_0$ each load a 0 — the register returns to $1000$ and $T_0$ is live again, exactly 4 pulses after it first went high.',
    'Check the duty ledger over the 8 intervals that follow pulses 0 through 7: $T_0$ is high in exactly 2 of them — after pulse 3 and after pulse 7 — one in every 4; and $T_1$, $T_2$, $T_3$ run the same ledger, offset one pulse each.',
    'So the whole machine is the pinned trace — $1000 \\to 0100 \\to 0010 \\to 0001 \\to 1000$, repeating every 4 pulses: four distinguishable phases, duty 1 in 4 each, and not a decoder gate in sight.',
  ], answer: 'The ring walks $1000 \\to 0100 \\to 0010 \\to 0001 \\to 1000$, one stage per pulse, lap after lap — four phases, each on one pulse in four, taken straight off the flip-flop outputs.' },
  { kind: 'terms', items: [
    { term: 'Ring counter', def: 'a shift register whose serial output is fed back to its serial input, preset with a single stored 1 so that the 1 circulates one stage per pulse; each flip-flop output serves directly as one timing phase, with no decoder.' },
    { term: 'Timing signal', def: 'a control line that is asserted for exactly one clock interval per cycle and is distinguishable from every other phase — the $T_0$, $T_1$, $T_2$, … lines on which a control unit sequences its micro-operations.' },
    { term: 'Duty cycle', def: 'the fraction of one full period that a periodic signal is asserted — on time divided by period; each phase of an $n$-stage ring runs at duty $1/n$, one pulse in four (25%) for the 4-stage ring.' },
    { term: 'Lockout', def: 'the failure mode of a sequential machine whose power-up state may lie outside the intended cycle: with the ring, twelve of the sixteen states belong to other orbits of the rotation, and a machine that wakes in one of them never produces a timing phase — the cure is the clear-then-preset ritual.' },
  ] },
  { kind: 'heading', text: 'The lockout defect: an honest audit of the sixteen states' },
  { kind: 'para', text: 'Now the honest audit — the reason this section carries a warning. The register we pressed into service owns 16 states, every 4-bit word from $0000$ to $1111$, and the ring uses exactly 4 of them. What happens in the other twelve? The question is not pedantry: at power-up, before any ritual, a bank of flip-flops wakes in an arbitrary word, and the machine could open its eyes in any of the sixteen. Follow the map. The next state is always a rotation of the current state, and rotation preserves weight — moving bits around a circle neither creates a 1 nor destroys one. So the 16 states split into orbits that never touch, and the engine’s census is pinned: six orbits, of sizes 1, 1, 2, 4, 4 and 4 — and $1 + 1 + 2 + 4 + 4 + 4 = 16$, every state accounted for.' },
  { kind: 'derivation', title: 'The lockout census: six orbits under rotation', statement: 'The 4-bit ring walks only the four single-1 states. Apply the rotate-right map to all sixteen states and ask which of them ever reach the ring — that is, which share an orbit with $1000$.', steps: [
    { label: 'Weight is the invariant', formula: 'w(Q) = w(\\mathrm{rot}(Q))', explanation: 'a rotation moves every bit one stage around the circle; nothing is created or destroyed, so the number of 1s never changes — two states of different weights can never lie in the same orbit.' },
    { label: 'The fixed points', explanation: 'weight 0 and weight 4 each contain a single state: $0000$ rotates to $0000$ and $1111$ to $1111$ — two orbits of size 1, neither touching the ring.' },
    { label: 'Weight 2 splits by spacing', explanation: 'the six two-1 words divide by distance: the alternating pair circulates $1010 \\to 0101 \\to 1010$, an orbit of size 2; the adjacent pairs circulate $1100 \\to 0110 \\to 0011 \\to 1001 \\to 1100$, an orbit of size 4.' },
    { label: 'Weights 1 and 3 close the census', explanation: 'the four single-1 states form the ring itself — $1000 \\to 0100 \\to 0010 \\to 0001 \\to 1000$ — and the four single-0 states mirror them: $1110 \\to 0111 \\to 1011 \\to 1101 \\to 1110$.' },
    { label: 'The tally', formula: '1 + 1 + 2 + 4 + 4 + 4 = 16', explanation: 'six orbits account for all sixteen states, and exactly one of the six is the ring: the other twelve states — three-quarters of the power-up possibilities — are stranded outside it.' },
  ], result: 'Six orbits of sizes 1, 1, 2, 4, 4, 4 — and only one is the ring. A machine that wakes in the adjacent-pair orbit, a stray $0110$, circulates $0110 \\to 0011 \\to 1001 \\to 1100$ forever and never reaches the ring.' },
  { kind: 'callout', tone: 'warn', title: 'Lockout: the ring is not self-correcting', text: 'Rotation preserves weight, so the sixteen power-up words fall into six orbits — sizes 1 ($0000$), 1 ($1111$), 2 (the alternating pair $1010$/$0101$), 4 (the ring of single 1s), 4 (the single-0 words), 4 (the adjacent pairs) — and no clock pulse leads between orbits. Wake in $0110$ and the machine circulates $0110 \\to 0011 \\to 1001 \\to 1100$ forever: no phase ever goes high, no micro-operation ever fires, and nothing inside the machine can tell. 7.2’s BCD counter was luckier — its six unused codes re-entered the 10-state cycle within two pulses. The ring has no drift home; it must be preset. Counting the unused states and checking where each one flows is exactly the audit that GATE’s counter questions set as traps.' },
  { kind: 'para', text: 'The cure is 6.1’s direct inputs, returning precisely as promised there: asynchronous, clock-independent, and reserved for rituals. The power-up sequence has two strokes. A **master clear** pulses all four direct-clear lines together and drives the register to $0000$; then a **preset** loads the single 1 — set the direct preset of $Q_3$ alone — leaving $Q_3Q_2Q_1Q_0 = 1000$, inside the ring. From there the rotation law does the rest, and the trace of this section is guaranteed, pulse after pulse, for as long as the clock runs. Two disciplines from 6.1 carry over word for word. The ritual runs at power-up or at a deliberate restart, never mid-lap: the direct inputs override the clocked shift, and pulsing one while the machine is running would splice an arbitrary word into the rotation — a new orbit, chosen at random. And the census is what proves nothing cheaper suffices: no sequence of clock pulses can move the machine between orbits.' },
  { kind: 'para', text: 'Close the ledger. The ring buys four phases from four flip-flops at zero decode gates — the outputs are the phases — with duty exactly 1 in 4 per phase and the phases partitioning the clock; once the ritual has set $1000$, the 4-pulse lap is locked in. It pays on two axes. Yield: $n$ phases from $n$ flip-flops is frugal — the counter-plus-decoder family extracts 16 phases from the same four flip-flops, and the middle road ahead will double the ring’s take. And start-up: twelve of sixteen power-up states strand the machine, so the clear-then-preset ritual is not an option but a part of the design. The next section fixes the yield with one inverter’s worth of cleverness — feed the complement of the tail back, $SI = Q_0\'$, and the same four flip-flops walk $2n = 8$ states — and pays for it with a decode bill and a lockout census of its own.' },
]

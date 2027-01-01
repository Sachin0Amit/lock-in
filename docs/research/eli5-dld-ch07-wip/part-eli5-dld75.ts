
// ==================== seat 75 — part-dld75-a.ts ====================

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
    s += `<text x="${x0 + iw * k + iw / 2}" y="312" text-anchor="middle" ${font} font-size="10" font-weight="600" fill="#64748b" ${halo}>${words[k]}</text>`
  }
  s += `<text x="475" y="338" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>each Q rises one pulse after the one above it — every trace is high 4 of every 8 pulses</text>`
  s += `</svg>`
  return s
}

export const blocks75a: Block[] = [
  { kind: 'heading', text: '7.5 Why Machines Need Phases That Take Turns' },
  { kind: 'para', text: 'Lesson 7.4 ended with a program. Two lines of register-transfer language — $T_0$: $R2 \\leftarrow R1$, then $T_1$: $R1 \\leftarrow R1 + R1$ — copied a word and then doubled it. The doubling was pure arithmetic: $0101 + 0101 = 1010$. But the two lines were written against a promise the book had not yet cashed: where do $T_0$ and $T_1$ come from? A control unit is the same promise at scale. Think of a teacher leading a class through a craft project. First cut. Then fold. Then glue. One step at a time, and never two at once. To run any program the control unit must fetch, then decode, then execute, then write the result back — step 1, then step 2, then step 3, in that order, lap after lap. Each step is a bundle of micro-operations. Each bundle must be commanded on at its moment, and commanded off before the next step begins. So the machine needs a row of signals that take turns. This lesson builds them.' },
  { kind: 'para', text: 'State the requirements precisely, because the precision decides the hardware. A **timing signal** — call them $T_0, T_1, T_2, \\ldots$ — must pass three tests. First, it must be *on for exactly one clock interval*: one full pulse of the master clock. Why? So that a micro-operation is commanded once and completely — never twice, never half-way. Second, it must be *distinguishable* from its neighbours: $T_0$ high while $T_1$ and $T_2$ stay low, so that no two steps of the program fire together. Third, it must *repeat*: the phases come back in the same order every lap, because programs are loops. Now meet a new word. The fraction of its period that a signal spends high is its **duty cycle** — on time divided by period. Picture a lighthouse: on for a short blink, off for a long wait. The blink’s share of the whole cycle is its duty cycle. A phase generator is duty-poor by design: with $n$ phases taking turns, each carries duty $1/n$. So the problem of this lesson is fixed. Manufacture $n$ such phases from the least hardware. Then audit the machine honestly.' },
  { kind: 'para', text: 'Two instruments solve it, and they rhyme with everything the chapter has built. The first is the **ring family**: a shift register — 7.1’s row of flip-flops, shifting one stage per pulse — closed into a circle by feeding the serial output back to the serial input. A single stored 1 circulates forever, and every stage’s output is directly one phase. The second is the **counter-plus-decoder family**: 7.2’s counter walks a register through its codes while 5.3’s decoder stands beside it like a translator — each code in, exactly one asserted output line out. The two families bargain differently. The ring spends flip-flops to save gates. The counter-plus-decoder spends gates to save flip-flops. Here the chapter’s title word lands: a machine that repeats a cycle of length $n$ is a modulo-$n$ machine. So the timing designer’s first act is to choose $n$ — how many phases the program needs. Only then comes the second act: choose the family that manufactures them.' },
  { kind: 'list', items: [
    '**The ring family — flip-flops as phases:** close 7.1’s shift register into a circle and preset one 1. Now each of the $n$ flip-flop outputs is directly one timing signal: $n$ phases, zero decode gates, duty $1/n$ each.',
    '**The counter-plus-decoder family — codes as phases:** 7.2’s binary counter walks the same four flip-flops through all 16 codes while 5.3’s decoder picks each code apart. That buys up to 16 phases, at the decoder’s pinned price — 64 gate-input literals for the 4-to-16 decode.',
    '**The question that organises this lesson:** how many phases does a flip-flop buy, and what does a phase cost to decode? The ring and the decoder sit at the two ends of that ledger. The Johnson switch-tail of the next section lands between them.',
  ] },
  { kind: 'heading', text: 'The ring counter: a shift register that tells time' },
  { kind: 'para', text: 'Now build the ring, step by step. Take the four-flip-flop serial shift register of 7.1 — stages $Q_3\\,Q_2\\,Q_1\\,Q_0$, shifting right — and close the loop: connect the serial output $Q_0$ back to the serial input. The tail now feeds the head, so nothing is ever shifted out and lost. The register runs circulate-right on every pulse. It is exactly the rotation hardware of 7.1’s serial-transfer law, in which the witness word $A = 1011$ returned home after 4 pulses because a rotation loses no bits. The same law will keep our timing word circulating for as long as the power holds. Next, store exactly one 1: preset $Q_3Q_2Q_1Q_0 = 1000$. From that state the machine has no further choice. Each pulse walks the 1 one stage to the right, and the pinned trace follows: $1000 \\to 0100 \\to 0010 \\to 0001$. Then the fourth pulse carries the 1 out of $Q_0$ and straight back into $Q_3$ through the feedback wire: $1000$ again.' },
  { kind: 'para', text: 'Now the economy, which is the entire sales pitch. Read the four outputs as they stand. $Q_3$ is high during the $1000$ interval and low for the other three. $Q_2$ is high exactly during $0100$. $Q_1$ exactly during $0010$. $Q_0$ exactly during $0001$. So name the phases after the flip-flops that produce them — $T_0 = Q_3$, $T_1 = Q_2$, $T_2 = Q_1$, $T_3 = Q_0$ — and the timing-signal problem is solved outright: **each flip-flop output is a timing signal, with no decoder at all**. The register needs no translator, because its state is its own decode. Now contrast the family it beats on gates. 5.3’s literal law prices a 4-to-16 decoder at 64 gate-input literals. Even the modest 2-to-4 decode of the closing section costs 8. The ring pays zero. Zero!' },
  { kind: 'para', text: 'The duty law falls straight out of the walk. Each phase is asserted during exactly one interval of the 4-pulse lap, so each runs duty 1 in 4 — 25%. And the four phases partition the clock: exactly one of them is high at any moment. Can you see why a control unit loves that? Its steps must not overlap — and here they cannot. Generalise: $n$ flip-flops in a ring give $n$ phases, each of duty $1/n$. But watch the ring’s weak axis too. The phases-per-flip-flop yield is low, because 7.2’s counter extracts 16 distinguishable codes from the same four flip-flops — a decoder’s worth of phases hiding behind four bits. Seen in the frequency domain, each phase line emits one pulse per lap, one every 4 clock pulses. The closing section ANDs such a phase with CP to clock a serial transfer. That is 7.1’s shift chain riding a timed phase.' },
  { kind: 'formula', name: 'The ring duty law', latex: '\\text{duty}(T_i) = \\frac{\\text{on time}}{\\text{period}} = \\frac{1}{n}', note: 'One picture for this law: an $n$-flip-flop ring makes $n$ phases, each asserted exactly one pulse in every $n$. Duty $1/n$ — one in four, 25%, for the 4-stage ring of this section.' },
  { kind: 'table', caption: 'The ring’s four phases. Each one is a flip-flop output. Each one is high during exactly one of the four states of the lap, and the four together partition the clock. The state column is the pinned trace.', head: ['Phase', 'Produced by', 'Register state during the phase', 'Duty'], rows: [
    ['$T_0$', '$Q_3$', '$1000$', '1 pulse in 4 (25%)'],
    ['$T_1$', '$Q_2$', '$0100$', '1 pulse in 4 (25%)'],
    ['$T_2$', '$Q_1$', '$0010$', '1 pulse in 4 (25%)'],
    ['$T_3$', '$Q_0$', '$0001$', '1 pulse in 4 (25%)'],
  ] },
  { kind: 'figure', caption: 'The ring counter timing panel: CP with pulses 0 to 7 numbered, and the flip-flop outputs $Q_3$, $Q_2$, $Q_1$, $Q_0$ lined up on the shared grid. The single stored 1 walks one stage per pulse through $1000 \\to 0100 \\to 0010 \\to 0001 \\to 1000$, and each output is high exactly one interval in four (duty 25%). The inset sorts all 16 words into the six orbits of the rotate-right map — sizes 1, 1, 2, 4, 4, 4. The ring’s orbit is boxed, and the adjacent-pair orbit — where a stray $0110$ circulates forever — is flagged. Look left for timing made visible; look right for the honest price.', svg: dld75RingSvg() },
  { kind: 'para', text: 'Read the panel against the census inset. Along the timing grid the four traces never overlap and never idle: in every column exactly one of $Q_3, Q_2, Q_1, Q_0$ is high. And which one? It steps to the right, pulse after pulse — the 1 leaves $Q_3$ at pulse 0, returns at pulse 3, leaves again at pulse 4. The accent dots mark the counted edges: every rising edge of CP is a shift, and the walk is locked to them. In the inset, the same sixteen words are sorted into their six orbits. The ring’s orbit is boxed. The orbit holding $0110$ is flagged — that is where a careless power-up strands the machine. The figure is the section in one image: on the left, timing made visible; on the right, the honest price.' },
  { kind: 'example', title: 'Illustration 1. The ring walk, pulse by pulse', steps: [
    'Take the ring exactly as the preset ritual leaves it: $Q_3Q_2Q_1Q_0 = 1000$. So $T_0 = Q_3$ is asserted, and $T_1$, $T_2$, $T_3$ are silent. Step 1 of whatever program this control unit runs is live.',
    'So, pulse 0 arrives. Every stage loads its left neighbour’s value, and $Q_3$ loads the feedback wire $SI = Q_0 = 0$. The 1 leaves $Q_3$ and lands in $Q_2$. The register reads $0100$, and phase $T_1$ takes over from $T_0$ exactly on the counted edge.',
    'Now, pulse 1 walks the 1 into $Q_1$: the register reads $0010$, $T_2$ asserted. Pulse 2 walks it into $Q_0$: $0001$, $T_3$ asserted. Three pulses, three clean hand-offs, no overlap anywhere.',
    'Hence pulse 3 closes the lap. The tail feeds the head, $SI = Q_0 = 1$. So $Q_3$ loads a 1 while $Q_2$, $Q_1$ and $Q_0$ each load a 0. The register returns to $1000$, and $T_0$ is live again — exactly 4 pulses after it first went high.',
    'Check the duty ledger over the 8 intervals that follow pulses 0 through 7. $T_0$ is high in exactly 2 of them — after pulse 3 and after pulse 7 — one in every 4. And $T_1$, $T_2$, $T_3$ run the same ledger, offset one pulse each.',
    'So the whole machine is the pinned trace — $1000 \\to 0100 \\to 0010 \\to 0001 \\to 1000$, repeating every 4 pulses. Four distinguishable phases, duty 1 in 4 each, and not a decoder gate in sight.',
  ], answer: 'The ring walks $1000 \\to 0100 \\to 0010 \\to 0001 \\to 1000$, one stage per pulse, lap after lap. Four phases, each on one pulse in four — taken straight off the flip-flop outputs.' },
  { kind: 'terms', items: [
    { term: 'Ring counter', def: 'a shift register closed into a circle: its serial output feeds back to its serial input, and a single stored 1 is preset so the 1 circulates one stage per pulse. Each flip-flop output serves directly as one timing phase — with no decoder.' },
    { term: 'Timing signal', def: 'a control line that is on for exactly one clock interval per cycle and is easy to tell apart from every other phase — the $T_0$, $T_1$, $T_2$, … lines a control unit uses to schedule its micro-operations, one step per line.' },
    { term: 'Duty cycle', def: 'the share of one full period that a repeating signal stays on — on time divided by period. Each phase of an $n$-stage ring runs at duty $1/n$: one pulse in four (25%) for the 4-stage ring.' },
    { term: 'Lockout', def: 'the failure you get when a machine’s power-up state may lie outside its intended cycle. With the ring, twelve of the sixteen states belong to other orbits of the rotation, and a machine that wakes in one of them never produces a timing phase. The cure is the clear-then-preset ritual.' },
  ] },
  { kind: 'heading', text: 'The lockout defect: counting all sixteen states honestly' },
  { kind: 'para', text: 'Now the honest audit — the reason this section carries a warning. The register we pressed into service owns 16 states: every 4-bit word from $0000$ to $1111$. The ring uses exactly 4 of them. What happens in the other twelve? The question is not pedantry. At power-up, before any ritual, a bank of flip-flops wakes in an arbitrary word — the machine could open its eyes in any of the sixteen. So follow the map. The next state is always a rotation of the current state. And rotation preserves weight: moving bits around a circle neither creates a 1 nor destroys one. So the 16 states split into orbits that never touch. The engine’s census is pinned: six orbits, of sizes 1, 1, 2, 4, 4 and 4. Check the sum: $1 + 1 + 2 + 4 + 4 + 4 = 16$. Every state accounted for.' },
  { kind: 'derivation', title: 'The lockout census: six orbits under rotation', statement: 'The 4-bit ring walks only the four single-1 states. Apply the rotate-right map to all sixteen states and ask which of them ever reach the ring — that is, which share an orbit with $1000$.', steps: [
    { label: 'Weight is the invariant', formula: 'w(Q) = w(\\mathrm{rot}(Q))', explanation: 'a rotation moves every bit one stage around the circle. Nothing is created, nothing destroyed. So the number of 1s never changes — two states of different weights can never lie in the same orbit.' },
    { label: 'The fixed points', explanation: 'weight 0 and weight 4 each hold a single state: $0000$ rotates to $0000$, and $1111$ to $1111$. Two orbits of size 1, neither touching the ring.' },
    { label: 'Weight 2 splits by spacing', explanation: 'the six two-1 words divide by distance. The alternating pair circulates $1010 \\to 0101 \\to 1010$, an orbit of size 2. The adjacent pairs circulate $1100 \\to 0110 \\to 0011 \\to 1001 \\to 1100$, an orbit of size 4.' },
    { label: 'Weights 1 and 3 close the census', explanation: 'the four single-1 states form the ring itself — $1000 \\to 0100 \\to 0010 \\to 0001 \\to 1000$ — and the four single-0 states mirror them: $1110 \\to 0111 \\to 1011 \\to 1101 \\to 1110$.' },
    { label: 'The tally', formula: '1 + 1 + 2 + 4 + 4 + 4 = 16', explanation: 'six orbits account for all sixteen states, and exactly one of the six is the ring. The other twelve states — three-quarters of the power-up possibilities — are stranded outside it.' },
  ], result: 'Six orbits of sizes 1, 1, 2, 4, 4, 4 — and only one is the ring. A machine that wakes in the adjacent-pair orbit, a stray $0110$, circulates $0110 \\to 0011 \\to 1001 \\to 1100$ forever — and never reaches the ring.' },
  { kind: 'callout', tone: 'warn', title: 'Lockout: the ring is not self-correcting', text: 'Rotation preserves weight, so the sixteen power-up words fall into six orbits — sizes 1 ($0000$), 1 ($1111$), 2 (the alternating pair $1010$/$0101$), 4 (the ring of single 1s), 4 (the single-0 words), 4 (the adjacent pairs) — and no clock pulse leads between orbits. In five-year-old words: picture six merry-go-rounds that never stop. Each one spins its riders round and round. But you can never hop from one to another — whichever one you climbed on at power-up is the one you ride forever. Wake in $0110$ and the machine circulates $0110 \\to 0011 \\to 1001 \\to 1100$ forever: no phase ever goes high, no micro-operation ever fires, and nothing inside the machine can tell. 7.2’s BCD counter was luckier — its six unused codes re-entered the 10-state cycle within two pulses. The ring has no drift home; it must be preset. Counting the unused states and checking where each one flows is exactly the audit that GATE’s counter questions set as traps.' },
  { kind: 'para', text: 'The cure is 6.1’s direct inputs, returning precisely as promised there: asynchronous, clock-independent, and reserved for rituals. The power-up sequence has two strokes. First, a **master clear** pulses all four direct-clear lines together and drives the register to $0000$. Then a **preset** loads the single 1 — set the direct preset of $Q_3$ alone. That leaves $Q_3Q_2Q_1Q_0 = 1000$, inside the ring. From there the rotation law does the rest, and the trace of this section is guaranteed, pulse after pulse, for as long as the clock runs. Two disciplines from 6.1 carry over word for word. The ritual runs at power-up or at a deliberate restart — never mid-lap. The direct inputs override the clocked shift, so pulsing one while the machine is running would splice an arbitrary word into the rotation: a new orbit, chosen at random. And the census is what proves nothing cheaper suffices: no sequence of clock pulses can move the machine between orbits.' },
  { kind: 'para', text: 'Close the ledger. The ring buys four phases from four flip-flops at zero decode gates — the outputs are the phases — with duty exactly 1 in 4 per phase and the phases partitioning the clock. Once the ritual has set $1000$, the 4-pulse lap is locked in. Now the two bills it pays. Yield: $n$ phases from $n$ flip-flops is frugal, but frugal is not generous — the counter-plus-decoder family extracts 16 phases from the same four flip-flops, and the middle road ahead will double the ring’s take. And start-up: twelve of sixteen power-up states strand the machine. So the clear-then-preset ritual is not an option but a part of the design. The next section fixes the yield with one inverter’s worth of cleverness — feed the complement of the tail back, $SI = Q_0\'$, and the same four flip-flops walk $2n = 8$ states. The price? A decode bill and a lockout census of its own.' },
]

// ==================== seat 75 — part-dld75-b.ts ====================

// ---------------------------------------------------------------------------
// Seat 7.5 — PART b (the middle third, sections 3-4 of the arc):
//   3. THE JOHNSON SWITCH-TAIL — SI = Q0′, the pinned 8-state walk
//      0000 → 1000 → 1100 → 1110 → 1111 → 0111 → 0011 → 0001 → 0000, the
//      2n yield, and the two-orbit census (16 states = 8 + 8, the switch-tail
//      complementarity — half of all power-up words lock out).
//   4. THE JOHNSON DECODE — the boundary idea, the pinned two-literal
//      boundary decode table, the uniform-state honesty (0000 and 1111 admit
//      no two-literal product; their honest decodes are the four-literal
//      minterms), both decode honesty ledgers, and the cost census.
// Builders assigned to this part: dld75DecodeTableSvg (PLACED here) and
// dld75Johnson3Svg (defined per the registry; PLACED by part c). The Johnson
// waveform panel dld75JohnsonSvg is defined in part a and CALLED here.
// CS RUN 30 swarm.
// ---------------------------------------------------------------------------

// The boundary-decode gate diagram. The lap runs left to right through its
// eight states T0..T7 in walk order (the dashed ninth box is the wrap back to
// 0000); the paired dots inside each boundary state box mark the gated
// adjacent stages, and under each sits its two-input AND with the 1-side
// literal un-complemented and the 0-side literal complemented. The two
// uniform states carry dashed honesty notes instead of gates — no two-literal
// product reaches them, their honest decodes are the four-literal minterms.
// The inset runs the two decode honesty ledgers: Q3·Q0′ is not a decode at
// all (fires on three cycle states), and Q3·Q2′ is unique only within the
// cycle — it also fires on the second-orbit 1001, 1010, 1011.
export function dld75DecodeTableSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const warn = '#d97706'
  const danger = '#dc2626'
  const grid = '#94a3b8'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const t = (x: number, y: number, anchor: 'middle' | 'start', fs: number, fill: string, s: string, w = '') =>
    `<text x="${x}" y="${y}" ${font} text-anchor="${anchor}" font-size="${fs}"${w ? ` font-weight="${w}"` : ''} fill="${fill}" ${halo}>${s}</text>`
  type Col = { word: string; phase: string; kind: 'gate' | 'note'; a?: string; b?: string; dots?: number[]; l1?: string; m?: string }
  const cols: Col[] = [
    { word: '0000', phase: 'T0', kind: 'note', l1: 'no 1 to gate on', m: 'Q3′Q2′Q1′Q0′' },
    { word: '1000', phase: 'T1', kind: 'gate', a: 'Q3', b: 'Q2′', dots: [0, 1] },
    { word: '1100', phase: 'T2', kind: 'gate', a: 'Q2', b: 'Q1′', dots: [1, 2] },
    { word: '1110', phase: 'T3', kind: 'gate', a: 'Q1', b: 'Q0′', dots: [2, 3] },
    { word: '1111', phase: 'T4', kind: 'note', l1: 'no 0 to gate on', m: 'Q3Q2Q1Q0' },
    { word: '0111', phase: 'T5', kind: 'gate', a: 'Q2', b: 'Q3′', dots: [0, 1] },
    { word: '0011', phase: 'T6', kind: 'gate', a: 'Q1', b: 'Q2′', dots: [1, 2] },
    { word: '0001', phase: 'T7', kind: 'gate', a: 'Q0', b: 'Q1′', dots: [2, 3] },
  ]
  let s = ''
  s += `<svg viewBox="0 0 880 500" role="img" aria-label="The Johnson boundary decode drawn as gates: the eight lap states 0000, 1000, 1100, 1110, 1111, 0111, 0011, 0001 left to right with a dashed wrap box back to 0000; under each boundary state a two-input AND gate labelled with its two literals, the paired dots inside each state box marking the gated stages; the two uniform states 0000 and 1111 carry dashed notes with their four-literal minterms; the inset runs the two honesty ledgers: Q3 Q0-prime fires on three cycle states at once, and Q3 Q2-prime, a true decode of 1000 within the cycle, also fires on the second-orbit states 1001, 1010 and 1011.">`
  s += t(440, 20, 'middle', 13, ink, 'The Johnson boundary decode — one two-literal AND per phase', '600')
  s += t(440, 37, 'middle', 10.5, muted, 'each boundary state gates on its adjacent 1→0 pair; the two uniform states pay the four-literal minterm')
  for (let k = 0; k < 8; k++) {
    const c = cols[k]
    const bx = 48 + 89 * k
    const cx = bx + 36
    const uni = c.kind === 'note'
    s += `<rect x="${bx}" y="52" width="72" height="40" rx="6" fill="${uni ? warn : accent}" fill-opacity="${uni ? 0.06 : 0.07}" stroke="${uni ? warn : grid}" stroke-width="1.1"${uni ? ' stroke-dasharray="4 3"' : ''}></rect>`
    s += t(cx, 72, 'middle', 12.5, ink, c.word, '600')
    s += t(cx, 87, 'middle', 9.5, muted, c.phase)
    if (!uni && c.dots) for (const d of c.dots) s += `<circle cx="${cx + (d - 1.5) * 7.2}" cy="58" r="2.2" fill="${accent}"></circle>`
    s += `<line x1="${bx + 74}" y1="72" x2="${bx + 84}" y2="72" stroke="${ink}" stroke-width="1.2"></line>`
    s += `<polygon points="${bx + 83.5},69.3 ${bx + 83.5},74.7 ${bx + 88},72" fill="${ink}"></polygon>`
    s += `<line x1="${cx}" y1="94" x2="${cx}" y2="143" stroke="${grid}" stroke-width="0.75" stroke-dasharray="3 3"></line>`
    if (uni) {
      s += `<rect x="${cx - 42}" y="146" width="84" height="54" rx="6" fill="${warn}" fill-opacity="0.06" stroke="${warn}" stroke-width="1.1" stroke-dasharray="4 3"></rect>`
      s += t(cx, 161, 'middle', 8.5, warn, c.l1!, '600')
      s += t(cx, 175, 'middle', 8, muted, 'honest minterm —')
      s += t(cx, 189, 'middle', 9.5, ink, c.m!, '600')
    } else {
      const gx = cx - 20
      s += `<path d="M ${gx} 146 H ${gx + 22} A 18 18 0 0 1 ${gx + 22} 182 H ${gx} Z" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.5"></path>`
      s += `<line x1="${gx - 16}" y1="154" x2="${gx}" y2="154" stroke="${ink}" stroke-width="1.2"></line>`
      s += `<line x1="${gx - 16}" y1="174" x2="${gx}" y2="174" stroke="${ink}" stroke-width="1.2"></line>`
      s += `<line x1="${gx + 40}" y1="164" x2="${gx + 52}" y2="164" stroke="${ink}" stroke-width="1.2"></line>`
      s += t(gx - 8, 150, 'middle', 9, ink, c.a!)
      s += t(gx - 8, 170, 'middle', 9, ink, c.b!)
      s += t(gx + 46, 158, 'middle', 9.5, accent, c.phase, '600')
    }
  }
  s += `<rect x="760" y="52" width="72" height="40" rx="6" fill="none" stroke="${muted}" stroke-width="1.1" stroke-dasharray="4 3"></rect>`
  s += t(796, 72, 'middle', 12.5, muted, '0000', '600')
  s += t(796, 87, 'middle', 9.5, muted, 'wrap → T0')
  s += t(440, 212, 'middle', 10, muted, 'the six two-literal ANDs sit under their boundary states — dashed notes under the two uniform states')
  // ---- inset: the two decode honesty ledgers ----
  s += `<rect x="48" y="226" width="784" height="252" rx="10" fill="${accent}" fill-opacity="0.05" stroke="${accent}" stroke-opacity="0.35" stroke-width="1"></rect>`
  s += t(440, 252, 'middle', 12.5, ink, 'The decode honesty ledgers — every product checked against all 16 states', '600')
  s += `<path d="M 84 282 H 106 A 14 14 0 0 1 106 310 H 84 Z" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.2"></path>`
  s += `<line x1="70" y1="289" x2="84" y2="289" stroke="${ink}" stroke-width="1.2"></line>`
  s += `<line x1="70" y1="303" x2="84" y2="303" stroke="${ink}" stroke-width="1.2"></line>`
  s += `<line x1="120" y1="296" x2="132" y2="296" stroke="${ink}" stroke-width="1.2"></line>`
  s += t(77, 285, 'middle', 8, ink, 'Q3')
  s += t(77, 299, 'middle', 8, ink, 'Q0′')
  s += `<line x1="88" y1="284" x2="116" y2="308" stroke="${danger}" stroke-width="2"></line>`
  s += `<line x1="88" y1="308" x2="116" y2="284" stroke="${danger}" stroke-width="2"></line>`
  s += t(102, 326, 'middle', 8.5, danger, 'rejected', '600')
  s += t(150, 288, 'start', 11, ink, 'Ledger 1 — Q3·Q0′ is NOT a Johnson decode', '600')
  s += t(150, 306, 'start', 10, ink, 'it fires on three cycle states at once —')
  const b1 = ['1000', '1100', '1110']
  for (let i = 0; i < 3; i++) {
    const x = 150 + i * 52
    s += `<rect x="${x}" y="318" width="46" height="20" rx="4" fill="${danger}" fill-opacity="0.08" stroke="${danger}" stroke-opacity="0.5" stroke-width="1"></rect>`
    s += t(x + 23, 332, 'middle', 10, ink, b1[i], '600')
  }
  s += t(310, 332, 'start', 9.5, muted, 'and on the unused 1010 — second orbit')
  s += t(150, 350, 'start', 9.5, muted, 'the literals sit on the register’s two ends — a decode must sit on an adjacent 1→0 pair')
  s += `<line x1="64" y1="362" x2="816" y2="362" stroke="${grid}" stroke-width="0.6" stroke-opacity="0.5"></line>`
  s += `<path d="M 84 380 H 106 A 14 14 0 0 1 106 408 H 84 Z" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.2"></path>`
  s += `<line x1="70" y1="387" x2="84" y2="387" stroke="${ink}" stroke-width="1.2"></line>`
  s += `<line x1="70" y1="401" x2="84" y2="401" stroke="${ink}" stroke-width="1.2"></line>`
  s += `<line x1="120" y1="394" x2="132" y2="394" stroke="${ink}" stroke-width="1.2"></line>`
  s += t(77, 383, 'middle', 8, ink, 'Q3')
  s += t(77, 397, 'middle', 8, ink, 'Q2′')
  s += `<circle cx="139" cy="394" r="8" fill="${warn}" fill-opacity="0.15" stroke="${warn}" stroke-width="1.2"></circle>`
  s += t(139, 398, 'middle', 10, warn, '!', '600')
  s += t(102, 424, 'middle', 8.5, warn, 'unique in cycle', '600')
  s += t(102, 436, 'middle', 8.5, warn, 'leaks to orbit 2', '600')
  s += t(150, 386, 'start', 11, ink, 'Ledger 2 — Q3·Q2′ does decode 1000, but only within the cycle', '600')
  s += t(150, 404, 'start', 10, ink, 'it also fires on three states of the second orbit:')
  const b2 = ['1001', '1010', '1011']
  for (let i = 0; i < 3; i++) {
    const x = 150 + i * 52
    s += `<rect x="${x}" y="416" width="46" height="20" rx="4" fill="${warn}" fill-opacity="0.08" stroke="${warn}" stroke-opacity="0.5" stroke-width="1"></rect>`
    s += t(x + 23, 430, 'middle', 10, ink, b2[i], '600')
  }
  s += t(310, 430, 'start', 9.5, muted, 'all on the stranded lap')
  s += t(150, 448, 'start', 9.5, muted, 'the lockout correction must cover the second orbit — the power-up clear is part of the decode’s warranty')
  s += t(440, 466, 'middle', 10.5, muted, 'a Johnson decode owes two proofs — unique within the cycle, and silent on every other orbit')
  s += `</svg>`
  return s
}

// The 3-bit Johnson mod-6 ladder (defined per the registry; PLACED by part c).
// The six states of the main cycle — 000 → 100 → 110 → 111 → 011 → 001 — sit
// on a hexagon, one pulse per arrow, each carrying its phase name T0..T5 and
// its decode chip at the state's boundary (the two uniform states 000 and
// 111 carry dashed minterm chips). At the right, the odd-n defect: the two
// excluded words form the stuck two-cycle 010 ↔ 101, and the dashed forced
// reset — detect 101 = Q2·Q1′·Q0 and clear — re-enters the main cycle at 000.
export function dld75Johnson3Svg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const warn = '#d97706'
  const danger = '#dc2626'
  const grid = '#94a3b8'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const t = (x: number, y: number, anchor: 'middle' | 'start', fs: number, fill: string, s: string, w = '') =>
    `<text x="${x}" y="${y}" ${font} text-anchor="${anchor}" font-size="${fs}"${w ? ` font-weight="${w}"` : ''} fill="${fill}" ${halo}>${s}</text>`
  const head = (x: number, y: number, ang: number, fill: string) => {
    const c = Math.cos(ang), sn = Math.sin(ang)
    const bx = x - 7 * c, by = y - 7 * sn
    const px = -sn * 3.8, py = c * 3.8
    return `<polygon points="${x},${y} ${bx + px},${by + py} ${bx - px},${by - py}" fill="${fill}"></polygon>`
  }
  type Nd = { w: string; t: string; x: number; y: number; chip: string; cw: number; ccx: number; ccy: number; uni?: boolean; l: [number, number, number, number] }
  const nd: Nd[] = [
    { w: '000', t: 'T0', x: 300, y: 147, chip: 'T0 = Q2′Q1′Q0′', cw: 104, ccx: 300, ccy: 96, uni: true, l: [300, 129, 300, 108] },
    { w: '100', t: 'T1', x: 402.2, y: 206, chip: 'T1 = Q2·Q1′', cw: 88, ccx: 466, ccy: 172, l: [428, 190, 432, 184] },
    { w: '110', t: 'T2', x: 402.2, y: 324, chip: 'T2 = Q1·Q0′', cw: 88, ccx: 466, ccy: 358, l: [428, 340, 432, 346] },
    { w: '111', t: 'T3', x: 300, y: 383, chip: 'T3 = Q2Q1Q0', cw: 104, ccx: 300, ccy: 434, uni: true, l: [300, 401, 300, 422] },
    { w: '011', t: 'T4', x: 197.8, y: 324, chip: 'T4 = Q1·Q2′', cw: 88, ccx: 144, ccy: 358, l: [184, 340, 180, 346] },
    { w: '001', t: 'T5', x: 197.8, y: 206, chip: 'T5 = Q0·Q1′', cw: 88, ccx: 128, ccy: 172, l: [172, 190, 168, 184] },
  ]
  let s = ''
  s += `<svg viewBox="0 0 880 500" role="img" aria-label="The 3-bit Johnson mod-6 ladder: the six states 000, 100, 110, 111, 011, 001 arranged in a hexagon cycle with one pulse per arrow, each state carrying its phase T0 to T5 and its decode chip — the four two-literal boundary products and the two four-literal minterms for the uniform states 000 and 111. At the right the odd-n defect: the excluded states 010 and 101 form a stuck two-cycle, and the dashed forced reset detects 101 (Q2 Q1-prime Q0) and clears the register back into the main cycle at 000.">`
  s += t(440, 20, 'middle', 13, ink, 'The 3-bit Johnson — six phases from three flip-flops, and the odd-n trap', '600')
  s += t(440, 37, 'middle', 10.5, muted, 'the mod-6 walk 000 → 100 → 110 → 111 → 011 → 001 → 000 — and the two words it cannot reach')
  for (let i = 0; i < 6; i++) {
    const a = nd[i], b = nd[(i + 1) % 6]
    const dx = b.x - a.x, dy = b.y - a.y
    const L = Math.hypot(dx, dy)
    const ux = dx / L, uy = dy / L
    const sx = a.x + ux * 30, sy = a.y + uy * 30
    const tx = b.x - ux * 36, ty = b.y - uy * 36
    s += `<line x1="${sx}" y1="${sy}" x2="${tx - ux * 9}" y2="${ty - uy * 9}" stroke="${ink}" stroke-width="1.6"></line>`
    s += head(tx, ty, Math.atan2(uy, ux), ink)
  }
  for (const n of nd) {
    s += `<line x1="${n.l[0]}" y1="${n.l[1]}" x2="${n.l[2]}" y2="${n.l[3]}" stroke="${grid}" stroke-width="0.75" stroke-dasharray="3 3"></line>`
    s += `<rect x="${n.x - 32}" y="${n.y - 16}" width="64" height="32" rx="6" fill="${n.uni ? warn : accent}" fill-opacity="${n.uni ? 0.06 : 0.08}" stroke="${n.uni ? warn : grid}" stroke-width="1.1"></rect>`
    s += t(n.x, n.y, 'middle', 12.5, ink, n.w, '600')
    s += t(n.x, n.y + 11.5, 'middle', 8.5, muted, n.t)
    s += `<rect x="${n.ccx - n.cw / 2}" y="${n.ccy - 12}" width="${n.cw}" height="24" rx="12" fill="${n.uni ? warn : accent}" fill-opacity="${n.uni ? 0.07 : 0.08}" stroke="${n.uni ? warn : accent}" stroke-opacity="0.9" stroke-width="1"${n.uni ? ' stroke-dasharray="4 3"' : ''}></rect>`
    s += t(n.ccx, n.ccy + 3.5, 'middle', 9, ink, n.chip, '600')
  }
  s += t(300, 256, 'middle', 10.5, muted, 'the main 6-cycle', '600')
  s += t(300, 272, 'middle', 9, muted, 'one pulse per arrow')
  // ---- the odd-n defect: the stuck pair 010 ↔ 101 ----
  s += t(716, 128, 'middle', 11.5, danger, 'The odd-n defect — the stuck pair', '600')
  s += t(716, 146, 'middle', 9.5, muted, 'the two words the 6-cycle cannot reach')
  s += `<rect x="688" y="170" width="64" height="32" rx="6" fill="${danger}" fill-opacity="0.07" stroke="${danger}" stroke-width="1.2"></rect>`
  s += t(720, 188, 'middle', 12.5, ink, '010', '600')
  s += `<rect x="688" y="280" width="64" height="32" rx="6" fill="${danger}" fill-opacity="0.07" stroke="${danger}" stroke-width="1.2"></rect>`
  s += t(720, 298, 'middle', 12.5, ink, '101', '600')
  s += `<path d="M 754 178 C 798 192, 798 286, 754 300" fill="none" stroke="${danger}" stroke-width="1.6"></path>`
  s += head(747, 302, Math.atan2(14, -44), danger)
  s += `<path d="M 686 300 C 642 286, 642 192, 686 178" fill="none" stroke="${danger}" stroke-width="1.6"></path>`
  s += head(693, 176, Math.atan2(-14, 44), danger)
  s += t(822, 240, 'middle', 8.5, muted, 'one pulse')
  s += t(604, 240, 'middle', 8.5, muted, 'one pulse')
  s += t(720, 330, 'middle', 9.5, warn, 'the stuck two-cycle')
  // ---- the forced reset: detect 101 and clear, re-entering at 000 ----
  s += `<path d="M 700 276 C 664 200, 580 140, 490 126 C 440 118, 380 116, 350 128" fill="none" stroke="${danger}" stroke-width="2" stroke-dasharray="7 4"></path>`
  s += head(342, 131, Math.atan2(12, -30), danger)
  s += t(700, 264, 'middle', 9, danger, 'detect 101 = Q2·Q1′·Q0', '600')
  s += t(520, 98, 'middle', 9.5, danger, 'forced reset — detect 101, clear all, re-enter at 000', '600')
  s += t(440, 478, 'middle', 10, muted, 'three flip-flops and one correction gate buy six phases — the odd-n price is the trap pair')
  s += `</svg>`
  return s
}

export const blocks75b: Block[] = [
  { kind: 'heading', text: 'The Johnson switch-tail: twice the walk from the same four flip-flops' },
  { kind: 'para', text: 'The ring closed its ledger with a yield complaint: four phases from four flip-flops, while 7.2’s binary counter coaxed all 16 codes out of the same hardware. The middle road fixes that, and it costs one inverter. Keep the circular shift register exactly as 7.1 built it — stages $Q_3\\,Q_2\\,Q_1\\,Q_0$, one shift per pulse, tail feeding head. But switch the tail before feeding it back: insert one NOT gate in the loop and wire $SI = Q_0\'$, the **complement** of the last stage. In plain words: the head now hears the opposite of what the tail holds. The machine that results is the **switch-tail counter**, better known as the **Johnson counter**. That single inversion changes the machine’s character. The ring told the head the truth about the tail, so the walk was a rotation — and rotation preserved weight. The switch-tail lies to the head on every pulse, reporting the opposite of what the tail holds. And that one lie doubles the length of the walk.' },
  { kind: 'para', text: 'Walk it from the cleared state. The power-up master clear has left $Q_3Q_2Q_1Q_0 = 0000$, so the tail reads 0 and the switched feedback delivers $SI = Q_0\' = 1$: the head is being offered a 1 while the rest of the register still holds 0s. Pulse 0 writes it — the register reads $1000$. The tail still reads 0, so pulse 1 admits another 1 behind the first: $1100$. Pulse 2 admits a third: $1110$. Pulse 3 completes the fill: $1111$. For the first time the tail reads 1, so the inverter flips the feedback to 0. Now 0s pour in instead. Pulse 4 gives $0111$. Pulse 5 gives $0011$. Pulse 6 gives $0001$. And pulse 7 drains the last 1 out of the tail and returns the register to $0000$. The pinned trace is the whole story: $0000 \\to 1000 \\to 1100 \\to 1110 \\to 1111 \\to 0111 \\to 0011 \\to 0001 \\to 0000$. Eight states — and then the lap repeats.' },
  { kind: 'derivation', title: 'Why the switch-tail walks twice the ring’s states', statement: 'The ring visits $n$ states because a rotation merely relocates one stored 1. Show that the switched tail walks $2n$ states from the same $n$ flip-flops — a fill half and a drain half — and count both halves for $n = 4$.', steps: [
    { label: 'The fill half — tail at 0', formula: "SI = Q_0' = 1", explanation: 'while $Q_0 = 0$, the head loads a 1 on every pulse. So a run of 1s grows one stage per pulse: $0000 \\to 1000 \\to 1100 \\to 1110$. All four of these states carry the tail at 0 — that is the fill half of the lap.' },
    { label: 'The feedback switches at the full word', explanation: 'the next pulse admits the last 1 and fills the register: $1111$. Now the tail reads 1 for the first time in the lap. The one inverter does its work — from this pulse on, $SI = Q_0\' = 0$.' },
    { label: 'The drain half — tail at 1', formula: "SI = Q_0' = 0", explanation: 'while $Q_0 = 1$, the head loads a 0 on every pulse. So a run of 0s chases the 1s down the register, one stage per pulse: $1111 \\to 0111 \\to 0011 \\to 0001$. All four of these states carry the tail at 1, and the last pulse hands the register back to $0000$, where the tail reads 0 again.' },
    { label: 'The tally', formula: 'n + n = 2n', explanation: 'the fill half contributes the $n$ states whose tail is 0, and the drain half the $n$ states whose tail is 1. So one full lap visits $2n$ states. For $n = 4$ that is eight states — twice the ring’s four, from the same four flip-flops.' },
  ], result: 'One inverter in the feedback loop doubles the walk. The Johnson counter visits $2n = 8$ states per lap — four fill states, then four drain states — where the ring visited $n = 4$.' },
  { kind: 'formula', name: 'The Johnson yield law', latex: '\\text{states per lap} = n + n = 2n \\text{ from } n \\text{ flip-flops}', note: 'A fill half with the tail at 0, then a drain half with the tail at 1 — the switched tail walks twice the ring’s states. For $n = 4$: eight states and eight decoded phases. For the 3-bit flagship of the next section, $2n = 6$.' },
  { kind: 'para', text: 'Read the walk as waveforms and it earns its name: the staircase. Information enters only at the head and relays downward, one stage per pulse. So each stage rises exactly one pulse after the stage above it — $Q_3$ first, then $Q_2$, then $Q_1$, then $Q_0$ — and the four traces step down the panel like stairs. Over a full lap each output is high for exactly 4 of the 8 pulses: a duty of one half, against the ring’s one in four. The same flip-flops, asserted twice as often — that is precisely what the doubled yield means. The walk also has a quieter property worth banking. Neighbouring states of the lap differ in exactly one stage: $0000 \\to 1000$ rewrites only $Q_3$, $1000 \\to 1100$ only $Q_2$, and so on down the register and round the lap. Where 7.2’s binary counter can demand all four bits at once — the four-fall witness $0111 \\to 1000$ — the Johnson strolls one bit at a time. So a gate watching the register never sees a multi-bit scramble between neighbours.' },
  { kind: 'figure', caption: 'The Johnson switch-tail panel: CP with pulses 0 to 15 numbered, and the outputs $Q_3$, $Q_2$, $Q_1$, $Q_0$ lined up on the shared grid. With $SI = Q_0\'$ the register walks $0000 \\to 1000 \\to 1100 \\to 1110 \\to 1111 \\to 0111 \\to 0011 \\to 0001 \\to 0000$ — two complete laps drawn — and each stage rises one pulse after the one above it: the staircase. Every trace is high exactly 4 of every 8 pulses, and the state word under each column differs from its left neighbour in exactly one bit.', svg: dld75JohnsonSvg() },
  { kind: 'example', title: 'Illustration 2. The Johnson 8-state walk, pulse by pulse', steps: [
    'Take the machine as the power-up ritual leaves it: the master clear has driven every stage to 0, so $Q_3Q_2Q_1Q_0 = 0000$ and the tail reads 0. The switched feedback therefore delivers $SI = Q_0\' = 1$. The head is being fed the first 1 of the fill.',
    'So, pulse 0 fires. $Q_3$ loads the 1, while $Q_2$, $Q_1$ and $Q_0$ each relay their left neighbour’s 0. The register reads $1000$ — only $Q_3$ changed. The tail still reads 0, so the feedback keeps offering 1.',
    'Now, pulses 1 and 2 repeat the trick, one stage further down each time. Pulse 1 gives $1100$ — only $Q_2$ changed. Pulse 2 gives $1110$ — only $Q_1$ changed. The run of 1s grows downward, and the tail has yet to see a 1.',
    'Hence pulse 3 admits the fourth 1, and the register fills: $1111$ — only $Q_0$ having changed. For the first time in the lap the tail reads 1. The inverter switches sides: from this pulse on, $SI = Q_0\' = 0$.',
    'Now the drain. Pulse 4 loads the first 0 at the head: $0111$, only $Q_3$ changed. Pulses 5 and 6 push the 0s down behind it: $0011$, then $0001$ — one stage and one bit per pulse.',
    'Hence pulse 7 closes the lap. The last 1 relays out of the tail, the register returns to $0000$, and the feedback flips back to 1. Eight pulses, eight states, each visited exactly once. Now check the panel: it runs 16 pulses — two complete laps — and the second staircase is an exact replay of the first.',
  ], answer: 'The Johnson walk is $0000 \\to 1000 \\to 1100 \\to 1110 \\to 1111 \\to 0111 \\to 0011 \\to 0001 \\to 0000$ — $2n = 8$ states in 8 pulses, exactly one stage changing per pulse. Then the lap repeats, for as long as the clock runs.' },
  { kind: 'para', text: 'Now the honest audit, and it is shorter than the ring’s but just as binding. The register still owns 16 states, and the lap uses 8 of them — where do the other eight go? The switch-tail map, like the ring’s, is one-to-one: from any next state the previous word reads straight back, because the old tail is the complement of the new head bit and every other stage simply relays. So the sixteen states must again partition into disjoint cycles, with no clock pulse leading between them. The engine walked every word and pinned the census: exactly two orbits of 8 states each. Our lap is one of them. The other gathers the remaining eight words into a stranded walk of its own: $0010 \\to 1001 \\to 0100 \\to 1010 \\to 1101 \\to 0110 \\to 1011 \\to 0101 \\to 0010$. So a machine that wakes in $0110$ this time circulates forever inside the second orbit — never once touching the lap we decode.' },
  { kind: 'para', text: 'The census hides a piece of structure, and the structure is the switch-tail complementarity. Try it: complement every bit of a state, then trace the walk. The head, which loads the complement of the tail, now loads the complement of the complemented tail — exactly the complement of what it loaded before. And the relaying stages follow suit. So the two walks stay pointwise complements: if $x \\to y$, then $\\bar{x} \\to \\bar{y}$. An orbit either never meets its own mirror image, or it contains complements in pairs. Both of ours are of the second kind. On the lap: $0000$ pairs with $1111$, $1000$ with $0111$, $1100$ with $0011$, $1110$ with $0001$. On the second orbit: $0010$ with $1101$, $1001$ with $0110$, $0100$ with $1011$, $1010$ with $0101$. Each state’s mirror sits exactly $n = 4$ steps further around its own lap — the point where the fill has become the drain. So both orbits close under complementation, each within itself.' },
  { kind: 'callout', tone: 'warn', title: 'The two-orbit census: half the power-up words lock out', text: 'The switch-tail map sorts the sixteen 4-bit words into exactly two 8-state orbits — the working lap $0000 \\to 1000 \\to 1100 \\to 1110 \\to 1111 \\to 0111 \\to 0011 \\to 0001 \\to 0000$ and the stranded walk $0010 \\to 1001 \\to 0100 \\to 1010 \\to 1101 \\to 0110 \\to 1011 \\to 0101 \\to 0010$ — and no clock pulse leads between them. In five-year-old words: this machine has two merry-go-rounds of eight seats each. Half the seats are on the good ride. If you wake up on the other one, you ride it forever — unless a grown-up’s reset button lifts you off first. Eight of the sixteen power-up words strand the machine: half of everything that can happen at power-up is a lockout. The cure is 6.1’s direct inputs again, but cheaper than the ring’s — the ring needed a clear and then a preset, because $0000$ is a fixed point outside its orbit, while the Johnson needs the master clear alone, because $0000$ is on the lap. One clear pulse and the machine is guaranteed home — which makes the ritual part of the design, not an option.' },
  { kind: 'heading', text: 'The Johnson decode: the boundary idea' },
  { kind: 'para', text: 'The lap holds eight states, but the register has only four output wires. So the phases cannot be read straight off the flip-flops, as the ring allowed: $Q_3$ alone is high through four states of the lap, and no single output distinguishes anything. A decoder must stand between the register and the control unit — like a translator between two friends who speak different languages. The expensive route is 5.3’s: one full minterm per phase, four literals each, with a 4-to-16 unit priced at 64 gate-input literals by the literal law. The Johnson’s gift is that its codes are not arbitrary. Every state of the lap except the two uniform ones is a single run of 1s wrapped in 0s, and the run has an edge: one adjacent pair of stages with a 1 on one side and a 0 on the other. That edge is the state’s **boundary** — and it is different for each of the six non-uniform states. Gate the pair with a two-input AND — the 1-side literal un-complemented, the 0-side literal complemented — and the gate fires on that state and on no other state of the lap.' },
  { kind: 'table', caption: 'The boundary decode table: one verified two-literal product per boundary state, unique within the cycle. The two uniform states admit no two-literal product — their honest decodes are the four-literal minterms. And note: the paired stages are always adjacent on the register, never its two ends.', head: ['Phase', 'State', 'Boundary pair (1-side, 0-side)', 'Honest decode'], rows: [
    ['$T_0$', '$0000$', 'none — no 1 to gate on', "$Q_3'Q_2'Q_1'Q_0'$ — four literals"],
    ['$T_1$', '$1000$', '$Q_3$ and $Q_2$', "$Q_3Q_2'$"],
    ['$T_2$', '$1100$', '$Q_2$ and $Q_1$', "$Q_2Q_1'$"],
    ['$T_3$', '$1110$', '$Q_1$ and $Q_0$', "$Q_1Q_0'$"],
    ['$T_4$', '$1111$', 'none — no 0 to gate on', '$Q_3Q_2Q_1Q_0$ — four literals'],
    ['$T_5$', '$0111$', '$Q_2$ and $Q_3$', "$Q_2Q_3'$"],
    ['$T_6$', '$0011$', '$Q_1$ and $Q_2$', "$Q_1Q_2'$"],
    ['$T_7$', '$0001$', '$Q_0$ and $Q_1$', "$Q_0Q_1'$"],
  ] },
  { kind: 'para', text: 'Verify two rows the way the engine did — by firing each product against all eight states of the lap. The $T_1$ decode $Q_3Q_2\'$: among the lap’s states, $Q_3 = 1$ only in $1000$, $1100$, $1110$ and $1111$. Of those, only $1000$ carries $Q_2 = 0$ — so the product fires on $1000$ alone within the cycle. The $T_5$ decode $Q_2Q_3\'$: $Q_3 = 0$ only in $0000$, $0111$, $0011$ and $0001$, and of those only $0111$ carries $Q_2 = 1$. The two checks expose the table’s structure. Both rows gate on the same physical pair of wires, the $Q_3$–$Q_2$ pair, with the roles of 1-side and 0-side swapped. So three adjacent pairs — $Q_3$–$Q_2$, $Q_2$–$Q_1$, $Q_1$–$Q_0$ — each read in both orientations, are exactly the six boundary decodes. The timing information lives on the register’s internal adjacencies, never on its two ends. And the gate diagram below draws the six ANDs under their states.' },
  { kind: 'figure', caption: 'The boundary decode drawn as gates: the lap runs left to right through its eight states ($T_0$ to $T_7$, with the dashed ninth box the wrap back to $0000$), and under each boundary state sits its two-literal AND — the paired dots inside the state box mark the gated stages. The two uniform states carry dashed honesty notes: no two-literal product reaches them, so their decodes are the four-literal minterms. The inset runs the two honesty ledgers. $Q_3 \\cdot Q_0\'$ fires on three cycle states at once, and $Q_3 \\cdot Q_2\'$ — a true decode of $1000$ within the cycle — also fires on the second orbit’s $1001$, $1010$ and $1011$.', svg: dld75DecodeTableSvg() },
  { kind: 'para', text: 'The uniform states are where the boundary idea reaches its limit, and the honesty is worth spelling out. $0000$ has no 1 to gate on. A product that is true in $0000$ can be built only from complemented literals — and any two complemented literals are shared with other states of the lap: $Q_3\'Q_2\'$ is true in $0000$, but equally true in $0001$ and $0011$. Dually, $1111$ has no 0 to gate on. A true product there is all un-complemented literals, and any two of those fire on other lap states as well — $Q_3Q_2$ fires on $1100$ and $1110$ alongside $1111$. So no two-literal product separates either uniform state from its neighbours. The honest decodes are the four-literal minterms: $Q_3\'Q_2\'Q_1\'Q_0\'$ for $0000$ and $Q_3Q_2Q_1Q_0$ for $1111$. A designer who wires a two-literal gate for either uniform state has built a phase that never fires alone.' },
  { kind: 'para', text: 'Run the cost census and set the three families side by side. Eight phases from four flip-flops, decoded at $6 \\times 2 + 2 \\times 4 = 20$ gate-input literals — six boundary gates at two literals, two minterms at four. Against that: the ring’s four phases at zero decode gates, and the counter-plus-decoder’s 16 phases at 64 literals for the 4-to-16 unit. Per phase, the Johnson pays two and a half literals where the full decoder pays four. Per flip-flop, it manufactures two phases where the ring manufactures one. Duty completes the ledger: each decoded phase is asserted during exactly one of the lap’s 8 intervals — one in eight — while the raw outputs run the 4-in-8 staircase the panel drew. The Johnson is the middle road made precise: nearly the counter’s phase density, at nearly the ring’s gate bill.' },
  { kind: 'heading', text: 'The honesty ledgers: what a two-literal gate may — and may not — claim' },
  { kind: 'para', text: 'First ledger: the plausible gate that is not a decode. $Q_3Q_0\'$ has the right shape — two literals, one complemented — and it does fire on $1000$. Fire it against the whole lap and it fails: $Q_3 = 1$ in $1000$, $1100$, $1110$ and $1111$, and the first three of those carry $Q_0 = 0$. So the product is high during three phases of the lap at once — a control unit commanding steps 1, 2 and 3 simultaneously. It also fires on the unused word $1010$, out on the second orbit. The defect is structural. The two literals sit on the register’s two ends, not on an adjacent pair. The boundary that separates $1000$ from $1100$ lives between $Q_3$ and $Q_2$ — and a gate wired to the two ends of the register cannot see it. A Johnson decode must sit at the state’s own 1→0 boundary: adjacent stages, one of each polarity. Or it is not a decode at all.' },
  { kind: 'para', text: 'Second ledger: the honest gate whose warranty stops at the orbit boundary. $Q_3Q_2\'$ is the verified $T_1$ decode — the first ledger’s check passes, and within the cycle nothing else fires it. But the unused-state audit demands all sixteen words, and out there the gate lights up again: on $1001$, $1010$ and $1011$ — three words, every one of them on the second orbit. So the two-literal decode is unique only **within the cycle**. Put the ledgers together and the real lesson lands. A Johnson machine stranded on the second orbit does not go silent — its boundary gates still fire, three times per stranded lap for $Q_3Q_2\'$, in the wrong order, on the wrong states. The control unit would faithfully execute step 1 of a program whose steps 0 and 2 never arrive. So the lockout correction must cover the second orbit, not merely the first. The power-up clear is part of the decode’s validity. And any self-correction circuit must be audited against all sixteen states — the same discipline 7.2 applied to its BCD counter’s six unused codes, and 6.3’s assignment orbits made routine.' },
  { kind: 'para', text: 'So the middle third’s ledger reads: $2n$ phases from $n$ flip-flops, six of them decoded at two literals and two at four, for 20 gate-input literals and a duty of one interval in eight per phase. The caveat is written into both ledgers: uniqueness is a property of the whole state space, not of the lap alone. The next section cashes the arithmetic at a size you can check by hand: the 3-bit Johnson, the mod-6 flagship. There the even-$n$ comfort of two equal orbits gives way to an odd-$n$ surprise — a main cycle of six states and a stuck pair, $010 \\leftrightarrow 101$, that no clock pulse can leave and one correction gate must break.' },
  { kind: 'terms', items: [
    { term: 'Johnson counter', def: 'the switch-tail counter: a circular shift register whose feedback is inverted, so the serial input receives the complement of the last stage ($SI = Q_0\'$). The register walks $2n$ states per lap — a fill half with the tail at 0, then a drain half with the tail at 1.' },
    { term: 'Boundary decode', def: 'a two-literal product that recognises one state of a Johnson lap by gating its adjacent 1→0 pair — the 1-side literal un-complemented, the 0-side complemented, as $Q_3Q_2\'$ decodes $1000$. It is unique within the cycle; the two uniform states admit none.' },
    { term: 'Switch-tail complementarity', def: 'flip every bit of a Johnson state and you flip its entire walk too: each orbit of the 4-bit map is closed under complementation, so each state’s mirror image sits exactly $n = 4$ steps further around the same lap.' },
  ] },
]

// ==================== seat 75 — part-dld75-c.ts ====================

// ---------------------------------------------------------------------------
// Seat 7.5 — part C (sections 5-7 + quiz + exercises): the 3-bit Johnson
// mod-6 flagship (the odd-n stuck pair 010 <-> 101 and the forced-reset
// correction Q2Q1'Q0 -> CLR), the word-time and duty law (the 2-bit counter
// + 2-to-4 decoder, the CP·T0 f/4 train, the frequency-division census
// 16/8/4/2 toggles with periods 2/4/8/16), the close of the timing lesson,
// the V-DLD75 quiz (pinned key [2, 3, 1, 4, 0]) and the exercise sets.
// Builders defined here per the registry: dld75WordtimeSvg, dld75FreqLadderSvg.
// Sibling builders dld75RingSvg / dld75JohnsonSvg (part a) and
// dld75DecodeTableSvg / dld75Johnson3Svg (part b) are NOT redefined here.
// CS RUN 30 swarm.
// ---------------------------------------------------------------------------

// The word-time generation chart: CP with eight pulses numbered, the 2-bit
// counter's outputs Q1 and Q0, the state row 00, 01, 10, 11 walking twice,
// the four decoder outputs T0..T3 (labelled with their two-literal products)
// each high exactly one interval in four, and at the bottom the CP·T0 train
// passing one pulse in every four — pulses 0 and 4 of this census. The
// counter listens on the falling edge of CP (the census's dots), so each
// pulse's high part sees a stable decode.
export function dld75WordtimeSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', ac2 = '#7c3aed', grid = '#94a3b8'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const x0 = 108, iw = 92, x1 = 868 // 8 count columns + the 00 stub; pulses end on the gridlines
  const gx = (j: number) => x0 + iw * j
  const wave = (highs: [number, number][], yH: number, yL: number): string => {
    let p = `M ${x0} ${yL}`
    for (const [a, b] of highs) p += ` H ${a} V ${yH} H ${b} V ${yL}`
    return p + ` H ${x1}`
  }
  let s = ''
  s += `<svg viewBox="0 0 880 508" role="img" aria-label="Word-time generation chart: CP with eight pulses numbered, the 2-bit counter outputs Q1 and Q0, the state walk 00, 01, 10, 11 repeating twice, the four decoder outputs T0 to T3 each high one interval in four, and the CP AND T0 pulse train emitting one pulse in every four — pulses 0 and 4">`
  s += `<text x="488" y="20" text-anchor="middle" ${font} font-size="13" font-weight="600" fill="${ink}" ${halo}>The word-time generator — a 2-bit counter and a 2-to-4 decoder</text>`
  s += `<text x="488" y="37" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>T0..T3 each high one interval in four (duty 25%); the AND gate CP · T0 passes one pulse in every four — f/4</text>`
  // the count-0 columns, tinted: the intervals the word-time gate lives on
  s += `<rect x="${gx(0)}" y="44" width="${iw}" height="408" fill="${ac2}" fill-opacity="0.05"></rect>`
  s += `<rect x="${gx(4)}" y="44" width="${iw}" height="408" fill="${ac2}" fill-opacity="0.05"></rect>`
  // shared grid: one boundary per falling edge
  for (let k = 0; k <= 8; k++) {
    s += `<line x1="${gx(k)}" y1="44" x2="${gx(k)}" y2="452" stroke="${grid}" stroke-width="0.75" stroke-opacity="0.35"></line>`
  }
  // CP: step squares, each pulse ending on the gridline that follows it
  const cpHighs: [number, number][] = []
  for (let k = 0; k < 8; k++) cpHighs.push([gx(k + 1) - 27, gx(k + 1)])
  s += `<path d="${wave(cpHighs, 48, 84)}" fill="none" stroke="${ink}" stroke-width="1.8" stroke-linejoin="round"></path>`
  for (let k = 0; k < 8; k++) {
    s += `<text x="${gx(k + 1) - 13.5}" y="103" text-anchor="middle" ${font} font-size="10" font-weight="600" fill="${ink}" ${halo}>${k}</text>`
    s += `<circle cx="${gx(k + 1)}" cy="66" r="3" fill="${accent}"></circle>`
  }
  // the counter: Q1 and Q0 on the shared grid
  const traces: { label: string; yH: number; yL: number; highs: [number, number][]; color: string; w: number }[] = [
    { label: 'Q1', yH: 112, yL: 148, highs: [[gx(2), gx(4)], [gx(6), gx(8)]], color: ink, w: 1.8 },
    { label: 'Q0', yH: 154, yL: 190, highs: [[gx(1), gx(2)], [gx(3), gx(4)], [gx(5), gx(6)], [gx(7), gx(8)]], color: ink, w: 1.8 },
    { label: 'T0 = Q1′Q0′', yH: 228, yL: 264, highs: [[gx(0), gx(1)], [gx(4), gx(5)]], color: accent, w: 2.2 },
    { label: 'T1 = Q1′Q0', yH: 270, yL: 306, highs: [[gx(1), gx(2)], [gx(5), gx(6)]], color: ink, w: 1.6 },
    { label: 'T2 = Q1Q0′', yH: 312, yL: 348, highs: [[gx(2), gx(3)], [gx(6), gx(7)]], color: ink, w: 1.6 },
    { label: 'T3 = Q1Q0', yH: 354, yL: 390, highs: [[gx(3), gx(4)], [gx(7), gx(8)]], color: ink, w: 1.6 },
  ]
  for (const t of traces) {
    s += `<path d="${wave(t.highs, t.yH, t.yL)}" fill="none" stroke="${t.color}" stroke-width="${t.w}" stroke-linejoin="round"></path>`
    s += `<text x="100" y="${(t.yH + t.yL) / 2 + 4}" text-anchor="end" ${font} font-size="${t.label.startsWith('T') ? 11 : 12.5}" font-weight="600" fill="${t.color === accent ? accent : ink}" ${halo}>${t.label}</text>`
  }
  // T0 rises again on the eighth falling edge — the cycle repeats
  s += `<path d="M ${gx(8)} 264 V 228 H ${x1}" fill="none" stroke="${accent}" stroke-width="2.2" stroke-linejoin="round"></path>`
  s += `<text x="100" y="68" text-anchor="end" ${font} font-size="12.5" font-weight="600" fill="${ink}" ${halo}>CP</text>`
  // the state row: the count during each interval, plus the wrap stub
  s += `<text x="100" y="210" text-anchor="end" ${font} font-size="11.5" font-style="italic" fill="${muted}" ${halo}>state</text>`
  const states = ['00', '01', '10', '11', '00', '01', '10', '11']
  for (let k = 0; k < 8; k++) {
    s += `<text x="${gx(k) + iw / 2}" y="210" text-anchor="middle" ${font} font-size="10.5" font-weight="600" fill="${ink}" ${halo}>${states[k]}</text>`
  }
  s += `<text x="${gx(8) + 12}" y="210" text-anchor="middle" ${font} font-size="10.5" font-weight="600" fill="${ink}" ${halo}>00</text>`
  // the word-time train: CP·T0 — the pulses the gate passes
  s += `<path d="${wave([[gx(1) - 27, gx(1)], [gx(5) - 27, gx(5)]], 416, 452)}" fill="none" stroke="${ac2}" stroke-width="2.2" stroke-linejoin="round"></path>`
  s += `<circle cx="${gx(1) - 13.5}" cy="434" r="3" fill="${ac2}"></circle>`
  s += `<circle cx="${gx(5) - 13.5}" cy="434" r="3" fill="${ac2}"></circle>`
  s += `<text x="100" y="438" text-anchor="end" ${font} font-size="12.5" font-weight="600" fill="${ac2}" ${halo}>CP · T0</text>`
  // census notes
  s += `<text x="488" y="476" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>each phase is high in exactly 2 of the 8 intervals — duty 25% — and the four phases partition the clock</text>`
  s += `<text x="488" y="494" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>CP · T0 passes one pulse in every four — the word-time train at f/4 (here pulses 0 and 4)</text>`
  s += `</svg>`
  return s
}

// The frequency-division staircase: CP with 16 pulses numbered and the four
// outputs Q0..Q3 stacked, accent dots marking every toggle edge — 16 dots on
// Q0, 8 on Q1, 4 on Q2, 2 on Q3 — with the state row walking 0000..1111 and
// wrapping to 0000. Each stage toggles half as often as the one above it, so
// the outputs sit at f/2, f/4, f/8 and f/16.
export function dld75FreqLadderSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', grid = '#94a3b8'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const x0 = 118, iw = 46, x1 = 870 // 16 count columns + the wrap stub
  const gx = (j: number) => x0 + iw * j
  const wave = (highs: [number, number][], yH: number, yL: number): string => {
    let p = `M ${x0} ${yL}`
    for (const [a, b] of highs) p += ` H ${a} V ${yH} H ${b} V ${yL}`
    return p + ` H ${x1}`
  }
  let s = ''
  s += `<svg viewBox="0 0 880 372" role="img" aria-label="Frequency-division staircase: CP with 16 pulses numbered and the four counter outputs Q0, Q1, Q2, Q3 stacked, accent dots marking every toggle edge — 16 dots on Q0, 8 on Q1, 4 on Q2 and 2 on Q3; the square-wave periods run 2, 4, 8 and 16 pulses, so the outputs sit at f/2, f/4, f/8 and f/16">`
  s += `<text x="494" y="20" text-anchor="middle" ${font} font-size="13" font-weight="600" fill="${ink}" ${halo}>The counter as a frequency divider — the staircase census</text>`
  s += `<text x="494" y="37" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>one clock, four stacked outputs — each stage toggles half as often as the one above it</text>`
  // shared grid, every fourth line stronger (the period guides)
  for (let k = 0; k <= 16; k++) {
    const strong = k % 4 === 0
    s += `<line x1="${gx(k)}" y1="44" x2="${gx(k)}" y2="318" stroke="${grid}" stroke-width="0.75" stroke-opacity="${strong ? 0.55 : 0.3}"></line>`
  }
  // CP: 16 step squares, each pulse ending on the gridline that follows it
  const cpHighs: [number, number][] = []
  for (let k = 0; k < 16; k++) cpHighs.push([gx(k + 1) - 20, gx(k + 1)])
  s += `<path d="${wave(cpHighs, 48, 84)}" fill="none" stroke="${ink}" stroke-width="1.8" stroke-linejoin="round"></path>`
  for (let k = 0; k < 16; k++) {
    s += `<text x="${gx(k + 1) - 10}" y="103" text-anchor="middle" ${font} font-size="9.5" font-weight="600" fill="${ink}" ${halo}>${k}</text>`
  }
  s += `<text x="110" y="68" text-anchor="end" ${font} font-size="12.5" font-weight="600" fill="${ink}" ${halo}>CP</text>`
  // the four divided outputs, stacked
  const rows: { label: string; sub: string; yH: number; yL: number; highs: [number, number][]; dots: number[] }[] = [
    { label: 'Q0', sub: '16 toggles · f/2', yH: 112, yL: 148,
      highs: [[gx(1), gx(2)], [gx(3), gx(4)], [gx(5), gx(6)], [gx(7), gx(8)], [gx(9), gx(10)], [gx(11), gx(12)], [gx(13), gx(14)], [gx(15), gx(16)]],
      dots: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16] },
    { label: 'Q1', sub: '8 toggles · f/4', yH: 160, yL: 196,
      highs: [[gx(2), gx(4)], [gx(6), gx(8)], [gx(10), gx(12)], [gx(14), gx(16)]],
      dots: [2, 4, 6, 8, 10, 12, 14, 16] },
    { label: 'Q2', sub: '4 toggles · f/8', yH: 208, yL: 244,
      highs: [[gx(4), gx(8)], [gx(12), gx(16)]],
      dots: [4, 8, 12, 16] },
    { label: 'Q3', sub: '2 toggles · f/16', yH: 256, yL: 292,
      highs: [[gx(8), gx(16)]],
      dots: [8, 16] },
  ]
  for (const r of rows) {
    s += `<path d="${wave(r.highs, r.yH, r.yL)}" fill="none" stroke="${ink}" stroke-width="1.8" stroke-linejoin="round"></path>`
    for (const d of r.dots) {
      s += `<circle cx="${gx(d)}" cy="${(r.yH + r.yL) / 2}" r="2.4" fill="${accent}"></circle>`
    }
    s += `<text x="110" y="${(r.yH + r.yL) / 2}" text-anchor="end" ${font} font-size="12.5" font-weight="600" fill="${ink}" ${halo}>${r.label}</text>`
    s += `<text x="110" y="${(r.yH + r.yL) / 2 + 15}" text-anchor="end" ${font} font-size="9" fill="${muted}" ${halo}>${r.sub}</text>`
  }
  // the state row: counts 0..15, wrapping to 0000 after pulse 15
  s += `<text x="110" y="310" text-anchor="end" ${font} font-size="11" font-style="italic" fill="${muted}" ${halo}>state</text>`
  const words = ['0000', '0001', '0010', '0011', '0100', '0101', '0110', '0111', '1000', '1001', '1010', '1011', '1100', '1101', '1110', '1111']
  for (let k = 0; k < 16; k++) {
    s += `<text x="${gx(k) + iw / 2}" y="310" text-anchor="middle" ${font} font-size="8.5" font-weight="600" fill="#64748b" ${halo}>${words[k]}</text>`
  }
  s += `<text x="${gx(16) + 8}" y="310" text-anchor="middle" ${font} font-size="8.5" font-weight="600" fill="#64748b" ${halo}>0000</text>`
  // census notes
  s += `<text x="494" y="340" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>the toggle census over these 16 pulses: Q0 16, Q1 8, Q2 4, Q3 2 — each stage halves the one above</text>`
  s += `<text x="494" y="358" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>square-wave periods 2, 4, 8, 16 pulses — the outputs sit at f/2, f/4, f/8 and f/16 of the clock</text>`
  s += `</svg>`
  return s
}

export const blocks75c: Block[] = [
  // ======================================================================
  // SECTION 5 — the 3-bit Johnson mod-6 flagship
  // ======================================================================
  { kind: 'heading', text: 'The 3-bit Johnson mod-6 flagship: six phases from three flip-flops' },
  { kind: 'para', text: "Now shrink the switch-tail to the chapter’s timing flagship. Take three flip-flops — stages $Q_2\\,Q_1\\,Q_0$, shifting right — and close the loop the switch-tail way: the tail’s complement feeds the head, $SI = Q_0'$. Master-clear the register and release it, and the walk is pinned: $000 \\to 100 \\to 110 \\to 111 \\to 011 \\to 001 \\to 000$. Six states from three flip-flops — the $2n$-for-$n$ law of the switch-tail survives the cut. And six states are exactly six phases. Name them in walk order: $T_0$ is the interval the register spends in $000$, $T_1$ the interval in $100$, and so on to $T_5$ in $001$. The economy is the headline. A ring would spend six flip-flops on six phases; the switch-tail spends three. And the boundary law of the previous section still pays the decode bill, because each boundary state carries its two-literal product — $T_1 = Q_2Q_1'$, $T_2 = Q_1Q_0'$, $T_4 = Q_2'Q_1$, $T_5 = Q_1'Q_0$ — while the two uniform states admit no boundary and pay the three-literal price, $T_0 = Q_2'Q_1'Q_0'$ and $T_3 = Q_2Q_1Q_0$: fourteen gate-input literals for all six phases, four of the six at only two literals each." },
  { kind: 'para', text: "But three flip-flops own $2^3 = 8$ states, and the cycle uses six — so the honest audit asks the same question it asked of the ring: where do the other two go? The census is short enough to run by hand, and the engine has run it. Follow the switch-tail map from every one of the eight words. The six cycle states hand one another the walk. And the two leftovers hand each other nothing but themselves: $101 \\to 010 \\to 101$, forever. This is the **odd-$n$ defect**. The even-$n$ switch-tail of the previous section split its sixteen states into exactly two 8-state orbits — that was its lockout census, and the reason its correction owed a guard. Odd $n$ breaks the symmetry: the engine’s 3-bit census finds a 6-state main cycle plus a stuck pair, and the pair has no exit — no sequence of clock pulses leads from $101$ or $010$ back into the cycle. The two orbits of the even machine degenerate into a main cycle and a stranded two-cycle." },
  { kind: 'table', caption: 'The 3-bit switch-tail census — all eight states accounted for. Six walk the main cycle; the two excluded states form a stuck pair with no exit.', head: ['Power-up word', 'Next state', 'Fate'], rows: [
    ['$000$', '$100$', 'main cycle — the phase $T_0$'],
    ['$100$', '$110$', 'main cycle — the phase $T_1$'],
    ['$110$', '$111$', 'main cycle — the phase $T_2$'],
    ['$111$', '$011$', 'main cycle — the phase $T_3$'],
    ['$011$', '$001$', 'main cycle — the phase $T_4$'],
    ['$001$', '$000$', 'main cycle — the phase $T_5$'],
    ['$101$', '$010$', 'the stuck pair — no exit'],
    ['$010$', '$101$', 'the stuck pair — no exit'],
  ] },
  { kind: 'para', text: "The cure is one gate. Detect the trapped state with a three-input AND: $Q_2Q_1'Q_0$ fires on $101$ and on nothing else among the eight words. Drive the asynchronous clear of all three flip-flops with it — 6.1’s direct inputs, the same ritual hardware that preset the ring, now automated into a guard. The moment the machine lands on $101$, the gate empties the register: $000$ — the head of the main cycle, the $T_0$ interval itself. The engine walks the correction and confirms the re-entry. Now count the self-correction honestly, the way 7.2’s BCD audit counted its six unused codes. Of the eight power-up words, six are already home. $101$ is caught by the guard the instant it appears. $010$ walks to $101$ on its very next pulse and is caught there. Every power-up state reaches the main cycle — the corrected flagship is self-correcting, as the BCD D-quartet was within two pulses, and as the raw ring never was." },
  { kind: 'para', text: "The guard also closes the decode ledger, and the closing is worth reading twice. The two-literal products are unique only *within* the cycle: $T_1$’s product $Q_2Q_1'$ also fires on the trap word $101$, and so does $T_5$’s $Q_1'Q_0$; $T_2$’s $Q_1Q_0'$ and $T_4$’s $Q_2'Q_1$ both fire on $010$. Worse than silence hides here. Trapped in the pair, the machine asserts two phases at once — during $101$, both the $T_1$ and the $T_5$ products are high. So a control unit built on the cheap decodes would fire two micro-operations in one interval: the exact crime the timing-signal requirements of the opening section forbade. The previous section’s honesty ledger said the two-literal decode is safe only once the second orbit is covered; here the second orbit has shrunk to a pair, and the guard covers it. With the correction wired, the machine never rests on $101$ or $010$, the illicit double assertion never happens in operation, and the four cheap products keep their within-the-cycle uniqueness as a sufficient honesty." },
  { kind: 'example', title: 'Illustration 3. The 3-bit mod-6 design end to end — find the trap, wire the fix', steps: [
    "Take the switch-tail on three flip-flops — $SI = Q_0'$, shifting right — master-cleared to $000$ and released. Six phases are wanted, and the $2n$-for-$n$ law promises $2 \\times 3 = 6$ of them.",
    "So, walk the pulses: $000 \\to 100 \\to 110 \\to 111 \\to 011 \\to 001 \\to 000$ — the pinned mod-6 trace, one state per pulse, $T_0$ through $T_5$ and home again. Three flip-flops doing a ring’s six-flip-flop job.",
    "Now, audit the two leftovers. From $101$ the head loads $Q_0' = 0$ while the rest shifts, giving $010$. From $010$ the head loads $Q_0' = 1$, giving $101$ back — a stuck two-cycle, engine-verified, with no clock pulse leading out.",
    "Check the guard before trusting the decodes: the three-literal product $Q_2Q_1'Q_0$ pins $101$ alone among all eight words. Wired to the asynchronous clear, it empties the register the moment the machine lands there, and the walk resumes at $000$ — which is $T_0$’s own interval.",
    "Hence the finished machine: three flip-flops, one guard gate, four two-literal decodes and two three-literal ones. And every one of the eight power-up words reaches the main cycle — six by birth, $101$ by the guard, $010$ one pulse later through $101$.",
  ], answer: "The mod-6 flagship walks $000 \\to 100 \\to 110 \\to 111 \\to 011 \\to 001 \\to 000$. The trap $010 \\leftrightarrow 101$ is found by the census and broken by the guard $Q_2Q_1'Q_0$ driving the clear, which re-enters the main cycle at $000$." },
  { kind: 'callout', tone: 'warn', title: 'The odd-n defect: audit every switch-tail', text: "Even $n$ gave two orbits of $2n$ states each — the lockout census of the previous section. Odd $n$ degenerates the pair: the 3-bit census reads $6 + 2$, a main cycle and the stuck pair $010 \\leftrightarrow 101$, and no clock pulse crosses between them. In five-year-old words: the odd machine built one big merry-go-round and one two-seat teacup ride — and the two teacup seats only swap with each other, forever. The trapped machine is not merely silent: during $101$ the two-literal products of $T_1$ and $T_5$ fire together, so a control unit would command two steps at once. The discipline is 6.4’s, unchanged: census every state, decode at the boundary, and wire the guard the census demands. Skipping the audit is how a timing machine ships with a hidden two-cycle that one power-up word in four can enter." },
  { kind: 'table', caption: 'Manufacturing six phases — the honest comparison of the three families. The duty is 1 in 6 per phase in every row.', head: ['Design', 'Flip-flops', 'Gates for the six phases', 'Start-up honesty'], rows: [
    ['Ring (six stages)', '6', 'none — each output is a phase', 'the clear-then-preset ritual; a wrong-weight word never reaches the ring'],
    ['Binary mod-6 + decoder', '3', 'six 3-input decode products', "owes 6.4's unused-state audit for the two spare codes $110$ and $111$"],
    ['Johnson mod-6 (this section)', '3', 'one guard gate + four 2-literal and two 3-literal decodes', 'self-correcting: the $101$ guard catches the trap, $010$ follows one pulse later'],
  ] },
  { kind: 'para', text: "Read the comparison as a designer. The ring buys silence — no decode gates at all — but pays double on flip-flops, and it needs the power-up ritual, because rotation preserves weight and its orbits never mix. The binary route shares the Johnson’s flip-flop count, but reaches for the decoder family’s full 3-input products, plus the unused-state audit for the two codes a mod-6 count skips. The Johnson lands between: half the ring’s flip-flops, a decode bill of fourteen literals with four of the six phases at two literals, and — alone of the three — a self-correcting start-up, bought with a single guard gate. Every number in that row was earned by an audit, not assumed. The trap was found by walking all eight states, and the guard is the census’s demand made wiring." },

  // ======================================================================
  // SECTION 6 — word-time and duty
  // ======================================================================
  { kind: 'heading', text: 'Word-time and duty: the counter family cashed at its smallest' },
  { kind: 'para', text: "Set the flagship aside and cash the second family at its smallest. A 2-bit counter — two flip-flops, straight from 7.2 — walks its four codes $00 \\to 01 \\to 10 \\to 11 \\to 00$, and the 2-to-4 decoder of 5.3 stands beside it, translating each code into exactly one asserted line: four phases, $T_0$ through $T_3$, priced at the decoder literal law’s 8 gate-input literals. Each phase is high during exactly one interval in four — duty 25%. And the engine’s census over 8 pulses confirms the ledger: each of $T_0, T_1, T_2, T_3$ is high in exactly 2 of the 8 intervals, and the four phases partition the clock, exactly one high at any moment. One wiring decision deserves its own sentence: the counter listens on the falling edge of CP — the same 1→0 fall that carried 7.2’s ripple — so during each pulse’s high part the decode is already stable, and an AND gate can pass the pulse cleanly." },
  { kind: 'para', text: "Now the gate that names the section. AND $T_0$ with CP: the output is high only when CP is high *and* the state is $00$ — which happens during exactly one pulse in every four. That is a narrow pulse train at frequency $f/4$. This is the **word-time pulse train**, and it exists because serial machines move words one bit per pulse: 7.1’s witness word $1011$ crossed from register A to register B over exactly 4 shift pulses — one bit riding each pulse. A transfer wants its register’s clock gate opened for precisely those pulses, and closed after them. Commanded on, commanded off. A level signal cannot mark a word boundary cleanly, but a one-pulse-in-every-$n$ train can. The marker’s period is the **word-time**: an $n$-bit word needs $n$ shift pulses, so the word-time interval spans $n$ pulses. For our 8-bit example the word-time is 8 pulses. A mod-8 counter on three flip-flops decodes its $000$ state for duty $1/8$, and CP·$T_0$ then emits one pulse in every eight. The modulo-$n$ choice literally sets the measure of machine time." },
  { kind: 'para', text: "Look at the same counter through the frequency-domain lens, and a second census falls out, pinned by the engine over 16 pulses. $Q_0$ toggles on every pulse — 16 toggles — and 16 toggles are 8 complete square waves, so $Q_0$’s full period is 2 pulses: the output sits at $f/2$. $Q_1$ toggles 8 times, completing 4 periods of 4 pulses each: $f/4$. $Q_2$ toggles 4 times — 2 periods of 8 pulses: $f/8$. $Q_3$ toggles twice — 1 full period of 16 pulses: $f/16$. The halving is no accident; it is 7.2’s T law read in reverse. $T_k$ is the product of all lower bits, so bit $k$ waits for every bit below it to be 1 before it moves: $Q_0$ waits for nothing, $Q_1$ waits for $Q_0$, $Q_2$ for $Q_1Q_0$, $Q_3$ for $Q_2Q_1Q_0$. Each stage gates its toggles on the one below, and therefore toggles half as often. The counter is a **frequency divider**: a stack of outputs at $f/2$, $f/4$, $f/8$, $f/16$ — one octave down per stage." },
  { kind: 'formula', name: 'The frequency-division law', latex: 'f_{Q_k} = \\frac{f_{CP}}{2^{k+1}}', note: 'Bit $k$ of a binary counter toggles every $2^k$ pulses, so its output square wave completes one full period every $2^{k+1}$ pulses — $f/2, f/4, f/8, f/16$ for $k = 0, 1, 2, 3$. That is the census of 16, 8, 4 and 2 toggles over 16 pulses.' },
  { kind: 'table', caption: 'The frequency-division census over 16 pulses. The toggle count halves at every stage, and each output sits one octave below the last.', head: ['Output', 'Toggles in 16 pulses', 'Square-wave period', 'Output frequency'], rows: [
    ['$Q_0$', '16', '2 pulses', '$f/2$'],
    ['$Q_1$', '8', '4 pulses', '$f/4$'],
    ['$Q_2$', '4', '8 pulses', '$f/8$'],
    ['$Q_3$', '2', '16 pulses', '$f/16$'],
  ] },
  { kind: 'callout', tone: 'insight', title: 'Two kinds of output live in one counter', text: "The phase lines and the bit lines are different instruments, and confusing them is the classic examination error. A phase line $T_i$ is one-hot and duty-poor — high one interval in $n$: 25% for the 2-bit machine, $1/8$ for the word-time’s mod-8 — built for sequencing micro-operations. A bit line $Q_k$ is a 50% square wave at $f/2^{k+1}$, built for dividing frequency. Same machine, same pulses, two ledgers. In five-year-old words: one toy, two dials — one dial blinks briefly once per lap to mark the lap’s start, the other hums steadily at half speed. The gate CP·$T_0$ emits narrow marker pulses at $f/4$, while $Q_1$’s output is a full square wave at that same $f/4$ — one marks word boundaries, the other could clock a slower domain. Ask of every output which ledger it belongs to before you quote its duty or its frequency." },
  { kind: 'terms', items: [
    { term: 'Word-time', def: 'the interval one serial word transfer takes — $n$ clock pulses for an $n$-bit word. You make it as the decoded state 0 of a mod-$n$ counter (duty $1/n$) and mark it with the CP·$T_0$ pulse train, one pulse in every $n$.' },
    { term: 'Frequency divider', def: 'a counter read in the frequency domain: bit $k$ toggles every $2^k$ pulses, so its output square wave runs at $f/2^{k+1}$. The 16-pulse census counts 16, 8, 4 and 2 toggles down the register.' },
    { term: 'Odd-n defect', def: 'the odd-stage Johnson switch-tail cannot split its states into two equal orbits. The 3-bit census leaves a 6-state main cycle plus the stuck pair $010 \\leftrightarrow 101$, with no clock pulse leading out.' },
    { term: 'Forced-reset correction', def: "a guard gate that decodes a trapped state — $Q_2Q_1'Q_0$ for the 101 member of the stuck pair — and drives the asynchronous clear, so the machine re-enters its main cycle at 000." },
  ] },

  // ======================================================================
  // SECTION 7 — the close
  // ======================================================================
  { kind: 'heading', text: 'The close: the heartbeat and its measure' },
  { kind: 'para', text: "Timing is the machine’s heartbeat, and this lesson’s whole argument is that the heartbeat has a *measure* the designer chooses. The ring beats in $n$. The switch-tail beats in $2n$. The counter-plus-decoder beats in $2^k$ codes and decodes whichever of them the workload names. The choice is not aesthetic. A control unit with six steps needs six phases. An 8-bit serial transfer needs an 8-pulse word-time. The designer meets the number with the family that fits the gate budget and survives the power-up audit. And the chapter’s arc closes where it opened, on ch.1’s storage register: one register, loaded a bit at a time in 7.1, counted through its codes in 7.2, addressed through the memory unit in 7.3, described in register-transfer language in 7.4 — and here, finally, told *when* to act." },
  { kind: 'para', text: "Three doors lead onward. Chapter 8 removes the heartbeat itself — asynchronous circuits — and those machines must live with races. The clock edge is what ordered every walk in this book. Without it, transitions contend, so the analyst’s discipline becomes managing the contention. Computer Organization and Architecture builds the consumer of this lesson: the control unit whose fetch, decode and execute steps are timing phases $T_0, T_1, T_2$ at full scale, each phase commanding its packet of register transfers — the two-line program of 7.4 grown up. And chapter 9 gives timing its industrial grammar: HDL timing constructs, in which a posedge-triggered always block is the clocked register of 7.1 wearing syntax, and the phase lines of this lesson become simulated, synthesised waveforms." },
  { kind: 'callout', tone: 'exam', title: 'The GATE lens: two repeat marks from this lesson', text: "Frequency division is a repeat mark. Given a clock at $f$ and a 4-bit counter, the outputs sit at $f/2$, $f/4$, $f/8$, $f/16$ — expect the census form (16, 8, 4, 2 toggles over 16 pulses) and the period form (2, 4, 8, 16 pulses). Johnson decode is the second: the two-literal boundary products, the uniform states’ honest full-width decodes, and the odd-$n$ trap with its forced-reset guard. The method behind both marks never changes — census the states, decode at the boundary, audit the leftovers. And the examiner’s favourite trap is the step you skipped: the orbit that never comes home, the decode that fires twice, the trap that doubles a phase." },

  // ======================================================================
  // QUIZ — V-DLD75 pinned key [2, 3, 1, 4, 0]
  // ======================================================================
  { kind: 'heading', text: 'Check yourself' },
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'Master-clear the 3-bit Johnson switch-tail to $000$ and release it. How many distinct timing phases does it deliver — and from how many flip-flops?',
      options: [
        'Three phases from three flip-flops — one phase per flip-flop, exactly as the ring counts.',
        'Six phases from six flip-flops — one flip-flop per phase, the ring economy.',
        'Six phases from three flip-flops — the $2n$-for-$n$ law of the switch-tail.',
        'Eight phases from three flip-flops — all eight 3-bit codes join the cycle.',
        'Four phases from three flip-flops — the counter-plus-decoder route with a spare stage.',
      ],
      answer: 2,
      explain: "Correct — the pinned walk is $000 \\to 100 \\to 110 \\to 111 \\to 011 \\to 001 \\to 000$: six states, so six phases $T_0$..$T_5$, and $2n = 2 \\times 3 = 6$ from $n = 3$ flip-flops — the switch-tail's whole sales pitch. Option 0 is the ring's law, not the Johnson's: a ring gives $n$ phases from $n$ flip-flops, which is why six ring phases would cost six flip-flops. Option 1 gets the phase count right but pays the ring’s price — it misses the doubling that $SI = Q_0'$ buys. Option 3 forgets the audit: three flip-flops own eight codes, but two of them ($010$ and $101$) form the stuck pair and never enter the cycle. Option 4 names the other family entirely: a 2-bit counter plus a 2-to-4 decoder gives four phases — and it does it from two flip-flops.",
    },
    {
      q: 'The engine checks all eight states of the uncorrected 3-bit switch-tail. What does the census find?',
      options: [
        'One 8-state orbit — every power-up word walks the main cycle eventually.',
        'Two 4-state orbits, exactly as the 4-bit switch-tail splits its sixteen states into two 8-state orbits.',
        'A 6-state main cycle plus two fixed points that sit still forever.',
        'A 6-state main cycle plus a stuck two-cycle $010 \\leftrightarrow 101$ — the odd-$n$ defect.',
        'A 6-state main cycle plus two states that re-enter it within two pulses on their own.',
      ],
      answer: 3,
      explain: "Correct — the engine-verified census is $6 + 2$: the six cycle states walk $000 \\to 100 \\to 110 \\to 111 \\to 011 \\to 001$, while the two excluded states hand each other the walk forever, $101 \\to 010 \\to 101$, with no clock pulse leading out — the odd-$n$ defect. Option 0 denies the audit’s finding: the pair never reaches the cycle, and that is precisely why a guard gate is owed. Option 1 misapplies the even-$n$ law: two equal orbits of $2n$ exist only when $n$ is even; here $8 = 6 + 2$, not $4 + 4$. Option 2 is close but wrong on the map: $010$ and $101$ are not fixed points — each moves to the other every pulse. A two-cycle, not a standstill. Option 5 describes the corrected machine: only after the $Q_2Q_1'Q_0$ guard is wired does every state reach the cycle — the raw switch-tail has no drift home.",
    },
    {
      q: 'The forced-reset correction wired into the mod-6 flagship is which of these?',
      options: [
        "Decode $Q_2'Q_1Q_0'$ (the word $010$) and leave the rest to the machine — the pair clears itself on the next pulse.",
        "Decode $Q_2Q_1'Q_0$ (the word $101$) and drive the asynchronous clear — the machine re-enters the main cycle at $000$.",
        "Decode $Q_2Q_1Q_0$ (the word $111$) and clear — trimming the register as soon as it fills with 1s.",
        "Decode both $010$ and $101$ with two gates and freeze the register in place until reset.",
        "No gate at all — the stuck pair self-corrects the way 7.2's BCD unused codes did.",
      ],
      answer: 1,
      explain: "Correct — the three literals pin one word: $Q_2Q_1'Q_0$ is true on $101$ and on nothing else among the eight, so a 3-input AND drives the common asynchronous clear (6.1’s direct inputs), emptying the register to $000$ — which is $T_0$’s own state, the head of the main cycle. The engine walks the correction and confirms the re-entry. Option 0 names the pair's other member but then trusts the untrustworthy: nothing about the raw switch-tail carries $010$ anywhere but back to $101$ — that is what stuck means. Option 2 aims at an in-cycle word: $111$ is $T_3$, so clearing there would cut the walk to $000 \\to 100 \\to 110 \\to 111 \\to 000$, a mod-4 machine. Option 3 freezes the lockout instead of fixing it — held in the trap, the machine produces no honest phases. Option 4 confuses the machines: the BCD counter's D-quartet self-corrected within two pulses by design; the raw Johnson switch-tail has no such wiring, which is exactly why the guard must be added.",
    },
    {
      q: 'Over 16 clock pulses, how often do the four outputs of a 4-bit binary counter toggle, and where does each output sit?',
      options: [
        'All four outputs toggle 16 times — every stage toggles on every pulse.',
        'Q0 toggles 8 times, Q1 4, Q2 2 and Q3 1 — halving down to a single toggle.',
        'Q0 toggles 16 times, Q1 16, Q2 8 and Q3 4 — the lower stages work hardest.',
        'Q0 toggles 4 times, Q1 8, Q2 12 and Q3 16 — the toggle count grows up the register.',
        'Q0 toggles 16 times, Q1 8, Q2 4 and Q3 2 — with periods of 2, 4, 8 and 16 pulses, so f/2, f/4, f/8 and f/16.',
      ],
      answer: 4,
      explain: "Correct — the pinned census: $Q_0$ toggles every pulse (16 toggles), and each higher stage toggles half as often — 8, 4, 2. So the square-wave periods run 2, 4, 8, 16 pulses, and the outputs sit at $f/2$, $f/4$, $f/8$, $f/16$. Option 0 ignores the T law: only $Q_0$ toggles every pulse; $Q_1$ moves only when $Q_0$ falls 1→0, and the rest wait for all the bits below them. Option 1 starts the ladder one step too low and ends in a non-signal: $Q_0$ is the every-pulse bit with 16 toggles, and a single toggle is not a full square wave at all. Option 2 gets $Q_0$ right and then pairs the counts wrongly — $Q_1$ cannot match $Q_0$, since it moves on only every second pulse. Option 3 runs the ladder backwards: the least significant bit is the busiest, and no bit toggles 12 or 16 times except $Q_0$.",
    },
    {
      q: 'A 2-bit counter feeds a 2-to-4 decoder, giving four phase lines, and an AND gate forms CP·$T_0$. What does the machine deliver?',
      options: [
        'Phases $T_0$..$T_3$ each high one interval in four (2 of 8 in the census, duty 25%), and CP·$T_0$ a train of one pulse in every four — $f/4$.',
        'Phases each high half the time, and CP·$T_0$ a 50% square wave at $f/2$.',
        'Phases each high one interval in four, but CP·$T_0$ running at $f/2$ — the AND gate doubles the rate.',
        'Phases each firing two pulses in every four, and CP·$T_0$ an $f/8$ train of markers.',
        'The phases straight off the flip-flop outputs — the decoder is redundant in this family.',
      ],
      answer: 0,
      explain: "Correct — the counter walks $00, 01, 10, 11$ and the decoder asserts one line per code, so each phase is high one interval in four: 2 of the 8 intervals in the engine census, duty 25%. The AND gate passes CP only while $T_0$ is high, and $T_0$ spans exactly one pulse in every four. So the output is a narrow pulse train at $f/4$ — the word-time train. Option 1 swaps in the bit lines' ledger: the flip-flop outputs $Q_0, Q_1$ are 50% square waves, but the phases are one-hot and duty-poor. Option 2 asks a gate to create signal — an AND gate can only remove pulses, never raise a frequency. Option 3 doubles the duty and halves the rate: each phase is high in one interval of four, not two, and one pulse in every four is $f/4$, not $f/8$. Option 4 is the ring's economy, not this family's: the counter's outputs are codes, not phases, which is exactly why the decoder is standing there.",
    },
  ] },

  // ======================================================================
  // EXERCISES — L1/L2/L3 with worked chains and solution figures
  // ======================================================================
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      {
        q: "Walk the word-time generator from a clean start: the 2-bit counter is cleared, the 2-to-4 decoder stands beside it, and the AND gate forms CP·$T_0$. Give the counter state during each of the first eight pulses. Say how many intervals each phase is high. And list exactly which pulses the word-time gate passes.",
        figures: [{ caption: "The word-time generation chart: the 2-bit counter's states 00, 01, 10, 11 walking twice under CP. The four decoder outputs $T_0$..$T_3$ are each high one interval in four (duty 25%). And the CP·$T_0$ train passes exactly pulses 0 and 4 of this census — one pulse in every four, $f/4$.", svg: dld75WordtimeSvg() }],
        solution: [
          "Take the cleared start: the counter holds $00$, so the decoder asserts $T_0$ and nothing else. The counter listens on the falling edge of CP — the same 1→0 fall that carried 7.2's ripple — so each pulse's high part sees a stable decode.",
          "So, pulse by pulse, the states during the eight pulses read $00, 01, 10, 11, 00, 01, 10, 11$ — two full laps of the mod-4 walk.",
          "Now, census the phases over the eight intervals: $T_0$ is high in the $00$ intervals — 2 of 8. $T_1$ in the $01$ intervals — 2 of 8. $T_2$ and $T_3$ likewise 2 of 8 each: duty $2/8 = 25\\%$ for every phase, and exactly one phase high at any moment.",
          "Check the gate: CP·$T_0$ passes a pulse exactly when CP is high and the state is $00$ — pulses 0 and 4 in this window, then 8, 12 and beyond it: one pulse in every four.",
          "Hence the train runs at $f/4$ — four clock pulses in, one word-time pulse out — and the four phases partition the clock, which is what a control unit's steps require.",
        ],
        answer: "States during pulses 0-7: 00, 01, 10, 11, 00, 01, 10, 11; each phase high in 2 of 8 intervals (duty 25%); CP·$T_0$ passes pulses 0 and 4 — one in every four, the $f/4$ word-time train.",
      },
      {
        q: "Walk the 3-bit Johnson flagship for six pulses from $000$, naming the phase of each interval. Then release the machine from $101$ instead, and show where it goes with no correction gate fitted. State the odd-$n$ defect in one sentence.",
        solution: [
          "Take the switch-tail with $SI = Q_0'$, master-cleared to $000$ — that interval is $T_0$, the head of the walk.",
          "So, the pulses give $100$ ($T_1$), $110$ ($T_2$), $111$ ($T_3$), $011$ ($T_4$), $001$ ($T_5$), and the sixth pulse returns to $000$ ($T_0$) — the pinned mod-6 walk, six phases from three flip-flops.",
          "Now, release from $101$ instead: the head loads $Q_0' = 0$ while the rest shifts, giving $010$. From $010$ the head loads $Q_0' = 1$, giving $101$ straight back.",
          "Check the pair: $101 \\to 010 \\to 101$ with no exit — a stuck two-cycle, engine-verified, built from exactly the two states the main cycle excludes.",
          "Hence the odd-$n$ defect in one sentence: with an odd number of stages, the switch-tail's two even-$n$ orbits degenerate into a main cycle plus a stuck pair that no clock pulse can leave.",
        ],
        answer: "The walk $000 \\to 100 \\to 110 \\to 111 \\to 011 \\to 001 \\to 000$ gives $T_0$..$T_5$; from $101$ the machine walks $101 \\to 010 \\to 101$ forever — the excluded pair is stuck, not adrift.",
      },
    ] },
    { level: 'L2', questions: [
      {
        q: "Wire the forced-reset correction and prove the machine self-corrects. Design the guard for the mod-6 flagship. Walk a power-up in each of the two trap words. And state the fate of all eight power-up words.",
        solution: [
          "Take the trap census as established: six words walk the main cycle, and $101$, $010$ form the stuck pair with no exit.",
          "So, pick the guard: a 3-input AND on $Q_2Q_1'Q_0$ fires on $101$ and on no other word. Drive the asynchronous clear of all three flip-flops with it — 6.1's direct inputs, automated.",
          "Now, walk the two trap power-ups: from $101$ the guard clears the register at once — $000$, $T_0$; from $010$ the very next pulse lands on $101$, where the guard catches it — $000$, $T_0$, one pulse later.",
          "Check the other six power-up words — $000, 100, 110, 111, 011, 001$ — they are the main cycle itself: no correction needed, ever.",
          "Hence every one of the eight power-up words reaches the main cycle: six by birth, $101$ by the guard, $010$ through $101$ — the flagship is self-correcting, as 7.2's BCD quartet was, and as the raw ring never was.",
        ],
        answer: "Guard $= Q_2Q_1'Q_0$ (the word 101) driving the common clear: $101 \\to 000$ immediately, $010 \\to 101 \\to 000$ within one pulse; all eight power-up words reach the 6-state cycle.",
      },
      {
        q: "Run the frequency-division census. Over 16 clock pulses, count the toggles of $Q_0$..$Q_3$ in a 4-bit counter. Give each output's square-wave period and frequency. And explain why the toggle count halves at every stage.",
        figures: [{ caption: "The frequency-division staircase: CP with 16 pulses and the four outputs stacked, accent dots marking every toggle edge — 16 dots on $Q_0$, 8 on $Q_1$, 4 on $Q_2$, 2 on $Q_3$ — with the state row walking 0000..1111 and wrapping to 0000.", svg: dld75FreqLadderSvg() }],
        solution: [
          "Take 7.2's T law: $T_k$ is the product of all lower bits, so bit $k$ toggles only when every bit below it is 1 — $Q_0$ waits for nothing, $Q_1$ waits for $Q_0$, $Q_2$ for $Q_1Q_0$, $Q_3$ for $Q_2Q_1Q_0$.",
          "So, over 16 pulses $Q_0$ toggles 16 times; $Q_1$ toggles on every second pulse — 8 times; $Q_2$ on every fourth — 4 times; $Q_3$ on every eighth — 2 times.",
          "Now, convert toggles to periods: two toggles make one full square wave, so $Q_0$ completes 8 periods (period 2 pulses), $Q_1$ completes 4 (period 4), $Q_2$ completes 2 (period 8), $Q_3$ completes 1 (period 16).",
          "Check the frequencies against the clock: 8, 4, 2 and 1 cycles per 16 pulses against CP's 16 — $f/2$, $f/4$, $f/8$, $f/16$, the pinned census of 16, 8, 4, 2 toggles.",
          "Hence the halving: each stage gates its toggles on the one below, so each toggles half as often — the counter is a frequency divider with bit $k$ at $f/2^{k+1}$.",
        ],
        answer: "Toggles: $Q_0$ 16, $Q_1$ 8, $Q_2$ 4, $Q_3$ 2; periods 2, 4, 8, 16 pulses; outputs at $f/2$, $f/4$, $f/8$, $f/16$ — each stage halves the frequency of the one below.",
      },
    ] },
    { level: 'L3', questions: [
      {
        q: "Design the word-time generator for an 8-bit word. How many pulses must one serial transfer take? What modulo must the counter run? What duty does the word-time signal carry? And what does the CP·$T_0$ gate emit? Tie the answer to the frequency-division census.",
        figures: [{ caption: "The mod-4 small brother of the 8-bit design: the same counter-plus-decoder-plus-AND structure with $n = 2$ — phases one interval in four, CP·$T_0$ one pulse in every four; the 8-bit word-time needs the same structure on a mod-8 counter, with duty $1/8$.", svg: dld75WordtimeSvg() }],
        solution: [
          "Take the serial law of 7.1: shifting moves one bit per pulse — the witness word 1011 crossed from A to B over exactly 4 pulses. So an 8-bit word needs exactly 8 shift pulses: the word-time interval is 8 clock pulses.",
          "So, the counter must be modulo 8: three flip-flops, walking the eight codes $000$ through $111$ one per pulse.",
          "Now, decode the word-time: the state-0 line is asserted during $000$ — one interval in every eight, duty $1/8$ — and the eight phases $T_0$..$T_7$ partition the clock.",
          "Check against the census: the state-0 line repeats every 8 pulses, exactly $Q_2$'s square-wave period — the $f/8$ line of the 16-pulse census — so the marker rides the third bit's divided frequency.",
          "Hence the gate: CP·$T_0$ emits one narrow pulse in every eight — the word-time train — and the design is 3 flip-flops, a decode of $000$, and one AND gate.",
        ],
        answer: "8 pulses; a mod-8 counter on 3 flip-flops; the state-0 phase carries duty $1/8$ with period 8 pulses (the $f/8$ line of the census); CP·$T_0$ emits one pulse in every eight — the word-time train.",
      },
      {
        q: "A control unit needs six phases, one per interval. Compare the three candidate designs — the ring, the binary counter with decoder, and the Johnson mod-6 with its guard — on flip-flop count, gate cost and start-up honesty. Then recommend one, with reasons.",
        solution: [
          "Take the requirement: six distinguishable phases, each on exactly one interval in six — duty $1/6$ whichever family builds them.",
          "So, price the ring: six flip-flops and zero decode gates — each output is a phase — but the clear-then-preset ritual is mandatory, because rotation preserves weight and a wrong-weight power-up word never reaches the ring.",
          "Now, price the binary route: a mod-6 counter on 3 flip-flops ($2^3 = 8$ codes, room for six) plus the decoder family's 3-input products for the six phase codes — and it owes 6.4's unused-state audit for the two spare codes $110$ and $111$.",
          "Check the Johnson route: 3 flip-flops and one guard gate; the boundary law decodes four of the six phases with two-literal products — $Q_2Q_1'$, $Q_1Q_0'$, $Q_2'Q_1$, $Q_1'Q_0$ — and the two uniform states pay three literals: fourteen in all; and the guard makes every power-up word self-correcting.",
          "Hence the recommendation: the Johnson mod-6 — half the ring's flip-flops, a cheaper decode bill than the binary route's full products, and the only one of the three that recovers from every power-up word without a ritual; the honest price is one guard gate.",
        ],
        answer: "Ring: 6 flip-flops, no gates, ritual-bound; binary: 3 flip-flops + 3-input decodes + the unused-code audit; Johnson: 3 flip-flops + 1 guard + four 2-literal and two 3-literal decodes, self-correcting — the recommended flagship.",
      },
    ] },
  ] },
]

// ---------------------------------------------------------------------------
// Lesson 7.5 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson75: Lesson = {
  id: 'dld-modulo-n-counter-timing',
  number: '7.5',
  title: 'Modulo-n counter: a timing example',
  concepts: ['the timing-signal problem: one-interval, distinguishable, repeating phases', 'the ring counter: the circulating 1 and the zero-decoder economy', 'the lockout defect: rotation preserves weight, the 6-orbit census', 'the Johnson switch-tail: 2n states and the two-orbit census', 'the boundary decode table and the uniform-state honesty', 'the 3-bit mod-6 Johnson: the odd-n trap and the forced reset', 'word-time, duty and the frequency-division census'],
  objectives: ['state the three rules a timing signal must obey', 'trace the ring counter’s walk and audit its orbit census', 'trace the Johnson walk and name its lockout duty across two orbits', 'build the boundary decode table, with the four-literal decodes for the uniform states', 'design the 3-bit mod-6 Johnson end to end, guard gate included', 'compute a counter’s duty and frequency-division censuses'],
  prerequisites: ['dld-ripple-versus-synchronous-counters', 'dld-decoders-encoders', 'dld-counter-design-procedure'],
  sources: ['cs-dld-mano-ch7', 'cs-dld-nptel-seq'],
  blocks: [...blocks75a, ...blocks75b, ...blocks75c],
}

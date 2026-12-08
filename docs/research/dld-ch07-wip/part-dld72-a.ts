import type { Block } from '../../../src/data/library/types'

// ---------------------------------------------------------------------------
// Seat 7.2 — part A (sections 1-2): the counter defined, the two families;
// the binary ripple counter — toggle law, 16/16 census, the four-fall
// witness 0111 -> 1000, the ripple timing law (200 ns vs 70 ns).
// CS RUN 30 swarm.
// ---------------------------------------------------------------------------

// The ripple chain panel: four complementing T flip-flops A1..A4 chained
// output-to-clock (negative-edge), the four-fall witness annotated on the
// wires — the pulse drops A1, and each neighbour's 1->0 fall toggles the
// next stage at 50 ns intervals up the chain.
export function dld72RippleChainSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const warn = '#d97706'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const f = (n: number) => (Math.round(n * 10) / 10).toString()
  const bx = [140, 324, 508, 692]
  const bw = 104, bh = 96, by = 100, cy = 164
  const names = ['A1', 'A2', 'A3', 'A4']
  const vals = ['1', '1', '1', '0'] // the state 0111 = A4A3A2A1
  const arrowH = (x1: number, x2: number, y: number, color: string): string =>
    `<line x1="${f(x1)}" y1="${y}" x2="${f(x2 - 8)}" y2="${y}" stroke="${color}" stroke-width="1.6"></line>` +
    `<polygon points="${f(x2)},${y} ${f(x2 - 8)},${y - 4} ${f(x2 - 8)},${y + 4}" fill="${color}"></polygon>`
  const gaps = [
    { x: 284, t: 'at 50 ns', who: 'A1 falls 1→0', act: 'toggles A2' },
    { x: 468, t: 'at 100 ns', who: 'A2 falls 1→0', act: 'toggles A3' },
    { x: 652, t: 'at 150 ns', who: 'A3 falls 1→0', act: 'toggles A4' },
  ]
  let s = ''
  s += `<svg viewBox="0 0 840 420" role="img" aria-label="Four T flip-flops A1 to A4 chained output-to-clock: the count pulse clocks A1, and each stage output clocks its neighbour; the four-fall witness 0111 to 1000 is annotated on the wires with the 50, 100, 150 and 200 ns cascade">`
  s += `<text x="420" y="30" text-anchor="middle" ${font} font-size="13.5" font-weight="600" fill="${ink}" ${halo}>The 4-bit binary ripple counter — the four-fall witness 0111 → 1000</text>`
  s += `<text x="420" y="48" text-anchor="middle" ${font} font-size="11" font-style="italic" fill="${muted}" ${halo}>four complementing T flip-flops, negative-edge triggered — each stage is clocked by its neighbour’s output</text>`
  // the count pulse into A1's clock
  s += arrowH(30, 125, cy, ink)
  s += `<text x="76" y="140" text-anchor="middle" ${font} font-size="11" font-weight="600" fill="${ink}" ${halo}>count pulse</text>`
  s += `<text x="76" y="186" text-anchor="middle" ${font} font-size="10" font-style="italic" fill="${muted}" ${halo}>t = 0</text>`
  // inter-stage wires with the witness annotations
  for (let i = 0; i < 3; i++) {
    s += arrowH(bx[i] + bw, bx[i + 1] - 15, cy, ink)
    s += `<circle cx="${f((bx[i] + bw + bx[i + 1] - 15) / 2)}" cy="${cy}" r="3.5" fill="${warn}"></circle>`
    s += `<text x="${gaps[i].x}" y="152" text-anchor="middle" ${font} font-size="10" font-style="italic" fill="${muted}" ${halo}>${gaps[i].t}</text>`
    s += `<text x="${gaps[i].x}" y="186" text-anchor="middle" ${font} font-size="10.5" fill="${warn}" ${halo}>${gaps[i].who}</text>`
    s += `<text x="${gaps[i].x}" y="201" text-anchor="middle" ${font} font-size="10.5" fill="${warn}" ${halo}>${gaps[i].act}</text>`
  }
  // A4's output stub — the eights bit rises last
  s += arrowH(bx[3] + bw, 816, cy, ink)
  s += `<text x="816" y="186" text-anchor="end" ${font} font-size="10.5" fill="${warn}" ${halo}>A4: 0→1</text>`
  s += `<text x="816" y="201" text-anchor="end" ${font} font-size="10.5" fill="${warn}" ${halo}>at 200 ns</text>`
  // the four flip-flop boxes
  for (let i = 0; i < 4; i++) {
    const X = bx[i], cx = X + bw / 2
    s += `<rect x="${X}" y="${by}" width="${bw}" height="${bh}" rx="6" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.8"></rect>`
    s += `<line x1="${X + 30}" y1="74" x2="${X + 30}" y2="${by}" stroke="${ink}" stroke-width="1.4"></line>`
    s += `<text x="${X + 30}" y="68" text-anchor="middle" ${font} font-size="11" font-weight="600" fill="${ink}" ${halo}>1</text>`
    s += `<text x="${X + 30}" y="117" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>T</text>`
    s += `<circle cx="${f(X - 9)}" cy="${cy}" r="5.5" fill="none" stroke="${ink}" stroke-width="1.4"></circle>`
    s += `<polygon points="${X},${cy - 6} ${X},${cy + 6} ${X + 10},${cy}" fill="none" stroke="${ink}" stroke-width="1.4"></polygon>`
    s += `<text x="${f(X + bw - 10)}" y="152" text-anchor="end" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>Q</text>`
    s += `<text x="${cx}" y="145" text-anchor="middle" ${font} font-size="16.5" font-weight="600" fill="${ink}" ${halo}>${names[i]}</text>`
    s += `<line x1="${cx}" y1="${by + bh}" x2="${cx}" y2="240" stroke="${muted}" stroke-width="1.1"></line>`
    s += `<text x="${cx}" y="258" text-anchor="middle" ${font} font-size="11.5" font-weight="600" fill="${ink}" ${halo}>${names[i]}</text>`
    const on = vals[i] === '1'
    s += `<rect x="${cx - 13}" y="266" width="26" height="26" rx="4" fill="${on ? accent : 'none'}" fill-opacity="${on ? 0.15 : 0}" stroke="${on ? accent : muted}" stroke-width="1.4"></rect>`
    s += `<text x="${cx}" y="284" text-anchor="middle" ${font} font-size="14" font-weight="600" fill="${ink}" ${halo}>${vals[i]}</text>`
  }
  // the register readout and the settling narration
  s += `<text x="420" y="322" text-anchor="middle" ${font} font-size="11.5" fill="${ink}" ${halo}>the register reads A4A3A2A1 = 0111 — the count is 7</text>`
  s += `<text x="420" y="344" text-anchor="middle" ${font} font-size="11.5" fill="${ink}" ${halo}>one pulse later all four complement — the count settles at 1000, 200 ns after the pulse</text>`
  s += `<text x="420" y="366" text-anchor="middle" ${font} font-size="11" font-style="italic" fill="${muted}" ${halo}>settling walk: 0111 → 0110 → 0100 → 0000 → 1000 — three wrong codes on the display</text>`
  s += `<rect x="250" y="376" width="340" height="22" rx="4" fill="${warn}" fill-opacity="0.10" stroke="${warn}" stroke-width="1.2"></rect>`
  s += `<text x="420" y="391" text-anchor="middle" ${font} font-size="11.5" font-weight="600" fill="${ink}" ${halo}>3 neighbour falls + the pulse = all four flip-flops complement</text>`
  s += `</svg>`
  return s
}

// The timing comparison chart: the ripple counter's cumulative worst-case
// settle (4 x 50 ns = 200 ns, with the interim codes on the way) against the
// synchronous route (one flip-flop delay + one AND gate = 50 + 20 = 70 ns),
// both timed on one shared nanosecond axis.
export function dld72RippleTimingSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const warn = '#d97706'
  const grid = '#94a3b8'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const f = (n: number) => (Math.round(n * 10) / 10).toString()
  const x0 = 110, x1 = 826, tmax = 220
  const xs = (t: number) => x0 + ((x1 - x0) * t) / tmax
  let s = ''
  s += `<svg viewBox="0 0 860 360" role="img" aria-label="Timing comparison on a shared nanosecond axis: the ripple counter settles its worst case in four cascaded 50 ns delays totalling 200 ns, passing through interim codes 0110, 0100 and 0000; the synchronous counter settles in one flip-flop delay plus one AND gate, 50 plus 20 equals 70 ns">`
  s += `<text x="435" y="26" text-anchor="middle" ${font} font-size="13.5" font-weight="600" fill="${ink}" ${halo}>Settling after the count pulse: ripple versus synchronous</text>`
  s += `<text x="435" y="44" text-anchor="middle" ${font} font-size="11" font-style="italic" fill="${muted}" ${halo}>the worst-case walk 0111 → 1000 on a shared nanosecond axis — every complement costs one 50 ns flip-flop delay</text>`
  // faint gridlines tying both lanes to the axis
  for (const t of [50, 100, 150, 200]) {
    s += `<line x1="${f(xs(t))}" y1="84" x2="${f(xs(t))}" y2="294" stroke="${grid}" stroke-width="0.8" stroke-dasharray="3 4"></line>`
  }
  s += `<line x1="${f(xs(70))}" y1="196" x2="${f(xs(70))}" y2="290" stroke="${accent}" stroke-width="0.9" stroke-dasharray="3 4"></line>`
  // ripple lane: brace, band, cascade markers, interim codes
  s += `<text x="${f((x0 + xs(200)) / 2)}" y="62" text-anchor="middle" ${font} font-size="12" font-weight="600" fill="${warn}" ${halo}>worst-case settling: 4 × 50 ns = 200 ns</text>`
  s += `<line x1="${x0}" y1="74" x2="${f(xs(200))}" y2="74" stroke="${warn}" stroke-width="1.6"></line>`
  s += `<line x1="${x0}" y1="74" x2="${x0}" y2="81" stroke="${warn}" stroke-width="1.6"></line>`
  s += `<line x1="${f(xs(200))}" y1="74" x2="${f(xs(200))}" y2="81" stroke="${warn}" stroke-width="1.6"></line>`
  s += `<rect x="${x0}" y="88" width="${f(xs(200) - x0)}" height="44" rx="4" fill="${warn}" fill-opacity="0.10" stroke="${warn}" stroke-width="1.3"></rect>`
  const codes = [
    { t: 0, c: '0111', anchor: 'start' as const, dx: 8 },
    { t: 50, c: '0110', anchor: 'start' as const, dx: 8 },
    { t: 100, c: '0100', anchor: 'start' as const, dx: 8 },
    { t: 150, c: '0000', anchor: 'start' as const, dx: 8 },
    { t: 200, c: '1000', anchor: 'start' as const, dx: 8 },
  ]
  for (const t of [50, 100, 150, 200]) {
    s += `<line x1="${f(xs(t))}" y1="84" x2="${f(xs(t))}" y2="136" stroke="${ink}" stroke-width="1.2"></line>`
    s += `<circle cx="${f(xs(t))}" cy="124" r="3" fill="${warn}"></circle>`
  }
  for (const c of codes) {
    s += `<text x="${f(xs(c.t) + c.dx)}" y="114" text-anchor="${c.anchor}" ${font} font-size="10.5" font-weight="600" fill="${ink}" ${halo}>${c.c}</text>`
  }
  const stages = [
    { t: 50, l: 'A1 falls' },
    { t: 100, l: 'A2 falls' },
    { t: 150, l: 'A3 falls' },
    { t: 200, l: 'A4 rises' },
  ]
  for (const st of stages) {
    s += `<text x="${f(xs(st.t))}" y="152" text-anchor="middle" ${font} font-size="11" font-weight="600" fill="${warn}" ${halo}>${st.l}</text>`
  }
  s += `<text x="100" y="114" text-anchor="end" ${font} font-size="12" font-weight="600" fill="${ink}" ${halo}>RIPPLE</text>`
  // synchronous lane: brace, band, the two delays
  s += `<text x="${f((x0 + xs(70)) / 2)}" y="170" text-anchor="middle" ${font} font-size="12" font-weight="600" fill="${accent}" ${halo}>settling: 50 + 20 = 70 ns</text>`
  s += `<line x1="${x0}" y1="182" x2="${f(xs(70))}" y2="182" stroke="${accent}" stroke-width="1.6"></line>`
  s += `<line x1="${x0}" y1="182" x2="${x0}" y2="189" stroke="${accent}" stroke-width="1.6"></line>`
  s += `<line x1="${f(xs(70))}" y1="182" x2="${f(xs(70))}" y2="189" stroke="${accent}" stroke-width="1.6"></line>`
  s += `<rect x="${x0}" y="196" width="${f(xs(70) - x0)}" height="40" rx="4" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.3"></rect>`
  s += `<line x1="${f(xs(50))}" y1="192" x2="${f(xs(50))}" y2="240" stroke="${ink}" stroke-width="1.2"></line>`
  s += `<line x1="${f(xs(70))}" y1="192" x2="${f(xs(70))}" y2="240" stroke="${ink}" stroke-width="1.2"></line>`
  s += `<circle cx="${f(xs(50))}" cy="230" r="3" fill="${accent}"></circle>`
  s += `<circle cx="${f(xs(70))}" cy="230" r="3" fill="${accent}"></circle>`
  s += `<text x="${f((x0 + xs(50)) / 2)}" y="218" text-anchor="middle" ${font} font-size="10.5" fill="${ink}" ${halo}>all four toggle: 50 ns</text>`
  s += `<text x="${f((xs(50) + xs(70)) / 2)}" y="218" text-anchor="middle" ${font} font-size="10.5" fill="${ink}" ${halo}>AND 20 ns</text>`
  s += `<text x="${f(xs(50))}" y="256" text-anchor="middle" ${font} font-size="10.5" fill="${ink}" ${halo}>flip-flop states settled — one common edge</text>`
  s += `<text x="${f(xs(70))}" y="274" text-anchor="middle" ${font} font-size="10.5" fill="${ink}" ${halo}>AND network stable — 70 ns in all</text>`
  s += `<text x="100" y="220" text-anchor="end" ${font} font-size="12" font-weight="600" fill="${ink}" ${halo}>SYNCHRONOUS</text>`
  // the honesty note: the 130 ns gap between the families
  s += `<text x="585" y="212" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>when the ripple register finally settles,</text>`
  s += `<text x="585" y="230" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>the synchronous one has been stable for 130 ns</text>`
  // the shared nanosecond axis
  s += `<line x1="100" y1="294" x2="832" y2="294" stroke="${ink}" stroke-width="1.4"></line>`
  s += `<polygon points="838,294 830,290.5 830,297.5" fill="${ink}"></polygon>`
  for (const t of [0, 50, 100, 150, 200]) {
    s += `<line x1="${f(xs(t))}" y1="290" x2="${f(xs(t))}" y2="298" stroke="${ink}" stroke-width="1.2"></line>`
    s += `<text x="${f(xs(t))}" y="316" text-anchor="middle" ${font} font-size="11" fill="${ink}" ${halo}>${t}</text>`
  }
  s += `<line x1="${f(xs(70))}" y1="290" x2="${f(xs(70))}" y2="298" stroke="${accent}" stroke-width="1.4"></line>`
  s += `<text x="${f(xs(70))}" y="316" text-anchor="middle" ${font} font-size="11" font-weight="600" fill="${accent}" ${halo}>70</text>`
  s += `<text x="435" y="342" text-anchor="middle" ${font} font-size="11" font-style="italic" fill="${muted}" ${halo}>nanoseconds after the count pulse</text>`
  s += `</svg>`
  return s
}

export const blocks72a: Block[] = [
  { kind: 'heading', text: '7.2 Counters: Ripple versus Synchronous' },
  { kind: 'para', text: 'A counter is a register with an ambition. Lesson 1.6 introduced the storage register as a row of bits kept for later; lesson 6.4 gave that row its second face — a **counter** is a register that goes through a predetermined sequence of states, one state per count pulse, and then repeats the walk forever. Nothing is added to make it so: no input alphabet beyond the pulse, no output equations — the flip-flop outputs are read directly as the count, so the states themselves are the outputs. A cycle of $N$ states is a mod-$N$ counter, and the sizing census of 6.4 stands: $m = \\lceil \\log_2 N \\rceil$ flip-flops, because $m$ bits own $2^m$ codes. The 4-bit canon therefore walks sixteen states, $0000$ through $1111$, and wraps.' },
  { kind: 'para', text: 'What separates the two counter families of this lesson is not the sequence — both walk the same canon — but the question of *who fires each toggle, and when*. In the **synchronous** family every flip-flop shares the one count pulse, exactly as every circuit of chapter 6 did: all state changes happen on the same clock edge, together. In the **ripple** family only the first flip-flop ever sees the pulse; every later flip-flop is clocked by its neighbour’s *output*, so the state changes travel down the register stage by stage — asynchronous, in the strict sense that the flip-flops do not act together. The names are honest: a ripple is a disturbance that spreads through a medium; synchrony is the discipline of moving as one.' },
  { kind: 'para', text: 'Lesson 6.4 already designed the synchronous binary counter without naming it so: the T law $T_{A_k} = A_{k-1} \\cdots A_1 A_0$ — each bit toggles when every lower bit is 1 — engine-verified on 16/16 transitions at a price of two AND gates and six literals. This lesson first meets the ripple rival, because it is the cheapest counter there is; then it runs the two families side by side with a stopwatch, because the difference between them is almost entirely a difference about time. The BCD counters and the parallel-load counter later in the lesson inherit both ledgers, and the closing section books the trade honestly. Chapter 8 will push the asynchronous economy to its logical end by removing the clock altogether, and Computer Organization and Architecture will inherit this whole question when the program counter picks a family.' },
  { kind: 'callout', tone: 'insight', title: 'The ripple idea: a wire replaces the AND gate', text: 'The T law bought its carries with logic — $T_{A_1} = A_0$, $T_{A_2} = A_1A_0$, $T_{A_3} = A_2A_1A_0$, two AND gates and six literals, in 6.4’s numbering. The ripple counter reads the same census and notices something cheaper: a negative-edge-triggered T flip-flop, clocked by its neighbour’s output, toggles exactly when that AND would have commanded it — the falling edge of bit $k$ *is* the carry into bit $k+1$. So wire it there, and the carry logic dissolves into interconnect: zero counting gates. The saving is real; the price hides in the timing, which is why the rest of this section carries a stopwatch.' },
  { kind: 'terms', items: [
    { term: 'Ripple counter', def: 'a counter of complementing flip-flops in series in which only the first stage receives the external count pulse; each later stage is clocked by its neighbour’s output, so state changes ripple down the chain instead of occurring together.' },
    { term: 'Synchronous counter', def: 'a counter in which every flip-flop shares the one clock (count) pulse, so all state changes occur on the same edge and the register settles in one flip-flop delay plus the input-network delay.' },
    { term: 'Settling time', def: 'the interval after a count pulse before the register’s outputs may be safely read; for a 4-stage ripple counter at our figures it is $4 \\times 50 = 200$ ns, against $50 + 20 = 70$ ns for the synchronous route.' },
  ] },
  { kind: 'heading', text: 'The binary ripple counter' },
  { kind: 'para', text: 'The machine is four complementing flip-flops in a chain. Take T flip-flops — or JK flip-flops with $J = K = 1$, which by 6.1’s conversion census obey the T law exactly — tie every $T$ input to logic-1, and trigger on the **negative edge**. One housekeeping note on names: lesson 6.4 numbered the canon’s bits $A_0$ (unit) through $A_3$; the ripple family numbers its stages from one, so here the unit bit is $A_1$, its neighbour $A_2$, then $A_3$, and the eights bit $A_4$ — the same four flip-flops with the house numbers moved up a floor. The external count pulse clocks $A_1$ alone. $A_1$’s output clocks $A_2$, $A_2$’s output clocks $A_3$, $A_3$’s output clocks $A_4$: a chain of output-to-clock wires, one per neighbour, and not a gate in sight.' },
  { kind: 'para', text: 'Why this wiring counts is one sentence, and it is the toggle law: **bit $k+1$ complements when bit $k$ falls $1 \\to 0$.** When a binary number is incremented, a tail of 1s becomes 0s and one carry climbs to the bit above the tail — bit $k+1$ must change exactly when bit $k$ completes such a tail by falling. A negative-edge-triggered complementing flip-flop, clocked by bit $k$’s output, obeys that demand for free: it toggles on its neighbour’s fall and ignores its neighbour’s rise. The direction is a polarity decision — feed each stage from the *complement* pin instead, and every observed fall becomes a rise, running the walk backwards into a down counter; the synchronous up-down census later in this lesson steers that same reversal with a mode input. And each stage toggles at half its neighbour’s rate, which is why a divide chain is just a counter read sideways — lesson 7.5 takes that census pulse by pulse.' },
  { kind: 'derivation', title: 'The toggle law of the ripple chain', statement: 'Chain complementing, negative-edge T flip-flops output-to-clock and demand that the register count upward through the binary codes. Which edge must each stage see, and when may each stage act?', steps: [
    { label: 'Carry arrival', formula: 'A_{k+1} \\text{ changes} \\iff A_k \\text{ falls } 1 \\to 0', explanation: 'adding 1 turns a tail of 1s into 0s and hands one carry to the bit above the tail: bit $k+1$ changes exactly when bit $k$ falls — the fall of bit $k$ is the carry arriving at bit $k+1$.' },
    { label: 'Negative edge', explanation: 'a T flip-flop with $T = 1$ complements on every active edge of its clock; triggered on the falling edge, it complements on its neighbour’s falls and holds through its neighbour’s rises — the polarity that makes the chain count up.' },
    { label: 'Engine census', explanation: 'the engine walked the machine through a full lap: the register visits $0000$ through $1111$ and wraps to $0000$ — 16/16 transitions correct, the toggle law holding at every one.' },
  ], result: 'Bit $k+1$ complements when bit $k$ falls $1 \\to 0$ — the carry is delivered as a wire, not computed by a gate.' },
  { kind: 'figure', caption: 'The 4-bit binary ripple counter: four complementing T flip-flops (JK with $J = K = 1$ behaves identically), negative-edge triggered, chained output-to-clock — the count pulse clocks $A_1$, and each stage’s output clocks its neighbour. The wire annotations narrate the four-fall witness from $0111$: the pulse drops $A_1$ at 50 ns, and the three neighbour falls at 100, 150 and 200 ns complement $A_2$, $A_3$ and $A_4$ — three falls plus the pulse, all four flip-flops.', svg: dld72RippleChainSvg() },
  { kind: 'para', text: 'Run the machine for a full lap and the state census is the canon, unchanged: start at $0000$, fifteen pulses climb through $0001$ up to $1111$, and the sixteenth wraps the register back to $0000$ — all sixteen states visited, one lap, engine-verified on 16/16 transitions. What the ripple adds to the familiar walk is the last column of the census below: *which stages act on each pulse*. $A_1$ acts every time. $A_2$ acts only when $A_1$ falls — every second pulse. $A_3$ acts only when a pair falls together — every fourth; $A_4$ every eighth. And exactly twice per lap the cascade runs the whole chain: at pulse 8, the four-fall witness, and at pulse 16, the wrap.' },
  { kind: 'table', caption: 'The 16/16 census of the 4-bit ripple counter, with the stages that act on each pulse. The cascade reaches all four stages only twice per lap — at pulse 8 ($0111 \\to 1000$, the four-fall witness) and at pulse 16 (the wrap $1111 \\to 0000$).', head: ['After pulse', 'Count', 'Register $A_4A_3A_2A_1$', 'Stages that act'], rows: [
    ['0 (start)', '0', '0000', '—'],
    ['1', '1', '0001', '$A_1$'],
    ['2', '2', '0010', '$A_1$, $A_2$'],
    ['3', '3', '0011', '$A_1$'],
    ['4', '4', '0100', '$A_1$, $A_2$, $A_3$'],
    ['5', '5', '0101', '$A_1$'],
    ['6', '6', '0110', '$A_1$, $A_2$'],
    ['7', '7', '0111', '$A_1$'],
    ['8', '8', '1000', '$A_1$, $A_2$, $A_3$, $A_4$ — all four'],
    ['9', '9', '1001', '$A_1$'],
    ['10', '10', '1010', '$A_1$, $A_2$'],
    ['11', '11', '1011', '$A_1$'],
    ['12', '12', '1100', '$A_1$, $A_2$, $A_3$'],
    ['13', '13', '1101', '$A_1$'],
    ['14', '14', '1110', '$A_1$, $A_2$'],
    ['15', '15', '1111', '$A_1$'],
    ['16 (wrap)', '0', '0000', '$A_1$, $A_2$, $A_3$, $A_4$ — all four'],
  ] },
  { kind: 'para', text: 'The wrap deserves its own sentence, because it is the second worst case and the cleaner story: at $1111$ every bit stands at 1, so the pulse drops $A_1$ from 1 to 0, that fall drops $A_2$, which drops $A_3$, which drops $A_4$ — all four flip-flops complement, all four bits *fall*, and the register reads $0000$ again. The count is modulo 16 and the walk restarts. Both all-four rows of the census are the timing worst case, and the four-fall witness is the one worth narrating gate by gate, because its last act is a rise — the carry climbing out of the eights column — and its middle acts are visible on the output pins as wrong counts.' },
  { kind: 'example', title: 'Illustration 1. The four-fall walk, narrated gate by gate', steps: [
    'Take the machine at rest in $0111$ — the count 7, with $A_1 = A_2 = A_3 = 1$ and $A_4 = 0$ — and let the count pulse fall at $t = 0$.',
    'Now, $A_1$ is the only stage wired to the pulse: the negative edge arrives, $T = 1$ forever, so $A_1$ complements $1 \\to 0$ — settled 50 ns after the pulse, and the register momentarily reads $0110$, the count 6.',
    'So, $A_1$’s fall travels the wire to $A_2$’s clock: 50 ns later $A_2$ complements $1 \\to 0$ as well, and the register reads $0100$, the count 4.',
    'Now, $A_2$’s fall reaches $A_3$, which complements at 150 ns — the display passes through $0000$, the count 0.',
    'Hence $A_3$’s fall finally reaches $A_4$, which complements $0 \\to 1$ at 200 ns, and the register settles at $1000$ — the count 8, correct at last.',
    'Check the tally: the pulse commanded $A_1$; the falls of $A_1$, $A_2$ and $A_3$ commanded $A_2$, $A_3$ and $A_4$ — 3 neighbour falls plus the pulse, and all four flip-flops complemented.',
  ], answer: 'The walk $0111 \\to 0110 \\to 0100 \\to 0000 \\to 1000$: four cascaded complements in 200 ns, with three wrong codes on the display along the way.' },
  { kind: 'para', text: 'Read that illustration again with a decoder attached, because it is the honest case against the ripple machine. During the settle, the register’s output pins really do hold $0110$ for 50 ns, then $0100$ for 50 ns, then $0000$ for 50 ns — a 4-to-16 decoder (lesson 5.3’s) watching those pins will strobe its 6-line, its 4-line and its 0-line before settling on 8. These are not wiring faults; they are the architecture made visible, the carry’s passage photographed by the output pins. A glitch-hating consumer — and every consumer downstream of a counter is glitch-hating — must either be told when the register is stable, or be moved to a machine that has no such window.' },
  { kind: 'callout', tone: 'warn', title: 'Never decode a ripple counter mid-settle', text: 'The transient codes of the four-fall walk are real outputs on real pins for tens of nanoseconds each. Any combinational decoder strapped to a settling ripple register fires spurious lines — the 6, 4 and 0 outputs strobing on the way to 8 in our witness — and a clocked consumer that samples inside the window latches a wrong count. Either qualify every decode with the settling budget (hold off past the worst case, 200 ns at our figures) or decode from the synchronous family, whose bits all change on one edge. Ripple delay accumulation and its glitch consequence are repeat marks in the GATE Digital Logic syllabus.' },
  { kind: 'heading', text: 'The ripple timing law and the honest trade' },
  { kind: 'para', text: 'Now the stopwatch. After a count pulse, how long until the register may be read safely? In the ripple machine the last stage cannot act until every stage before it has: each complement costs one flip-flop propagation delay, and the worst pulses — the four-fall and the wrap — cascade through all four stages. The pinned working figures are $t_{pd} = 50$ ns per flip-flop and 20 ns per AND gate, and the arithmetic that follows is unforgiving.' },
  { kind: 'derivation', title: 'The ripple timing law', statement: 'Bound the settling time of the 4-bit ripple counter after its worst pulse. Each stage acts only after its neighbour’s output has fallen, and each action costs one flip-flop propagation delay.', steps: [
    { label: 'Stage delay', formula: '50\\,\\mathrm{ns}', explanation: 'one flip-flop propagation delay per complement — the pinned figure $t_{pd} = 50$ ns; nothing in the chain moves faster than its slowest flip-flop.' },
    { label: 'Cascade depth', explanation: 'on the four-fall walk $0111 \\to 1000$ — and again on the wrap $1111 \\to 0000$ — the command must pass through all four stages in series: $A_1$ by the pulse, then $A_2$, $A_3$ and $A_4$ each by the fall before it.' },
    { label: 'The tally', formula: '4 \\times 50\\,\\mathrm{ns} = 200\\,\\mathrm{ns}', explanation: 'the settling time is the cascade depth times the stage delay — cumulative, and growing by another 50 ns for every stage added.' },
  ], result: '$t_{\\mathrm{settle}} = 4 \\times 50\\,\\mathrm{ns} = 200\\,\\mathrm{ns}$ — the carry ripples through all four flip-flops, one delay at a time.' },
  { kind: 'formula', name: 'The ripple timing law', latex: 't_{\\mathrm{settle}}^{\\mathrm{ripple}} = 4 \\times 50\\,\\mathrm{ns} = 200\\,\\mathrm{ns} \\qquad \\text{versus} \\qquad t_{\\mathrm{settle}}^{\\mathrm{sync}} = 50\\,\\mathrm{ns} + 20\\,\\mathrm{ns} = 70\\,\\mathrm{ns}', note: 'Pinned figures: flip-flop $t_{pd} = 50$ ns, AND gate 20 ns. The ripple route pays the whole chain; the synchronous route pays one flip-flop and one AND gate.' },
  { kind: 'para', text: 'Run the identical question on the synchronous route and the answer collapses. All four flip-flops share the count pulse, so on its falling edge every stage with $T = 1$ complements at once — the states themselves are settled within one flip-flop delay, 50 ns. The AND network that computes the next round of T commands (6.4’s law, renumbered: $T_{A_4} = A_3A_2A_1$ is the widest product) then reads the new states and re-stabilises one gate delay behind them, 20 ns — 70 ns in all before every wire in the machine is quiet. On the shared axis of the figure below, the synchronous register has been fully stable for 130 ns while the ripple one is still mid-cascade: $200 - 70 = 130$, the width of the honest gap between the families.' },
  { kind: 'figure', caption: 'The settling race on a shared nanosecond axis, both lanes timed from the same count pulse. The ripple lane cascades — $A_1$ falls at 50 ns, $A_2$ at 100, $A_3$ at 150, $A_4$ rises at 200 — passing through the interim codes $0110$, $0100$ and $0000$ before settling at $1000$: worst case $4 \\times 50 = 200$ ns. The synchronous lane settles its flip-flops in one 50 ns delay, its AND network 20 ns behind them: $50 + 20 = 70$ ns, stable 130 ns before the ripple machine finishes.', svg: dld72RippleTimingSvg() },
  { kind: 'para', text: 'So here is the honest trade, in one ledger. The ripple counter is the cheapest counter that counts: zero counting gates — the interconnect *is* the carry logic — one clock routing to one flip-flop, and a parts bin of nothing but complementing flip-flops wired in series; 2.4’s gate census and 5.5’s package census both smile on it. It pays for that economy twice. First, cumulative delay: settling grows linearly with width — 200 ns at four stages at our figures, and 50 ns more for every stage beyond — so the faster the clock, the narrower the machine the ripple can serve. Second, the decode window: any consumer that reads the register mid-settle reads a lie. Neither family wins outright; they divide the work. Down a slow control path, a small divide chain, or a board where gate count is the scarce currency, the ripple counter earns its keep — chapter 8 meets the asynchronous economy again with the clock removed entirely. On a data path, at speed, or anywhere the register is decoded while it runs, the synchronous machine owns the job.' },
  { kind: 'list', items: [
    '**Ripple saves:** the counting gates entirely — the output-to-clock wires deliver the carries, and every $T$ input is simply tied to logic-1.',
    '**Ripple pays:** cumulative settling — $4 \\times 50 = 200$ ns at four stages, one more 50 ns stage delay per bit added, linear without end.',
    '**Ripple pays:** the decode window — interim codes ($0110$, $0100$, $0000$ in the witness) are genuinely displayed for tens of nanoseconds each.',
    '**Synchronous pays:** two AND gates and six literals (6.4’s census) and one shared clock rail — and it wins every timing race: 70 ns against 200 ns here.',
  ] },
  { kind: 'para', text: 'The lesson now widens both ledgers. Next comes the BCD ripple counter, whose decode-and-clear wiring shows the glitch habit in its sharpest form — a real transient state on the way to a shorter cycle — and then the synchronous family re-derived from 6.4: the T law verified 16/16, the up-down census with its mode input, and the self-correcting BCD flagship that audits its own unused codes. Timing sequences and the modulo-$n$ design close the chapter in 7.5, where the divide-chain view of these same machines returns with a census of its own.' },
]


// ==================== seat 72 — part-dld72-a.ts ====================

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
  { kind: 'para', text: 'A picture first. Imagine a counting toy that walks the same path every day. Step, step, step — and back home again. That is the whole idea. A **counter** is a register that goes through a predetermined sequence of states, one state per count pulse, and then repeats the walk forever. Lesson 1.6 introduced the storage register as a row of bits kept for later. Lesson 6.4 gave that row its second face. Nothing extra is added to make it count. There is no input beyond the pulse. There are no output equations. The flip-flop outputs are read straight as the count, so the states themselves are the outputs. A cycle of $N$ states is a mod-$N$ counter, and the sizing census of 6.4 stands: $m = \\lceil \\log_2 N \\rceil$ flip-flops, because $m$ bits own $2^m$ codes. So the 4-bit canon walks sixteen states, $0000$ through $1111$, and wraps home.' },
  { kind: 'para', text: 'Both families in this lesson walk the same path. What separates them is not the sequence but the question of *who fires each toggle, and when*. Picture a school bell. In the **synchronous** family, the bell rings once and every child moves at once — every flip-flop shares the one count pulse, exactly as every circuit of chapter 6 did. All state changes happen on the same clock edge, together. In the **ripple** family, a whisper travels down a line of friends. Only the first flip-flop ever sees the pulse. Every later flip-flop is clocked by its neighbour’s *output*. So the state changes travel down the register stage by stage — **asynchronous**, a long word that means exactly this: the flip-flops do not act together. The names are honest. A ripple is a disturbance that spreads through a medium. Synchrony is the discipline of moving as one.' },
  { kind: 'para', text: 'Lesson 6.4 already designed the synchronous binary counter without naming it so. The T law is $T_{A_k} = A_{k-1} \\cdots A_1 A_0$ — each bit toggles when every lower bit is 1 — and the engine verified it on 16/16 transitions, at a price of two AND gates and six literals. This lesson meets the ripple rival first, because it is the cheapest counter there is. Then it runs the two families side by side with a stopwatch, because the difference between them is almost entirely a difference about time. The BCD counters and the parallel-load counter later in the lesson inherit both ledgers, and the closing section books the trade honestly. Chapter 8 will push the asynchronous economy to its logical end by removing the clock altogether. And Computer Organization and Architecture will inherit this whole question when the program counter picks a family.' },
  { kind: 'callout', tone: 'insight', title: 'The ripple idea: a wire replaces the AND gate', text: 'The T law bought its carries with logic — $T_{A_1} = A_0$, $T_{A_2} = A_1A_0$, $T_{A_3} = A_2A_1A_0$, two AND gates and six literals, in 6.4’s numbering. The ripple counter reads the same census and notices something cheaper. A negative-edge-triggered T flip-flop, clocked by its neighbour’s output, toggles exactly when that AND would have commanded it — the falling edge of bit $k$ *is* the carry into bit $k+1$. So wire it there, and the carry logic dissolves into interconnect: zero counting gates. In five-year-old words: when a friend’s turn ends, that ending is itself the tap on the next friend’s shoulder — no referee needed. The saving is real. The price hides in the timing, which is why the rest of this section carries a stopwatch.' },
  { kind: 'terms', items: [
    { term: 'Ripple counter', def: 'a counter of complementing flip-flops in series in which only the first stage receives the external count pulse; each later stage is clocked by its neighbour’s output, so the state changes ripple down the chain instead of happening together.' },
    { term: 'Synchronous counter', def: 'a counter in which every flip-flop shares the one clock (count) pulse, so all state changes happen on the same edge, and the register settles in one flip-flop delay plus the input-network delay.' },
    { term: 'Settling time', def: 'the wait after a count pulse, before the register’s outputs may be safely read; for a 4-stage ripple counter at our figures it is $4 \\times 50 = 200$ ns, against $50 + 20 = 70$ ns for the synchronous route.' },
  ] },
  { kind: 'heading', text: 'The binary ripple counter' },
  { kind: 'para', text: 'The machine is four complementing flip-flops in a chain — like four friends in a row, each tapping the next. Take T flip-flops — or JK flip-flops with $J = K = 1$, which by 6.1’s conversion census obey the T law exactly. Tie every $T$ input to logic-1. Trigger on the **negative edge** — the moment a signal falls from 1 to 0. One housekeeping note on names: lesson 6.4 numbered the canon’s bits $A_0$ (unit) through $A_3$. The ripple family numbers its stages from one. So here the unit bit is $A_1$, its neighbour $A_2$, then $A_3$, and the eights bit $A_4$ — the same four flip-flops, with the house numbers moved up a floor. The external count pulse clocks $A_1$ alone. $A_1$’s output clocks $A_2$. $A_2$’s output clocks $A_3$. $A_3$’s output clocks $A_4$. That is a chain of output-to-clock wires, one per neighbour, and not a gate in sight.' },
  { kind: 'para', text: 'Why does this wiring count? The answer is one sentence, and it is the toggle law: **bit $k+1$ complements when bit $k$ falls $1 \\to 0$.** Watch a binary number grow by 1. A tail of 1s becomes 0s, and one carry climbs to the bit above the tail. So bit $k+1$ must change exactly when bit $k$ completes such a tail by falling. A negative-edge-triggered complementing flip-flop, clocked by bit $k$’s output, obeys that demand for free. It toggles on its neighbour’s fall and ignores its neighbour’s rise. Can you see the trick? The direction is a polarity decision. Feed each stage from the *complement* pin instead, and every observed fall becomes a rise — the walk runs backwards, into a down counter. The synchronous up-down census later in this lesson steers that same reversal with a mode input. And each stage toggles at half its neighbour’s rate. That is why a divide chain is just a counter read sideways — lesson 7.5 takes that census pulse by pulse.' },
  { kind: 'derivation', title: 'The toggle law of the ripple chain', statement: 'Chain complementing, negative-edge T flip-flops output-to-clock and demand that the register count upward through the binary codes. Which edge must each stage see, and when may each stage act?', steps: [
    { label: 'Carry arrival', formula: 'A_{k+1} \\text{ changes} \\iff A_k \\text{ falls } 1 \\to 0', explanation: 'add 1, and a tail of 1s turns into 0s while one carry is handed to the bit above the tail. So bit $k+1$ changes exactly when bit $k$ falls — the fall of bit $k$ is the carry arriving at bit $k+1$.' },
    { label: 'Negative edge', explanation: 'a T flip-flop with $T = 1$ complements on every active edge of its clock. Trigger it on the falling edge, and it complements on its neighbour’s falls and holds through its neighbour’s rises — the polarity that makes the chain count up.' },
    { label: 'Engine census', explanation: 'the engine walked the machine through a full lap. The register visits $0000$ through $1111$ and wraps to $0000$ — 16/16 transitions correct, the toggle law holding at every one.' },
  ], result: 'Bit $k+1$ complements when bit $k$ falls $1 \\to 0$ — the carry is delivered as a wire, not computed by a gate.' },
  { kind: 'figure', caption: 'The 4-bit binary ripple counter: four complementing T flip-flops (JK with $J = K = 1$ behaves identically), negative-edge triggered, chained output-to-clock. The count pulse clocks $A_1$, and each stage’s output clocks its neighbour. The wire annotations narrate the four-fall witness from $0111$: the pulse drops $A_1$ at 50 ns, and the three neighbour falls at 100, 150 and 200 ns complement $A_2$, $A_3$ and $A_4$ — three falls plus the pulse, and all four flip-flops act.', svg: dld72RippleChainSvg() },
  { kind: 'para', text: 'Run the machine for a full lap, and the state census is the canon, unchanged. Start at $0000$. Fifteen pulses climb through $0001$ up to $1111$. The sixteenth wraps the register back to $0000$ — all sixteen states visited, one lap, engine-verified on 16/16 transitions. Sixteen steps out, sixteen steps home. What does the ripple add to this familiar walk? Look at the last column of the census below: *which stages act on each pulse*. $A_1$ acts every time. $A_2$ acts only when $A_1$ falls — every second pulse. $A_3$ acts only when a pair falls together — every fourth. $A_4$ acts every eighth. And exactly twice per lap the cascade runs the whole chain: at pulse 8, the four-fall witness, and at pulse 16, the wrap.' },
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
  { kind: 'para', text: 'The wrap deserves its own sentence. It is the second worst case, and the cleaner story. At $1111$ every bit stands at 1. The pulse drops $A_1$ from 1 to 0. That fall drops $A_2$, which drops $A_3$, which drops $A_4$. All four flip-flops complement, all four bits *fall*, and the register reads $0000$ again. The count is modulo 16, and the walk restarts. Both all-four rows of the census are the timing worst case. The four-fall witness is the one worth narrating gate by gate. Why? Its last act is a rise — the carry climbing out of the eights column — and its middle acts are visible on the output pins as wrong counts.' },
  { kind: 'example', title: 'Illustration 1. The four-fall walk, narrated gate by gate', steps: [
    'Take the machine at rest in $0111$ — the count 7, with $A_1 = A_2 = A_3 = 1$ and $A_4 = 0$ — and let the count pulse fall at $t = 0$.',
    'Now, $A_1$ is the only stage wired to the pulse. The negative edge arrives, and $T = 1$ forever, so $A_1$ complements $1 \\to 0$ — settled 50 ns after the pulse. For that moment the register reads $0110$, the count 6.',
    'So, $A_1$’s fall travels the wire to $A_2$’s clock. 50 ns later, $A_2$ complements $1 \\to 0$ as well, and the register reads $0100$, the count 4.',
    'Now, $A_2$’s fall reaches $A_3$, which complements at 150 ns. The display passes through $0000$, the count 0.',
    'Hence $A_3$’s fall finally reaches $A_4$, which complements $0 \\to 1$ at 200 ns. The register settles at $1000$ — the count 8, correct at last.',
    'Check the tally: the pulse commanded $A_1$; the falls of $A_1$, $A_2$ and $A_3$ commanded $A_2$, $A_3$ and $A_4$. That is 3 neighbour falls plus the pulse — and all four flip-flops complemented.',
  ], answer: 'The walk $0111 \\to 0110 \\to 0100 \\to 0000 \\to 1000$: four cascaded complements in 200 ns, with three wrong codes flashing on the display along the way.' },
  { kind: 'para', text: 'Read that illustration again, this time with a decoder attached. It is the honest case against the ripple machine. During the settle, the register’s output pins really do hold $0110$ for 50 ns, then $0100$ for 50 ns, then $0000$ for 50 ns. A 4-to-16 decoder (lesson 5.3’s) watching those pins will strobe its 6-line, its 4-line and its 0-line before settling on 8. These are not wiring faults. They are the architecture made visible — the carry’s passage, photographed by the output pins. A glitch-hating consumer must either be told when the register is stable, or be moved to a machine with no such window. And every consumer downstream of a counter is glitch-hating.' },
  { kind: 'callout', tone: 'warn', title: 'Never decode a ripple counter mid-settle', text: 'The transient codes of the four-fall walk are real outputs on real pins, for tens of nanoseconds each. Any combinational decoder strapped to a settling ripple register fires spurious lines — the 6, 4 and 0 outputs strobe on the way to 8 in our witness — and a clocked consumer that samples inside the window latches a wrong count. In five-year-old words: while the answer is still being written, do not read it — wait until the pencil stops. Either qualify every decode with the settling budget (hold off past the worst case, 200 ns at our figures), or decode from the synchronous family, whose bits all change on one edge. Ripple delay accumulation and its glitch consequence are repeat marks in the GATE Digital Logic syllabus.' },
  { kind: 'heading', text: 'The ripple timing law and the honest trade' },
  { kind: 'para', text: 'Now the stopwatch. After a count pulse, how long until the register may be read safely? In the ripple machine, the last stage cannot act until every stage before it has. Each complement costs one flip-flop propagation delay. The worst pulses — the four-fall and the wrap — cascade through all four stages, like runners passing a baton one to the next. The pinned working figures are $t_{pd} = 50$ ns per flip-flop and 20 ns per AND gate, and the arithmetic that follows is unforgiving.' },
  { kind: 'derivation', title: 'The ripple timing law', statement: 'Bound the settling time of the 4-bit ripple counter after its worst pulse. Each stage acts only after its neighbour’s output has fallen, and each action costs one flip-flop propagation delay.', steps: [
    { label: 'Stage delay', formula: '50\\,\\mathrm{ns}', explanation: 'one flip-flop propagation delay per complement — the pinned figure $t_{pd} = 50$ ns. Nothing in the chain moves faster than its slowest flip-flop.' },
    { label: 'Cascade depth', explanation: 'on the four-fall walk $0111 \\to 1000$, and again on the wrap $1111 \\to 0000$, the command must pass through all four stages in series: $A_1$ by the pulse, then $A_2$, $A_3$ and $A_4$ each by the fall before it.' },
    { label: 'The tally', formula: '4 \\times 50\\,\\mathrm{ns} = 200\\,\\mathrm{ns}', explanation: 'the settling time is the cascade depth times the stage delay. It is cumulative — and it grows by another 50 ns for every stage added.' },
  ], result: '$t_{\\mathrm{settle}} = 4 \\times 50\\,\\mathrm{ns} = 200\\,\\mathrm{ns}$ — the carry ripples through all four flip-flops, one delay at a time.' },
  { kind: 'formula', name: 'The ripple timing law', latex: 't_{\\mathrm{settle}}^{\\mathrm{ripple}} = 4 \\times 50\\,\\mathrm{ns} = 200\\,\\mathrm{ns} \\qquad \\text{versus} \\qquad t_{\\mathrm{settle}}^{\\mathrm{sync}} = 50\\,\\mathrm{ns} + 20\\,\\mathrm{ns} = 70\\,\\mathrm{ns}', note: 'Pinned figures: flip-flop $t_{pd} = 50$ ns, AND gate 20 ns. The ripple route pays the whole chain; the synchronous route pays one flip-flop and one AND gate.' },
  { kind: 'para', text: 'Ask the identical question on the synchronous route, and the answer collapses. Everyone hears the same bell and moves at once. All four flip-flops share the count pulse. On its falling edge, every stage with $T = 1$ complements at once — the states themselves are settled within one flip-flop delay, 50 ns. The AND network that computes the next round of T commands (6.4’s law, renumbered: $T_{A_4} = A_3A_2A_1$ is the widest product) then reads the new states. It re-stabilises one gate delay behind them, 20 ns — 70 ns in all before every wire in the machine is quiet. On the shared axis of the figure below, the synchronous register has been fully stable for 130 ns while the ripple one is still mid-cascade. Do the subtraction: $200 - 70 = 130$. That number is the width of the honest gap between the families.' },
  { kind: 'figure', caption: 'The settling race on a shared nanosecond axis, both lanes timed from the same count pulse. The ripple lane cascades — $A_1$ falls at 50 ns, $A_2$ at 100, $A_3$ at 150, $A_4$ rises at 200 — passing through the interim codes $0110$, $0100$ and $0000$ before settling at $1000$: worst case $4 \\times 50 = 200$ ns. The synchronous lane settles its flip-flops in one 50 ns delay, and its AND network follows 20 ns behind: $50 + 20 = 70$ ns, stable 130 ns before the ripple machine finishes.', svg: dld72RippleTimingSvg() },
  { kind: 'para', text: 'So here is the honest trade, in one ledger. The ripple counter is the cheapest counter that counts. It has zero counting gates — the interconnect *is* the carry logic. One clock routes to one flip-flop, and the parts bin holds nothing but complementing flip-flops wired in series; 2.4’s gate census and 5.5’s package census both smile on it. But it pays for that economy twice. First, cumulative delay: settling grows linearly with width — 200 ns at four stages at our figures, and 50 ns more for every stage beyond. So the faster the clock, the narrower the machine the ripple can serve. Second, the decode window: any consumer that reads the register mid-settle reads a lie. Neither family wins outright. They divide the work. On a slow control path, a small divide chain, or a board where gate count is the scarce currency, the ripple counter earns its keep — chapter 8 meets the asynchronous economy again with the clock removed entirely. On a data path, at speed, or anywhere the register is decoded while it runs, the synchronous machine owns the job.' },
  { kind: 'list', items: [
    '**Ripple saves:** the counting gates entirely — the output-to-clock wires deliver the carries, and every $T$ input is simply tied to logic-1.',
    '**Ripple pays:** cumulative settling — $4 \\times 50 = 200$ ns at four stages, one more 50 ns stage delay per bit added, linear without end.',
    '**Ripple pays:** the decode window — interim codes ($0110$, $0100$, $0000$ in the witness) are genuinely displayed for tens of nanoseconds each.',
    '**Synchronous pays:** two AND gates and six literals (6.4’s census) and one shared clock rail — and it wins every timing race: 70 ns against 200 ns here.',
  ] },
  { kind: 'para', text: 'The lesson now widens both ledgers. Next comes the BCD ripple counter. Its decode-and-clear wiring shows the glitch habit in its sharpest form — a real transient state on the way to a shorter cycle. Then the synchronous family is re-derived from 6.4: the T law verified 16/16, the up-down census with its mode input, and the self-correcting BCD flagship that audits its own unused codes. Timing sequences and the modulo-$n$ design close the chapter in 7.5, where the divide-chain view of these same machines returns with a census of its own.' },
]

// ==================== seat 72 — part-dld72-b.ts ====================

// ---------------------------------------------------------------------------
// Seat 7.2 — part B (sections 3-5): the BCD ripple counter (decode-and-clear,
// the 1010 transient); the synchronous family (the T law 16/16, the up-down
// census with mode M, the mixed witness); the BCD synchronous flagship
// (the D-quartet, the 10/10 walk, the unused-state audit — self-correction).
// CS RUN 30 swarm.
// ---------------------------------------------------------------------------

// The BCD ripple decode-and-clear panel: four complementing T flip-flops
// Q0..Q3 chained output-to-clock (negative-edge), the NAND on Q3 and Q1 —
// the two outputs that first stand together at 1 exactly in the transient
// 1010 — driving the active-low asynchronous clear rail into all four
// direct-clear pins; the walk strip marks the 1010 transient (one
// clear-delay) before the snap home to 0000.
export function dld72BcdRippleSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const warn = '#d97706'
  const danger = '#dc2626'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const bx = [130, 320, 510, 700]
  const bw = 100, bh = 92, by = 96, cy = 142
  const names = ['Q0', 'Q1', 'Q2', 'Q3']
  const weights = ['weight 1', 'weight 2', 'weight 4', 'weight 8']
  let s = ''
  s += `<svg viewBox="0 0 860 484" role="img" aria-label="Four complementing T flip-flops Q0 Q1 Q2 Q3 chained output-to-clock, negative-edge triggered, with binary weights 1, 2, 4 and 8: the count pulse clocks Q0, and each stage clocks its neighbour. A NAND gate on the outputs Q3 and Q1 — the two bits standing at 1 in the transient 1010 — drives an active-low clear line that rises to a rail above the chain and drops into the asynchronous direct-clear pin of all four flip-flops, dominant over the clock. A walk strip below shows the wrap: 1001 (count 9), the tenth pulse, 1010 (count 10) — the transient held for one clear-delay — then the clear fires and the register snaps to 0000.">`
  s += `<text x="430" y="24" text-anchor="middle" ${font} font-size="13.5" font-weight="600" fill="${ink}" ${halo}>The BCD ripple counter — decode and clear to a decade</text>`
  s += `<text x="430" y="44" text-anchor="middle" ${font} font-size="11" font-style="italic" fill="${muted}" ${halo}>four complementing flip-flops, negative-edge chained — the NAND on the eights and twos bits drives the asynchronous clears at the first unused code</text>`
  // the asynchronous clear network: NAND output, riser, top rail, four stubs
  s += `<line x1="560" y1="324" x2="840" y2="324" stroke="${danger}" stroke-width="1.6"></line>`
  s += `<line x1="840" y1="324" x2="840" y2="68" stroke="${danger}" stroke-width="1.6"></line>`
  s += `<line x1="180" y1="68" x2="840" y2="68" stroke="${danger}" stroke-width="1.6"></line>`
  for (const x of [180, 370, 560, 750]) {
    s += `<line x1="${x}" y1="68" x2="${x}" y2="88" stroke="${danger}" stroke-width="1.6"></line>`
    s += `<polygon points="${x},96 ${x - 5.5},88 ${x + 5.5},88" fill="${danger}"></polygon>`
  }
  s += `<text x="190" y="86" text-anchor="start" ${font} font-size="9.5" font-weight="600" fill="${danger}" ${halo}>CLR′</text>`
  s += `<text x="572" y="312" text-anchor="start" ${font} font-size="9.5" font-style="italic" fill="${muted}" ${halo}>the clear line — active low, asynchronous</text>`
  // the count pulse into Q0's clock
  s += `<line x1="40" y1="142" x2="112" y2="142" stroke="${ink}" stroke-width="1.6"></line>`
  s += `<polygon points="120,142 112,138 112,146" fill="${ink}"></polygon>`
  s += `<text x="78" y="126" text-anchor="middle" ${font} font-size="11" font-weight="600" fill="${ink}" ${halo}>count pulse</text>`
  s += `<text x="78" y="162" text-anchor="middle" ${font} font-size="10" font-style="italic" fill="${muted}" ${halo}>(negative edge)</text>`
  // the four flip-flop boxes
  for (let i = 0; i < 4; i++) {
    const X = bx[i], cx = X + bw / 2
    s += `<rect x="${X}" y="${by}" width="${bw}" height="${bh}" rx="6" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.8"></rect>`
    s += `<text x="${cx}" y="130" text-anchor="middle" ${font} font-size="16" font-weight="700" fill="${ink}" ${halo}>${names[i]}</text>`
    s += `<text x="${cx}" y="150" text-anchor="middle" ${font} font-size="10" font-style="italic" fill="${muted}" ${halo}>${weights[i]}</text>`
    s += `<text x="${cx}" y="170" text-anchor="middle" ${font} font-size="10.5" fill="${muted}" ${halo}>T = 1</text>`
    s += `<circle cx="${X - 9}" cy="${cy}" r="5.5" fill="none" stroke="${ink}" stroke-width="1.4"></circle>`
    s += `<polygon points="${X},${cy - 6} ${X},${cy + 6} ${X + 10},${cy}" fill="none" stroke="${ink}" stroke-width="1.4"></polygon>`
    s += `<text x="${X + 88}" y="138" text-anchor="middle" ${font} font-size="10" font-style="italic" fill="${muted}" ${halo}>Q</text>`
  }
  // inter-stage wires (Q feeds the next clock), with the small wire labels
  const wireLabelX = [268, 474, 648]
  const wireLabelText = ['clocks Q1', 'clocks Q2', 'clocks Q3']
  for (let i = 0; i < 3; i++) {
    const x1 = bx[i] + bw, x2 = bx[i + 1] - 22
    s += `<line x1="${x1}" y1="${cy}" x2="${x2}" y2="${cy}" stroke="${ink}" stroke-width="1.6"></line>`
    s += `<polygon points="${bx[i + 1] - 14},${cy} ${x2},${cy - 4} ${x2},${cy + 4}" fill="${ink}"></polygon>`
    s += `<text x="${wireLabelX[i]}" y="164" text-anchor="middle" ${font} font-size="9.5" font-style="italic" fill="${muted}" ${halo}>${wireLabelText[i]}</text>`
  }
  // Q3's output stub (the eights read-out) — no later stage to clock
  s += `<line x1="800" y1="${cy}" x2="824" y2="${cy}" stroke="${ink}" stroke-width="1.6"></line>`
  // the decode taps: Q1 on the Q1-to-Q2 wire, Q3 on its output stub
  s += `<circle cx="438" cy="${cy}" r="3.5" fill="${accent2}"></circle>`
  s += `<line x1="438" y1="${cy}" x2="438" y2="334" stroke="${accent2}" stroke-width="1.6"></line>`
  s += `<line x1="438" y1="334" x2="486" y2="334" stroke="${accent2}" stroke-width="1.6"></line>`
  s += `<text x="444" y="132" text-anchor="start" ${font} font-size="9.5" font-weight="600" fill="${accent2}" ${halo}>Q1</text>`
  s += `<circle cx="812" cy="${cy}" r="3.5" fill="${accent2}"></circle>`
  s += `<line x1="812" y1="${cy}" x2="812" y2="246" stroke="${accent2}" stroke-width="1.6"></line>`
  s += `<line x1="812" y1="246" x2="472" y2="246" stroke="${accent2}" stroke-width="1.6"></line>`
  s += `<line x1="472" y1="246" x2="472" y2="314" stroke="${accent2}" stroke-width="1.6"></line>`
  s += `<line x1="472" y1="314" x2="486" y2="314" stroke="${accent2}" stroke-width="1.6"></line>`
  s += `<text x="818" y="160" text-anchor="start" ${font} font-size="9.5" font-weight="600" fill="${accent2}" ${halo}>Q3</text>`
  // the NAND: body, bubble, output, label, note
  s += `<path d="M 486 294 h 34 a 30 30 0 0 1 0 60 h -34 z" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1.8"></path>`
  s += `<circle cx="555" cy="324" r="5" fill="none" stroke="${accent2}" stroke-width="1.6"></circle>`
  s += `<text x="516" y="327" text-anchor="middle" ${font} font-size="10" font-weight="600" fill="${ink}" ${halo}>NAND</text>`
  s += `<text x="519" y="378" text-anchor="middle" ${font} font-size="10" font-style="italic" fill="${muted}" ${halo}>Q3·Q1 = 1 first at 1010 — the decode that ends the lap</text>`
  // the wrap theatre strip: 1001 → 1010 (transient) → 0000
  s += `<rect x="120" y="402" width="84" height="36" rx="4" fill="${accent}" fill-opacity="0.10" stroke="${ink}" stroke-width="1.3"></rect>`
  s += `<text x="162" y="425" text-anchor="middle" ${font} font-size="14" font-weight="600" fill="${ink}" ${halo}>1001</text>`
  s += `<text x="162" y="455" text-anchor="middle" ${font} font-size="9.5" fill="${muted}" ${halo}>count 9</text>`
  s += `<line x1="204" y1="420" x2="288" y2="420" stroke="${ink}" stroke-width="1.4"></line>`
  s += `<polygon points="296,420 288,416 288,424" fill="${ink}"></polygon>`
  s += `<text x="250" y="410" text-anchor="middle" ${font} font-size="9.5" font-style="italic" fill="${muted}" ${halo}>the tenth pulse</text>`
  s += `<rect x="300" y="402" width="84" height="36" rx="4" fill="${warn}" fill-opacity="0.15" stroke="${warn}" stroke-width="1.6"></rect>`
  s += `<text x="342" y="425" text-anchor="middle" ${font} font-size="14" font-weight="700" fill="${warn}" ${halo}>1010</text>`
  s += `<text x="342" y="455" text-anchor="middle" ${font} font-size="9.5" font-weight="600" fill="${warn}" ${halo}>count 10 — the transient</text>`
  s += `<line x1="384" y1="420" x2="468" y2="420" stroke="${ink}" stroke-width="1.4"></line>`
  s += `<polygon points="476,420 468,416 468,424" fill="${ink}"></polygon>`
  s += `<text x="430" y="410" text-anchor="middle" ${font} font-size="9.5" font-style="italic" fill="${muted}" ${halo}>clear fires</text>`
  s += `<rect x="480" y="402" width="84" height="36" rx="4" fill="${success}" fill-opacity="0.12" stroke="${success}" stroke-width="1.4"></rect>`
  s += `<text x="522" y="425" text-anchor="middle" ${font} font-size="14" font-weight="600" fill="${ink}" ${halo}>0000</text>`
  s += `<text x="522" y="455" text-anchor="middle" ${font} font-size="9.5" fill="${muted}" ${halo}>count 0 — the wrap</text>`
  s += `<text x="430" y="471" text-anchor="middle" ${font} font-size="10" fill="${muted}" ${halo}>one clear-delay on the pins, every lap — the decade walks 0 through 9 in the 1-2-4-8 weighting</text>`
  s += `</svg>`
  return s
}

// The up-down T-gate wiring: the M-controlled AND-OR steering that sits before
// every T input of the synchronous counter. Left panel: stage 3's cell drawn
// in full — the up product ANDed with M, the down product ANDed with M′, the
// two ORed into T3. Right panel: the whole 4-bit register on the one shared
// CP rail, with each stage's compact steered law and the one M rail below;
// the walk strip runs the mixed witness 0 up×3 → 3, down×2 → 1.
export function dld72UpdownSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  let s = ''
  s += `<svg viewBox="0 0 880 458" role="img" aria-label="Left panel: the steering cell for stage 3 drawn in full — a four-input AND gate on M, Q2, Q1, Q0 above a four-input AND gate on M prime, Q2 prime, Q1 prime, Q0 prime, their outputs fed into one OR gate whose output is T3. Right panel: the four flip-flops Q0 to Q3 of the up-down register all clocked by the one shared CP rail, each T input fed from a compact AND-OR cell labelled with its steered law, and one M rail feeding the cells from below. A walk strip runs the mixed witness: 0000, 0001, 0010 and 0011 under M = 1 for three count-up pulses, then 0010 and 0001 under M = 0 for two count-down pulses, ending at 0001.">`
  s += `<text x="440" y="24" text-anchor="middle" ${font} font-size="13.5" font-weight="600" fill="${ink}" ${halo}>The synchronous up-down counter — the mode-steered T law</text>`
  s += `<text x="440" y="44" text-anchor="middle" ${font} font-size="11" font-style="italic" fill="${muted}" ${halo}>one CP rail clocks all four flip-flops; each T input is an AND-OR pair — the up product gated by M, the down product gated by M′</text>`
  // ---- left panel: the steering cell in detail (stage 3) ----
  s += `<text x="196" y="72" text-anchor="middle" ${font} font-size="12" font-weight="600" fill="${ink}" ${halo}>The steering cell in detail — stage 3, the widest</text>`
  const upIn = ['M', 'Q2', 'Q1', 'Q0']
  const upY = [97, 109, 121, 133]
  for (let i = 0; i < 4; i++) {
    s += `<line x1="96" y1="${upY[i]}" x2="136" y2="${upY[i]}" stroke="${accent}" stroke-width="1.4"></line>`
    s += `<text x="92" y="${upY[i] + 3.5}" text-anchor="end" ${font} font-size="10.5" fill="${ink}" ${halo}>${upIn[i]}</text>`
  }
  s += `<path d="M 136 90 h 24 a 26 26 0 0 1 0 52 h -24 z" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.6"></path>`
  s += `<text x="152" y="120" text-anchor="middle" ${font} font-size="9" font-weight="600" fill="${ink}" ${halo}>AND</text>`
  const dnIn = ['M′', 'Q2′', 'Q1′', 'Q0′']
  const dnY = [177, 189, 201, 213]
  for (let i = 0; i < 4; i++) {
    s += `<line x1="96" y1="${dnY[i]}" x2="136" y2="${dnY[i]}" stroke="${accent2}" stroke-width="1.4"></line>`
    s += `<text x="92" y="${dnY[i] + 3.5}" text-anchor="end" ${font} font-size="10.5" fill="${ink}" ${halo}>${dnIn[i]}</text>`
  }
  s += `<path d="M 136 170 h 24 a 26 26 0 0 1 0 52 h -24 z" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1.6"></path>`
  s += `<text x="152" y="200" text-anchor="middle" ${font} font-size="9" font-weight="600" fill="${ink}" ${halo}>AND</text>`
  // the OR that merges the two products
  s += `<line x1="186" y1="116" x2="212" y2="116" stroke="${accent}" stroke-width="1.4"></line>`
  s += `<line x1="212" y1="116" x2="212" y2="130" stroke="${accent}" stroke-width="1.4"></line>`
  s += `<line x1="212" y1="130" x2="241" y2="130" stroke="${accent}" stroke-width="1.4"></line>`
  s += `<line x1="186" y1="196" x2="212" y2="196" stroke="${accent2}" stroke-width="1.4"></line>`
  s += `<line x1="212" y1="196" x2="212" y2="182" stroke="${accent2}" stroke-width="1.4"></line>`
  s += `<line x1="212" y1="182" x2="241" y2="182" stroke="${accent2}" stroke-width="1.4"></line>`
  s += `<path d="M 234 112 Q 258 156 234 200 Q 284 194 288 156 Q 284 118 234 112 Z" fill="${ink}" fill-opacity="0.06" stroke="${ink}" stroke-width="1.6"></path>`
  s += `<text x="259" y="160" text-anchor="middle" ${font} font-size="9" font-weight="600" fill="${ink}" ${halo}>OR</text>`
  s += `<line x1="288" y1="156" x2="340" y2="156" stroke="${ink}" stroke-width="1.6"></line>`
  s += `<polygon points="348,156 340,152 340,160" fill="${ink}"></polygon>`
  s += `<text x="356" y="160" text-anchor="start" ${font} font-size="12" font-weight="700" fill="${ink}" ${halo}>T3</text>`
  s += `<text x="196" y="250" text-anchor="middle" ${font} font-size="10.5" font-weight="600" fill="${ink}" ${halo}>T3 = M·Q2Q1Q0 + M′·Q2′Q1′Q0′</text>`
  s += `<text x="196" y="270" text-anchor="middle" ${font} font-size="9.5" font-style="italic" fill="${muted}" ${halo}>one shared inverter makes M′ for every cell</text>`
  s += `<text x="196" y="286" text-anchor="middle" ${font} font-size="9.5" font-style="italic" fill="${muted}" ${halo}>the Q, Q′ inputs are the register outputs</text>`
  // ---- right panel: the 4-bit register with its four steered cells ----
  s += `<text x="632" y="70" text-anchor="middle" ${font} font-size="12" font-weight="600" fill="${ink}" ${halo}>The 4-bit up-down register — one clock, four steered cells</text>`
  s += `<line x1="368" y1="84" x2="418" y2="84" stroke="${accent}" stroke-width="1.8"></line>`
  s += `<polygon points="424,84 416,80 416,88" fill="${accent}"></polygon>`
  s += `<text x="360" y="88" text-anchor="end" ${font} font-size="11" font-weight="600" fill="${accent}" ${halo}>CP</text>`
  s += `<line x1="424" y1="84" x2="848" y2="84" stroke="${accent}" stroke-width="1.8"></line>`
  const bx = [430, 539, 648, 757]
  const bw = 84, bh = 76
  const cellTop = 212, cellH = 54
  const cellText = [
    ['T0 = 1', 'always toggles'],
    ['M·Q0 +', 'M′·Q0′'],
    ['M·Q1Q0 +', 'M′·Q1′Q0′'],
    ['M·Q2Q1Q0 +', 'M′·Q2′Q1′Q0′'],
  ]
  const cellFs = [11, 10, 9.5, 9]
  for (let i = 0; i < 4; i++) {
    const X = bx[i], cx = X + bw / 2
    // CP stub into the box top
    s += `<line x1="${cx}" y1="84" x2="${cx}" y2="90" stroke="${accent}" stroke-width="1.6"></line>`
    s += `<polygon points="${cx},96 ${cx - 5},89 ${cx + 5},89" fill="${accent}"></polygon>`
    // the box
    s += `<rect x="${X}" y="96" width="${bw}" height="${bh}" rx="6" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.6"></rect>`
    s += `<text x="${cx}" y="126" text-anchor="middle" ${font} font-size="15" font-weight="700" fill="${ink}" ${halo}>Q${i}</text>`
    s += `<text x="${X + 74}" y="114" text-anchor="middle" ${font} font-size="9.5" font-style="italic" fill="${muted}" ${halo}>Q</text>`
    s += `<text x="${X + 74}" y="158" text-anchor="middle" ${font} font-size="9.5" font-style="italic" fill="${muted}" ${halo}>Q′</text>`
    // the T stub from the cell up into the box bottom
    s += `<line x1="${cx}" y1="${cellTop}" x2="${cx}" y2="177" stroke="${ink}" stroke-width="1.6"></line>`
    s += `<polygon points="${cx},172 ${cx - 5},181 ${cx + 5},181" fill="${ink}"></polygon>`
    s += `<text x="${cx + 8}" y="196" text-anchor="start" ${font} font-size="10" font-style="italic" fill="${muted}" ${halo}>T</text>`
    // the compact steering cell
    s += `<rect x="${cx - 44}" y="${cellTop}" width="88" height="${cellH}" rx="6" fill="${muted}" fill-opacity="0.08" stroke="${muted}" stroke-width="1.4"></rect>`
    if (i === 0) {
      s += `<text x="${cx}" y="234" text-anchor="middle" ${font} font-size="11" font-weight="600" fill="${ink}" ${halo}>${cellText[i][0]}</text>`
      s += `<text x="${cx}" y="252" text-anchor="middle" ${font} font-size="9" font-style="italic" fill="${muted}" ${halo}>${cellText[i][1]}</text>`
    } else {
      s += `<text x="${cx}" y="232" text-anchor="middle" ${font} font-size="${cellFs[i]}" font-weight="600" fill="${ink}" ${halo}>${cellText[i][0]}</text>`
      s += `<text x="${cx}" y="250" text-anchor="middle" ${font} font-size="${cellFs[i]}" font-weight="600" fill="${ink}" ${halo}>${cellText[i][1]}</text>`
    }
    // the M rail stub into the cell bottom
    s += `<line x1="${cx}" y1="296" x2="${cx}" y2="267" stroke="${accent2}" stroke-width="1.4"></line>`
    s += `<polygon points="${cx},262 ${cx - 5},271 ${cx + 5},271" fill="${accent2}"></polygon>`
  }
  s += `<line x1="368" y1="296" x2="418" y2="296" stroke="${accent2}" stroke-width="1.8"></line>`
  s += `<polygon points="424,296 416,292 416,300" fill="${accent2}"></polygon>`
  s += `<text x="360" y="300" text-anchor="end" ${font} font-size="11" font-weight="600" fill="${accent2}" ${halo}>M</text>`
  s += `<line x1="424" y1="296" x2="848" y2="296" stroke="${accent2}" stroke-width="1.8"></line>`
  s += `<text x="632" y="318" text-anchor="middle" ${font} font-size="9.5" font-style="italic" fill="${muted}" ${halo}>M′ and the Q, Q′ feedback arrive as named stubs — the left panel draws stage 3 in full</text>`
  // ---- the mixed-witness walk strip ----
  s += `<text x="440" y="342" text-anchor="middle" ${font} font-size="12" font-weight="600" fill="${ink}" ${halo}>The mixed witness — one register, both directions</text>`
  s += `<text x="373" y="364" text-anchor="middle" ${font} font-size="10" font-weight="600" fill="${accent}" ${halo}>M = 1 — count-up ×3</text>`
  s += `<text x="613" y="364" text-anchor="middle" ${font} font-size="10" font-weight="600" fill="${accent2}" ${halo}>M = 0 — count-down ×2</text>`
  const states = ['0000', '0001', '0010', '0011', '0010', '0001']
  const sx = [200, 296, 392, 488, 584, 680]
  for (let i = 0; i < 6; i++) {
    const X = sx[i], cx = X + 32
    const last = i === 5
    const third = i === 3
    if (third) s += `<rect x="${X}" y="372" width="64" height="32" rx="4" fill="${accent}" fill-opacity="0.12" stroke="${muted}" stroke-width="1.2"></rect>`
    else if (last) s += `<rect x="${X}" y="372" width="64" height="32" rx="4" fill="${accent2}" fill-opacity="0.12" stroke="${muted}" stroke-width="1.2"></rect>`
    else s += `<rect x="${X}" y="372" width="64" height="32" rx="4" fill="none" stroke="${muted}" stroke-width="1.2"></rect>`
    s += `<text x="${cx}" y="392" text-anchor="middle" ${font} font-size="13" font-weight="600" fill="${ink}" ${halo}>${states[i]}</text>`
    if (i < 5) {
      const col = i < 3 ? accent : accent2
      s += `<line x1="${X + 64}" y1="388" x2="${sx[i + 1] - 8}" y2="388" stroke="${col}" stroke-width="1.6"></line>`
      s += `<polygon points="${sx[i + 1]},388 ${sx[i + 1] - 8},384 ${sx[i + 1] - 8},392" fill="${col}"></polygon>`
    }
  }
  s += `<text x="440" y="424" text-anchor="middle" ${font} font-size="10" fill="${muted}" ${halo}>from 0000: three M = 1 pulses reach 0011 (count 3), then two M = 0 pulses land at 0001 (count 1)</text>`
  s += `<text x="440" y="444" text-anchor="middle" ${font} font-size="10" fill="${muted}" ${halo}>the full censuses: M = 1 walks 0 → 15 → 0; M = 0 walks 15 → 0 → 15 — the same canon, reversed</text>`
  s += `</svg>`
  return s
}

export const blocks72b: Block[] = [
  { kind: 'heading', text: 'The BCD ripple counter — decode and clear' },
  { kind: 'para', text: 'Decimal machines do not count to sixteen. They count to ten, and then they start a new digit — the way you write 9 and then 10. A **BCD counter** — also called a **decade counter**; the two names describe the same machine — is a register that walks ten states and returns home: $0000$ through $1001$, then $0000$ again — like a car’s odometer rolling over. Chapter 5 met this encoding in its decoders and its ROM word tables. A decimal digit lives in four bits weighted **1-2-4-8** — the ones bit $Q_0$, the twos bit $Q_1$, the fours bit $Q_2$ and the eights bit $Q_3$. So the digit 7 is stored as $0111$ and the digit 9 as $1001$. The sizing census of 6.4 prices the register: $m = \\lceil \\log_2 10 \\rceil = 4$ flip-flops. Those four bits own sixteen codes, but only ten are legal. Six are spare — and a design that means to be honest must say what it intends to do about them. One housekeeping note before the wiring: the binary ripple section numbered its stages $A_1$ through $A_4$. A decade is a weighted register, read as a number, so its outputs wear the weight names $Q_0$ through $Q_3$ from here on.' },
  { kind: 'para', text: 'How do you shorten a ripple counter’s lap? Not by redesigning the chain — by supervising it. The binary ripple machine of the previous section already walks $0, 1, \\ldots, 9$ perfectly. Left alone, it would carry on into the teens. So let it run, and post a watcher for the first code the decade does not own. The moment the register shows $1010$ — the count 10, which is $8 + 2$, the eights bit and the twos bit standing at 1 together — a two-input NAND drives the **asynchronous direct clears** of all four flip-flops. Those are 6.1’s reset-dominant pins: when active, they force $Q$ to 0 immediately. They override the clock entirely and wait for no pulse edge. This is the decode-and-clear pattern, in the style of the classic 74LS90 decade family. We build it openly here, with our own pin names and our own witness: similar to the pattern, not identical to any datasheet — and we say so plainly.' },
  { kind: 'derivation', title: 'The decode-and-clear decade', statement: 'Force the 4-bit binary ripple counter into a ten-state lap. Which code must the decode watch, and which two outputs suffice to watch it?', steps: [
    { label: 'The owned codes', explanation: 'the decade owns the ten BCD codes — the walk $0000$ through $1001$. So the register must be returned to $0000$ at the tenth pulse, before the count 10 can arrive and dwell.' },
    { label: 'The watched code', explanation: 'the plain binary ripple chain has no exit at ten: its natural successor to $1001$ is $1010$ (ten $= 8 + 2$ in the 1-2-4-8 weighting, the eights bit and the twos bit both at 1). So the decode watches $1010$ — the first code the decade does not own.' },
    { label: 'Two literals suffice', explanation: 'scan the legal walk. $Q_3$ first rises at the count 8, and through both 8 and 9 the twos bit $Q_1$ stays 0. So the pair $Q_3Q_1$ reaches $1 \\cdot 1$ for the first time exactly at $1010$ — a two-input NAND on the eights and twos outputs is the entire decoder.' },
    { label: 'The asynchronous exit', explanation: 'the NAND output drives the direct-clear pins of all four flip-flops — 6.1’s asynchronous resets, dominant over the clock. No T law is consulted and no edge is waited for. The clear path simply outranks the counting path.' },
  ], result: 'Decode $Q_3Q_1$, clear all four: the walk $0, 1, \\ldots, 9$, then the transient $1010$ for one clear-delay, then $0000$ — ten legal states per lap, and one honest glitch on every one of them.' },
  { kind: 'formula', name: 'The decade decode', latex: "\\text{clear line} = (Q_3Q_1)' = Q_3' + Q_1'", note: 'The NAND’s output is the active-low clear. It sits low exactly when $Q_3$ and $Q_1$ stand together at 1, which within the decade’s walk first happens at the transient $1010$. By De Morgan’s law the same line reads $Q_3\u0027 + Q_1\u0027$ — high and idle everywhere else on the lap.' },
  { kind: 'para', text: 'Now the pinned witness, pulse by pulse, with the defect in plain view. From $0000$ the decade walks $1, 2, 3, 4, 5, 6, 7, 8, 9$ — nine pulses, each exactly the binary ripple increment. The decode stays silent the whole time, because $Q_3$ and $Q_1$ never yet stood at 1 together. At the count 8 only $Q_3$ is high, and at 9 the pair standing together is $Q_3$ with $Q_0$. Then the tenth pulse falls. $Q_0$ drops $1 \\to 0$, and that fall clocks $Q_1$, which rises $0 \\to 1$. The settle first passes through $1000$ — the ripple habit of the previous section — and then the register reads $1010$, a code BCD does not own. The NAND sees both inputs at 1. Its output falls to 0, the direct clears fire, and after one clear-delay — the NAND’s propagation plus the clear path — the register snaps to $0000$. The engine’s census confirms the whole lap: the walk $0, 1, \\ldots, 9$, the transient 10, then 0 again — ten legal states per lap. And the honest defect is exactly that transient. For one clear-delay the output pins genuinely display $1010$, a nonsense digit. And they display it on every single lap — a scheduled glitch, not a startup accident. A decoder strapped to the outputs strobes line 10 for an instant each cycle. A display flashes a phantom. And a downstream counter clocks on it. The ripple family’s settling ledger gains its second entry: the transient it must *land on*, once per ten pulses, forever.' },
  { kind: 'figure', caption: 'The BCD ripple counter as a decode-and-clear panel. Four complementing flip-flops — the ones bit $Q_0$ clocked by the count pulse, each later stage clocked by its neighbour, negative-edge — walk $0000$ through $1001$ in the 1-2-4-8 weighting. The NAND on the eights bit $Q_3$ and the twos bit $Q_1$, the two outputs that first stand together at 1 exactly in the transient, drives the active-low clear line into the asynchronous direct-clear pins of all four flip-flops, dominant over the clock. The walk strip marks the transient: $1001$ (9) → $1010$ (10) held for one clear-delay → $0000$, once every lap.', svg: dld72BcdRippleSvg() },
  { kind: 'terms', items: [
    { term: 'BCD counter', def: 'a decade counter whose ten legal states are the BCD codes $0000$ through $1001$ — four bits weighted 1-2-4-8, one decimal digit per register; also called a decade counter.' },
    { term: 'Decode-and-clear truncation', def: 'shortening a ripple counter’s lap by decoding the first unwanted code and forcing the asynchronous direct clears — the exit goes through the transient, not around it.' },
    { term: 'Transient state', def: 'a code a counter genuinely displays on its output pins although it is not part of the intended cycle — the BCD ripple decade holds $1010$ for one clear-delay on every single lap.' },
    { term: 'Direct clear', def: 'the asynchronous, reset-dominant input of a flip-flop (6.1): when active it forces $Q$ to 0 immediately, whatever the clock and the excitation inputs read.' },
  ] },
  { kind: 'heading', text: 'The synchronous family — one clock, one census' },
  { kind: 'para', text: 'The synchronous family answers the ripple’s two defects at once, by changing one wire. Every flip-flop hangs on the single count pulse CP, exactly as every machine of chapter 6 did. All state changes occur on the same edge. No interim code ever reaches the pins. And the settling law of the previous section collapses to one flip-flop delay plus the input network — 70 ns at our pinned figures, against the ripple’s 200 ns. Lesson 6.4 designed this machine and named its excitation. This section re-derives that heart in one sentence, and then steers it. Adding 1 to a binary word complements a tail of 1s and the bit above the tail; nothing else moves. So **bit $k$ must toggle exactly when every bit below it is 1**. The excitation is a product of the lower bits: a carry, computed in advance.' },
  { kind: 'derivation', title: 'The T law, re-derived as a carry lookahead', statement: 'All four T flip-flops share the one count pulse. What must each T input read, for the register to advance through the binary canon on every pulse?', steps: [
    { label: 'The increment rule', formula: '0111 + 1 = 1000', explanation: 'adding 1 complements the tail of low-order 1s and the first 0 above them. Bits below the carry point roll over to 0, and the carry stops at the first 0 it meets.' },
    { label: 'The toggle condition', formula: 'T_k = \\prod_{j<k} Q_j', explanation: 'bit $k$ changes exactly when the carry reaches it — that is, when every lower bit is 1. The product of the lower Qs is the carry-lookahead form of that condition: a small AND tree in place of a ripple.' },
    { label: 'The census', explanation: 'the engine walked all sixteen transitions — $0000$ through $1111$ and the wrap $1111 \\to 0000$ — and the law held at every one: verified 16/16. The price census from 6.4 stands: two AND gates and six literals, with $T_1 = Q_0$ a bare wire.' },
  ], result: '$T_0 = 1$, $T_1 = Q_0$, $T_2 = Q_1Q_0$, $T_3 = Q_2Q_1Q_0$ — the T law, engine-verified on 16/16 transitions, all four flip-flops acting on the one shared edge.' },
  { kind: 'para', text: 'Now steer the same machine down. A decrement sends a *borrow* down the same tail logic: bit $k$ must toggle exactly when every lower bit is 0. Why? A tail of 0s rolls over to 1s while the bit above the tail falls. The two laws are mirror images, and a **mode input** $M$ chooses between them — count up when $M = 1$, count down when $M = 0$. Each of the three steered T inputs gets an AND-OR pair: the up product ANDed with $M$, the down product ANDed with $M\'$, the two ORed together. The census habit of 2.4 prices the wiring before we admire it: two AND gates and one OR gate per steered stage, plus a single inverter shared by the whole machine to make $M\'$. The timing does not budge. Every T input is combinational, formed from the present state during the clock’s quiet phase, so the register still settles in the synchronous shape — one flip-flop delay plus one layer of gates.' },
  { kind: 'formula', name: 'The up-down T law', latex: "T_k = M \\cdot \\prod_{j<k} Q_j + M' \\cdot \\prod_{j<k} Q'_j", note: '$M = 1$ counts up — bit $k$ toggles when every lower bit is 1; $M = 0$ counts down — bit $k$ toggles when every lower bit is 0. Either way $T_0 = M \\cdot 1 + M\u0027 \\cdot 1 = 1$: the ones bit toggles every pulse, whichever way the register runs.' },
  { kind: 'list', items: [
    'The ones stage, $T_0 = 1$ — no gate at all, a tie to logic 1: the ones bit toggles every pulse, up or down.',
    'The twos stage, $T_1 = MQ_0 + M\u0027Q_0\u0027$ — two 2-input ANDs and an OR: the register’s first carry, steered by the mode line.',
    'The fours stage, $T_2 = MQ_1Q_0 + M\u0027Q_1\u0027Q_0\u0027$ — the products widen to two literals each.',
    'The eights stage, $T_3 = MQ_2Q_1Q_0 + M\u0027Q_2\u0027Q_1\u0027Q_0\u0027$ — the widest cell, three literals per product, drawn in full in the figure.',
  ] },
  { kind: 'table', caption: 'The up-down census — one register, two directions, one mode line. The engine walked the full lap on both settings, and the mixed witness in between; the law held on all of it.', head: ['Mode line', 'The toggle census', 'The census walk'], rows: [
    ['$M = 1$ — count up', 'bit $k$ toggles when every lower bit is 1: $T_3 = Q_2Q_1Q_0$, $T_2 = Q_1Q_0$, $T_1 = Q_0$, $T_0 = 1$', '$0 \\to 1 \\to 2 \\to \\cdots \\to 15 \\to 0$ — sixteen states, one lap, 16/16 verified'],
    ['$M = 0$ — count down', 'bit $k$ toggles when every lower bit is 0: $T_3 = Q_2\u0027Q_1\u0027Q_0\u0027$, $T_2 = Q_1\u0027Q_0\u0027$, $T_1 = Q_0\u0027$, $T_0 = 1$', '$15 \\to 14 \\to \\cdots \\to 0 \\to 15$ — the same canon, walked backwards'],
    ['$M$ switched between pulses — the mixed witness', 'the register holds its state while $M$ changes; only the T inputs re-form', 'from 0, count-up ×3 lands at 3 ($0011$), then count-down ×2 lands at 1 ($0001$)'],
  ] },
  { kind: 'para', text: 'Run the mixed witness on the wiring of the figure below. Start at $0000$ with $M = 1$. Three pulses walk $0001$, $0010$, $0011$ — the count 3 — each pulse the same shared edge consulting the same products. Now drop $M$ to 0 *between* pulses. The register keeps its state, since nothing changes a flip-flop without a pulse. But every T input re-forms to the down-law — $T_1 = Q_0\'$ and its wider siblings — and the next two pulses walk $0010$, then $0001$: the count 1. The engine confirms the full censuses on both settings — up $0 \\to 15 \\to 0$, down $15 \\to 0 \\to 15$ — and the law held on every transition of both laps. One machine, two walks, no drama. That timing honesty is the family’s whole point. Nothing ripples. No interim code is ever displayed. And a decoder reading the register, 5.3’s pattern again, sees only true counts. This is the machine a data path wants — and the one whose decade version now retires the transient of the previous section.' },
  { kind: 'figure', caption: 'The synchronous up-down counter. All four flip-flops hang on the one CP rail — the synchrony that buys the 70 ns settling law. Each T input is steered by an AND-OR pair: the up product $M \\cdot \\prod_{j<k} Q_j$ gated by $M$ (blue), the down product $M\u0027 \\cdot \\prod_{j<k} Q_j\u0027$ gated by $M\u0027$ (violet), one shared inverter making $M\u0027$. Stage 3, the widest cell, is drawn in full on the left. The walk strip runs the mixed witness: $M = 1$ three times from $0000$ to $0011$, then $M = 0$ twice to $0001$.', svg: dld72UpdownSvg() },
  { kind: 'heading', text: 'The BCD synchronous flagship — our D-quartet' },
  { kind: 'para', text: 'The ripple decade’s defect is a state it must visit every lap. The synchronous decade’s answer is to plan the exit before the state ever arrives. Build it with 6.4’s six-step discipline, honestly, and with D flip-flops — the natural choice when the excitation table is allowed to be simple. For a D flip-flop, next state is excitation, $Q^+ = D$. So the design question “what must each input read?” is literally the question “what must the next state be?”. The target is the mod-10 walk $0000 \\to 0001 \\to \\cdots \\to 1001 \\to 0000$. Ten specified transitions fix ten rows of each excitation map. The six unused codes $1010$ through $1111$ are **don’t-cares** — 3.4’s freedom, the gift that pays for the whole design — because the walk never consults them. Each map may fill those six cells with whatever makes its cheapest groups. Read honestly, the maps yield our D-quartet:' },
  { kind: 'formula', name: 'The BCD synchronous D-quartet', latex: "D_0 = Q_0' \\qquad D_1 = Q_3'(Q_1 \\oplus Q_0) \\qquad D_2 = Q_2 \\oplus (Q_1Q_0) \\qquad D_3 = Q_3Q_0' + Q_2Q_1Q_0", note: 'Four D flip-flops, one shared clock, four excitation equations. $D_0$ is a single wire — the ones bit toggles every pulse, the ripple stage’s behaviour kept but scheduled by the common edge. The other three carry the decade’s real logic: two exclusive-ors and a sum among them.' },
  { kind: 'para', text: 'Before admiring the maps, take the quartet at its word and verify it on the walk — the engine did, on all ten transitions: $0000 \\to 0001 \\to \\cdots \\to 1001$, and the wrap $1001 \\to 0000$: 10/10. Two spot-checks show the machinery. At the count 7 ($0111$): $D_3 = Q_3Q_0\u0027 + Q_2Q_1Q_0 = 0 \\cdot 0 + 1 \\cdot 1 \\cdot 1 = 1$, while $D_2 = Q_2 \\oplus (Q_1Q_0) = 1 \\oplus 1 = 0$, $D_1 = 1 \\cdot (1 \\oplus 1) = 0$ and $D_0 = 0$ — so the next state is $1000$, the count 8. At the count 9 ($1001$): every product dies — $Q_3Q_0\u0027 = 1 \\cdot 0$, $Q_2Q_1Q_0 = 0$, and $Q_3\u0027 = 0$ kills $D_1$ — so the register wraps cleanly to $0000$. The table below logs the whole walk. The maps behind the equations deserve their honest reading, and $D_3$’s map is the instructive one — Illustration 2 reads it cell by cell. In outline: $D_1$ is forced 1 on the minterms 1, 2, 5 and 6, with minterm 9 forced 0, and its two split pairs re-factor as $Q_3\u0027(Q_1 \\oplus Q_0)$. $D_2$ is forced 1 on 3, 4, 5 and 6, and re-factors as $Q_2 \\oplus (Q_1Q_0)$. $D_3$ is forced 1 on only two minterms, 7 and 8, with all six don’t-cares free to join the groups.' },
  { kind: 'table', caption: 'The 10/10 walk of the D-quartet — every specified transition, with the excitation vector the equations produce at each state. The engine verified all ten. The wrap at 1001 is the last row.', head: ['Present state $Q_3Q_2Q_1Q_0$', 'Count', 'Excitation $D_3D_2D_1D_0$', 'Next state'], rows: [
    ['$0000$', '0', '$0001$', '$0001$'],
    ['$0001$', '1', '$0010$', '$0010$'],
    ['$0010$', '2', '$0011$', '$0011$'],
    ['$0011$', '3', '$0100$', '$0100$'],
    ['$0100$', '4', '$0101$', '$0101$'],
    ['$0101$', '5', '$0110$', '$0110$'],
    ['$0110$', '6', '$0111$', '$0111$'],
    ['$0111$', '7', '$1000$', '$1000$'],
    ['$1000$', '8', '$1001$', '$1001$'],
    ['$1001$', '9', '$0000$', '$0000$ — the wrap'],
  ] },
  { kind: 'example', title: 'Illustration 2. The D-quartet map reading on D3', steps: [
    'Take the ten specified transitions of the decade walk, and ask only after the eights bit. $D_3$ must read 1 exactly when the *next* state has $Q_3 = 1$.',
    'So, scan the walk. From 7 the next state is 8 ($1000$) — the eights bit rises. From 8 the next state is 9 ($1001$) — it holds. Every other transition lands on a next state below ten, where $Q_3 = 0$. Hence $D_3$ is forced 1 on exactly the two present states 7 and 8 — the minterms $m_7$ and $m_8$ — and forced 0 on $m_0$ through $m_6$ and on $m_9$.',
    'Now, the six unused codes $1010$ through $1111$ never appear on the walk, so their next-state eights bits are unspecified: $m_{10}$ through $m_{15}$ enter the map as don’t-cares — 3.4’s freedom, spent six times over.',
    'Check the first group. The forced 1 at $m_8$ ($1000$) sits at row $Q_3Q_2 = 10$, column $Q_1Q_0 = 00$, and the don’t-cares $m_{10}$, $m_{12}$ and $m_{14}$ complete the quad of rows 10 and 11 with columns 00 and 10 — every cell has $Q_3 = 1$ and $Q_0 = 0$ — so the quad reads $Q_3Q_0\u0027$.',
    'Now, the forced 1 at $m_7$ ($0111$) pairs with the don’t-care $m_{15}$ ($1111$): same column $Q_1Q_0 = 11$, rows 01 and 11. The shared literals are $Q_2 = 1$ with $Q_1Q_0 = 11$ — so the pair reads $Q_2Q_1Q_0$.',
    'Hence $D_3 = Q_3Q_0\u0027 + Q_2Q_1Q_0$ — two products, five literals, both forced 1s covered. Check the wrap: at $m_9$ ($1001$) the first product reads $1 \\cdot 0 = 0$ and the second $0 \\cdot 0 \\cdot 1 = 0$, so $D_3 = 0$ and the register falls home to $0000$.',
  ], answer: '$D_3 = Q_3Q_0\u0027 + Q_2Q_1Q_0$: the forced 1s at $m_7$ and $m_8$ are covered by the don’t-care quad $\\{8, 10, 12, 14\\}$ reading $Q_3Q_0\u0027$ and the don’t-care pair $\\{7, 15\\}$ reading $Q_2Q_1Q_0$ — five literals for a two-minterm function, paid for entirely by the unused codes.' },
  { kind: 'para', text: 'A ten-state cycle in a sixteen-code register still owes an answer for the six codes it never visits — 6.4’s lockout duty, the part of the design the maps did silently. The don’t-care cells were filled by whatever made the cheapest groups. The audit asks what those choices actually built for the illegal codes. Run every unused code through the quartet. $1010$ (10) $\\to 1001$ (9); $1011$ (11) $\\to 0100$ (4); $1101$ (13) $\\to 0100$ (4); $1111$ (15) $\\to 1000$ (8) — four codes re-enter the decade in a single pulse. The last two take two: $1100$ (12) $\\to 1101$ (13) $\\to 0100$ (4), and $1110$ (14) $\\to 1101$ (13) $\\to 0100$ (4). All six re-enter within two pulses: the quartet **self-corrects**. Whatever the power-up finds — a glitch, a brown-out, a stray pulse — the register is back on the legal decade within two pulses, with no outside help. That is a property earned by the map choices, not a promise of the decade idea itself. And it is exactly the check 6.4 demands before a counter design may be called finished.' },
  { kind: 'table', caption: 'The unused-state audit of the D-quartet — all six illegal codes re-enter the 10-state cycle within two pulses. The design self-corrects; no lockout is possible.', head: ['Unused code', 'Register $Q_3Q_2Q_1Q_0$', 'After one pulse', 'Re-entry into the decade'], rows: [
    ['10', '$1010$', '$1001$ (9) — back on the walk', 'one step'],
    ['11', '$1011$', '$0100$ (4) — back on the walk', 'one step'],
    ['12', '$1100$', '$1101$ (13) — still off-cycle', 'two steps: $12 \\to 13 \\to 4$'],
    ['13', '$1101$', '$0100$ (4) — back on the walk', 'one step'],
    ['14', '$1110$', '$1101$ (13) — still off-cycle', 'two steps: $14 \\to 13 \\to 4$'],
    ['15', '$1111$', '$1000$ (8) — back on the walk', 'one step'],
  ] },
  { kind: 'callout', tone: 'insight', title: 'Self-correction is the receipt for the don’t-cares', text: 'A don’t-care is not a free pass. It is a decision made without a witness. 3.4 handed the quartet six unspecified cells, and the map groupings quietly chose next states for them: the quad $\\{8, 10, 12, 14\\}$ and the pair $\\{7, 15\\}$ each committed the illegal codes they touched to specific successors. The audit is how you read that receipt — and here every line comes back clean, all six codes home within two pulses. In five-year-old words: we guessed where lost visitors would go, and now we check that every guess leads back inside the playpen. Lesson 6.4’s lockout duty is exactly this check, and a design that fails it counts as broken even with its ten official transitions perfect: an excitation whose unused codes wander in a private cycle would strand the register off the decade forever. Put the two decades side by side and this lesson’s shape is complete. The ripple decade must visit its transient every lap, while the synchronous quartet repairs its accidents within two pulses — and both still lack the one thing a real machine wants, the power to start where you point it. The parallel-load path of the next section, the 74161 pattern with its ripple-carry output, is exactly that gift.' },
]

// ==================== seat 72 — part-dld72-c.ts ====================

// ---------------------------------------------------------------------------
// Seat 7.2 — part C (sections 6-7 + quiz + exercises): parallel-load counters
// in the 74161 pattern, the RCO enable chain, and the close of the two-family
// census. CS RUN 30 swarm.
// ---------------------------------------------------------------------------

// The BCD synchronous flagship's three K-maps (D1, D2, D3) with the winning
// groups: D1's split pairs {1,5} and {2,6}; D2's wraparound pair {3,11} with
// the two quads {4,5,12,13} and {4,6,12,14}; D3's quad {8,10,12,14} with the
// pair {7,15} — the covers that re-factor into the pinned D-quartet.
export function dld72BcdSyncMapsSvg(): string {
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const INK = '#1e293b', MUT = '#64748b', ACC = '#2563eb', AC2 = '#7c3aed',
    SUC = '#059669', WAR = '#d97706'
  const rows = ['00', '01', '11', '10']
  const cols = ['00', '01', '11', '10']
  const cw = 38, ch = 30
  const gx = 44, gy = 40
  const gw = 4 * cw, gh = 4 * ch
  const midOf = (r: number, c: number) => parseInt(rows[r] + cols[c], 2)

  const panel = (
    px: number,
    title: string,
    sub: string,
    val: (m: number) => string,
    groups: { r0: number; r1: number; c0: number; c1: number; color: string; inset: number }[],
    legend: { color: string; label: string }[],
    price1: string,
    price2: string,
  ): string => {
    const o: string[] = []
    o.push(`<g transform="translate(${px},44)">`)
    o.push(`<text x="0" y="0" font-size="13" font-weight="600" fill="${INK}" ${halo}>${title}</text>`)
    o.push(`<text x="0" y="17" font-size="12" fill="${MUT}" ${halo}>${sub}</text>`)
    for (let c = 0; c < 4; c++)
      o.push(`<text x="${gx + c * cw + cw / 2}" y="${gy - 8}" font-size="12" fill="${MUT}" text-anchor="middle" ${halo}>${cols[c]}</text>`)
    o.push(`<text x="${gx + gw + 8}" y="${gy - 8}" font-size="12" fill="${MUT}" ${halo}>Q1Q0</text>`)
    for (let r = 0; r < 4; r++)
      o.push(`<text x="${gx - 8}" y="${gy + r * ch + ch / 2 + 4}" font-size="12" fill="${MUT}" text-anchor="end" ${halo}>${rows[r]}</text>`)
    o.push(`<text x="${gx - 8}" y="${gy - 8}" font-size="12" fill="${MUT}" text-anchor="end" ${halo}>Q3Q2</text>`)
    for (let r = 0; r < 4; r++)
      for (let c = 0; c < 4; c++) {
        const m = midOf(r, c)
        const x = gx + c * cw, y = gy + r * ch
        const v = val(m)
        o.push(`<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="none" stroke="${MUT}" stroke-width="1"/>`)
        o.push(`<text x="${x + 4}" y="${y + 13}" font-size="12" fill="${MUT}" ${halo}>m${m}</text>`)
        const vf = v === '1' ? INK : v === 'X' ? WAR : MUT
        const vw = v === '0' ? '400' : '700'
        o.push(`<text x="${x + cw / 2}" y="${y + 24}" font-size="14" font-weight="${vw}" fill="${vf}" text-anchor="middle" ${halo}>${v}</text>`)
      }
    o.push(`<rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" fill="none" stroke="${INK}" stroke-width="1.5"/>`)
    for (const g of groups) {
      const x = gx + g.c0 * cw + g.inset, y = gy + g.r0 * ch + g.inset
      const w = (g.c1 - g.c0 + 1) * cw - 2 * g.inset, h = (g.r1 - g.r0 + 1) * ch - 2 * g.inset
      o.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="none" stroke="${g.color}" stroke-width="2"/>`)
    }
    let lx = 0
    const ly = gy + gh + 26
    for (const it of legend) {
      o.push(`<rect x="${lx}" y="${ly - 9}" width="10" height="10" rx="2" fill="${it.color}" fill-opacity="0.18" stroke="${it.color}" stroke-width="1.5"/>`)
      o.push(`<text x="${lx + 16}" y="${ly}" font-size="12" fill="${INK}" ${halo}>${it.label}</text>`)
      lx += 16 + it.label.length * 6.8 + 14
    }
    o.push(`<text x="0" y="${ly + 24}" font-size="13" font-weight="600" fill="${INK}" ${halo}>${price1}</text>`)
    o.push(`<text x="0" y="${ly + 42}" font-size="12" fill="${MUT}" ${halo}>${price2}</text>`)
    o.push('</g>')
    return o.join('\n')
  }

  const d1 = (m: number) => (m === 1 || m === 2 || m === 5 || m === 6 ? '1' : m >= 10 ? 'X' : '0')
  const d2 = (m: number) => (m >= 3 && m <= 6 ? '1' : m >= 10 ? 'X' : '0')
  const d3 = (m: number) => (m === 7 || m === 8 ? '1' : m >= 10 ? 'X' : '0')

  const p1 = panel(
    20,
    'Map of D1',
    '1s on m1 m2 m5 m6 · m9 forced 0',
    d1,
    [
      { r0: 0, r1: 1, c0: 1, c1: 1, color: ACC, inset: 3 },
      { r0: 0, r1: 1, c0: 3, c1: 3, color: AC2, inset: 7 },
    ],
    [
      { color: ACC, label: 'Q3′Q1′Q0' },
      { color: AC2, label: 'Q3′Q1Q0′' },
    ],
    'D1 = Q3′(Q1 ⊕ Q0)',
    "no don't-care spent — m9 forced 0",
  )
  const p2 = panel(
    274,
    'Map of D2',
    '1s on m3 m4 m5 m6 · m9 forced 0',
    d2,
    [
      { r0: 0, r1: 0, c0: 2, c1: 2, color: ACC, inset: 3 },
      { r0: 3, r1: 3, c0: 2, c1: 2, color: ACC, inset: 3 },
      { r0: 1, r1: 2, c0: 0, c1: 1, color: AC2, inset: 4 },
      { r0: 1, r1: 2, c0: 0, c1: 0, color: SUC, inset: 10 },
      { r0: 1, r1: 2, c0: 3, c1: 3, color: SUC, inset: 10 },
    ],
    [
      { color: ACC, label: 'Q2′Q1Q0' },
      { color: AC2, label: 'Q2Q1′' },
      { color: SUC, label: 'Q2Q0′' },
    ],
    'D2 = Q2 ⊕ (Q1Q0)',
    'spends m11–m14 · {3,11} wraps rows',
  )
  const p3 = panel(
    528,
    'Map of D3',
    '1s on m7 m8 · m9 forced 0',
    d3,
    [
      { r0: 2, r1: 3, c0: 0, c1: 0, color: ACC, inset: 3 },
      { r0: 2, r1: 3, c0: 3, c1: 3, color: ACC, inset: 3 },
      { r0: 1, r1: 2, c0: 2, c1: 2, color: AC2, inset: 7 },
    ],
    [
      { color: ACC, label: 'Q3Q0′' },
      { color: AC2, label: 'Q2Q1Q0' },
    ],
    'D3 = Q3Q0′ + Q2Q1Q0',
    'spends m10 m12 m14 m15 — 5 literals',
  )

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 782 282" role="img" aria-label="Three four-variable Karnaugh maps for the BCD synchronous counter's D flip-flop inputs D1, D2 and D3, with minterms 10 through 15 as don't-cares on all three. Map of D1: 1s on minterms 1, 2, 5 and 6 with minterm 9 a forced 0, covered by the pair m1-m5 reading Q3-prime Q1-prime Q0 and the pair m2-m6 reading Q3-prime Q1 Q0-prime, which re-factor as Q3-prime of (Q1 XOR Q0). Map of D2: 1s on minterms 3, 4, 5 and 6, covered by the wraparound pair m3-m11 reading Q2-prime Q1 Q0 and the two quads m4-m5-m12-m13 reading Q2 Q1-prime and m4-m6-m12-m14 reading Q2 Q0-prime, re-factoring as Q2 XOR (Q1 Q0). Map of D3: 1s on minterms 7 and 8, covered by the quad m8-m10-m12-m14 reading Q3 Q0-prime and the pair m7-m15 reading Q2 Q1 Q0, giving Q3 Q0-prime plus Q2 Q1 Q0 outright." font-family="${F}">
${p1}
${p2}
${p3}
</svg>`
}

// Two cascaded 74161-pattern blocks wired as one 8-bit counter: both blocks
// share the one CP rail and the one Load-prime line; the low block's Count is
// tied to logic 1 and its RCO (high only during the 1111 state) drives the
// high block's Count — the enable chain. The strip runs the pinned witness:
// load 1100, count ×3 to 1101 / 1110 / 1111, RCO at 1111 alone, wrap to 0000.
export function dld72ParallelLoadSvg(): string {
  const ink = '#1e293b', muted = '#64748b', acc = '#2563eb', ac2 = '#7c3aed', grid = '#94a3b8'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const f = (n: number) => (Math.round(n * 10) / 10).toString()
  const wire = (x1: number, y1: number, x2: number, y2: number, c = ink, w = 1.4) =>
    `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${c}" stroke-width="${w}"></line>`
  const dot = (x: number, y: number) => `<circle cx="${f(x)}" cy="${f(y)}" r="2.5" fill="${ink}"></circle>`
  const arrowR = (x: number, y: number, c = ink) =>
    `<polygon points="${f(x)},${f(y)} ${f(x - 8)},${f(y - 3.5)} ${f(x - 8)},${f(y + 3.5)}" fill="${c}"></polygon>`
  const arrowD = (x: number, y: number, c = ink) =>
    `<polygon points="${f(x)},${f(y)} ${f(x - 3.5)},${f(y - 8)} ${f(x + 3.5)},${f(y - 8)}" fill="${c}"></polygon>`
  const txt = (x: number, y: number, s: string, size: number, c: string, anchor = 'start', weight = '400') =>
    `<text x="${f(x)}" y="${f(y)}" ${font} font-size="${size}" font-weight="${weight}" fill="${c}" text-anchor="${anchor}" ${halo}>${s}</text>`

  let s = ''
  s += `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 790 372" role="img" aria-label="Two cascaded 4-bit counter blocks in the 74161 pattern wired as one 8-bit synchronous counter. Both blocks share one CP clock rail and one Load-prime line, entering each block from the top. The low block's Count pin is tied to logic 1, so it counts every pulse. The low block's ripple-carry output RCO, equal to Count AND Q3 Q2 Q1 Q0 and therefore high only during the 1111 state, drives the high block's Count pin through the blue wire along the bottom — the enable chain — so the high block increments only on the pulse that wraps the low block from 1111 to 0000. A strip beneath shows the pinned witness: the low block loaded with 1100, walking 1101, 1110, 1111 with RCO firing at 1111 alone, the fourth pulse wrapping to 0000; the 8-bit pair reads 0000 1100 through 0001 0000, that is 12 through 16." ${font}>`
  // ---- shared rails: Load' (top) and CP ----
  s += txt(390, 44, 'Load′ — one load line for both blocks', 11.5, ink, 'middle', '600')
  s += wire(140, 52, 640, 52, ink, 1.4)
  s += dot(140, 52)
  s += dot(640, 52)
  s += txt(395, 70, 'CP — one clock rail for every flip-flop', 11.5, ink, 'middle', '600')
  s += wire(215, 78, 575, 78, ink, 1.4)
  s += dot(215, 78)
  s += dot(575, 78)
  // ---- the two blocks ----
  s += `<rect x="95" y="104" width="240" height="130" rx="8" fill="${acc}" fill-opacity="0.06" stroke="${ink}" stroke-width="1.6"></rect>`
  s += `<rect x="455" y="104" width="240" height="130" rx="8" fill="${ac2}" fill-opacity="0.06" stroke="${ink}" stroke-width="1.6"></rect>`
  s += txt(215, 123, 'LOW block — the 74161 pattern', 12.5, ink, 'middle', '600')
  s += txt(575, 123, 'HIGH block — the 74161 pattern', 12.5, ink, 'middle', '600')
  // rail drops into the block tops (Load' then CP), labels beside each wire
  s += wire(140, 52, 140, 97, ink, 1.2)
  s += arrowD(140, 104)
  s += txt(150, 95, 'Load′', 11, muted)
  s += wire(640, 52, 640, 97, ink, 1.2)
  s += arrowD(640, 104)
  s += txt(650, 95, 'Load′', 11, muted)
  s += wire(215, 78, 215, 97, ink, 1.2)
  s += arrowD(215, 104)
  s += txt(224, 95, 'CP', 11, muted)
  s += wire(575, 78, 575, 97, ink, 1.2)
  s += arrowD(575, 104)
  s += txt(584, 95, 'CP', 11, muted)
  // ---- the four Q flip-flops inside each block ----
  const ff = (bx: number) => {
    let t = ''
    for (let i = 0; i < 4; i++) {
      const x = bx + 41 + i * 42
      t += `<rect x="${f(x)}" y="140" width="32" height="32" fill="${acc}" fill-opacity="0.08" stroke="${ink}" stroke-width="1.3"></rect>`
      t += txt(x + 16, 160, 'Q' + (3 - i), 11.5, ink, 'middle', '600')
    }
    return t
  }
  s += ff(95)
  s += ff(455)
  s += txt(215, 205, 'the witness block — counts every pulse', 10.5, muted, 'middle')
  s += txt(575, 205, 'counts only while the low RCO is high', 10.5, muted, 'middle')
  // ---- left pins: data-in bus and Count ----
  s += wire(52, 136, 91, 136)
  s += arrowR(95, 136)
  s += txt(73, 129, 'I3..I0', 11, muted, 'middle')
  s += `<rect x="52" y="157" width="14" height="14" rx="3" fill="none" stroke="${ink}" stroke-width="1.3"></rect>`
  s += txt(59, 168, '1', 11.5, ink, 'middle', '600')
  s += wire(66, 164, 91, 164)
  s += arrowR(95, 164)
  s += txt(78, 182, 'Count = 1', 10.5, muted, 'middle')
  s += wire(412, 136, 451, 136)
  s += arrowR(455, 136)
  s += txt(431, 129, 'I3..I0', 11, muted, 'middle')
  // ---- right pins: the Q buses ----
  s += wire(335, 136, 383, 136)
  s += arrowR(388, 136)
  s += txt(361, 129, 'Q3..Q0', 11, muted, 'middle')
  s += wire(695, 136, 743, 136)
  s += arrowR(748, 136)
  s += txt(719, 129, 'Q3..Q0', 11, muted, 'middle')
  // ---- the RCO enable chain: low RCO -> high Count ----
  s += txt(300, 228, 'RCO', 11, acc, 'middle', '600')
  s += `<polyline points="300,234 300,250 428,250 428,164 448,164" fill="none" stroke="${acc}" stroke-width="1.8"></polyline>`
  s += arrowR(455, 164, acc)
  s += txt(438, 156, 'Count', 11, acc, 'middle', '600')
  s += txt(364, 264, 'RCO = Count · Q3Q2Q1Q0', 11, acc, 'middle', '600')
  // the high block's own RCO stub, toward a third block
  s += txt(660, 228, 'RCO', 11, acc, 'middle', '600')
  s += wire(660, 234, 660, 246, acc, 1.6)
  s += arrowD(660, 252, acc)
  s += txt(671, 247, '→ the next block', 10.5, muted)
  // ---- the witness strip ----
  s += txt(95, 282, 'The load-count-wrap witness — Count = 1 throughout', 12, ink, 'start', '600')
  s += `<rect x="95" y="288" width="448" height="75" fill="none" stroke="${ink}" stroke-width="1.2"></rect>`
  s += `<rect x="399" y="306" width="72" height="38" fill="${acc}" fill-opacity="0.12"></rect>`
  for (const y of [306, 325, 344])
    s += `<line x1="95" y1="${y}" x2="543" y2="${y}" stroke="${y === 306 ? ink : grid}" stroke-width="${y === 306 ? 1 : 0.8}"></line>`
  s += `<line x1="183" y1="288" x2="183" y2="363" stroke="${ink}" stroke-width="1.2"></line>`
  for (const x of [255, 327, 399, 471])
    s += `<line x1="${x}" y1="288" x2="${x}" y2="363" stroke="${grid}" stroke-width="0.8"></line>`
  const heads = ['load pulse', 'pulse 1', 'pulse 2', 'pulse 3', 'pulse 4']
  for (let i = 0; i < 5; i++) s += txt(219 + i * 72, 301, heads[i], 11, ink, 'middle', '600')
  s += txt(139, 318, 'low Q3Q2Q1Q0', 10.5, muted, 'middle')
  const lows = ['1100', '1101', '1110', '1111', '0000']
  for (let i = 0; i < 5; i++)
    s += txt(219 + i * 72, 320, lows[i], 12.5, i === 3 ? acc : ink, 'middle', '600')
  s += txt(139, 337, 'RCO', 10.5, muted, 'middle')
  const rcos = ['0', '0', '0', '1', '0']
  for (let i = 0; i < 5; i++)
    s += txt(219 + i * 72, 339, rcos[i], i === 3 ? 13 : 12.5, i === 3 ? acc : muted, 'middle', i === 3 ? '700' : '400')
  s += txt(139, 356, 'pair (hi · lo)', 10.5, muted, 'middle')
  const pairs = ['0000 1100', '0000 1101', '0000 1110', '0000 1111', '0001 0000']
  for (let i = 0; i < 5; i++) s += txt(219 + i * 72, 357, pairs[i], 11, ink, 'middle', '600')
  s += txt(557, 300, 'RCO stands high for exactly one', 10.5, muted)
  s += txt(557, 316, 'state-time — the enable window', 10.5, muted)
  s += txt(557, 332, 'the high block listens for.', 10.5, muted)
  s += `</svg>`
  return s
}

export const blocks72c: Block[] = [
  { kind: 'heading', text: 'Parallel-load counters — the 74161 pattern, honestly named' },
  { kind: 'para', text: "Every counter in this lesson so far has one embarrassing limitation: it can only count from wherever it happens to wake up. A real machine wants a say in where it starts. The ripple decade and the synchronous D-quartet walk their cycles beautifully. But a real machine constantly needs to begin counting from somewhere chosen — a timer preset to a value, a divider that must start at a loaded word, and above all the program counter of a stored-program machine, which must be able to jump. The fix is the one lesson 7.1 already taught: give the counting register a parallel-load path, exactly as the storage register of 1.6 was given one — data pins $I_3I_2I_1I_0$, a load control, and a mux per bit. Add a count enable to gate the incrementer of 6.4, and the result is the industry's most-employed counter cell: the pattern the classic integrated-circuit literature numbers 74161. We build it honestly, with our own pin names and our own witness: similar to the pattern, not identical to any datasheet — and we say so." },
  { kind: 'para', text: "The command census fits in three rows. Load′ = 0 → load: the register takes the word on the data pins in one pulse, whatever the count enable reads. The load path has priority — exactly as 7.1's mux law $d = L \\cdot I + L' \\cdot Q$ gave the load command the inside track. Load′ = 1 and Count = 1 → increment: the T ladder of 6.4 walks the binary count, and at $1111$ the next pulse wraps to $0000$ — one lap of the 16-state census. Load′ = 1 and Count = 0 → hold: neither command speaks, and every flip-flop simply re-receives its own $Q$. That is the storage register of 1.6 hiding inside the counter — the same hold path 7.1's 32-row census pinned. The prime on Load′ is the honest polarity of the pattern: load is commanded low, the way buses command their loads." },
  { kind: 'table', caption: 'The 74161-pattern census of modes — three commands, one priority.', head: ['Load′', 'Count', 'Mode', 'What the pulse does'], rows: [
    ['0', 'either', 'parallel load', 'the register takes $I_3I_2I_1I_0$ — the load row wins whatever Count reads'],
    ['1', '1', 'increment', 'the T ladder steps the binary count; at $1111$ the next pulse wraps to $0000$'],
    ['1', '0', 'hold', 'neither command speaks — every flip-flop re-receives its own $Q_k$'],
  ] },
  { kind: 'formula', name: 'The parallel-load mode law', latex: "D_k = L\\,I_k + L'\\big(C\\,(Q_k \\oplus T_k) + C'\\,Q_k\\big), \\quad T_k = \\prod_{j<k} Q_j", note: "With $L$ the decoded load command ($L = 1$ exactly when the pin reads Load′ = 0) and $C = Count$: 7.1's mux law widened by one mux layer — count versus hold — with the incrementer $Q_k \\oplus T_k$ riding inside. The T ladder is 6.4's law, engine-verified on 16 of 16 transitions." },
  { kind: 'para', text: "The pattern's one output beyond the four Q pins deserves its own honest unpacking, because its name misleads the unwary. The **ripple-carry output** is $RCO = \\text{Count} \\cdot Q_3Q_2Q_1Q_0$ — the terminal-count decode ANDed with the count command. RCO stands high exactly while the block sits at $1111$ and is counting. At every other state some Q is 0, and in hold or load mode the Count factor is 0 anyway. Nothing asynchronous happens inside the block: the settle is the synchronous family's — one flip-flop plus one gate. The word 'ripple' in the name describes what the PERMISSION does when blocks are cascaded. It never describes what the clock does. Hold that distinction; the examination holds it against you." },
  { kind: 'formula', name: 'The ripple-carry output', latex: 'RCO = \\text{Count} \\cdot Q_3Q_2Q_1Q_0', note: "High exactly while the block stands at its terminal count $1111$ AND is commanded to count — a window exactly one state-time wide. This is the wire a wider counter listens to." },
  { kind: 'example', title: 'Illustration 3. The load-count-wrap witness, with RCO', steps: [
    "Take the pattern in count-ready posture: Load′ = 1, Count = 1, and the load word $I_3I_2I_1I_0 = 1100$ — the decimal 12 — waiting on the data pins.",
    "So, the load pulse: bring Load′ = 0 for one pulse, and the mode census's first row fires — the register takes $1100$. Meanwhile $RCO = \\text{Count} \\cdot Q_3Q_2Q_1Q_0$ still reads 0, because at $1100$ the product $Q_3Q_2Q_1Q_0 = 1 \\cdot 1 \\cdot 0 \\cdot 0 = 0$.",
    "Now, release the load line (Load′ = 1) and let three count pulses land: $1100 \\to 1101 \\to 1110 \\to 1111$ — the T ladder carries each increment, 12 to 13 to 14 to 15.",
    "Check the carry at every stop. At $1101$ the decode fails on $Q_1 = 0$. At $1110$ it fails on $Q_0 = 0$. At $1111$ every bit is 1, so $RCO = 1 \\cdot 1 \\cdot 1 \\cdot 1 \\cdot 1 = 1$ — the line stands high for exactly one state-time, the enable window.",
    "Hence the wrap: the next pulse increments $1111 + 1$ to $0000$ — the register overflows home to zero — and as the state leaves $1111$, RCO falls again. The window has closed, and any block listening on its Count pin was enabled for precisely the wrap.",
  ], answer: 'Load $1100$ (12); count ×3 → $1101, 1110, 1111$; RCO = 1 at $1111$ alone; the next pulse wraps to $0000$.' },
  { kind: 'para', text: "Why does cascading ride RCO? Wire two 4-bit blocks as an 8-bit counter. Both share CP and Load′. The low block's Count is tied to 1, so it counts every pulse; the high block's Count is the low block's RCO. Now the high block increments only on a pulse that arrives while the low block stands at $1111$ — exactly the wrap pulses — and holds otherwise. That is schoolchild column addition discipline: the next column moves only when the lower column overflows. The pair walks $0000\\,1100 \\to \\cdots \\to 0001\\,0000$, twelve through sixteen, as one register. The alternative wiring — feeding the low block's RCO into the high block's CLOCK — would rebuild the ripple family at block scale: a second, later edge, skewed arrival, the cumulative settle. Riding RCO as an enable keeps all eight flip-flops on the one CP rail, so the pair settles in the synchronous shape — one flip-flop delay plus the enable gate — at any width. The one debt is honest: the enable chain is itself a combinational path, block k's RCO into block k+1's Count, and it must settle within the period. At extreme widths, that is the sense in which the carry 'ripples'. The clock never ripples; the permission may." },
  { kind: 'terms', items: [
    { term: 'Parallel-load counter', def: "a counting register with data pins and a load control: Load′ = 0 writes the data word in one pulse (priority over counting), Load′ = 1 with Count = 1 increments, and Load′ = 1 with Count = 0 holds — the 74161 pattern." },
    { term: 'Ripple-carry output (RCO)', def: "the terminal-count signal $RCO = \\text{Count} \\cdot Q_3Q_2Q_1Q_0$: high exactly while the block stands at $1111$ and is commanded to count — a one-state-time enable window." },
    { term: 'Enable chain', def: "the cascade wiring in which one block's RCO drives the next block's Count, so higher blocks increment only on the lower blocks' wrap pulses while every flip-flop stays on the one CP rail." },
    { term: 'Terminal count', def: "the all-ones state $1111$ of a binary up-counter — the state whose decode gates the carry out, and the state the next pulse wraps to $0000$." },
  ] },
  { kind: 'callout', tone: 'exam', title: 'The GATE lens: mode tables, carry windows, and the lesson’s two repeat marks', text: "The examination returns to this pattern in four costumes, so learn them now. (1) The mode-table ask — 'which mode wins when Load′ = 0 and Count = 1?' — wants the priority: load. Recite the three-row census with load on top. (2) The RCO ask — evaluate $RCO = \\text{Count} \\cdot Q_3Q_2Q_1Q_0$ down a list of states — wants exactly one 1: the $1111$ row while counting. Every other row pays a 0 from some Q or from the Count factor. (3) The cascade ask — when does the high block move? — wants 'on the wrap pulse, once per sixteen': the low block visits $1111$ once per lap. (4) The lesson's two repeat marks, flagged again in the close: ripple delay accumulation (the 200 ns versus 70 ns law, with the four-fall $0111 \\to 1000$ as the worked worst case) and BCD wiring — the ripple decade's decode-and-clear with its $1010$ transient, and the synchronous D-quartet's two-pulse self-correction census. In five-year-old words: know your three commands like three buttons — one fills, one steps, one waits — and every costume becomes easy." },
  { kind: 'heading', text: 'The close — divide chains and data paths' },
  { kind: 'para', text: "So where does each family earn its keep? The ripple counter is a frequency divider first and a state holder second. In a small divide chain — a prescaler on a slow strobe line, a ÷16 tick generator — nobody reads the register mid-settle. So nobody ever sees the transient codes, and the 200 ns worst case is invisible beside a pulse period of microseconds. What remains is the saving: zero count gates, each flip-flop wired straight to the next — a chain that 2.4's gate census and 5.5's package census price at nearly nothing. That is why ripple earns its keep at the slow edges of a board. And only there. The moment anything reads the count every cycle, the economics flip." },
  { kind: 'para', text: "The data path belongs to the synchronous family, and the reason is not fashion but the reader. A program counter is read by the very next memory access. So its bits must all stand valid within the clock: the 70 ns law, not 200 ns — and no window at all in which the bus carries $0110$ or $0100$ while the register crawls from $0111$ to $1000$. And the program counter is not only read; it is steered. Fetch says count (the T ladder, one increment per instruction). Jump says load (the data pins, the target address). The program counter of Computer Organization and Architecture is this section's pattern wearing an instruction set. BCD decades driving displays make the same argument at human speed: the synchronous D-quartet's self-correction walks a glitched digit home within two pulses, where the ripple decade would flash its $1010$ transient on every wrap." },
  { kind: 'para', text: "The chapter's road continues exactly along this seam. Lesson 7.3 scales the register idea into the memory unit — the RAM cell is the storage register of 1.6 with a select line, banked by the thousand. 7.4 gives the whole zoo its common language, register transfer. And 7.5 dresses counters in timing costumes — the ring, the Johnson switch-tail, the word-time law, the frequency-division census that a divide chain is born from. Chapter 8 removes the clock altogether and asks the asynchronous question at its foundation, where the ripple family's cascaded settles become the subject rather than the defect. Chapter 9's hardware-description languages will describe these same blocks in register-transfer form. For the examination, rehearse the two repeat marks once more: ripple delay accumulation and BCD wiring. And here is the honest one-line census of the whole lesson: the two families walk the same states — the difference is only ever when the bits settle — and a designer who can price that difference owns both." },
  { kind: 'heading', text: 'Check yourself' },
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'A 74161-pattern counter stands at $Q_3Q_2Q_1Q_0 = 0111$ with Load′ = 1 and Count = 0. What does the next clock pulse do?',
      options: [
        'It steps the count to $1000$ — the clock of a counter always advances the register.',
        'It loads the word on the data pins $I_3I_2I_1I_0$ — the load path has priority.',
        'It clears the register to $0000$ — the count enable at 0 means reset.',
        'It complements all four bits in a 200 ns cascade — the four-fall witness.',
        'It holds at $0111$ — with Load′ = 1 the load gate is shut, and with Count = 0 the incrementer is gated off.',
      ],
      answer: 4,
      explain: "Correct: the mode census's third row. With Load′ = 1 the load mux stays on the register side. With Count = 0 the T ladder is gated off, so every flip-flop's excitation is its own Q — 7.1's hold path. A synchronous counter holds as readily as it steps. Option 0 forgets that the incrementer is gated: the step to $1000$ happens only in the row Load′ = 1 AND Count = 1 — the four-fall transition $0111 \\to 1000$ is a count-mode event. Option 1 misreads the priority: the load row wins when Load′ = 0; here Load′ = 1 and the data pins are ignored, however enticing their word. Option 2 invents a clear the pattern does not have — the census reads load, increment, hold. Clearing is the ripple decade's asynchronous decode-and-clear trick, not a mode of this register. Option 3 is the truth about a different machine: the four-fall witness describes what a counting register does on that pulse — and in the ripple family it costs the 200 ns cascade — but here nothing toggles at all.",
    },
    {
      q: 'The low block of a cascade walks the witness $1100 \\to 1101 \\to 1110 \\to 1111$ with Count = 1 held throughout. When is its RCO line high?',
      options: [
        'During the state $1111$ alone — the one stop on the walk where $Q_3Q_2Q_1Q_0 = 1111$, so $RCO = \\text{Count} \\cdot Q_3Q_2Q_1Q_0 = 1$.',
        'The instant $1100$ is loaded — the load pulse rings the carry out.',
        'From $1110$ onward — the carry must warn the next block one pulse early.',
        'At every state on the walk — RCO simply mirrors the Count input.',
        'Never on this walk — RCO fires only when Load′ = 0.',
      ],
      answer: 0,
      explain: "Correct: RCO is the AND of the count command with the terminal decode $Q_3Q_2Q_1Q_0$ — high exactly while the register stands at 15 and is counting, a window one state-time wide. Option 1 confuses the paths: the load pulse writes the data word and never touches the carry. And at $1100$ the decode itself reads $1 \\cdot 1 \\cdot 0 \\cdot 0 = 0$, since $Q_1$ and $Q_0$ are 0. Option 2 invents anticipation: at $1110$ the decode fails on $Q_0 = 0$, and a one-pulse-early carry would double-increment a listening block. Option 3 drops the decode: Count = 1 throughout the walk while RCO reads 0 at three of the four states — the AND with $Q_3Q_2Q_1Q_0$ is what makes the carry terminal rather than continuous. Option 4 wires the wrong gate: Load′ commands the load mux, not the carry — RCO's own enable is Count.",
    },
    {
      q: 'To build an 8-bit counter, a designer cascades two 4-bit 74161-pattern blocks. Why feed the low block\'s RCO into the high block\'s Count pin rather than into its clock?',
      options: [
        'Because RCO is electrically too weak to drive a clock input.',
        'Because clocking the high block from RCO would rebuild a ripple counter — a second, later edge — while the enable chain keeps all eight flip-flops on the one CP rail.',
        'Because the high block has no clock pin of its own.',
        'Because the enable chain lets the high block skip counting altogether.',
        'Because RCO can drive only one input pin, so it must be the Count.',
      ],
      answer: 1,
      explain: "Correct: RCO-as-enable makes the high block count only during the $1111$ window, while its flip-flops still trigger on the shared CP — every transition settles in the synchronous shape, one flip-flop delay plus the enable gate, and the pair behaves as one 8-bit register. Clocking the high block from RCO would hand it a second, delayed edge — the ripple family's exact defect, reintroduced at block scale. Option 0 is an electrical non-answer: an output can drive a clock. The objection is architectural, not drive strength. Option 2 is false — a synchronous block's defining wire is its clock pin; it has one, and it stays on CP. Option 3 inverts the meaning: the high block counts — rarely (one pulse in sixteen, on the low block's wrap), but through the same incrementer in the same order. Option 4 invents a fan-out law: the question is what the wire means, not how many pins it could drive — wider chains buffer the enable happily.",
    },
    {
      q: 'The four-fall transition $0111 \\to 1000$ is run through both families, with every flip-flop settling in 50 ns and every AND gate in 20 ns. What are the two settling times?',
      options: [
        'Ripple 50 ns, synchronous 70 ns — only one flip-flop really moves.',
        'Ripple 100 ns, synchronous 40 ns — two flip-flop delays, and the gates halve it.',
        'Ripple 200 ns, synchronous 140 ns — each family pays twice its own unit.',
        'Ripple 200 ns — four cascaded 50 ns toggles; synchronous 70 ns — one 50 ns flip-flop plus the 20 ns AND of the carry ladder.',
        'Ripple 70 ns, synchronous 200 ns — the AND ladder slows the synchronous machine down.',
      ],
      answer: 3,
      explain: "Correct: the ripple chain toggles $A_1$ on the pulse's falling edge, then $A_2$ on $A_1$'s fall, $A_3$ on $A_2$'s, $A_4$ on $A_3$'s — four 50 ns propagations in series, $4 \\times 50 = 200$ ns. The synchronous machine precomputes the carries in parallel: the worst input path is one AND — the ladder's widest, $Q_2Q_1Q_0$ for bit 3 — at 20 ns, plus the flip-flop at 50 ns: 70 ns. Option 0 forgets the witness: all four bits DO move on this transition — it is the worst case precisely because every flip-flop complements. Option 1 halves the wrong bill — 100 ns would be two cascaded stages, not four — and then pays the gates as a discount when they are a cost. Option 2 serializes the synchronous ladder: its gates tap the Q's in parallel, so the AND and the flip-flop are paid once, not twice. Option 4 transposes the lesson — the ladder is the synchronous family's price, paid gladly because it buys the settle. The transposition is the classic examination trap.",
    },
    {
      q: 'A board needs (a) a ÷16 prescaler on a slow strobe line and (b) a program counter driving an address bus. Which family takes which job, and why?',
      options: [
        'Synchronous for both — the ripple family is never cheaper.',
        'Ripple for both — the saved AND ladder always wins.',
        'Ripple for the prescaler — a divide chain tolerates the 200 ns settle when the strobe period is far longer and nobody reads mid-flight codes; synchronous for the program counter — the address must stand stable within the clock, the 70 ns law.',
        'Synchronous for the prescaler and ripple for the program counter — the PC enjoys being gate-free.',
        "A Johnson counter for the prescaler and a shift register for the PC — 7.5's costumes fit every job.",
      ],
      answer: 2,
      explain: "Correct: the lesson's honest trade applied twice. The prescaler is a frequency divider nobody reads mid-settle: ripple's zero count gates cost nothing but a 200 ns settle that a slow strobe never notices. The PC is read by the very next memory access: its bits must settle within the cycle — the 70 ns law — and mid-flight readings such as $0110$ or $0100$ during a $0111 \\to 1000$ crawl would be fetched as addresses. Option 0 and option 1 are the two absolutisms the census demolishes — neither family sweeps. The job picks the family. Option 3 transposes the argument — the PC is the one register on the board whose transients are guaranteed to be read. Option 4 reaches for 7.5's costumes for the wrong jobs: a ÷16 chain wants a binary counter's four flip-flops (the mod-N census of 6.4), the Johnson switch-tail would spend eight, and a shift register cannot count addresses at all.",
    },
  ] },
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      {
        q: "Write the three-row mode census of the 74161-pattern counter, then run the pinned witness on it: the register is loaded with $I_3I_2I_1I_0 = 1100$ (one pulse with Load′ = 0), then counts with Load′ = 1 and Count = 1. Give the state after each of the next four pulses and the RCO reading at each state.",
        figures: [{ caption: "The witness block of the cascade: Load′ and CP arrive on the shared rails, Count is tied to logic 1, and the data word waits on the $I_3I_2I_1I_0$ pins. The strip runs the walk — $1100 \\to 1101 \\to 1110 \\to 1111$ with RCO firing at $1111$ alone, the fourth pulse wrapping to $0000$.", svg: dld72ParallelLoadSvg() }],
        solution: [
          "Take the mode census: Load′ = 0 loads (priority — whatever Count reads); Load′ = 1 with Count = 1 increments; Load′ = 1 with Count = 0 holds.",
          "So, the load pulse: with $I_3I_2I_1I_0 = 1100$ presented and Load′ = 0 for one pulse, the register takes $1100$ — the decimal 12 — and even with Count = 1, $RCO = \\text{Count} \\cdot Q_3Q_2Q_1Q_0 = 1 \\cdot (1 \\cdot 1 \\cdot 0 \\cdot 0) = 0$.",
          "Now, the first three count pulses: $1100 + 1 = 1101$ (13), then $1110$ (14), then $1111$ (15) — the T ladder carries each increment.",
          "Check RCO at every stop: at $1100$ the decode fails on $Q_1 = Q_0 = 0$; at $1101$ on $Q_1 = 0$; at $1110$ on $Q_0 = 0$; at $1111$ finally $1 \\cdot 1 \\cdot 1 \\cdot 1 \\cdot 1 = 1$ — the line stands high for exactly one state-time.",
          "Hence the fourth count pulse: $1111 + 1$ wraps to $0000$ (the register overflows home to zero), and as the state leaves $1111$, RCO falls — the window any next block was waiting for has closed.",
        ],
        answer: "Load $1100$ (12); count ×3 gives $1101, 1110, 1111$; RCO = 1 at $1111$ alone — a one-state-time window; the fourth pulse wraps to $0000$.",
      },
      {
        q: "Run the ripple-versus-synchronous timing law on the four-fall witness $0111 \\to 1000$, with every flip-flop settling in 50 ns and every AND gate in 20 ns. Give both settling times, the transient codes a fast reader could catch in the ripple machine, and the honest trade the two bills state.",
        solution: [
          "Take the four-fall witness as the worst case: $0111 \\to 1000$ complements all four flip-flops — $A_1$ on the pulse's falling edge, then $A_2$, $A_3$, $A_4$ each on the previous bit's $1 \\to 0$ fall.",
          "So, the ripple bill: the four complements are cascaded in time, one flip-flop delay each — $4 \\times 50 = 200$ ns before the register honestly reads $1000$.",
          "Now, the synchronous bill: all four flip-flops share CP, and the worst input is the widest AND of the carry ladder — bit 3's $Q_2Q_1Q_0$ — one 20 ns gate plus one 50 ns flip-flop: $50 + 20 = 70$ ns.",
          "Check the transients: during the ripple settle the register reads $0111$, then $0110$ (after $A_1$ falls), then $0100$ (after $A_2$), then $0000$ (after $A_3$), then $1000$ — four wrong readings a fast reader could catch between the cracks. The synchronous machine presents no such window.",
          "Hence the honest trade: the ripple machine spends zero count gates and pays cumulative delay; the synchronous machine pays the ladder and buys the 70 ns settle. Neither family sweeps — the job picks the family.",
        ],
        answer: "Ripple $4 \\times 50 = 200$ ns; synchronous $50 + 20 = 70$ ns; ripple transients $0110, 0100, 0000$ on the way to $1000$ — the trade is zero count gates against cumulative delay.",
      },
    ] },
    { level: 'L2', questions: [
      {
        q: "Two 74161-pattern blocks are cascaded: the low block's RCO drives the high block's Count, both share CP and Load′, and the low block's Count is tied to 1. The pair is loaded with $0000\\,1100$ and then counts. Give the 8-bit reading after each of the first four count pulses, and say which pulses move the high block.",
        figures: [{ caption: "The cascade that rides RCO: both blocks share CP and Load′; the low block counts every pulse (Count tied to 1), and its RCO — high only during the $1111$ state — feeds the high block's Count through the blue wire. The pair row reads $0000\\,1100 \\to \\cdots \\to 0001\\,0000$: twelve through sixteen, one 8-bit synchronous register.", svg: dld72ParallelLoadSvg() }],
        solution: [
          "Take the wiring: the high block increments only when its own Count = 1 — that is, when the low RCO $= \\text{Count} \\cdot Q_3Q_2Q_1Q_0 = 1$ — which happens only while the low block stands at $1111$ and is counting.",
          "So, the first three count pulses: the low block walks $1100 \\to 1101 \\to 1110 \\to 1111$, and at each of $1100$, $1101$, $1110$ the terminal decode reads 0 — RCO silent, the high block holds at $0000$.",
          "Now, the fourth pulse: the low block stands at $1111$, so RCO = 1 and the high block's Count is high on exactly this pulse — both blocks increment: the low wraps $1111 \\to 0000$ and the high steps $0000 \\to 0001$.",
          "Check the pair's ledger: $0000\\,1100$ (12) → $0000\\,1101$ (13) → $0000\\,1110$ (14) → $0000\\,1111$ (15) → $0001\\,0000$ (16) — one 8-bit register walking twelve to sixteen, no skipped count and no doubled count.",
          "Hence the enable chain's economy: the high block moves exactly once per sixteen pulses — the low block visits $1111$ once per lap — yet every flip-flop still triggers on the one CP rail, so the pair settles in the synchronous shape, never a cumulative chain.",
        ],
        answer: "$0000\\,1100 \\to 0000\\,1101 \\to 0000\\,1110 \\to 0000\\,1111 \\to 0001\\,0000$ — 12, 13, 14, 15, 16; only the fourth pulse moves the high block, the low block's wrap.",
      },
      {
        q: "From the BCD walk $0000 \\to 0001 \\to \\cdots \\to 1001 \\to 0000$, build the excitation census for the synchronous D-quartet: list the minterms where $D_1$ and $D_2$ are forced 1 and forced 0, mark the don't-cares, then read the winning groups shown on the maps and show how they re-factor into the pinned $D_1 = Q_3'(Q_1 \\oplus Q_0)$ and $D_2 = Q_2 \\oplus (Q_1Q_0)$.",
        figures: [{ caption: "The D-quartet's three maps with the winning groups — $D_0$ needs no map, it is the single wire $Q_0'$: $D_1$'s split pairs $\\{1,5\\}$ and $\\{2,6\\}$; $D_2$'s wraparound pair $\\{3,11\\}$ with the quads $\\{4,5,12,13\\}$ and $\\{4,6,12,14\\}$; $D_3$'s quad $\\{8,10,12,14\\}$ and pair $\\{7,15\\}$ reading $Q_3Q_0' + Q_2Q_1Q_0$ outright — the minterms 10–15 the don't-cares that paid for it.", svg: dld72BcdSyncMapsSvg() }],
        solution: [
          "Take the D law, $Q(t+1) = D$: each map's forced cells are the walk's next-bit values, and the wrap $1001 \\to 0000$ forces $D_1 = D_2 = D_3 = 0$ and $D_0 = 1$ at m9 — the row where BCD parts company with plain binary.",
          "So, the census: $D_1$ is forced 1 on the present states 1, 2, 5, 6 (m1, m2, m5, m6) and forced 0 on m0, m3, m4, m7, m8, m9; $D_2$ is forced 1 on m3, m4, m5, m6 and forced 0 on m0, m1, m2, m7, m8, m9; both maps carry the six don't-cares m10–m15.",
          "Now, read the winning groups: $D_1$'s pairs $\\{1,5\\}$ and $\\{2,6\\}$ read $Q_3'Q_1'Q_0$ and $Q_3'Q_1Q_0'$; $D_2$'s wraparound pair $\\{3,11\\}$ reads $Q_2'Q_1Q_0$, and its quads $\\{4,5,12,13\\}$ and $\\{4,6,12,14\\}$ read $Q_2Q_1'$ and $Q_2Q_0'$.",
          "Check the re-factoring: $Q_3'Q_1'Q_0 + Q_3'Q_1Q_0' = Q_3'(Q_1'Q_0 + Q_1Q_0') = Q_3'(Q_1 \\oplus Q_0)$; and $Q_2'Q_1Q_0 + Q_2Q_1' + Q_2Q_0' = Q_2'(Q_1Q_0) + Q_2(Q_1Q_0)' = Q_2 \\oplus (Q_1Q_0)$ — the two shipped equations, re-derived from the maps.",
          "Hence the spending census: $D_1$'s cover spends no don't-care at all; $D_2$'s spends m11–m14; and $D_3$'s quad $\\{8,10,12,14\\}$ with pair $\\{7,15\\}$ spends m10, m12, m14, m15 and reads $Q_3Q_0' + Q_2Q_1Q_0$ outright — five literals, the carry-side map.",
        ],
        answer: "$D_1$: 1 on $\\{1,2,5,6\\}$, 0 on $\\{0,3,4,7,8,9\\}$; $D_2$: 1 on $\\{3,4,5,6\\}$, 0 on $\\{0,1,2,7,8,9\\}$; don't-cares m10–m15; the groups re-factor exactly to $Q_3'(Q_1 \\oplus Q_0)$ and $Q_2 \\oplus (Q_1Q_0)$.",
      },
      {
        q: "An up-down synchronous counter starts at $0000$ and runs mode M = 1 (up) for three pulses, then M = 0 (down) for two. Verify against the mode law $T_k = M \\cdot \\prod_{j<k} Q_j + M' \\cdot \\prod_{j<k} Q'_j$ that the register walks 0 → 3 → 1, and state what the mixed run proves about the one-census claim.",
        solution: [
          "Take the mode law: in up mode a bit toggles on a tail of 1s, in down mode on a tail of 0s — and the unit bit toggles every pulse either way, since its product is empty.",
          "So, up ×3 from $0000$ with M = 1: the ladder reads $T_3T_2T_1T_0 = 0001$ at $0000$, then $0011$ at $0001$, then $0001$ at $0010$ — the register walks $0000 \\to 0001 \\to 0010 \\to 0011$, the state 3.",
          "Now, down ×2 with M = 0: at $0011$ the ladder reads $T = 0001$ (only $T_0$ fires — $Q_0' = 0$ kills the higher products), so $0011 \\to 0010$ (2); at $0010$ the ladder reads $T = 0011$ ($Q_0' = 1$ arms $T_1$), so $0010 \\to 0001$ (1).",
          "Check against the pinned censuses: up mode walks $0 \\to 15 \\to 0$ and down mode $15 \\to 0 \\to 15$, engine-verified; the mixed witness lands on $0 \\to 3 \\to 1$ exactly as pinned.",
          "Hence the one-census claim: the mode input only chooses WHICH product feeds each T — the all-1s ladder or the all-0s ladder — so a single AND-OR structure serves both directions; the mixed run is just two censuses spliced at one state.",
        ],
        answer: "Up ×3: $0000 \\to 0001 \\to 0010 \\to 0011$ (state 3); down ×2: $0011 \\to 0010 \\to 0001$ (state 1) — one ladder, two directions, the pinned mixed witness.",
      },
    ] },
    { level: 'L3', questions: [
      {
        q: "Synthesise the inside of one 74161-pattern bit: write the per-bit excitation as a two-layer mux law in the style of 7.1's $d = L \\cdot I + L' \\cdot Q$, then verify your law on the witness — the load pulse that writes $1100$, the three count pulses to $1111$, the hold row, and the wrap.",
        solution: [
          "Take the two layers: the outer mux chooses load versus not (the pin Load′, active low); the inner mux chooses count versus hold (the Count pin). Write $L = 1$ for the decoded load command — $L = 1$ exactly when the pin reads Load′ = 0 — and $C = Count$.",
          "So, the per-bit law: $D_k = L\\,I_k + L'\\big(C\\,(Q_k \\oplus T_k) + C'\\,Q_k\\big)$ with $T_k = \\prod_{j<k} Q_j$ — 7.1's mux law widened by one layer, the incrementer $Q_k \\oplus T_k$ riding inside.",
          "Now, the load pulse: $L = 1$ selects $I_k$ wholesale — the register takes $1100$, whatever Count reads; priority is structural, not a convention.",
          "Check the three count pulses ($L = 0$, $C = 1$): at $1100$ the ladder reads $T_3T_2T_1T_0 = 0001$, so $D = 1100 \\oplus 0001 = 1101$; at $1101$, $T = 0011$ and $D = 1101 \\oplus 0011 = 1110$; at $1110$, $T = 0001$ and $D = 1110 \\oplus 0001 = 1111$; at $1111$, $T = 1111$ and $D = 1111 \\oplus 1111 = 0000$ — the wrap. And the hold row ($L = 0$, $C = 0$) re-receives $Q_k$ itself.",
          "Hence the three commands are one combinational law — load copies the pins, count runs the ladder through the XOR, hold re-receives the state — and at word width this same law is the program counter of Computer Organization and Architecture: count on fetch, load on jump.",
        ],
        answer: "$D_k = L\\,I_k + L'\\big(C\\,(Q_k \\oplus T_k) + C'\\,Q_k\\big)$, $T_k = \\prod_{j<k} Q_j$ — verified on $1100 \\to 1101 \\to 1110 \\to 1111 \\to 0000$ with the hold row intact.",
      },
      {
        q: "Run the unused-state audit of the BCD D-quartet: substitute $1100$ (12) and $1101$ (13) into the four equations and follow them home, then state the full pinned census of all six unused codes and the verdict it earns.",
        solution: [
          "Take the audit's question: the six codes 1010–1111 never appear in the walk, but a glitch or a sloppy power-up can plant the register there — where do they go?",
          "So, substitute 12 ($Q_3Q_2Q_1Q_0 = 1100$): $D_0 = Q_0' = 1$, $D_1 = Q_3'(Q_1 \\oplus Q_0) = 0 \\cdot (0 \\oplus 0) = 0$, $D_2 = Q_2 \\oplus (Q_1Q_0) = 1 \\oplus 0 = 1$, $D_3 = Q_3Q_0' + Q_2Q_1Q_0 = 1 \\cdot 1 + 1 \\cdot 0 \\cdot 0 = 1$ — the successor is $1101$ (13).",
          "Now, follow 13: at $1101$, $D_0 = 0$, $D_1 = 0$, $D_2 = 1 \\oplus (0 \\cdot 1) = 1$, $D_3 = 1 \\cdot 0 + 1 \\cdot 0 \\cdot 1 = 0$ — the successor is $0100$ (4), a cycle state. So 12 re-enters in two pulses: $12 \\to 13 \\to 4$.",
          "Check the remaining routes against the engine: $10 \\to 9$, $11 \\to 4$, $13 \\to 4$ and $15 \\to 8$ in one step; $14 \\to 13 \\to 4$ in two, the second two-step route — every stray lands on the decade.",
          "Hence the census: all six unused codes re-enter the 10-state cycle within two pulses — the quartet SELF-CORRECTS, no lockout anywhere and no master-clear ritual owed; contrast 6.4's lockout duty, where a closed invalid loop had to be designed away by hand.",
        ],
        answer: "$12 \\to 13 \\to 4$ (two pulses); one-step routes $10 \\to 9$, $11 \\to 4$, $13 \\to 4$, $15 \\to 8$; also $14 \\to 13 \\to 4$ — all six codes re-enter within two pulses: the quartet self-corrects.",
      },
    ] },
  ] },
]

// ---------------------------------------------------------------------------
// Lesson 7.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson72: Lesson = {
  id: 'dld-ripple-versus-synchronous-counters',
  number: '7.2',
  title: 'Counters: Ripple versus Synchronous',
  concepts: ['the counter defined: a register that walks a predetermined sequence', 'the ripple family: neighbour-clocked flip-flops and the four-fall witness', 'the ripple timing law: 4 x 50 ns = 200 ns versus the synchronous 70 ns', 'the BCD ripple counter: the 10-state cycle and the 1010 transient', 'the synchronous family: the T law and the up-down censuses', 'the BCD synchronous D-quartet with the two-pulse self-correction', 'parallel-load counters and the ripple-carry output'],
  objectives: ['define the two counter families and state their honest trade', 'trace the 16/16 ripple census and tell the four-fall witness 0111 to 1000', 'compute the worst-case settling time for the ripple and synchronous routes', 'wire and audit the BCD ripple decode-and-clear, transient included', 'derive the up-down T law and run the mixed-mode witness', 'verify the BCD D-quartet on 10/10 transitions and audit its six unused codes'],
  prerequisites: ['dld-register-family-shift-registers', 'dld-flip-flops-triggering', 'dld-counter-design-procedure'],
  sources: ['cs-dld-mano-ch7', 'cs-dld-nptel-seq'],
  blocks: [...blocks72a, ...blocks72b, ...blocks72c],
}

export const blocks61a: Block[] = [
  { kind: 'heading', text: '6.1 Flip-Flops and Their Triggering' },
  { kind: 'para', text: 'Here is a little game. Ask a pocket calculator a question. Ask the very same question again. It gives the same answer both times. It cannot even tell that you asked twice. No memory at all. Every time is the first time. That is not a bug. It is the deepest rule of every machine we have built so far. From the minterm lists of section 2.3 to the full adder of section 4.2, every machine is **combinational**: its outputs come from its present inputs and from nothing else. Feed it the same inputs a second time and it must answer the same way. It keeps no record that the first time happened. Chapter 5 pushed this rule as far as it goes. The ROM and PLA of section 5.4 are called memory, and in a way they are. But they remember a table, not events. A ROM holds what was engraved into it. It cannot hold what its inputs did a microsecond ago. This missing power is not a luxury. A counter must recall its last count. An alarm must recall that it was tripped. A door controller must recall which floor it is serving. No amount of combinational logic builds any of them, at any gate count. This chapter removes the ceiling.' },
  { kind: 'para', text: 'Every circuit in this chapter shares one picture. It is worth carrying in your head. A combinational circuit sits in the middle. A block of memory elements sits beside it. Outside inputs feed the combinational circuit. Its outputs go two ways at once. Some serve the outside world. Some feed the memory elements. Then comes the clever stroke. The outputs of the memory elements loop back into the inputs of the combinational circuit. That loop is called the **feedback path** — the wiring that carries memory outputs back around to the front door. The loop changes everything. The outputs now depend on the present inputs and on what the memory holds. And what the memory holds depends on earlier inputs. Present inputs and stored bits meet in the same gates. The circuit has grown a past. Every flip-flop you will ever meet is this picture plus a name.' },
  { kind: 'para', text: 'The stored information deserves a proper name. Picture a row of light switches on a wall. At any moment each one is on or off. The whole pattern at that moment is the machine’s **state**. Three switches? Eight patterns. Formally: the state of a sequential circuit is the binary information stored in its memory elements at a given time. It is a snapshot, not a summary. $m$ stored bits give at most $2^m$ possible states — the same exponential census that sized the truth tables of chapter 2 and the ROM address spaces of chapter 5. Two big families differ only in WHEN the state may change. A **synchronous sequential circuit** has a clock. The state may change only at instants the clock allows. Between pulses, the inputs may wiggle all they like — nothing happens. An **asynchronous sequential circuit** has no clock. Its state responds the moment an input moves. Its memory may be nothing more than the tiny delay of its own gates. There, the order and timing of input changes matter as much as their values.' },
  { kind: 'para', text: 'Why did the clocked, synchronous discipline win? Because a feedback loop can chase its own tail. A loop of gates can race. It can oscillate. It can even settle differently depending on nanosecond-scale delays — the release race at the end of this section gives you a first taste. The clock tames the loop by cutting time into tiny pulses. During a pulse the memory may answer. Between pulses it is frozen. So a runaway race never gets to run. The clock is the referee. The price is honest. A synchronous machine can run only as fast as its slowest pulse interval. And distributing one clock faithfully to a million flip-flops is an engineering job of its own. The reward is bigger: the state moves in neat, countable steps. Nearly every machine in this book is synchronous. Nearly every chip you will ever open is synchronous too. What asynchronous craft remains is pushed inside the flip-flop, where it is tamed once and reused everywhere.' },
  { kind: 'callout', tone: 'insight', title: 'From f(inputs) to f(inputs, state)', text: 'A combinational circuit computes $y = f(x_1, \\dots, x_n)$: the present answer from the present question. A sequential circuit computes two things. It computes $y = f(x_1, \\dots, x_n, s)$, where $s$ is the stored state. And it computes its next state as $s_{next} = g(x_1, \\dots, x_n, s)$. Two functions instead of one. Plus a memory to hold $s$ between visits. That is the entire conceptual leap of this chapter. The storage register promised in section 1.6 was a promissory note. The flip-flop of this lesson is that note’s cash. Chapter 7 will spend it wholesale.' },
  { kind: 'terms', items: [
    { term: 'Sequential circuit', def: 'a circuit with a memory: its outputs depend on the present inputs AND on what its memory elements hold right now. The feedback loop gives the circuit a past.' },
    { term: 'State', def: 'the pattern of binary information stored in the memory elements at a given time — a snapshot of right now. $m$ stored bits give at most $2^m$ states.' },
    { term: 'Memory element', def: 'a little holder that keeps one bit of the state. Sometimes it is a device. Sometimes it is just a gate’s own tiny delay. In clocked design it is a flip-flop.' },
    { term: 'Flip-flop', def: 'a cell that stores one bit. It has two outputs: Q, the normal output, and Q′, the complement output. You read the cell’s state off Q.' },
    { term: 'Clock (CP)', def: 'a steady train of pulses — like a drumbeat. It fixes the only moments at which a synchronous circuit may change state. CP is short for clock pulse.' },
    { term: 'Feedback path', def: 'the wires that carry memory-element outputs back into the inputs of the combinational logic. That little loop is what makes remembering possible.' },
  ] },
  { kind: 'para', text: 'One naming rule before we build anything. Think of a door held by a latch: push it, and it moves the whole time you keep pushing. In careful usage, a **latch** works like that. It responds to its inputs for as long as they are held active. It is **level-sensitive**. A **flip-flop**, in the strict sense, waits instead for a clock edge. It responds only at a transition of the clock. It is **edge-triggered**. Section 4 of this lesson is precisely about that difference. Mixing the two words up has confused many people in the field. Where the difference does not matter, engineers say flip-flop for both. This chapter keeps the careful line. Now the plan, which follows the family tree. First the raw latch — no clock at all — built in this section. Then the clocked family census: RS, D, JK and T, each reduced to one characteristic equation. Then the triggering problem and its two cures. Then the direct inputs. Finally the conversion craft — the examination’s favourite — for turning any flip-flop into any other.' },
  { kind: 'heading', text: 'The basic SR latch: memory from two gates' },
  { kind: 'para', text: 'Memory, then, is not a new part. It is a new way of wiring old parts. Take two NOR gates — the workhorse counted in the section 2.4 census. Wire each gate’s output into the other gate’s input. The top gate receives the set input $S$ and a feedback line from the bottom gate’s output. It drives the complement output Q′. The bottom gate receives the reset input $R$ and a feedback line from the top gate’s output. It drives the normal output Q. In the drawing, the two feedback wires cross in the middle and touch nothing — no dot, no connection. That crossing is why the cell is called **cross-coupled**: each gate’s output feeds the other gate’s input. Two gates. Two inputs. Two outputs. One crossing. No magic. Just a loop. It is the smallest remembering machine in this book, and the ancestor of every flip-flop you will ever use.' },
  { kind: 'figure', caption: 'The cross-coupled NOR SR latch. The top gate combines S with the feedback from Q and drives Q′. The bottom gate combines R with the feedback from Q′ and drives Q. The two violet feedback wires cross without touching. The census strip on the right walks all four input pairs: set, clear, hold, invalid.', svg: dld61SRLatchSvg() },
  { kind: 'para', text: 'Reading the cell needs one reflex from chapter 2, and nothing more. A NOR gate’s output falls to 0 the moment ANY input is 1. It rises to 1 only while both inputs are 0. Now walk the set pair, $S = 1$ with $R = 0$. The top gate sees a 1 on $S$. So Q′ falls to 0 — at once, no questions asked. That 0 reaches the bottom gate. Its other input $R$ is 0 too. With both inputs at 0, the gate pushes Q up to 1. The latch is set. Notice the shape of the move. $S$ never touched Q at all. It pulled Q′ down, and the loop delivered the rest. In a cross-coupled cell you never push the output you want. You take the other one away. A funny trick — and it works every time.' },
  { kind: 'derivation', title: 'Why the set pulse sticks: the fixed-point argument', statement: 'Show that after a set pulse the latch keeps making its own outputs forever, with no further help from the inputs.', steps: [
    { label: 'Top gate', formula: "Q' = (S + Q)'", explanation: 'The pulse is over, so $S = 0$. But $Q = 1$. The gate still sees a 1 among its inputs, so it must keep $Q\' = 0$.' },
    { label: 'Bottom gate', formula: "Q = (R + Q')'", explanation: 'Now $R = 0$ and $Q\' = 0$. Both inputs are 0. So the gate must keep $Q = 1$.' },
    { label: 'The loop closes', formula: "Q = 1,\\; Q' = 0", explanation: 'Each output is exactly the value the other gate needs. So the pair remakes itself while the inputs sit idle.' },
  ], result: 'The pair $Q = 1$, $Q\' = 0$ is a fixed point of the loop under $S = R = 0$. The pulse that wrote the bit is long gone. The bit remains. This is the memory law, engine-verified — after $S = 1$, $R = 0$ and then $S \\to 0$, $Q$ stays 1.' },
  { kind: 'table', caption: 'The four-row census of the NOR SR latch — set, clear, hold (from either starting state), invalid.', head: ['$S$', '$R$', '$Q$', '$Q\'$', 'Reading'], rows: [
    ['$1$', '$0$', '$1$', '$0$', 'set — $Q$ goes to 1'],
    ['$0$', '$1$', '$0$', '$1$', 'clear — $Q$ goes to 0'],
    ['$0$', '$0$', '$Q_0$', '$Q_0\'$', 'hold — the stored bit is unchanged'],
    ['$1$', '$1$', '$0$', '$0$', 'invalid — forbidden pair'],
  ] },
  { kind: 'para', text: 'The remaining rows fall out of the same reflex. Clear is the mirror of set. $R = 1$ pushes Q down to 0. That leaves the top gate with both inputs at 0. So Q′ rises to 1. Hold is quieter, and a little strange. With $S = R = 0$, neither gate is disturbed at all. Each gate is being shown exactly the value it is already making. The loop is already at a fixed point, and idle inputs leave it there. The engine checked the hold row from both starting states. Set-then-release holds the 1. Clear-then-release holds the 0. That row is the entire point of the cell. The inputs sit parked at $S = R = 0$ most of the time. They move only to write a new bit. Everything else is quiet time. Under those parked conditions, the latch remembers whichever bit was last written — at zero cost in input activity.' },
  { kind: 'example', title: 'Illustration 1. The latch memory walk: set pulse, release, hold', steps: [
    'Take a latch resting in the clear state: $S = 0$, $R = 0$, $Q = 0$, $Q\' = 1$. Check that it is truly at rest. The top gate computes $(S + Q)\' = (0 + 0)\' = 1$. The bottom computes $(R + Q\')\' = (0 + 1)\' = 0$. Each output remakes itself. Good.',
    'Now apply the set pulse: $S = 1$ with $R$ still 0. So the top gate sees a 1 and Q′ falls to 0. The bottom gate then sees $R = 0$ and Q′ = 0 — both inputs 0 — and pushes Q up to 1. The latch is set.',
    'Now release the pulse: $S$ returns to 0. The top gate sees $S = 0$ and $Q = 1$, so it keeps Q′ = 0. The bottom gate sees $R = 0$ and Q′ = 0, so it keeps $Q = 1$. Nothing moves.',
    'Hence the memory law in person: the bit 1, written by a pulse that has already ended, is held forever. The smallest act of memory in this book. It cost two gates and one crossing wire.',
  ], answer: 'Set with $S = 1, R = 0$; release to $S = R = 0$; the latch holds $Q = 1$. The mirror walk with $R = 1$ ends holding $Q = 0$.' },
  { kind: 'callout', tone: 'theorem', title: 'The latch memory law', text: 'After $S = 1$, $R = 0$ and then the release $S \\to 0$, the NOR latch holds $Q = 1$. After $S = 0$, $R = 1$ and then the release $R \\to 0$, it holds $Q = 0$. Under $S = R = 0$ the stored bit stays put from either starting state. The hold row is where the memory lives.' },
  { kind: 'para', text: 'The census’s other workhorse builds the mirror image of the same cell. De Morgan’s law from chapter 2 does the translation for us. A NAND gate is a NOR gate reading the complements of its inputs, since $(ab)\' = a\' + b\'$. So two cross-coupled NANDs make a latch whose inputs are **active-low**: the cell sits parked with both inputs at 1, and a quick 0 does the work. A 0 on the set side ($S\' = 0$, $R\' = 1$) sets $Q = 1$. A 0 on the reset side clears. Both inputs at 1 hold. And the pair $S\' = R\' = 0$ is the forbidden one — both outputs driven to 1, the complement law broken from above this time. Every 0 and every 1 has swapped roles against the NOR census. Two cells, one machine, two costumes. That is exactly what a mirror should do.' },
  { kind: 'table', caption: 'The NAND mirror census (active-low inputs, normally both at 1).', head: ['$S\'$', '$R\'$', '$Q$', '$Q\'$', 'Reading'], rows: [
    ['$0$', '$1$', '$1$', '$0$', 'set — a momentary 0 on the set side'],
    ['$1$', '$0$', '$0$', '$1$', 'clear — a momentary 0 on the reset side'],
    ['$1$', '$1$', '$Q_0$', '$Q_0\'$', 'hold — the parked condition'],
    ['$0$', '$0$', '$1$', '$1$', 'invalid — forbidden pair'],
  ] },
  { kind: 'para', text: 'Why keep both cells in the census? Because silicon picks favourites. In the TTL families catalogued in section 5.5, the NAND gate was the cheapest, fastest, densest primitive on the die. A whole technology grew up around one gate. So latches, flip-flops and register internals were NAND cloth from top to bottom. In CMOS the ledger is more even. You will meet both gates in real designs. Fix this reading habit now: find the active level first. Does this cell act on a 1 or on a 0? Then the whole census follows. The NOR latch is active-high. The NAND latch is active-low. Underneath the notation they are one machine, with the same hold row and the same single forbidden pair.' },
  { kind: 'terms', items: [
    { term: 'Set', def: 'the stored state $Q = 1$ with $Q\' = 0$ — the 1-state. To set a latch is to drive it there.' },
    { term: 'Clear (reset)', def: 'the stored state $Q = 0$ with $Q\' = 1$ — the 0-state. To clear a latch is to drive it there.' },
    { term: 'Hold', def: 'the parked condition: $S = R = 0$ on the NOR cell, $S\' = R\' = 1$ on the NAND cell. The stored bit is left exactly as it was.' },
    { term: 'Cross-coupled', def: 'wired so each gate’s output feeds the other gate’s input. That crossing loop is what makes the memory.' },
    { term: 'Active-low input', def: 'an input that acts when driven to 0 and rests at 1 when idle. Written with a prime, as in $S\'$, or drawn with a bubble.' },
    { term: 'Forbidden pair', def: 'the input pair that drives both outputs to the same value, breaking the complement law. $S = R = 1$ on the NOR cell; $S\' = R\' = 0$ on the NAND cell. Forbidden because its release is indeterminate — a race, not a rule.' },
  ] },
  { kind: 'heading', text: 'The forbidden pair and the release race' },
  { kind: 'para', text: 'The census carries one dishonest row, and this book will not pretend otherwise. Drive $S = R = 1$ on the NOR cell. Both gates see a 1. Both outputs fall. Now $Q = Q\' = 0$. The complement law is broken. That law is the deal which lets us read the state off Q and its complement off Q′. Nothing burns. The circuit just sits in a condition its own reading rules cannot describe. So the discipline is a law of USE, not a law of physics. Never command set and reset together. Every circuit that contains an SR cell must promise the two commands never arrive together — by construction, not by hope.' },
  { kind: 'para', text: 'The deeper defect is not the pair itself. It is what happens when you let go, and it deserves a slow walk. Release both inputs together — $S$ and $R$ returning to 0 in the same instant. Each gate suddenly sees two 0s. So both outputs rise toward 1. But each rising output is the other gate’s input. Neither gate keeps its new 1 for long. Each one’s rise cancels the other’s. The loop is racing with itself. If the gates were perfectly matched, the chase could go on forever — an oscillation on paper. Real gates are never perfectly equal. One wins within a few propagation delays, and the cell settles into the set state or the clear state. Which one wins? Nanoseconds, temperature and silicon luck decide — not logic. The final state is indeterminate. Two copies of the same design, fed the same waveforms, need not agree.' },
  { kind: 'para', text: 'Notice the shape of the problem. It is not that the forbidden pair is hard to avoid. It is that the release is a lottery — and lotteries do not build reliable machines. The next section makes the promise formal. The clocked RS flip-flop’s characteristic equation $Q(t+1) = S + R\'Q$ holds on exactly the six legal rows. The standing assumption is $SR = 0$; the indeterminate pair is simply left out. The JK refinement then removes the problem for good. It gates the commands with the state itself — $S = JQ\'$, $R = KQ$, engine-verified to legalise all eight rows — so no input pattern is ever forbidden. And the whole triggering story of section 4 is the same campaign, fought at the level of timing: never let the inputs change while the cell is listening.' },
  { kind: 'callout', tone: 'warn', title: 'The forbidden pair is a design error, not a state to test for', text: 'On the NOR cell, $S = R = 1$ forces $Q = Q\' = 0$. On the NAND cell, $S\' = R\' = 0$ forces $Q = Q\' = 1$. Either way the complement is broken. And letting go of both inputs together hands the result to a race the logic cannot predict. Design rule: any circuit with an SR cell must guarantee the two active commands never arrive together. In the next section that promise is written as the equation $SR = 0$.' },
  { kind: 'para', text: 'What does the raw latch still lack? A sense of WHEN. Its inputs act the instant they move. It is asynchronous, so every glitch, spike and slow edge on S or R is written straight into state. The next section gives it discipline. A pair of steering gates will admit the inputs only while a clock pulse is present. From that clocked RS cell grows the whole family — D, JK, T. You will read their characteristic equations off maps, with the canonical-sum craft of section 2.3. (The T’s one-line law $Q(t+1) = T \\oplus Q$ is a taste.) Then comes the timing problem itself — the race-around, the master-slave construction and edge-triggering. The lesson closes with the direct inputs and the conversion craft that GATE examination papers return to year after year. From there the chapter opens outward. Lesson 6.2 analyses circuits built from banks of these cells. Chapter 7 banks them into the registers and counters that section 1.6 promised. And Computer Organization and Architecture will read those same registers as the register-transfer machine it is built on.' },
]

// ==================== seat 61 — part-dld61-b.ts ====================

// ---------------------------------------------------------------------------
// Seat 6.1 — part B (sections 3-4): the clocked family census; triggering.
// CS RUN 29 swarm.
// ---------------------------------------------------------------------------

// The characteristic-table family strip: four equal panels — clocked RS (the
// forbidden row banded red), D (the inverter pre-wire, Q listed and ignored),
// JK (the toggle row banded green) and T (the two toggle rows banded green) —
// each with its mini characteristic table, its census line, its equation and
// the wiring move that produced it.
export function dld61CharFamilySvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const warn = '#d97706'
  const danger = '#dc2626'
  const grid = '#94a3b8'
  const neutral = '#64748b'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'

  const panels = [
    {
      x: 12, title: 'Clocked RS', tone: warn,
      sub: 'the pair 1·1 stays forbidden',
      hA: 'S', hB: 'R',
      rows: [
        { a: '0', b: '0', q: 'Q', reads: 'hold', band: '', qTone: '' },
        { a: '0', b: '1', q: '0', reads: 'clear', band: '', qTone: '' },
        { a: '1', b: '0', q: '1', reads: 'set', band: '', qTone: '' },
        { a: '1', b: '1', q: '?', reads: 'forbidden', band: danger, qTone: danger },
      ],
      census: '8 rows: 6 legal · 2 forbidden',
      eq: 'Q(t+1) = S + R′Q',
      note: 'valid only while SR = 0',
      craft: 'two AND gates clock S and R',
    },
    {
      x: 240, title: 'D latch', tone: accent,
      sub: 'the pair 1·1 made unreachable',
      hA: 'D', hB: 'Q',
      rows: [
        { a: '0', b: '0', q: '0', reads: 'holds 0', band: '', qTone: '' },
        { a: '0', b: '1', q: '0', reads: 'clears', band: '', qTone: '' },
        { a: '1', b: '0', q: '1', reads: 'sets', band: '', qTone: '' },
        { a: '1', b: '1', q: '1', reads: 'holds 1', band: '', qTone: '' },
      ],
      census: '4 rows: the law ignores Q',
      eq: 'Q(t+1) = D',
      note: 'the only law that forgets Q',
      craft: 'one inverter: S = D, R = D′',
    },
    {
      x: 468, title: 'JK', tone: success,
      sub: 'the pair 1·1 redefined: toggle',
      hA: 'J', hB: 'K',
      rows: [
        { a: '0', b: '0', q: 'Q', reads: 'hold', band: '', qTone: '' },
        { a: '0', b: '1', q: '0', reads: 'clear', band: '', qTone: '' },
        { a: '1', b: '0', q: '1', reads: 'set', band: '', qTone: '' },
        { a: '1', b: '1', q: 'Q′', reads: 'toggle', band: success, qTone: success },
      ],
      census: '8 rows: all legal · no constraint',
      eq: 'Q(t+1) = JQ′ + K′Q',
      note: 'no constraint — every row defined',
      craft: 'two ANDs gate: S = JQ′, R = KQ',
    },
    {
      x: 696, title: 'T', tone: accent2,
      sub: 'the JK specialised to toggle',
      hA: 'T', hB: 'Q',
      rows: [
        { a: '0', b: '0', q: '0', reads: 'hold', band: '', qTone: '' },
        { a: '0', b: '1', q: '1', reads: 'hold', band: '', qTone: '' },
        { a: '1', b: '0', q: '1', reads: 'toggle', band: success, qTone: success },
        { a: '1', b: '1', q: '0', reads: 'toggle', band: success, qTone: success },
      ],
      census: '4 rows: all legal · the XOR',
      eq: 'Q(t+1) = T ⊕ Q',
      note: 'hold when T = 0 · toggle when T = 1',
      craft: 'one wire: J = K = T',
    },
  ]

  let s = ''
  s += `<svg viewBox="0 0 920 330" role="img" aria-label="The flip-flop family strip: mini characteristic tables and equations for the clocked RS, the D latch, the JK and the T — the RS forbids the pair 1·1 (red row with a question mark), the D pre-wires it away with one inverter, the JK redefines it as the toggle row (green), and the T ties J = K into a single toggle input">`
  for (const p of panels) {
    const cx = p.x + 106
    const x0 = p.x + 16
    const yT = 76
    const th = 20 + p.rows.length * 20
    // the panel card
    s += `<rect x="${p.x}" y="16" width="212" height="300" rx="10" fill="${muted}" fill-opacity="0.04" stroke="${grid}" stroke-width="1.2"></rect>`
    s += `<text x="${cx}" y="42" text-anchor="middle" ${font} font-size="13.5" font-weight="700" fill="${ink}" ${halo}>${p.title}</text>`
    s += `<text x="${cx}" y="60" text-anchor="middle" ${font} font-size="10" fill="${muted}" ${halo}>${p.sub}</text>`
    // the mini characteristic table
    s += `<rect x="${x0}" y="${yT}" width="180" height="${th}" fill="none" stroke="${grid}" stroke-width="1"></rect>`
    s += `<rect x="${x0}" y="${yT}" width="180" height="20" fill="${accent}" fill-opacity="0.10"></rect>`
    s += `<line x1="${x0}" y1="${yT + 20}" x2="${x0 + 180}" y2="${yT + 20}" stroke="${grid}" stroke-width="0.8"></line>`
    for (let i = 1; i < p.rows.length; i++) {
      s += `<line x1="${x0}" y1="${yT + 20 + 20 * i}" x2="${x0 + 180}" y2="${yT + 20 + 20 * i}" stroke="${grid}" stroke-width="0.6"></line>`
    }
    s += `<line x1="${x0 + 56}" y1="${yT}" x2="${x0 + 56}" y2="${yT + th}" stroke="${grid}" stroke-width="0.8"></line>`
    s += `<line x1="${x0 + 108}" y1="${yT}" x2="${x0 + 108}" y2="${yT + th}" stroke="${grid}" stroke-width="0.8"></line>`
    s += `<line x1="${x0 + 28}" y1="${yT + 20}" x2="${x0 + 28}" y2="${yT + th}" stroke="${grid}" stroke-width="0.6"></line>`
    const hy = yT + 13.5
    s += `<text x="${x0 + 14}" y="${hy}" text-anchor="middle" ${font} font-size="10.5" font-weight="700" fill="${ink}" ${halo}>${p.hA}</text>`
    s += `<text x="${x0 + 42}" y="${hy}" text-anchor="middle" ${font} font-size="10.5" font-weight="700" fill="${ink}" ${halo}>${p.hB}</text>`
    s += `<text x="${x0 + 82}" y="${hy}" text-anchor="middle" ${font} font-size="10.5" font-weight="700" fill="${ink}" ${halo}>Q(t+1)</text>`
    s += `<text x="${x0 + 144}" y="${hy}" text-anchor="middle" ${font} font-size="10.5" font-weight="700" fill="${ink}" ${halo}>reads</text>`
    p.rows.forEach((r, i) => {
      const ry = yT + 20 + 20 * i
      if (r.band) {
        s += `<rect x="${x0}" y="${ry}" width="180" height="20" fill="${r.band}" fill-opacity="0.08"></rect>`
      }
      const by = ry + 14
      s += `<text x="${x0 + 14}" y="${by}" text-anchor="middle" ${font} font-size="11" font-weight="600" fill="${ink}" ${halo}>${r.a}</text>`
      s += `<text x="${x0 + 42}" y="${by}" text-anchor="middle" ${font} font-size="11" font-weight="600" fill="${ink}" ${halo}>${r.b}</text>`
      s += `<text x="${x0 + 82}" y="${by}" text-anchor="middle" ${font} font-size="11.5" font-weight="700" fill="${r.qTone || ink}" ${halo}>${r.q}</text>`
      s += `<text x="${x0 + 144}" y="${by}" text-anchor="middle" ${font} font-size="10" font-weight="${r.band ? '700' : '400'}" fill="${r.band || muted}" ${halo}>${r.reads}</text>`
    })
    // census line, aligned under the (equal-height) tables
    s += `<text x="${cx}" y="194" text-anchor="middle" ${font} font-size="10" fill="${muted}" ${halo}>${p.census}</text>`
    // the equation band
    s += `<rect x="${p.x + 16}" y="208" width="180" height="30" rx="6" fill="${p.tone}" fill-opacity="0.12" stroke="${p.tone}" stroke-width="1.1"></rect>`
    s += `<text x="${cx}" y="228" text-anchor="middle" ${font} font-size="12.5" font-weight="700" fill="${p.tone}" ${halo}>${p.eq}</text>`
    // the constraint line and the wiring move
    s += `<text x="${cx}" y="258" text-anchor="middle" ${font} font-size="10" fill="${muted}" ${halo}>${p.note}</text>`
    s += `<text x="${cx}" y="284" text-anchor="middle" ${font} font-size="10" font-style="italic" fill="${neutral}" ${halo}>${p.craft}</text>`
  }
  s += `</svg>`
  return s
}

// The master-slave timeline: three aligned waveforms — CP pulses once; the
// master Y samples at the positive edge (after its delay Δ) and holds; the
// slave Q copies at the negative edge — with the five pinned snapshot triples
// (CP, Y, Q) = 000, 110, 110, 011, 011 as chips along the bottom.
export function dld61TimelineSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const grid = '#94a3b8'
  const neutral = '#64748b'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'

  const lanes = [
    { name: 'CP', color: accent, hi: 64, lo: 112, path: 'M 92 112 H 190 V 64 H 550 V 112 H 866' },
    { name: 'master Y', color: accent2, hi: 142, lo: 190, path: 'M 92 190 H 215 V 142 H 866' },
    { name: 'slave Q', color: success, hi: 220, lo: 268, path: 'M 92 268 H 575 V 220 H 866' },
  ]
  const snaps = [
    { x: 140, t: '000', stroke: grid, fill: muted, text: neutral },
    { x: 252, t: '110', stroke: accent, fill: accent, text: accent },
    { x: 400, t: '110', stroke: accent, fill: accent, text: accent },
    { x: 628, t: '011', stroke: success, fill: success, text: success },
    { x: 790, t: '011', stroke: success, fill: success, text: success },
  ]

  let s = ''
  s += `<svg viewBox="0 0 900 336" role="img" aria-label="Master-slave timeline: the clock CP pulses once, the master output Y samples at the positive edge after its propagation delay and holds, and the slave output Q copies at the negative edge; the five snapshot triples (CP, Y, Q) read 000, 110, 110, 011, 011 — one visible transition per pulse">`
  // the title
  s += `<text x="480" y="26" text-anchor="middle" ${font} font-size="13" font-weight="700" fill="${ink}" ${halo}>One master-slave pulse, five snapshots</text>`
  // the five snapshot reference lines
  for (const sn of snaps) {
    s += `<line x1="${sn.x}" y1="70" x2="${sn.x}" y2="290" stroke="${grid}" stroke-width="1" stroke-dasharray="3 4" stroke-opacity="0.9"></line>`
  }
  // lane names, level marks and waveforms
  for (const l of lanes) {
    const mid = (l.hi + l.lo) / 2 + 4
    s += `<text x="74" y="${mid}" text-anchor="end" ${font} font-size="12" font-weight="700" fill="${l.color}" ${halo}>${l.name}</text>`
    s += `<text x="88" y="${l.hi + 4}" text-anchor="end" ${font} font-size="10.5" fill="${muted}" ${halo}>1</text>`
    s += `<text x="88" y="${l.lo + 4}" text-anchor="end" ${font} font-size="10.5" fill="${muted}" ${halo}>0</text>`
    s += `<path d="${l.path}" fill="none" stroke="${l.color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"></path>`
  }
  // the two edge annotations
  s += `<text x="196" y="46" text-anchor="start" ${font} font-size="10.5" font-weight="600" fill="${accent}" ${halo}>positive edge — master samples</text>`
  s += `<text x="556" y="46" text-anchor="start" ${font} font-size="10.5" font-weight="600" fill="${accent2}" ${halo}>negative edge — slave copies</text>`
  // the two propagation-delay marks
  s += `<text x="224" y="130" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>Δ</text>`
  s += `<text x="584" y="208" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>Δ</text>`
  // the two invariant annotations
  s += `<text x="723" y="136" text-anchor="middle" ${font} font-size="10" font-weight="600" fill="${accent2}" ${halo}>master holds its sample</text>`
  s += `<text x="720" y="252" text-anchor="middle" ${font} font-size="10" font-weight="600" fill="${success}" ${halo}>one transition per pulse</text>`
  // the time axis
  s += `<line x1="92" y1="292" x2="858" y2="292" stroke="${grid}" stroke-width="1"></line>`
  s += `<path d="M 858 288 L 866 292 L 858 296 Z" fill="${grid}"></path>`
  s += `<text x="866" y="308" text-anchor="end" ${font} font-size="10" fill="${muted}" ${halo}>time</text>`
  // the five snapshot chips
  for (const sn of snaps) {
    s += `<rect x="${sn.x - 23}" y="302" width="46" height="22" rx="6" fill="${sn.fill}" fill-opacity="0.12" stroke="${sn.stroke}" stroke-width="1.2"></rect>`
    s += `<text x="${sn.x}" y="317.5" text-anchor="middle" ${font} font-size="12" font-weight="700" fill="${sn.text}" ${halo}>${sn.t}</text>`
  }
  s += `<text x="10" y="317" text-anchor="start" ${font} font-size="10.5" fill="${muted}" ${halo}>read (CP, Y, Q)</text>`
  s += `</svg>`
  return s
}

export const blocks61b: Block[] = [
  { kind: 'heading', text: 'Clocked flip-flops: the family census' },
  { kind: 'para', text: "The SR latch of the previous section is an honest device, but an undisciplined one. It acts the instant its inputs move. In a system of many latches, the inputs move at many different instants, for many different reasons. The synchronous discipline that section 1 promised asks for better manners. Memory elements should stand still between pulses and step together when the clock says step. The repair costs two AND gates. Gate $S$ with the clock and $R$ with the clock, and feed the two gated signals into the latch’s inputs. While $CP = 0$, the latch sees the hold pair $00$, no matter what the outside world does. The bit is frozen. While $CP = 1$, the gates open and the latch receives $S$ and $R$ exactly as given — transparent, just as in section 2 — but only for as long as the pulse lasts. This is the **clocked RS flip-flop**. Two AND gates bought all that discipline. Cheap. Every member of the family in this section is the same skeleton plus one engineering decision about the forbidden pair. The census takes four positions on that pair, in turn: forbid it, wire it unreachable, redefine it, and embrace it." },
  { kind: 'callout', tone: 'definition', title: 'Characteristic table, characteristic equation', text: "A flip-flop’s **characteristic table** states its law in the forward direction: the inputs and the present state $Q$ on the left, the next state $Q(t+1)$ on the right, one row per combination. The **characteristic equation** compresses the same law into a single Boolean expression for $Q(t+1)$. The two are one object in two dresses — precisely the relationship 2.3 established between a truth table and its canonical sum of products, now with the state variable $Q$ standing among the inputs. In five-year-old words: the table is the rule written out row by row, like a picture book that shows every question with its answer; the equation is the same rule squeezed onto one line, small enough to carry in your pocket." },
  { kind: 'para', text: "The clocked RS takes the first position: forbid. Its characteristic table has four rows, and three of them are peaceful. $SR = 00$ holds the bit — the memory row, the whole point of the device. $SR = 01$ clears, driving $Q$ to 0. $SR = 10$ sets, driving $Q$ to 1. Three peaceful rows, one outlaw. The fourth row is the disgraced pair. $SR = 11$ is forbidden. During the pulse it forces both outputs low — the invalid NOR condition of section 2. And when the clock drops, both gated inputs return to $00$ together — exactly the release race we met there. Count the census honestly in the full $(Q, S, R)$ space. Eight combinations. Six legal. Exactly two rows carry $S = R = 1$, one at each present state. On the six legal rows the law $Q(t+1) = S + R'Q$ holds throughout. On the two illegal ones, the device has no answer at all." },
  { kind: 'table', caption: 'The clocked RS characteristic table, compressed to four input pairs. Expanded over (Q, S, R) the law Q(t+1) = S + R′Q holds on all 6 legal rows; exactly 2 rows carry the forbidden pair S = R = 1.', head: ['S', 'R', 'Q(t+1)', 'reads as'], rows: [
    ['0', '0', '$Q$', 'hold — the memory row'],
    ['0', '1', '0', 'clear'],
    ['1', '0', '1', 'set'],
    ['1', '1', '?', 'forbidden: forces Q = Q′ = 0 during the pulse, then the release race'],
  ] },
  { kind: 'derivation', title: 'Reading the RS characteristic equation off the map', statement: 'Compress the six legal rows of the clocked RS law into one Boolean expression for the next state, over the three variables S, R and Q.', steps: [
    { label: 'Mark the 1-cells', formula: "Q(t+1) = \\Sigma m(1,4,5) \\text{ over } (S,R,Q)", explanation: 'Expand the table over $(S, R, Q)$. Set fires from either present state — cells 100 and 101. Hold-at-1 keeps a stored 1 — cell 001, the pair $SR = 00$ sitting at $Q = 1$. Three 1-cells among the six legal ones.' },
    { label: 'Enter the forbidden pair as X', formula: "X \\text{ at } m(6,7)", explanation: "The two cells with $S = R = 1$ are never visited by a legal input. So they enter the map as don't-cares — 3.4's X, back again, now as the forbidden input combination. A cover may borrow them. The constraint itself stays in force." },
    { label: 'Group the S column', formula: "\\{4,5,6,7\\} \\Rightarrow S", explanation: 'The two set cells sit in the $S = 1$ column, along with that column’s two X’s. So the whole column folds into the single literal $S$. One group. One literal. Two 1-cells and two don’t-cares swallowed.' },
    { label: 'Pair the leftover 1', formula: "\\{1,5\\} \\Rightarrow R'Q", explanation: "The hold-at-1 cell 001 has no 1-neighbour left inside the legal region. But it pairs with the set cell 101 across the $S$ boundary. Both have $R = 0$ and $Q = 1$, so the pair reads $R'Q$. Nothing more is needed." },
  ], result: "The clocked RS characteristic equation: $Q(t+1) = S + R'Q$, valid under the standing constraint $SR = 0$ — three 1-cells, two don't-cares, one equation." },
  { kind: 'equation', latex: "Q(t+1) = S + R'Q \\quad \\text{with the constraint } SR = 0", note: 'The characteristic equation of the clocked RS flip-flop. The constraint is part of the law. The pair $S = R = 1$ must never be applied — or the release race of section 2 returns at the end of every pulse.' },
  { kind: 'para', text: "Table and equation are the same law seen twice. Learn one, and you know the other. The trade between them is 2.3’s trade. The table is exhaustive — every row visible, nothing to remember. The equation is compact — one line a synthesis tool can substitute into and simplify. When a later lesson wires a counter, it is the equations that get pushed around. When you meet an unfamiliar flip-flop in an examination, it is the table you write first, to see what the device is claiming." },
  { kind: 'para', text: "The same map craft — 3.1 and 3.2’s readings, now with $Q$ among the variables — finishes the rest of the family, one line each. The D map over $(D, Q)$ carries ones at $\\Sigma m(2,3)$ — the whole $D = 1$ column. It collapses to the single literal $D$: the shortest law in the family. The JK map over $(J, K, Q)$ carries ones at $\\Sigma m(1,4,5,6)$. The pair $\\{4,6\\}$ reads $JQ'$, and the pair $\\{1,5\\}$ reads $K'Q$. The JK equation falls out of the map, with no substitution at all. The T map over $(T, Q)$ carries ones at $\\Sigma m(1,2)$ — the two diagonal cells. No single group can swallow them both. The honest two-pair read is $T'Q + TQ'$ — exactly the XOR $T \\oplus Q$ wearing its sum-of-products work clothes. Four maps. Four equations. One craft." },
  { kind: 'para', text: "The second position: wire the pair unreachable. Bolt one inverter between the two input lines. Now the forbidden combination stops being a rule violation. It becomes a physical impossibility. A single outside line $D$ drives $S$ directly and $R$ through the inverter. The skeleton forever receives $01$ or $10$, and the pair $11$ cannot be built from outside. While $CP = 1$ the device is transparent: whatever $D$ reads is what $Q$ becomes. That is why it is called the data latch. Write D in, read Q out. The characteristic law shrinks to a shadow of the RS one. Over all four $(Q, D)$ rows the next state equals the data — $Q(t+1) = D$, on 4 out of 4. And $Q$ has vanished from the right-hand side entirely. The D law is the family’s only equation that forgets the present state. It is pure transcription — memory as a copying clerk. That is exactly the behaviour 1.6’s storage register wanted. A bank of D flip-flops on one clock line is a register that takes a word per pulse. Chapter 7 picks the idea up and never puts it down. Chapter 5’s ROM was the opposite trade — logic pretending to be memory. The D latch is memory proper, one bit per device." },
  { kind: 'table', caption: 'The D characteristic table over all four (Q, D) rows: the next state is the data, whatever the present state — the law that forgets Q.', head: ['D', 'Q', 'Q(t+1)', 'reads as'], rows: [
    ['0', '0', '0', 'holds 0'],
    ['0', '1', '0', 'clears'],
    ['1', '0', '1', 'sets'],
    ['1', '1', '1', 'holds 1'],
  ] },
  { kind: 'para', text: "The third position is the boldest: redefine the pair. Keep the RS skeleton, but gate the inputs by the state itself. Drive the skeleton with $S = JQ'$ and $R = KQ$. Now the flip-flop can only be asked to set while it is presently 0, and only asked to clear while it is presently 1. Now interrogate the old forbidden pair $J = K = 1$. With $Q = 0$, the set gate opens ($S = Q' = 1$) and the clear gate stays shut ($R = Q = 0$). So the device sets. With $Q = 1$, the roles swap, and it clears. From either state, the pair that used to be a defect now delivers the complement. The conflict became an instruction: **toggle** — flip the bit to its other value. A defect turned into a superpower. The construction is certified on all eight rows. Gating $S = JQ'$, $R = KQ$ inside the SR skeleton removes the illegal pair outright." },
  { kind: 'derivation', title: 'Deriving the JK characteristic equation', statement: 'Substitute the gated inputs S = JQ′ and R = KQ into the RS characteristic equation and simplify — the whole refinement in one line of algebra.', steps: [
    { label: 'Substitute the gating', formula: "Q(t+1) = S + R'Q = JQ' + (KQ)'Q", explanation: 'The gated skeleton still obeys the RS law. Swapping $S$ and $R$ for their gated expressions changes the notation, not the behaviour.' },
    { label: 'Open the complement', formula: "(KQ)' = K' + Q'", explanation: "De Morgan from chapter 2 — the complement of a product is the sum of the complements." },
    { label: 'Distribute and absorb', formula: "Q(t+1) = JQ' + (K' + Q')Q = JQ' + K'Q", explanation: "The distribution leaves the cross term $Q'Q$ — the impossible product, 0 in both states. It vanishes without ceremony. Two terms survive: $J$ gated by the complement of the present state, and $K'$ gated by the present state itself." },
    { label: 'Count the legal rows', formula: "\\text{all 8 rows of } (J,K,Q) \\text{ legal}", explanation: 'Nothing in the result needs a constraint. $JK = 00$ holds. $01$ clears. $10$ sets. $11$ toggles — the two toggle rows are $110 \\to 1$ and $111 \\to 0$. Every one of the eight combinations is legal. The JK law needs no asterisk.' },
  ], result: "The JK characteristic equation: $Q(t+1) = JQ' + K'Q$, valid on all eight rows — the refinement that deleted the illegal pair instead of forbidding it." },
  { kind: 'table', caption: 'The JK characteristic table in full: all eight (J, K, Q) rows are legal — the last two rows are what the forbidden pair became.', head: ['J', 'K', 'Q', 'Q(t+1)', 'reads as'], rows: [
    ['0', '0', '0', '0', 'hold'],
    ['0', '0', '1', '1', 'hold'],
    ['0', '1', '0', '0', 'clear'],
    ['0', '1', '1', '0', 'clear'],
    ['1', '0', '0', '1', 'set'],
    ['1', '0', '1', '1', 'set'],
    ['1', '1', '0', '1', 'toggle'],
    ['1', '1', '1', '0', 'toggle'],
  ] },
  { kind: 'para', text: "The fourth position: embrace the toggle and drop everything else. Tie the two inputs together — $J = K = T$, T for toggle. The JK collapses to a one-input device with exactly two instructions. $T = 0$ is the hold pair $JK = 00$. $T = 1$ is the toggle pair $11$. There is only one input wire, so no other combination even exists. One wire, two jobs: hold and flip. The characteristic table has four rows, and every one is legal: $Q(t+1) = T \\oplus Q$, on 4 out of 4. This is the XOR of 2.4's gate census, promoted from arithmetic to memory. A flip-flop that complements on command is the counter's atom. 6.4's reflected-Gray counter and the binary counters of chapter 7 are columns of T flip-flops. Their toggle inputs are told, bit by bit, exactly when to flip." },
  { kind: 'table', caption: 'The T characteristic table: four rows, all legal — the XOR law Q(t+1) = T ⊕ Q in tabular form.', head: ['T', 'Q', 'Q(t+1)', 'reads as'], rows: [
    ['0', '0', '0', 'hold'],
    ['0', '1', '1', 'hold'],
    ['1', '0', '1', 'toggle'],
    ['1', '1', '0', 'toggle'],
  ] },
  { kind: 'figure', caption: 'The family strip, one panel per member. The clocked RS forbids the pair 1·1 (the red row). The D pre-wires it unreachable with one inverter. The JK redefines it as the toggle row (green) by gating S = JQ′ and R = KQ. The T ties J = K into a single toggle input. Censuses: 6 legal + 2 forbidden rows for the RS, 4/4 for the D with Q ignored, 8/8 for the JK, 4/4 for the T.', svg: dld61CharFamilySvg() },
  { kind: 'para', text: "Step back, and the census reads as one argument told four ways, priced in three currencies. The RS keeps the pair forbidden and pays in constraints — every user must promise $SR = 0$. The D buys its safety by construction and pays in expressiveness: one input can write any bit, but it cannot toggle on demand. The JK buys the same safety by redirection and pays in wiring: two AND terms inside the skeleton. The T specialises the JK and pays in range: it holds or complements, but it cannot set or clear a chosen value in one step. Two ideas organise the whole family. Gate by Q — the JK gating that kills the illegal pair. And XOR feeding — the toggle. Both are load-bearing ideas. They return as the two recurring tricks of the eight-route conversion census later in this lesson. They return again as the design engines of 6.4's counter flagship." },
  { kind: 'formula', name: 'The characteristic quartet', latex: "\\begin{aligned} \\text{RS: }&\\ Q(t+1) = S + R'Q, \\quad SR = 0 \\\\ \\text{D: }&\\ Q(t+1) = D \\\\ \\text{JK: }&\\ Q(t+1) = JQ' + K'Q \\\\ \\text{T: }&\\ Q(t+1) = T \\oplus Q \\end{aligned}", note: 'The four laws of the clocked family, in census order: forbid the pair, wire it away, redefine it, embrace it.' },
  { kind: 'callout', tone: 'exam', title: 'The quartet is thirty-second marks', text: "The GATE Digital Logic section asks characteristic equations by name. The answers are exactly the quartet: RS $Q(t+1) = S + R'Q$ with the constraint $SR = 0$; D $Q(t+1) = D$; JK $Q(t+1) = JQ' + K'Q$; T $Q(t+1) = T \\oplus Q$. Two traps recur. An RS answer without the constraint claims two rows the device cannot honour — the pair $S = R = 1$ is indeterminate, and the examiner knows that you know. And a JK answer with the primes swapped — $JQ + K'Q'$ — is the classic near-miss. Re-derive it from the gating $S = JQ'$, $R = KQ$. Do not trust memory under pressure." },
  { kind: 'heading', text: 'Triggering: the timing problem' },
  { kind: 'para', text: "The census gave every member a law. But every law quietly assumed it would be consulted once per pulse. The characteristic equations answer WHAT. They are silent about WHEN — and when is exactly where the level-triggered family breaks. A clocked JK as built so far is level-triggered. Its input gates stand open for the whole stretch that $CP = 1$. So its law holds through the pulse, not at one instant of it. Load the toggle pair $J = K = 1$ and hold the clock high. The device complements. Then its own fresh output feeds back around the input gates and complements it again. Once per trip around the loop. Once every propagation delay $\\Delta t$. The output does not settle. It races. Watch the witness table below — it counts the race out loud. This is the **race-around condition**. And it is not an exotic corner case. It is what happens on every pulse, to every level-triggered JK that is asked to count." },
  { kind: 'table', caption: 'The race-around witness: a level-triggered JK with J = K = 1 and CP held high, starting from Q = 0 — the state after each propagation delay Δt around the feedback loop.', head: ['Propagation deltas elapsed', '1', '2', '3', '4', '5'], rows: [
    ['Q after each delta', '1', '0', '1', '0', '1'],
  ] },
  { kind: 'para', text: "Five deltas in, the flip-flop has been 1, 0, 1, 0, 1. The bit that survives is whichever value the state happened to hold when the clock finally dropped. At five deltas the survivor is 1. Shave one propagation delay off the pulse, and the survivor is 0. A memory device whose stored bit depends on the nanosecond width of a pulse is not a memory device. It is a coin flip with a clock input. A memory device should never gamble. The race needs three ingredients at once: a level-sensitive trigger, the toggle pair $J = K = 1$ on the inputs, and a pulse wider than the loop propagation delay. The second cannot be given up — that would mean giving up the toggle instruction, the whole reason the JK exists. So the cures attack the first and the third." },
  { kind: 'callout', tone: 'warn', title: 'When the characteristic table lies', text: "Every characteristic table in this lesson silently assumes one update per clock pulse. A level-triggered flip-flop under a wide pulse makes not one update — it makes one per propagation delay, and the table's promise dissolves. The table is not wrong. The clocking is. Timing discipline is what buys the characteristic table the right to speak at all. That is why the rest of this section exists." },
  { kind: 'list', items: [
    "**Cure i — pulse-width discipline:** keep $CP$ high for less than one loop delay $\\Delta t$. The feedback cannot finish a second complement. Fragile.",
    "**Cure ii — the master-slave construction:** two flip-flops and an inverter. The sample and the publication move to opposite flanks of the pulse. One transition per pulse, by structure.",
    "**Cure iii — edge-triggering:** respond to the transition itself, not the level. Sample once at the edge, then go deaf.",
  ] },
  { kind: 'para', text: "Every beginner invents cure i. Every professional retires it. If $CP$ stays high for less than one propagation delay around the loop, the feedback cannot finish a second complement before the gates close. At most one toggle survives — which is all the table ever promised. The arithmetic works on paper and fails in the field. Why? Because $\\Delta t$ is not a number. It drifts with temperature, supply voltage, loading and the individual die. A machine that stores bits correctly only while its clock pulses are narrower than its own gate delays has a race wired in, waiting for a hot day. A clock should not need good weather. The discipline survives only where a dedicated narrow-pulse generator sits beside each flip-flop. As a general clocking scheme it was retired, with good reason, and the two structural cures took its place." },
  { kind: 'para', text: "Cure ii buys one transition per pulse with structure, not timing. Cascade two flip-flops. The first — the **master** — is clocked by $CP$ itself. The second — the **slave** — is clocked by $CP$ inverted. Call the master's output $Y$ and the slave's $Q$. At the positive edge, the master opens and takes its sample. $Y$ steps after the master's propagation delay. Meanwhile the slave is held frozen by the inverted clock, so $Q$ — the only output the outside world sees — does not move. When $CP$ falls, the master switches off and the slave opens, copying $Y$ into $Q$ at the negative edge. The visible output can change only at that negative edge. And by then the assembly's input gates are already shut. Nothing the output's movement does to the inputs can race back inside. Whatever the gate delays happen to be that day, one pulse delivers exactly one visible transition. That is structure doing the guarding. Devices built this way are also called **pulse-triggered**. The sample is taken on one flank, the publication on the other, and the whole pulse is spent between them." },
  { kind: 'figure', caption: 'The master-slave timeline as three aligned waveforms. CP pulses once. The master output Y samples at the positive edge — after its propagation delay Δ — and holds for the rest of the pulse. The slave output Q copies Y at the negative edge, after its own delay, and then rests. The five snapshot triples read (CP, Y, Q) = 000, 110, 110, 011, 011 — the pulse width cannot change the story.', svg: dld61TimelineSvg() },
  { kind: 'derivation', title: 'Walking the five snapshots', statement: 'Read the pinned timeline (CP, master Y, slave Q) = 000 → 110 → 110 → 011 → 011 and check that each step is forced by the construction, not by any delay.', steps: [
    { label: 'Snapshot 1 — before the pulse', formula: "(CP,Y,Q) = 000", explanation: '$CP = 0$: the master is switched off, so $Y$ rests. The slave is switched on, but there is nothing new to copy, so $Q$ rests too.' },
    { label: 'Snapshot 2 — the positive edge', formula: "(CP,Y,Q) = 110", explanation: 'CP rises and the master opens. It samples its input — here a 1 — into $Y$, after its propagation delay. The slave is still gated shut, so $Q$ has not moved. The outside world sees nothing yet.' },
    { label: 'Snapshot 3 — CP still high', formula: "(CP,Y,Q) = 110", explanation: 'The pulse continues, and the master holds its sample. The master’s output cannot loop back through $Q$ — the slave is frozen — so no feedback path reaches it while the clock is up. The repeated triple is the whole point: however wide the pulse, the master samples once.' },
    { label: 'Snapshot 4 — the negative edge', formula: "(CP,Y,Q) = 011", explanation: 'CP falls: the master switches off, the slave opens, and $Y = 1$ is copied into $Q$ after the slave’s delay. The visible output moves exactly once, at the negative edge. Snapshot 3’s $Q = 0$ becomes 1 with the clock already low.' },
    { label: 'Snapshot 5 — between pulses', formula: "(CP,Y,Q) = 011", explanation: 'The assembly is asleep until the next pulse. The master cannot sample. The slave has already copied. The triple repeats, and the next pulse replays the same five-step walk.' },
  ], result: 'One pulse, one sample, one visible transition: the timeline 000 → 110 → 110 → 011 → 011 is the race-around condition dissolved by structure rather than by luck.' },
  { kind: 'para', text: "The construction also answers the feedback question, and the answer is its finest property. In a real sequential circuit, the flip-flop's output feeds the combinational logic that computes its own $J$ and $K$. So the instant $Q$ moves, the inputs may move with it — at the very same negative edge. The master-slave does not care. Its sample was taken at the positive edge and is already locked away. Inputs may change at the same edge the output changes, and the captured bit does not notice. One honest footnote. In the classic master-slave, the master is itself level-sensitive for the whole of $CP = 1$. An input that changes mid-pulse can still be caught by a still-open master — the ones-catching habit. Our timeline fed the master a steady 1, so the question never came up. When it matters, the third cure is waiting." },
  { kind: 'para', text: "Cure iii changes what the device listens to. An **edge-triggered** flip-flop responds to the transition of $CP$, not to its level. It captures the input values current at the instant of the edge. Afterwards — even with $CP$ still high — its input gates are dead. The race-around witness becomes harmless. Hold $J = K = 1$ across a dozen pulses, and the device toggles exactly once per edge, once per pulse. Mid-pulse changes are locked out by construction. The price is a pair of promises about the input, both counted from the edge. The **setup time** is the stretch before the edge during which the input must already be steady. The **hold time** is the stretch after the edge during which it must stay steady. Break either promise and the capture is unreliable. Two tiny windows, one on each side of the edge. The device may take the old value, the new one, or wobble between them — a failure with the same family tree as the release race of section 2. Setup and hold are the edge-triggered descendants of the pulse-width constraint. One big difference: they are specifications with margins a designer can check and meet — not races to be lost on a hot day." },
  { kind: 'figure', caption: 'The triggering triptych: one clock story in three stacked panels. Top: the level-triggered JK with J = K = 1 races 1, 0, 1, 0, 1 across a wide pulse — the surviving bit decided by the pulse width. Middle: the master-slave pair — the master samples at the positive edge, the frozen slave publishes one transition at the negative edge. Bottom: the edge-triggered device samples once at the transition, and mid-pulse input changes are locked out.', svg: dld61TriptychSvg() },
  { kind: 'para', text: "Which transition does the listening? Both kinds are manufactured. A **positive-edge** device captures on the $0 \\to 1$ transition of $CP$. A **negative-edge** device captures on the $1 \\to 0$. The schematic notation settles the question without a word of text. On a flip-flop symbol, the clock input carries the **dynamic indicator** — a small triangle pointing into the body of the symbol. It marks that input as transition-operated, not level-operated. Add the standard negation bubble outside the triangle, and the choice flips. Triangle alone reads positive-edge. Bubble-plus-triangle reads negative-edge. It is the same bubble that turned an AND into a NAND in chapter 2's gate symbols, doing the same job on a timing flank. Same bubble, new job. Read the symbol before you wire. A board designed for positive edges but populated with negative-edge devices does not fail quietly. It clocks on the wrong flank of every pulse — and 6.2's analysis procedure will trace exactly where the state walk goes wrong." },
  { kind: 'callout', tone: 'insight', title: 'Three cures, one invariant', text: "Each cure restores the same quiet promise the characteristic table assumed all along: one update per clock pulse. Pulse-width discipline buys it with arithmetic on gate delays — fragile, because delays drift. The master-slave buys it with structure — sample on one flank, publish on the other, and no delay in the chain can make a second transition. Edge-triggering buys it with capture — listen to the transition, then go deaf. The last two are robust for the same deep reason: their correctness never consults a propagation delay at all." },
  { kind: 'para', text: "One loose end remains before the lesson turns to its final craft. Everything a flip-flop does so far needs a clock. But a digital system must begin somewhere. On power-up, the flip-flops hold whatever the silicon happens to deliver. The **direct inputs** — preset and clear — are the override that reaches past the clock entirely. They are the next section's subject: the override census, the master-reset ritual that gives every state machine in this book its start state, and the reason a direct clear must reach both the master and the slave. After that, the conversion census — building any flip-flop out of any other — closes the lesson. And Computer Organization and Architecture will receive these devices as the state holders of the register-transfer machine." },
  { kind: 'terms', items: [
    { term: 'Characteristic table', def: "a flip-flop's forward law: the inputs and the present state $Q$ in, the next state $Q(t+1)$ out, one row per combination." },
    { term: 'Characteristic equation', def: "the same law as one Boolean expression — RS $Q(t+1) = S + R'Q$ with $SR = 0$; D $Q(t+1) = D$; JK $Q(t+1) = JQ' + K'Q$; T $Q(t+1) = T \\oplus Q$." },
    { term: 'JK refinement', def: "gating the RS skeleton with $S = JQ'$ and $R = KQ$ so the forbidden pair becomes the toggle instruction — the illegal pair removed, all 8 rows legal." },
    { term: 'Race-around condition', def: "level-triggered JK with $J = K = 1$ and CP high for longer than the loop delay: $Q$ complements once per propagation delay — the witness 1, 0, 1, 0, 1 — and the final value depends on how long CP stayed high." },
    { term: 'Master-slave flip-flop', def: "two cascaded flip-flops, the slave clock-inverted: the master samples at the positive edge, the slave publishes at the negative edge — one transition per pulse, and inputs may change at the same edge the output does." },
    { term: 'Setup and hold time', def: "the stretches before and after the triggering edge during which an edge-triggered input must stay steady, so the capture is reliable." },
    { term: 'Dynamic indicator', def: "the small triangle on a flip-flop’s clock input. It marks edge operation. With a bubble outside it, negative-edge triggering." },
  ] },
]

// ==================== seat 61 — part-dld61-c.ts ====================

// ---------------------------------------------------------------------------
// Seat 6.1 — part C (sections 5-7): direct inputs; the conversion craft; the
// close. CS RUN 29 swarm. Carries Illustration 2 (the SR→T derivation, table
// to wiring), the three part-C figures, quiz V-DLD61 and the lesson exercises.
// ---------------------------------------------------------------------------

export function dld61SrToTSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const warn = '#d97706'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const arr = (x: number, y: number, c: string) =>
    `<path d="M ${x - 8} ${y - 4} L ${x} ${y} L ${x - 8} ${y + 4} Z" fill="${c}"></path>`
  let s = ''
  s += `<svg viewBox="0 0 560 300" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="The SR to T conversion wiring: the T input and the flip-flop's own Q and Q-complement outputs feed two AND gates, whose outputs S equals T times Q-complement and R equals T times Q drive the S and R inputs of the SR flip-flop box.">`
  // panel title
  s += `<text x="282" y="84" text-anchor="middle" font-size="10.5" fill="${muted}" ${halo}>conversion logic</text>`
  // ---- T input: enters gate 2 upper (y=208), branch rises to gate 1 lower (y=134)
  s += `<text x="10" y="212" font-size="12" fill="${ink}" ${halo}>T</text>`
  s += `<path d="M 24 208 H 244" fill="none" stroke="${accent}" stroke-width="1.8"></path>`
  s += `<path d="M 120 208 V 134 H 244" fill="none" stroke="${accent}" stroke-width="1.8"></path>`
  s += `<circle cx="120" cy="208" r="2.6" fill="${accent}"></circle>`
  s += arr(252, 208, accent)
  s += arr(252, 134, accent)
  // ---- gate 1: S = TQ'
  s += `<path d="M 252 106 H 284 A 20 20 0 0 1 284 146 H 252 Z" fill="${accent2}" fill-opacity="0.06" stroke="${accent2}" stroke-width="1.6"></path>`
  s += `<text x="278" y="98" text-anchor="middle" font-size="11.5" font-weight="bold" fill="${warn}" ${halo}>S = TQ′</text>`
  s += `<path d="M 304 126 H 374" fill="none" stroke="${warn}" stroke-width="1.8"></path>`
  s += arr(382, 126, warn)
  // ---- gate 2: R = TQ
  s += `<path d="M 252 196 H 284 A 20 20 0 0 1 284 236 H 252 Z" fill="${accent2}" fill-opacity="0.06" stroke="${accent2}" stroke-width="1.6"></path>`
  s += `<text x="278" y="188" text-anchor="middle" font-size="11.5" font-weight="bold" fill="${warn}" ${halo}>R = TQ</text>`
  s += `<path d="M 304 216 H 340 V 186 H 374" fill="none" stroke="${warn}" stroke-width="1.8"></path>`
  s += arr(382, 186, warn)
  // ---- the SR flip-flop box
  s += `<rect x="382" y="90" width="128" height="120" rx="8" fill="none" stroke="${ink}" stroke-width="1.8"></rect>`
  s += `<text x="446" y="108" text-anchor="middle" font-size="13" font-weight="bold" fill="${ink}" ${halo}>SR</text>`
  s += `<path d="M 330 156 H 380" fill="none" stroke="${muted}" stroke-width="1.4"></path>`
  s += `<path d="M 382 150 L 394 156 L 382 162 Z" fill="none" stroke="${ink}" stroke-width="1.4"></path>`
  s += `<text x="334" y="148" font-size="10.5" fill="${muted}" ${halo}>CP</text>`
  s += `<text x="350" y="119" font-size="10.5" fill="${ink}" ${halo}>S</text>`
  s += `<text x="352" y="179" font-size="10.5" fill="${ink}" ${halo}>R</text>`
  // ---- Q' output (top right), wraps the top rail back to gate 1 upper (y=118)
  s += `<path d="M 510 116 H 528" fill="none" stroke="${success}" stroke-width="1.8"></path>`
  s += arr(536, 116, success)
  s += `<text x="522" y="104" text-anchor="middle" font-size="12" font-weight="bold" fill="${success}" ${halo}>Q′</text>`
  s += `<circle cx="518" cy="116" r="2.6" fill="${success}"></circle>`
  s += `<path d="M 518 116 V 52 H 100 V 118 H 244" fill="none" stroke="${success}" stroke-width="1.6"></path>`
  s += arr(252, 118, success)
  // ---- Q output (bottom right), wraps the bottom rail to gate 2 lower (y=224)
  s += `<path d="M 510 194 H 528" fill="none" stroke="${accent2}" stroke-width="1.8"></path>`
  s += arr(536, 194, accent2)
  s += `<text x="522" y="182" text-anchor="middle" font-size="12" font-weight="bold" fill="${accent2}" ${halo}>Q</text>`
  s += `<circle cx="518" cy="194" r="2.6" fill="${accent2}"></circle>`
  s += `<path d="M 518 194 V 272 H 150 V 224 H 244" fill="none" stroke="${accent2}" stroke-width="1.6"></path>`
  s += arr(252, 224, accent2)
  s += `</svg>`
  return s
}

export function dld61RaceZoomSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const danger = '#dc2626'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const xs = [110, 178, 246, 314, 382, 450]
  const dm = [144, 212, 280, 348, 416]
  const dn = ['Δ1', 'Δ2', 'Δ3', 'Δ4', 'Δ5']
  let s = ''
  s += `<svg viewBox="0 0 580 246" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="The race-around zoom: CP rises and stays high while a level-triggered JK flip-flop with J = K = 1 races — Q complements once per propagation delay, reading 1, 0, 1, 0, 1 across deltas one to five, then holds once CP falls.">`
  s += `<text x="40" y="24" font-size="11" fill="${muted}" ${halo}>level-triggered JK · J = K = 1</text>`
  // the race window band: CP high from x=110 to x=470
  s += `<rect x="110" y="34" width="360" height="134" fill="${danger}" fill-opacity="0.04"></rect>`
  for (const x of xs) {
    s += `<line x1="${x}" y1="34" x2="${x}" y2="168" stroke="${muted}" stroke-width="1" stroke-dasharray="3 4"></line>`
  }
  // CP wave: low, high 110..470, low
  s += `<path d="M 40 64 H 110 V 40 H 470 V 64 H 540" fill="none" stroke="${muted}" stroke-width="1.6"></path>`
  s += `<text x="12" y="56" font-size="12" fill="${ink}" ${halo}>CP</text>`
  s += `<text x="478" y="58" font-size="10.5" fill="${muted}" ${halo}>CP falls</text>`
  // delta labels between the guides
  for (let i = 0; i < 5; i++) {
    s += `<text x="${dm[i]}" y="78" text-anchor="middle" font-size="10.5" fill="${muted}" ${halo}>${dn[i]}</text>`
  }
  // Q wave: 0 until 178, then 1,0,1,0,1 at each delta
  s += `<path d="M 40 150 H 178 V 126 H 246 V 150 H 314 V 126 H 382 V 150 H 450 V 126 H 540" fill="none" stroke="${accent}" stroke-width="1.8"></path>`
  s += `<text x="12" y="144" font-size="12" fill="${ink}" ${halo}>Q</text>`
  s += `<text x="74" y="166" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>0</text>`
  s += `<text x="212" y="118" text-anchor="middle" font-size="11" font-weight="bold" fill="${accent}" ${halo}>1</text>`
  s += `<text x="280" y="166" text-anchor="middle" font-size="11" font-weight="bold" fill="${accent}" ${halo}>0</text>`
  s += `<text x="348" y="118" text-anchor="middle" font-size="11" font-weight="bold" fill="${accent}" ${halo}>1</text>`
  s += `<text x="416" y="166" text-anchor="middle" font-size="11" font-weight="bold" fill="${accent}" ${halo}>0</text>`
  s += `<text x="495" y="118" text-anchor="middle" font-size="11" font-weight="bold" fill="${accent}" ${halo}>1</text>`
  s += `<text x="290" y="184" text-anchor="middle" font-size="10.5" fill="${danger}" ${halo}>the race window — Q complements once per propagation delay</text>`
  s += `<text x="290" y="212" text-anchor="middle" font-size="12" font-weight="bold" fill="${ink}" ${halo}>Q after Δ1…Δ5 = 1, 0, 1, 0, 1 — the pinned witness</text>`
  s += `<text x="290" y="230" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>the final value depends only on how long CP stayed high</text>`
  s += `</svg>`
  return s
}

export function dld61DirectInputsSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const warn = '#d97706'
  const danger = '#dc2626'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const combos = [
    ['0', '0', '0'],
    ['0', '0', '1'],
    ['0', '1', '0'],
    ['0', '1', '1'],
    ['1', '0', '0'],
    ['1', '0', '1'],
    ['1', '1', '0'],
    ['1', '1', '1'],
  ]
  let s = ''
  s += `<svg viewBox="0 0 580 326" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="Left: a master-slave JK flip-flop box with J, CP and K inputs, Q and Q-complement outputs, and dashed direct preset and clear rails entering from above and below. Right: the override census table — with clear = 0, all eight J, K, CP rows force Q to 0.">`
  // ---- left panel: the JK box with its direct pins
  s += `<rect x="52" y="92" width="180" height="160" rx="8" fill="none" stroke="${ink}" stroke-width="1.8"></rect>`
  s += `<text x="142" y="112" text-anchor="middle" font-size="13" font-weight="bold" fill="${ink}" ${halo}>JK</text>`
  s += `<text x="142" y="126" text-anchor="middle" font-size="9.5" fill="${muted}" ${halo}>master-slave</text>`
  // clocked inputs: J, CP (dynamic wedge), K
  s += `<text x="8" y="144" font-size="12" fill="${ink}" ${halo}>J</text>`
  s += `<path d="M 24 140 H 52" fill="none" stroke="${ink}" stroke-width="1.6"></path>`
  s += `<path d="M 52 136 L 62 140 L 52 144 Z" fill="${ink}"></path>`
  s += `<text x="8" y="175" font-size="12" fill="${ink}" ${halo}>CP</text>`
  s += `<path d="M 26 171 H 52" fill="none" stroke="${ink}" stroke-width="1.6"></path>`
  s += `<path d="M 52 165 L 64 171 L 52 177 Z" fill="none" stroke="${ink}" stroke-width="1.4"></path>`
  s += `<text x="8" y="206" font-size="12" fill="${ink}" ${halo}>K</text>`
  s += `<path d="M 24 202 H 52" fill="none" stroke="${ink}" stroke-width="1.6"></path>`
  s += `<path d="M 52 198 L 62 202 L 52 206 Z" fill="${ink}"></path>`
  // outputs
  s += `<path d="M 232 140 H 256" fill="none" stroke="${ink}" stroke-width="1.6"></path>`
  s += `<path d="M 256 136 L 264 140 L 256 144 Z" fill="${ink}"></path>`
  s += `<text x="268" y="144" font-size="12" fill="${ink}" ${halo}>Q</text>`
  s += `<path d="M 232 202 H 256" fill="none" stroke="${ink}" stroke-width="1.6"></path>`
  s += `<path d="M 256 198 L 264 202 L 256 206 Z" fill="${ink}"></path>`
  s += `<text x="268" y="206" font-size="12" fill="${ink}" ${halo}>Q′</text>`
  // direct pins, dashed: they act without the clock
  s += `<text x="105" y="46" text-anchor="middle" font-size="12" font-weight="bold" fill="${warn}" ${halo}>PRE′</text>`
  s += `<path d="M 105 52 V 92" fill="none" stroke="${warn}" stroke-width="1.6" stroke-dasharray="5 4"></path>`
  s += `<path d="M 100 92 L 105 102 L 110 92 Z" fill="${warn}"></path>`
  s += `<path d="M 105 292 V 252" fill="none" stroke="${warn}" stroke-width="1.6" stroke-dasharray="5 4"></path>`
  s += `<path d="M 100 252 L 105 242 L 110 252 Z" fill="${warn}"></path>`
  s += `<text x="105" y="304" text-anchor="middle" font-size="12" font-weight="bold" fill="${warn}" ${halo}>CLR′</text>`
  // ---- right panel: the override census
  s += `<text x="426" y="56" text-anchor="middle" font-size="12.5" font-weight="bold" fill="${ink}" ${halo}>clear = 0 — the override census</text>`
  s += `<text x="426" y="72" text-anchor="middle" font-size="10.5" fill="${muted}" ${halo}>all eight (J, K, CP) combinations</text>`
  s += `<text x="340" y="92" text-anchor="middle" font-size="11.5" font-weight="bold" fill="${ink}" ${halo}>J</text>`
  s += `<text x="386" y="92" text-anchor="middle" font-size="11.5" font-weight="bold" fill="${ink}" ${halo}>K</text>`
  s += `<text x="436" y="92" text-anchor="middle" font-size="11.5" font-weight="bold" fill="${ink}" ${halo}>CP</text>`
  s += `<text x="512" y="92" text-anchor="middle" font-size="11.5" font-weight="bold" fill="${ink}" ${halo}>Q</text>`
  s += `<line x1="300" y1="100" x2="548" y2="100" stroke="${muted}" stroke-width="1"></line>`
  for (let i = 0; i < 8; i++) {
    const y = 120 + 22 * i
    if (i % 2 === 1) {
      s += `<rect x="300" y="${y - 14}" width="248" height="20" fill="${ink}" fill-opacity="0.03"></rect>`
    }
    s += `<text x="340" y="${y}" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${combos[i][0]}</text>`
    s += `<text x="386" y="${y}" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${combos[i][1]}</text>`
    s += `<text x="436" y="${y}" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${combos[i][2]}</text>`
    s += `<rect x="488" y="${y - 14}" width="48" height="20" rx="4" fill="${danger}" fill-opacity="0.08" stroke="${danger}" stroke-width="1.2"></rect>`
    s += `<text x="512" y="${y}" text-anchor="middle" font-size="12.5" font-weight="bold" fill="${danger}" ${halo}>0</text>`
  }
  s += `<text x="426" y="298" text-anchor="middle" font-size="10.5" fill="${muted}" ${halo}>preset = 0 forces Q = 1 on the same 8 rows</text>`
  s += `</svg>`
  return s
}

export const blocks61c: Block[] = [
  // ---------------------------------------------------------------- section 5
  { kind: 'heading', text: 'Direct inputs: asynchronous preset and clear' },
  { kind: 'para', text: 'Everything the clocked inputs promise is conditional. $J$, $K$ and CP decide the next state — but only at an edge, and only inside the clocked discipline. That leaves the flip-flop helpless at the moment that matters most: power-up. When supply first reaches a register, every cell wakes in an arbitrary state, 0 or 1, decided by noise and stray physics. A machine started in an unknown state cannot be trusted to do anything at all. The clocked inputs cannot repair this in one stroke either. They act one edge at a time. Until the present state is known, not even the effect of the next edge can be predicted. What the register needs is a way to FORCE the state — immediately, with the clock neither asked nor needed. That is the job of the direct inputs: asynchronous preset and asynchronous clear. Two extra pins that reach inside the cell and clamp it. Think of them as the cell’s own big red switch.' },
  { kind: 'para', text: 'The word asynchronous is doing precise work here. The direct pins act whether CP is 0 or 1, mid-pulse or between pulses, before the first pulse has ever arrived. On typical packages both pins are active-low. Preset = 0 forces the cell to 1. Clear = 0 forces it to 0. Their idle value 1 quietly means "do nothing". The engine ran the honest audit for us. Holding clear = 0, it walked a JK flip-flop through all eight $(J, K, CP)$ combinations — both clock levels crossed with all four data pairs. Q read 0 every single time. Eight for eight. No exceptions. The clocked inputs were not merely outvoted. They were fully overridden, as if the cell had been lifted out of its circuit. The mirror census holds at the other pin. Preset = 0 forces Q = 1 on the same eight combinations.' },
  { kind: 'table', caption: 'The direct-input override census (engine-verified)', head: ['Direct input', 'J, K, CP', 'Q'], rows: [
    ['clear = 0', 'all 8 combinations', '0 — forced; the clock is fully overridden'],
    ['preset = 0', 'all 8 combinations', '1 — forced; the clock is fully overridden'],
    ['clear = preset = 0', 'any combination', 'invalid — set and clear fighting; never wire this'],
  ] },
  { kind: 'figure', caption: 'A master-slave JK with its direct pins. The preset rail enters from above, the clear rail from below — drawn dashed because they act with no clock pulse required. Right, the override census: with clear = 0, all eight (J, K, CP) rows force Q = 0. The preset mirror forces Q = 1 on the same eight.', svg: dld61DirectInputsSvg() },
  { kind: 'para', text: 'This override is the foundation of the master-reset ritual. A sequential machine is only as good as its promise that the register starts in a known state. The ritual delivers that promise in one move. After power-up, hold clear = 0 for as long as one pulse period. The clock may be running or stalled — it makes no difference. Then release. That is the whole ritual. Every flip-flop in the register now reads 0. The machine sits in its reset state — the all-zero code that our detectors and counters of 6.2 through 6.4 start from. Notice the quiet convention this buys. State 0 is almost always the reset state, because reset is free. One shared rail, held low once, zeroes the whole register. It is the storage-register idea of section 1.6, grown a forcing pin. And when 6.3 spends the rows of an unreachable state as synthesis don\'t-cares, the licence always carries the same small print — "provided a reset is guaranteed". This pin is the guarantee being named.' },
  { kind: 'para', text: 'Why must the direct clear reach BOTH stages of a master-slave pair? Follow the output. While CP is high, the slave drives Q and the master is free to change. A clear that clamped only the master would leave the slave broadcasting the stale bit until the next negative edge — up to one full pulse of wrong output after the "reset". A clear wired only to the slave fails in mirror image. The un-clamped master keeps the old bit and re-infects the slave at the very next negative edge. The "reset" would last half a pulse. The cure is structural. Inside the package, the direct rails clamp master and slave together. So the forced state is the state on the pins at every instant of the override. The same argument governs the preset rail and the internal stages of an edge-triggered cell. That is why datasheets draw preset and clear entering the box itself, not the clocked logic around it.' },
  { kind: 'terms', items: [
    { term: 'Direct inputs', def: 'the asynchronous preset and clear pins of a flip-flop: extra inputs that force the cell to 1 or 0 immediately, without a clock pulse and in override of every clocked input.' },
    { term: 'Override', def: 'the direct pins\' authority over the cell: with clear = 0, Q = 0 on all eight (J, K, CP) combinations — the clock and the data inputs are not consulted at all.' },
    { term: 'Master reset', def: 'the power-up ritual: assert clear (or preset) until every flip-flop sits at the chosen start state, then release into clocked operation from a known state.' },
  ] },
  { kind: 'callout', tone: 'warn', title: 'Never assert both direct inputs', text: 'Preset and clear at 0 together is the forbidden pair reborn at pin level. One rail commands a set. The other commands a reset. The internal latch does what the basic SR latch of section 2 always did under S = R = 1 — it lands on an invalid output pair. And releasing the two lows together is a race whose winner is gate physics, not your design. Each rail alone is a guaranteed override. The two together are guaranteed nothing. Wire the controller so the two lows can never coincide. And prefer a reset strategy that uses exactly one of them.' },
  // ---------------------------------------------------------------- section 6
  { kind: 'heading', text: 'The conversion craft: one flip-flop dressed as another' },
  { kind: 'para', text: 'Now the exam repeat — and, quietly, the deepest idea of the lesson. You designed around T flip-flops and opened the parts cabinet to find a shelf of D flip-flops. Or the question says "realise a JK using an SR flip-flop" and offers four wirings. The saving observation is that the family is ONE family. Every member\'s next state is a function of its inputs and the present Q. So any member can impersonate any other — provided a little conversion logic computes, from the required inputs and Q, the excitation the given cell actually wants to see. Building that logic is flip-flop conversion. Tiny logic, big costume. The ritual is short enough to memorise and general enough to scale. Run it on one cell here. In 6.3 and 6.4, the same loop — required behaviour, excitation, maps, wiring — grows up into the excitation-table method for whole registers.' },
  { kind: 'algorithm', title: 'The conversion ritual — from the given cell to the required cell', lines: [
    { code: 'write the required cell\'s truth table: (inputs, Q) → Q(t+1)', note: 'the law you must deliver — for a T, the four rows of Q(t+1) = T ⊕ Q' },
    { code: 'append the given cell\'s excitation column, row by row', note: 'read the given cell\'s characteristic table backwards: what inputs force each Q → Q(t+1)?' },
    { code: 'map each given input against (required inputs, Q) and read the minimal cover', note: 'chapter 3\'s maps; X-cells are free, as always' },
    { code: 'wire the functions; clock both cells from the same rail', note: 'one clock — the conversion must not add timing of its own' },
  ], note: 'Four steps, one page, every route in the census.' },
  { kind: 'callout', tone: 'definition', title: 'Excitation table — the reverse gear', text: 'A characteristic table reads forward: given the inputs and Q, what is Q(t+1)? An **excitation table** reads BACKWARD: given the transition Q → Q(t+1) you want, what must the inputs be? The SR pair asks 0, X for 0 → 0 (a hold needs no reset), 1, 0 for 0 → 1, 0, 1 for 1 → 0, and X, 0 for 1 → 1. The JK is looser still — every row can be bought with one input free: set is 1, X; clear is X, 1; hold is 0, X from 0 or X, 0 from 1; and the toggle rows can also ride J = K = 1. D answers in one line, D = Q(t+1), whatever the transition. T answers a single question — T = 1 exactly when the bit must change. That X-wealth ranking (JK richest, D and T poorest) will price every route below. In five-year-old words: the characteristic table answers "what will happen?", the excitation table answers "what must I press to make it happen?" — the same list, walked from the other end.' },
  { kind: 'table', caption: 'The excitation tables of the four clocked cells', head: ['Transition', 'SR needs', 'JK needs', 'D needs', 'T needs'], rows: [
    ['$0 \\to 0$', '0, X', '0, X', '0', '0'],
    ['$0 \\to 1$', '1, 0', '1, X', '1', '1'],
    ['$1 \\to 0$', '0, 1', 'X, 1', '0', '1'],
    ['$1 \\to 1$', 'X, 0', 'X, 0', '1', '0'],
  ] },
  { kind: 'para', text: 'Watch the ritual run once, end to end, on the route the exam loves best. Watch it also show the craft\'s two recurring moves in their natural habitat.' },
  { kind: 'example', title: 'Illustration 2. Dress an SR flip-flop as a T — the full ritual, table to wiring', steps: [
    'Take the required law: a T flip-flop toggles, $Q(t+1) = T \\oplus Q$, so the required truth table has four rows — $(T, Q) = (0, 0) \\to 0$, $(0, 1) \\to 1$, $(1, 0) \\to 1$, $(1, 1) \\to 0$.',
    'So, append the given cell\'s excitation column: $0 \\to 0$ needs $S = 0$ with R free; $1 \\to 1$ needs $R = 0$ with S free; $0 \\to 1$ needs $S = 1, R = 0$; $1 \\to 0$ needs $S = 0, R = 1$.',
    'Now, read the S column against $(T, Q)$: its forced 1 sits at $(1, 0)$ alone, and its one don\'t-care at $(0, 1)$ cannot buy anything cheaper — so $S = TQ\'$. The R column\'s forced 1 sits at $(1, 1)$ alone: $R = TQ$.',
    'Check the wiring on every row: with $T = 0$ both gates deliver 0 — a hold, whatever Q is; with $T = 1$ exactly one gate fires — $S = TQ\'$ when Q = 0 (a set), $R = TQ$ when Q = 1 (a reset) — a toggle, and only a toggle. The illegal pair is structurally dead: $S \\cdot R = TQ\' \\cdot TQ = 0$ on every row, X-cells included.',
    'Hence two AND gates turn the SR into a T — and the engine confirms the toggle law on all 4 of 4 rows.',
  ], answer: 'The conversion wiring is $S = TQ\'$ and $R = TQ$: two AND gates reading T and the cell\'s own outputs, delivering $Q(t+1) = T \\oplus Q$ on 4/4 rows.' },
  { kind: 'figure', caption: 'The SR → T conversion wiring. The T rail feeds both AND gates. The box\'s own $Q$ and $Q\'$ outputs feed back — $Q\'$ into the set gate, $Q$ into the reset gate — and the gate outputs land on $S$ and $R$. With $T = 0$ both gates are quiet (hold). With $T = 1$ exactly one fires: set when $Q = 0$, reset when $Q = 1$.', svg: dld61SrToTSvg() },
  { kind: 'para', text: 'That is one route. The engine has walked all eight, and the full census deserves to be seen in one glance before we derive it.' },
  { kind: 'table', caption: 'The full conversion census — all eight routes engine-verified', head: ['Route', 'Conversion wiring', 'Engine verdict'], rows: [
    ['SR → D', '$S = D$, $R = D\'$', 'D law, 4/4 rows'],
    ['SR → T', '$S = TQ\'$, $R = TQ$', 'T law, 4/4 rows'],
    ['SR → JK', '$S = JQ\'$, $R = KQ$', 'JK law, 8/8 rows'],
    ['JK → D', '$J = D$, $K = D\'$', 'D law, 4/4 rows'],
    ['JK → T', '$J = K = T$', 'T law, 4/4 rows'],
    ['D → T', '$D = T \\oplus Q$', 'T law, 4/4 rows'],
    ['D → JK', '$D = JQ\' + K\'Q$', 'JK law, 8/8 rows'],
    ['T → JK', '$T = JQ\' + KQ$', 'JK law, 8/8 rows'],
  ] },
  { kind: 'para', text: 'THE SR AS BASE — three routes. For SR → D the required law is $Q(t+1) = D$. The excitation column asks the SR for a set-or-hold whenever D = 1, and a reset-or-hold whenever D = 0. The maps collapse to $S = D$, $R = D\'$ — one inverter and a wire. Pause on what that wiring is. The D flip-flop of section 3 is exactly this conversion soldered permanent — the inverter pre-wired between the pins of an SR skeleton. For SR → T we have just walked the whole ritual in Illustration 2: $S = TQ\'$, $R = TQ$, two AND gates. For SR → JK the required table is the full eight-row JK law, and the maps read $S = JQ\'$, $R = KQ$. The set gate may fire only when the cell sits at 0 and J asks for 1. The reset gate may fire only when the cell sits at 1 and K asks for 0. The illegal pair dies structurally: $S \\cdot R = JQ\' \\cdot KQ = 0$. That is precisely the JK-refinement law of section 3. The refinement and this conversion route are one and the same wiring.' },
  { kind: 'para', text: 'THE JK AS BASE — two routes, and the cheapest conversions in the census. JK → D reads $J = D$, $K = D\'$. With D = 1, the pair 1, 0 forces the next state to 1 from either present state. With D = 0, the pair 0, 1 forces 0. One inverter — a mirror of the SR route. JK → T is the census bargain. The excitation for a toggle is simply $J = K = 1$, and for a hold $J = K = 0$. So the entire conversion is one wire: tie both pins to T and spend no gate at all. The X-wealth of the JK excitation table is paying that bill. And the reason deserves saying aloud. A base whose transitions can be bought with one input free is a base that converts cheaply. Every other route in the census pays at least one gate for the same costume.' },
  { kind: 'para', text: 'THE D AS BASE — the most obedient cell to feed, and the most expensive to costume. The D law is $Q(t+1) = D$. The cell merely loads. So the conversion\'s whole job is to COMPUTE the required next state and hand it to the D pin. For D → T the required next state is the toggle law itself, so $D = T \\oplus Q$ — one XOR gate, the "feed the XOR" route. With T = 0 it hands the cell $D = Q$, the perfect hold. With T = 1 it hands over $D = Q\'$, the perfect complement. For D → JK the required next state is the entire JK characteristic equation, $D = JQ\' + K\'Q$ — two inverters feeding an AND-OR network, the priciest wiring in the census. The pattern is the lesson. Cheap to feed, dear to dress. Converting INTO D is cheap, because D forgives — it never consults Q. Converting OUT of D costs gates, because the conversion must do the consulting on D\'s behalf.' },
  { kind: 'para', text: 'THE T AS BASE — one route, and it states the toggle\'s exact price. To dress a T as a JK, the T input must fire precisely when the JK would change the bit. A change is demanded when $J = 1$ with the cell at 0 (the set rows), and when $K = 1$ with the cell at 1 (the clear rows). So $T = JQ\' + KQ$. Check it around the corners. $J = 1, Q = 0$ gives T = 1, and the T cell toggles up to 1. $K = 1, Q = 1$ gives T = 1, and it toggles down to 0. $J = K = 1$ gives $T = Q\' + Q = 1$ — the JK\'s famous toggle, delivered honestly. $J = K = 0$ gives T = 0 — the hold. The engine confirms the JK law on 8/8 rows, at the price of two ANDs and an OR.' },
  { kind: 'para', text: 'Read the census as a whole and two ideas recur. The first is GATE BY Q: $S = JQ\'$, $R = KQ$, $T = JQ\' + KQ$, $D = JQ\' + K\'Q$. Four different routes, one move: consult the present state to decide which action the required inputs imply. This is feedback in miniature — the cell\'s own output reaching around into its own input logic. It is the seed of everything the rest of the chapter builds. 6.2 will trace exactly such wires backwards, to reconstruct a state table. 6.4 will design them forwards. The second idea is FEED THE XOR. Wherever the required behaviour is "complement the bit", the XOR appears. $D = T \\oplus Q$ is the conversion. The T law $Q(t+1) = T \\oplus Q$ is the same sentence spoken as a characteristic equation. Toggle means XOR. The family has been telling us so since section 3.' },
  { kind: 'callout', tone: 'insight', title: 'One family, eight doors', text: 'The eight routes are not eight tricks. They are one ritual run eight times — and the engine has walked them all, 8/8 routes green. Read as a whole, the census is an engineering menu. Convert out of the JK when you can, because its X-cells make the wiring vanish. Convert into the D when you can, because it merely loads. Expect the SR and the T to charge for what the JK gives free. When 6.4 later prices a whole counter in JK versus D, it finds the JK\'s don\'t-cares worth a three-literal win. That verdict is this census, scaled up from one bit to a register.' },
  { kind: 'formula', name: 'SR → T conversion', latex: "S = TQ',\\; R = TQ", note: 'two AND gates on an SR box deliver the toggle law on 4/4 rows' },
  { kind: 'formula', name: 'D → T conversion', latex: 'D = T \\oplus Q', note: 'one XOR gate: hold when T = 0, complement when T = 1' },
  // ---------------------------------------------------------------- section 7
  { kind: 'heading', text: 'The close: flip-flops are the atoms of state' },
  { kind: 'para', text: 'Look at what the lesson assembled, in order. Two cross-coupled gates held a bit by pure feedback. A clocked discipline made changing that bit a discrete, deliberate event. A family census — SR, D, JK, T — filled in one law apiece. The race-around was exposed and cured three ways, the master-slave timeline and the edge trigger among them. And the direct inputs reached past all of it at pin level. The product is small enough to hold in one hand and central enough to carry the chapter: one bit, reliably stored, reliably changed, reliably forced. The atom of state. One bit. Held safe, changed on purpose, forced when needed. Every machine from here on is these atoms in combination. The state of a sequential circuit IS the contents of its flip-flops — and nothing else.' },
  { kind: 'para', text: 'The road forward is short and steep. But you now hold the hardest part: the atom itself. Lesson 6.2 takes circuits built from flip-flops and reads them backwards to their state tables — the analysis craft, and our first real machines. 6.3 asks when two machines are the same machine, then re-codes them. 6.4 runs the design pipeline forwards onto counters. Chapter 7 assembles the atoms into banks. Registers are flip-flops on a shared clock rail. Counters are registers wired to walk their own codes. The memory unit grants chapter 5\'s "logic as memory" the one thing a read-only fabric never had — a write line. Beyond that, Computer Organization and Architecture builds the register-transfer machine on exactly these cells. Every one of those subjects opens by asking what the flip-flops hold. The exam asks first — which is the lens below.' },
  { kind: 'callout', tone: 'exam', title: 'The GATE lens', text: 'Flip-flop questions are among the fastest marks in the exam\'s Digital Logic section. Know cold: the characteristic equations ($Q(t+1) = S + R\'Q$ with $SR = 0$; $= D$; $= JQ\' + K\'Q$; $= T \\oplus Q$); the conversion census — one-question material, and the eight-route table above is the whole of it; the race-around (level JK, J = K = 1, CP held high: Q complements every propagation delta, witness 1, 0, 1, 0, 1) with the master-slave timeline 000 → 110 → 110 → 011 → 011; and the direct-input override — clear = 0 forces Q = 0 on all eight (J, K, CP) combinations. Excitation tables, with their X-cells, are the working tool behind both conversions and 6.4\'s counter design. One mark now, a method later.' },
  // ------------------------------------------------------------------- quiz
  { kind: 'heading', text: 'Check yourself' },
  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'A master-slave JK flip-flop is running when the direct clear is asserted: clear = 0. Look across all eight (J, K, CP) combinations. How many leave Q = 1?', options: [
      'All 8 — the clocked inputs still control the cell',
      'Exactly 4 — the rows where J dominates K',
      'None — clear = 0 forces Q = 0 on all eight; the clock and the data pins are fully overridden',
      'Only the row (J, K, CP) = (1, 1, 1), where the toggle would otherwise win',
      'It depends on the present state Q — the clear only works when Q = 1',
    ], answer: 2, explain: 'The engine census is unambiguous. With clear = 0 the cell read Q = 0 on all eight (J, K, CP) rows — both clock levels crossed with all four data pairs. So the answer is "none", option 2. Option 0 inverts the census: the clocked inputs are not weakened during an override. They are bypassed entirely. Option 1 imagines a vote among the data pins. An override holds no elections. Option 3 names the row a designer might fear most — the toggle. But even J = K = 1 with CP high is overridden, exactly as the census shows. Option 4 describes the clocked law\'s habit of depending on the present state. A direct clear FORCES the state, whatever it was. That is the whole point of the pin.' },
    { q: 'An SR flip-flop must be dressed as a T flip-flop. Which conversion wiring delivers the toggle law $Q(t+1) = T \\oplus Q$ on all four (T, Q) rows?', options: [
      '$S = TQ\'$ and $R = TQ$',
      '$S = TQ$ and $R = TQ\'$',
      '$S = T$ and $R = T\'$',
      '$S = Q\'$ and $R = Q$',
      '$S = T \\oplus Q$ and $R = T \\oplus Q\'$',
    ], answer: 0, explain: 'Run the ritual. The row $(T, Q) = (1, 0)$ needs a set, so S must be 1 exactly there — $S = TQ\'$. The row $(1, 1)$ needs a reset, so $R = TQ$. The hold rows keep both gates quiet. The engine confirms the toggle law on 4/4 rows — option 0. Option 1 swaps the gates: from $(1, 0)$ it drives $R = 1$. The cell stays at 0, and the toggle is killed. Option 2 ignores Q: with T = 1 it sets from either state — a data load of the constant 1, not a complement. And with T = 0 it clears, failing both hold rows. Option 3 ignores T entirely and toggles unconditionally every clock. Option 4 borrows the XOR of the D → T route and lands on the illegal pair $S = R = 1$ on the row $(1, 0)$. An SR cannot be fed both rails at once.' },
    { q: 'A level-triggered JK flip-flop holds J = K = 1 and starts from Q = 0. CP rises and stays high. What does Q read after 1, 2, 3, 4, 5 propagation deltas?', options: [
      '1, 1, 1, 1, 1 — it sets once and stays',
      '0, 0, 0, 0, 0 — nothing may change while CP is high',
      '1, 0, 1, 0, 1, and then it stops — five toggles exhaust the cell',
      '1, 0, 1, 0, 1 — and the final value depends only on how long CP stayed high',
      '0, 1, 0, 1, 0 — the first toggle waits for the second delta',
    ], answer: 3, explain: 'While CP is high the cell is transparent, and the JK law collapses to $Q(t+1) = Q\'$. Every propagation delta complements Q once. That gives 1, 0, 1, 0, 1 across deltas one to five — the pinned witness. So option 3 is right, and its moral is the race-around condition: the final value is a function of pulse width, not of inputs. Option 0 forgets the feedback: with J = K = 1 the cell keeps complementing and never settles. Option 1 inverts the level discipline. Holding is what happens when CP is LOW. High is precisely when the race runs. Option 2 invents an exhaustion — a sixth delta would deliver 0; only CP falling stops the race. Option 4 misplaces the first toggle: the first complement lands one delta after the edge, not two. Starting from 0, the first reading must be 1.' },
    { q: 'A master-slave JK pair idles at (CP, master Y, slave Q) = 000 with J = K = 1 held. CP now runs one full pulse — up, then down. Which timeline is the pinned witness?', options: [
      '000 → 011 → 011 → 110 → 110 — the slave moves first',
      '000 → 110 → 110 → 011 → 011 — the master samples at the positive edge, the slave copies at the negative edge',
      '000 → 111 → 111 → 111 — master and slave move together at the positive edge',
      '000 → 100 → 100 → 001 → 001 — the master holds its 0; only the slave ever toggles',
      '000 → 000 → 000 → 000 — nothing moves until CP returns low, and then both move',
    ], answer: 1, explain: 'At the positive edge, the master — the only stage enabled while CP is high — samples J = K = 1 and toggles Y to 1. The state reads 110 with the slave still at 0. At the negative edge, the slave copies Y into Q while the now-disabled master holds. That gives 011 and then 011 again — the pinned timeline, option 1, one output transition per pulse. Option 0 cannot happen: the slave is disabled while CP is high, so nothing it does can precede the master\'s sample. Option 2 breaks the construction itself — simultaneous movement is the level-triggered behaviour the pair exists to prevent. Option 3 gets the stages\' roles right but denies the master its toggle. With J = K = 1 the enabled master does change — 110, not 100 — and once disabled it holds its sample rather than returning to 0. Option 4 mistakes "the slave waits for CP low" for "everything waits". The master is exactly the stage that does not wait.' },
    { q: 'Which characteristic equation holds on all eight (J, K, Q) rows — the family law with no illegal row anywhere?', options: [
      '$Q(t+1) = S + R\'Q$ with $SR = 0$',
      '$Q(t+1) = JQ + K\'Q$',
      '$Q(t+1) = T \\oplus Q$',
      '$Q(t+1) = JQ\' + KQ$',
      '$Q(t+1) = JQ\' + K\'Q$',
    ], answer: 4, explain: 'The JK law is $Q(t+1) = JQ\' + K\'Q$, engine-verified on 8/8 rows with no constraint and no illegal pair — option 4. Option 0 is the RS law, another family\'s equation. It drags the constraint $SR = 0$ behind it — exactly the illegal pair the JK was built to remove. Option 1 mis-gates the feedback: at $J = K = 1$ it evaluates to $Q$, a hold — a device that never toggles. Option 2 is the T law, true of the one-input cell, not of the JK\'s eight rows. Option 3 is the T → JK conversion wiring, $T = JQ\' + KQ$ — the function you would feed a T cell to impersonate a JK, not the JK\'s own law. As a characteristic equation it would force the cell to 1 whenever $J = K = 1$.' },
  ] },
  // -------------------------------------------------------------- exercises
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'A master-slave JK flip-flop with direct preset and clear pins powers up in an unknown state. The designer asserts clear = 0. Then (J, K, CP) walks through all eight combinations. Then the clear is released, and one clock pulse arrives with J = K = 0. (a) What does Q read during the override, on each of the eight rows? (b) What is Q after the release pulse? (c) Why must the package\'s clear rail reach the slave, not just the master?', solution: [
        'Take the override law first. With clear = 0, the direct rail wins before the clocked inputs are even consulted. The pinned census forced Q = 0 on all eight (J, K, CP) combinations — both clock levels crossed with all four data pairs.',
        'So, during the override the answer is the same eight times over: Q = 0. Whether CP sits at 0 or at 1, whatever J and K hold — the clock and the data pins are fully overridden, not merely outvoted.',
        'Now, the release: clear returns to 1, and the cell re-enters clocked operation from the known state Q = 0. The pulse arrives with J = K = 0. The JK law gives $Q(t+1) = JQ\' + K\'Q = 0 + 1 \\cdot Q = Q$. Q is 0 here, so it is a hold — Q stays 0. That is precisely what the master-reset ritual banks on.',
        'Check the master-slave half. During the override, the slave is the stage driving Q. A clear wired only to the master would leave the slave broadcasting the stale bit until the next negative edge — up to one full pulse of wrong output after the "reset". And an un-cleared master would re-infect the slave at the next edge just as fast.',
        'Hence (a) Q = 0 on all eight rows, (b) Q = 0 still — the hold preserves the reset state — and (c) both stages must be clamped together, or the forced state is not the state on the pins.',
      ], answer: '(a) Q = 0 on all 8 combinations; (b) Q = 0 — a hold from the reset state; (c) the slave drives Q and the master re-arms it, so a one-stage clear leaks a stale bit for up to a full pulse.', figures: [
        { caption: 'The direct-input panel: the dashed preset and clear rails act with no clock required, and the override census shows clear = 0 forcing Q = 0 on all eight (J, K, CP) rows.', svg: dld61DirectInputsSvg() },
      ] },
      { q: 'A level-triggered JK flip-flop holds J = K = 1 and starts from Q = 0. CP rises and stays high. (a) List Q after each of the first five propagation deltas. (b) What would Q have been had CP fallen after exactly four deltas? (c) What does the comparison prove about level triggering, and what are the three cures?', solution: [
        'Take the mechanism: while CP is high the cell is transparent to J = K = 1, and the JK law collapses to $Q(t+1) = JQ\' + K\'Q = Q\'$ — every propagation delta complements Q once.',
        'So, count the deltas from Q = 0: delta 1 gives Q = 1, delta 2 gives 0, delta 3 gives 1, delta 4 gives 0, delta 5 gives 1 — the pinned witness 1, 0, 1, 0, 1.',
        'Now, cut the pulse early: had CP fallen after exactly four deltas, the toggling would stop at Q = 0 — same circuit, same inputs, a different final state.',
        'Check the moral: the final value is not a function of the inputs at all; it is a function of HOW LONG CP stayed high — pulse width and gate delays decide the outcome. That is the race-around condition.',
        'Hence (a) 1, 0, 1, 0, 1; (b) 0; and (c) level triggering cannot host a toggling cell until it is cured — by pulse-width discipline, by the master-slave construction, or by edge-triggering.',
      ], answer: '(a) 1, 0, 1, 0, 1; (b) 0; (c) the final value depends only on how long CP stayed high — cured by pulse-width discipline, master-slave, or edge-triggering.', figures: [
        { caption: 'The race-around witness: CP high across five propagation deltas, Q complementing once per delta — 1, 0, 1, 0, 1 — then holding once CP falls.', svg: dld61RaceZoomSvg() },
      ] },
    ] },
    { level: 'L2', questions: [
      { q: 'Dress an SR flip-flop as a D flip-flop using the four-step ritual — table, excitation column, maps, wiring. Check the row (D, Q) = (1, 0) explicitly, then name the familiar device the finished wiring turns out to be.', solution: [
        'Take the required law: the D cell must deliver $Q(t+1) = D$ — next state 1 on the rows $(D, Q) = (1, 0)$ and $(1, 1)$, next state 0 on $(0, 0)$ and $(0, 1)$.',
        'So, read the SR excitation column row by row: $0 \\to 0$ needs $S = 0$ with R free; $1 \\to 1$ needs $R = 0$ with S free; $0 \\to 1$ needs $S = 1, R = 0$; $1 \\to 0$ needs $S = 0, R = 1$.',
        'Now, the maps. The S column is 1 at $(1, 0)$ and free at $(1, 1)$ — the whole D = 1 column of the two-variable map. The cheapest cover reads $S = D$. The R column is 1 at $(0, 1)$ and free at $(0, 0)$ — the D = 0 column. It reads $R = D\'$.',
        'Check the row $(D, Q) = (1, 0)$. The wiring drives $S = 1, R = 0$ — a clean set. So Q goes to 1 = D, as the law demands. The engine confirms the D law on 4/4 rows.',
        'Hence $S = D$, $R = D\'$ — one inverter and a wire — and the finished wiring IS the D flip-flop of section 3: that cell is this conversion, frozen into silicon with the inverter pre-wired between the pins.',
      ], answer: '$S = D$, $R = D\'$ — the SR box with one inverter pre-wired, which is exactly what a D flip-flop is.' },
      { q: 'The toggle routes, both directions. (a) Dress a JK flip-flop as a T. (b) Dress a T flip-flop as a JK. Derive both wirings with the ritual, price each, and explain the asymmetry in the bills.', solution: [
        'Take (a) first: the T law $Q(t+1) = T \\oplus Q$ demands a hold on the T = 0 rows ($0 \\to 0$ and $1 \\to 1$) and a change on the T = 1 rows ($0 \\to 1$ and $1 \\to 0$).',
        'So, consult the JK excitation table: a hold is bought with $J = K = 0$ and a change with $J = K = 1$ — the toggle row the JK owns by right — and the maps collapse to a single wire, $J = K = T$. Cost: zero gates; engine verdict, the T law on 4/4 rows.',
        'Now, (b). The JK\'s eight rows demand a change exactly when $J = 1$ with the cell at 0 (the set rows), or $K = 1$ with the cell at 1 (the clear rows). The T input is 1 precisely on the change rows, so it reads $T = JQ\' + KQ$.',
        'Check the corners of (b): $J = K = 1$ gives $T = Q\' + Q = 1$, the toggle; $J = K = 0$ gives T = 0, the hold; $J = 1, Q = 0$ sets; $K = 1, Q = 1$ clears — the JK law on 8/8 rows, engine-verified, at the price of two ANDs and an OR.',
        'Hence (a) is one wire and (b) is a gate network, and the asymmetry is the excitation wealth of the bases: the JK\'s X-cells make it cheap to costume into others, while the T\'s forced table — a 1 on every change row, no freedom anywhere — makes it expensive to costume into the JK\'s full eight-row law.',
      ], answer: '(a) $J = K = T$ — one wire, no gates; (b) $T = JQ\' + KQ$ — two ANDs and an OR; the JK\'s X-cells pay the first bill, the T\'s forced table sets the second.' },
    ] },
    { level: 'L3', questions: [
      { q: 'The D flip-flop as base. (a) Dress a D as a T. (b) Dress a D as a JK. Derive both wirings, check each on its toggle corner, and account for the difference in price.', solution: [
        'Take the D law seriously: the cell merely loads, $Q(t+1) = D$, so the conversion\'s entire job is to compute the required next state and hand it to the D pin.',
        'So, for (a) the required next state is the T law\'s $Q(t+1) = T \\oplus Q$. Handing it over gives $D = T \\oplus Q$ directly — one XOR gate. Check the toggle corner. $T = 1, Q = 1$ gives $D = 0$: the cell clears — a complement. And $T = 0$ gives $D = Q$, the perfect hold.',
        'Now, (b): the required next state is the JK characteristic equation itself, so $D = JQ\' + K\'Q$ — two inverters ($Q\'$ and $K\'$) feeding an AND-OR network, the priciest wiring in the census.',
        'Check the toggle corner of (b): $J = K = 1$ gives $D = 1 \\cdot Q\' + 0 \\cdot Q = Q\'$ — the cell loads the complement and the bit toggles; the engine confirms the JK law on 8/8 rows (and 4/4 for part (a)).',
        'Hence (a) costs one XOR and (b) costs an AND-OR network plus two inverters: D never consults Q, so any required behaviour that reads Q — toggle, JK gating — must be built for it gate by gate. That is the "feed the XOR" and "gate by Q" ideas with their price tags attached.',
      ], answer: '(a) $D = T \\oplus Q$ — one XOR gate; (b) $D = JQ\' + K\'Q$ — an AND-OR network with two inverters; D forgives nothing that reads Q.' },
      { q: 'The wiring panel below claims the SR → T conversion is $S = TQ\'$ and $R = TQ$. (a) Verify all four (T, Q) rows against the toggle law. (b) Show the illegal pair S = R = 1 is structurally impossible in this wiring. (c) Count the conversion cost, assuming the package exposes Q and its complement as native outputs.', solution: [
        'Take the wiring from the panel. The T rail feeds both AND gates. The set gate also reads the cell\'s complement output; the reset gate reads the cell\'s Q. So $S = TQ\'$ and $R = TQ$ reach the box.',
        'So, walk the T = 0 rows. $(0, 0)$ gives $S = 0, R = 0$ — a hold, next state 0 as the law demands. $(0, 1)$ gives the same quiet pair — a hold, next state 1. Both rows agree with $Q(t+1) = T \\oplus Q$.',
        'Now, the T = 1 rows. $(1, 0)$ gives $S = 1, R = 0$ — a set, next state 1 as required. $(1, 1)$ gives $S = 0, R = 1$ — a reset, next state 0 as required. The toggle law holds on 4/4 rows — the engine\'s verdict exactly.',
        'Check the illegal pair: $S \\cdot R = (TQ\') \\cdot (TQ) = T^2(Q\'Q) = 0$ on every row. The forbidden combination cannot be wired into existence. No X-cells are even needed to dodge it.',
        'Hence (a) verified on all four rows, (b) $S \\cdot R = 0$ identically — the gating by Q kills the illegal pair by construction — and (c) two 2-input AND gates and nothing else: the native complement output makes the inverter free.',
      ], answer: 'All four rows deliver $Q(t+1) = T \\oplus Q$; $S \\cdot R = 0$ identically; the cost is two AND gates and zero inverters.', figures: [
        { caption: 'The SR → T wiring under audit: T feeds both AND gates, the box\'s $Q$ and $Q\'$ outputs feed back, and the gate outputs land on S and R — two AND gates, zero inverters.', svg: dld61SrToTSvg() },
      ] },
    ] },
  ] },
]

// ---------------------------------------------------------------------------
// Lesson 6.1 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson61: Lesson = {
  id: 'dld-flip-flops-triggering',
  number: '6.1',
  title: 'Flip-Flops and Their Triggering',
  concepts: ['the memoryless ceiling: why combinational machines cannot remember', 'the sequential block diagram: combinational circuit plus memory elements plus the feedback path', 'the SR latch from cross-coupled NOR and NAND gates and its forbidden pair', 'the clocked family census: RS, D, JK and T characteristic tables and equations', 'the race-around condition and its three cures: pulse-width discipline, master-slave, edge triggering', 'direct asynchronous preset and clear: the master-reset ritual', 'the 8-route flip-flop conversion census: gate by Q or feed the XOR'],
  objectives: ['state the sequential block diagram, and define state, synchronous and asynchronous', 'derive the SR latch census on all 4 input pairs, and explain the forbidden pair and the release race', 'derive all four characteristic equations from their tables (RS S+R′Q with SR=0, JK JQ′+K′Q on 8 rows, D, T XOR)', 'explain the race-around condition, and how master-slave and edge-triggered constructions each kill it', 'use direct inputs to force an initial state on all 8 (J,K,CP) combinations', 'derive all 8 conversion wirings between the SR, JK, D and T families'],
  prerequisites: ['dld-gate-census-ic-families', 'dld-nand-nor-implementation', 'dld-rom-pla-logic-as-memory'],
  sources: ['cs-dld-mano-ch6', 'cs-dld-nptel-seq'],
  blocks: [...blocks61a, ...blocks61b, ...blocks61c],
}

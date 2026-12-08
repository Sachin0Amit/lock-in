import type { Block } from '../../../src/data/library/types'

function dld102CensusTableSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const warn = '#d97706'
  const danger = '#dc2626'
  const fam = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const label = (t: string, x: number, y: number, size: number, fill: string, anchor: string, extra = ''): string =>
    `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${extra === '' ? '' : ' ' + extra}>${t}</text>`
  const rows = [
    {
      n: '1', col: accent, name: ['the map', 'method'], home: ['ch.3', '3.1–3.2'],
      flag: ['Σm(0, 2, 5, 7, 8, 10, 13, 15)', '→ B′D′ + BD', '→ F = B ⊙ D'],
      trap: ['trusting the Σ-list —', 'plot before you read'],
      drill: ['plot, group, read', '— five maps a day'],
    },
    {
      n: '2', col: success, name: ['counter', 'design'], home: ['ch.6', '6.4'],
      flag: ['mod-6 binary: spare pair', 'heals 110 → 111 → 000'],
      trap: ['ignoring the unused', 'states — they are yours'],
      drill: ['census every state,', 'decode the boundary'],
    },
    {
      n: '3', col: accent2, name: ['timing', 'analysis'], home: ['ch.7', '7.2'],
      flag: ['1.2 + 2.4 + 2.4 + 0.8 = 6.8 ns', 'T ≥ 6.8 ns → f ≤ ≈147 MHz'],
      trap: ['the forgotten term —', 'setup is on the path'],
      drill: ['sum the chain,', 'then ask what', 'you left out'],
    },
    {
      n: '4', col: warn, name: ['number', 'systems'], home: ['ch.1', '1.3'],
      flag: ['7 − 3: 0111 + 1101 = (1)0100', 'discard the 16 → 0100 = 4'],
      trap: ['the missing +1;', 'the kept carry'],
      drill: ['invert, add one,', 'add, drop the 16'],
    },
    {
      n: '5', col: danger, name: ['the modern', 'arm'], home: ['ch.9', '9.1–9.3'],
      flag: ['the accumulator in RTL —', '8 LUTs at depth 4'],
      trap: ['the station whose', 'verifier you cannot name'],
      drill: ['read the report', 'like a sentence'],
    },
  ]
  const ys = (y0: number, count: number): number[] =>
    count === 3 ? [y0 + 28, y0 + 44, y0 + 60] : [y0 + 36, y0 + 52]
  let out =
    '<svg viewBox="0 0 760 544" role="img" aria-label="The craft census table: five crafts — the map method from chapter 3, counter design from chapter 6, timing analysis from chapter 7, number-system arithmetic from chapter 1, and the modern arm from chapter 9 — each with its home lesson, its flagship, its trap and its drill.">'
  out += label('The craft census on one page — five crafts, five flagships, five home chapters', 24, 30, 13.5, ink, 'start', 'font-weight="600"')
  out += label('rebuild it from memory: the move, the home, the flagship, the trap, the drill', 24, 50, 11, muted, 'start')
  out += `<rect x="36" y="62" width="700" height="438" fill="none" stroke="${ink}" stroke-width="1.4"/>`
  out += `<rect x="36" y="62" width="700" height="28" fill="${muted}" fill-opacity="0.08"/>`
  out += label('the craft', 44, 80, 10.5, muted, 'start', 'font-weight="600"')
  out += label('home', 160, 80, 10.5, muted, 'start', 'font-weight="600"')
  out += label('the flagship', 216, 80, 10.5, muted, 'start', 'font-weight="600"')
  out += label('the trap — where marks die', 456, 80, 10.5, muted, 'start', 'font-weight="600"')
  out += label('the drill', 632, 80, 10.5, muted, 'start', 'font-weight="600"')
  for (const gx of [152, 208, 448, 624]) out += `<line x1="${gx}" y1="62" x2="${gx}" y2="500" stroke="${muted}" stroke-width="0.9"/>`
  for (const gy of [90, 172, 254, 336, 418]) out += `<line x1="36" y1="${gy}" x2="736" y2="${gy}" stroke="${muted}" stroke-width="0.9"/>`
  rows.forEach((R, i) => {
    const y0 = 90 + i * 82
    out += `<rect x="36" y="${y0 + 6}" width="5" height="70" rx="2" fill="${R.col}"/>`
    out += `<circle cx="58" cy="${y0 + 41}" r="11" fill="${R.col}" fill-opacity="0.15" stroke="${R.col}" stroke-width="1.3"/>`
    out += label(R.n, 58, y0 + 45, 11.5, ink, 'middle', halo + ' font-weight="700"')
    R.name.forEach((t, j) => out += label(t, 72, y0 + 36 + j * 16, 11, ink, 'start', 'font-weight="600"'))
    out += label(R.home[0], 160, y0 + 36, 10.5, muted, 'start', 'font-weight="600"')
    out += label(R.home[1], 160, y0 + 52, 9.5, muted, 'start')
    R.flag.forEach((t, j) => out += label(t, 216, ys(y0, R.flag.length)[j], 10.5, ink, 'start', 'font-weight="600"'))
    R.trap.forEach((t, j) => out += label(t, 456, ys(y0, R.trap.length)[j], 10, muted, 'start'))
    R.drill.forEach((t, j) => out += label(t, 632, ys(y0, R.drill.length)[j], 10, ink, 'start'))
  })
  out += label('the exam is the map of 10.1 asked as arithmetic — five moves, and every number above is a witness you can rebuild', 24, 524, 10.5, muted, 'start')
  out += '</svg>'
  return out
}

// ======================================================================
// SECTION 6 — Craft 5: the modern arm
// ======================================================================
export const blocks102c: Block[] = [
  { kind: 'heading', text: 'Craft 5 — the modern arm' },
  {
    kind: 'para',
    text: "The fifth craft is the youngest and the most honest about what it is: reading, not building. Chapter 9's claim was that the modern arc stores the layers rather than replacing them — RTL stores 7.4's transfers, the LUT stores 3.1's map, the synthesis flow stores 4.1's discipline — and the examiner's modern questions cash that storage in exactly two shapes. Shape one: a small RTL excerpt, and a question about its behaviour or its checking — which station of 9.3's flow catches a planted fault, and what the verifier there reports. Shape two: a cost question — what the description costs the fabric, in LUTs and in depth of logic. Neither shape is trivia. The first is 6.2's analysis discipline run on a language instead of a schematic; the second is 9.2's LUT law doing arithmetic. Both are below, and the flagship is the smallest honest machine there is.",
  },
  {
    kind: 'algorithm',
    title: 'The flagship excerpt — a 4-bit accumulator in the RTL of 9.1',
    lines: [
      { code: 'always @(posedge clk) begin', note: "the clocked register of 7.1 wearing 9.1's syntax — one edge, one transfer" },
      { code: "  if (rst) q <= 4'b0000;", note: "the forced reset — 6.1's direct inputs, spoken as a sentence" },
      { code: '  else     q <= q + d;', note: '7.4\u2019s ACC ← ACC + MDR grown into a language — a 4-bit adder rides inside' },
      { code: 'end', note: 'four bits of state, one behavioural sentence — the whole machine' },
    ],
    note: 'Read it as the census taught you: a register (7.1), a reset (6.1), a transfer (7.4) and an adder (4.2) — four chapters in four lines, which is the entire sales pitch of RTL.',
  },
  {
    kind: 'para',
    text: "Push the excerpt through the stations of 9.3 and name the verifier at every one — that is the modern arm's first drill. The description arrives and is elaborated and linted: the **linter** is the first verifier, and it catches what a machine cannot be — a width mismatch, a 5-bit $d$ feeding a 4-bit $q$; a missing reset; a dangling net. Synthesis maps the behaviour onto LUTs — the grouping law of 3.2 running inside the tool — and the **synthesis report** is the second verifier, counting what the description cost: for this excerpt, 8 LUTs at depth 4. Place and route give the netlist a physical home on 9.2's fabric, and the **router** is the third verifier, reporting congestion and any wire it could not close. Timing closure is the station with teeth: the **static timing analyzer** totals every register-to-register path against the clock budget — craft 3's sum, priced per path, with a slack column beside it. And the bitstream finally faces the **testbench**, the fifth verifier, which is 4.1's step six with a clock generator attached: drive the inputs, compare against the table the spec began from, report every disagreement by name.",
  },
  {
    kind: 'table',
    caption: 'The stations of the synthesis flow (9.3) and the verifier standing guard at each — the modern arm\u2019s first drill is to name all five without looking.',
    head: ['Station of the flow', 'What happens there', 'The named verifier'],
    rows: [
      ['elaborate and lint', 'the description is checked to be a machine at all', 'the linter — catches the 5-bit d against the 4-bit q before synthesis begins'],
      ['synthesize to LUTs', "the grouping law of 3.2 runs inside the tool", 'the synthesis report — counts the cost: 8 LUTs at depth 4 for the excerpt'],
      ['place and route', 'the netlist takes physical cells and wires on the fabric', 'the router — reports congestion and the wires it could not close'],
      ['timing closure', 'every register-to-register path is totalled against the budget', 'the static timing analyzer — the 1.2 + 2.4 + 2.4 + 0.8 pattern, with slack'],
      ['bitstream and verify', 'the description becomes configuration and faces its table', 'the testbench — 4.1\u2019s step six, automated: drive, compare, report'],
    ],
  },
  {
    kind: 'para',
    text: "Now the cost arithmetic — the census's second modern shape, and pure 9.2 law. The excerpt's adder is 4.2's full adder, four slices, one per bit: each slice computes a sum $A \\oplus B \\oplus C_{in}$ and a carry $AB + C_{in}(A \\oplus B)$ — two separate functions, each of exactly three variables. A 3-input function is a $2^3 = 8$-row truth table, and 9.2's LUT law stores any $n$-input function as $2^n$ addressed bits — so a slice costs one LUT for its sum and one LUT for its carry. Four slices times two LUTs is eight LUTs: the pinned census. And the depth: the carry out of bit 0 feeds bit 1, whose carry feeds bit 2, whose carry feeds bit 3 — the carry walks the adder the way 7.2's bucket line walks its stages — so the logic runs four deep. That is the honest arithmetic inside the report line '8 LUTs at depth 4': a drawing-priced full adder, memory-priced as fabric cells, chained in the ripple's own shape.",
  },
  {
    kind: 'example',
    title: 'Illustration 5. Price the adder in LUTs',
    steps: [
      'Take the adder inside the transfer $q \\leftarrow q + d$: four full-adder slices of 4.2, one per bit position.',
      "So, price one slice: its sum and its carry are each a function of three variables — $A$, $B$ and $C_{in}$ — an 8-row table apiece; the LUT law stores each table as one LUT's worth of addressed bits, so a slice costs $1 + 1 = 2$ LUTs.",
      'Now, count the machine: $4 \\times 2 = 8$ LUTs — the synthesis report\u2019s own census for this excerpt.',
      'Check the depth: the carry chain wires slice to slice, so the last sum waits on all four carry stages — depth 4; that is the 200-vs-70 structure at cell scale, and the fabric\u2019s dedicated carry chain is the tool\u2019s own answer to it.',
      "Hence the report reads '8 LUTs, depth 4' — and you can read it like a sentence: four slices, two functions each, chained once per bit.",
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Two ledgers for one adder',
    text: "Count the same adder in the two ledgers the book owns. In 2.4's gate census the slice is five gates — two XOR, two AND, one OR — so four slices are twenty gates: the drawing's price. In 9.2's fabric census the slice is two LUTs — a sum LUT and a carry LUT, one memory each — so four slices are eight LUTs: the fabric's price. Neither ledger is wrong; they price different things, and the modern arm's questions are always asked in the fabric's currency. The census echo of 10.1 says the same thing one level up: the $2^3$ rows a slice stores are the same rows craft 1's map lays out as cells. When the examiner says LUTs, do not answer in gates.",
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'RTL',
        def: 'register-transfer level — the language of 9.1: a machine described as registers and the transfers between them, which is 7.4\u2019s notation with syntax and a checker.',
      },
      {
        term: 'Synthesis report',
        def: 'the flow\u2019s cost ledger — what the description became; for the census excerpt it prints 8 LUTs at depth 4.',
      },
      {
        term: 'Static timing analysis',
        def: 'the timing-closure verifier: every register-to-register path totalled against the clock budget with a slack column — craft 3\u2019s sum, priced per path by machine.',
      },
      {
        term: 'LUT depth',
        def: 'the longest chain of lookups a signal crosses — 4 for a ripple-carry adder, because the carry walks slice to slice.',
      },
    ],
  },
  {
    kind: 'para',
    text: "That is the census complete: five crafts, five tools, five flagships, five traps — and now the promise of the opening has to be kept on one page.",
  },
  // ======================================================================
  // SECTION 7 — the close
  // ======================================================================
  { kind: 'heading', text: 'The close — the census on one page' },
  {
    kind: 'para',
    text: "Here is the page. Five rows: the craft, its home, its flagship, its trap, its drill. The rows are short because the work behind them was long — each flagship took a full section above, and each trap was priced honestly. Rebuild the table from memory on any examination morning — not the flagships' numbers by rote, since the numbers are ours and the examiner will hand you different ones, but the five moves themselves: which tool, which walk, which ledger, which trap. A census you can rebuild is a census you own; a census you can only recognise is a census that fails you under a clock.",
  },
  {
    kind: 'figure',
    caption: 'The census on one page: five crafts — the map method, counter design, timing analysis, number-systems arithmetic and the modern arm — each with its home chapter, its flagship, its trap and its drill. Five crafts, five flagships, five home chapters: every settable numerical in the subject is one of these five moves.',
    svg: dld102CensusTableSvg(),
  },
  {
    kind: 'para',
    text: "And the advice, honestly, because the census would be a fraud if it hid this: **the exam is the map of 10.1 asked as arithmetic.** Look at the five rows and see the layers. Craft 1 is layer 3's map; craft 2 is layer 5's design walk; craft 3 is layer 5's price in time; craft 4 is layer 1's arithmetic; craft 5 is layer 7's stored craft. Nothing in the census lives outside the map, and nothing in the map is missing from the census — chapter 8's clockless edge appears inside the crafts as the honesty about glitches that makes craft 3 necessary, and chapters 2, 4 and 5 appear as the tools the crafts reach for mid-move. That is why studying the map as a list of ideas is not enough, and studying the flagships as recipes is not enough either: the exam asks the layers as arithmetic, so the honest preparation is to run each layer's tool as a move. Five moves. That is the whole genre, and the census claims nothing smaller.",
  },
  {
    kind: 'para',
    text: "One lesson remains in the book, and it is the reason the census had to come first. Lesson 10.3 walks through the door: one machine, assembled — the data path of 10.1's figure made live, a control unit sequencing its transfers, every layer of the map visible somewhere in its wiring. To read that machine you will need all five crafts at once: its next-state logic is minimised by craft 1's map, its counter is craft 2's walk, its cycle time is craft 3's sum, its ALU subtracts by craft 4's method, and its description — because the doorstep machine exists in RTL too — is craft 5's read. The census was not a detour before the machine; it was the packing list.",
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: five repeat marks, one method',
    text: "The Digital Logic section of the GATE paper draws from the same five crafts this lesson banked, and the repeat marks are the census's own flagships: the K-map minimisation whose answer collapses to a gate name (craft 1); the counter with an unused-state audit (craft 2); the path sum with its setup term and the $1/t_{path}$ division (craft 3); the complement subtraction with its discarded carry (craft 4); and the modern arm's LUT count and station-verifier questions (craft 5). The examiner's traps are the census's traps: the un-plotted Σ-list, the unaudited spare pair, the forgotten 0.8 ns, the missing +1, the kept carry, the station whose verifier you cannot name. Study the traps as hard as the moves — knowing where marks die is half the speed, and the other half is the drill column of the table above.",
  },
  // ======================================================================
  // QUIZ — pinned key [0, 4, 1, 3, 0]
  // ======================================================================
  { kind: 'heading', text: 'Check yourself' },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The flagship map of Craft 1 carries $F(A,B,C,D) = \\Sigma m(0, 2, 5, 7, 8, 10, 13, 15)$. What does the function collapse to, and why?',
        options: [
          "Two quads — the wrapped corners $B'D'$ and the centre block $BD$ — so $F = B \\odot D$: the XNOR, 1 exactly when B and D agree.",
          'A single octet — all eight ones form one group, so $F = 1$ constantly, the whole sheet covered.',
          'Four pairs, each worth a three-literal term — the ones are scattered, so no quad exists on the sheet.',
          "Two quads, but they read $A'C'$ and $AC$, so the collapse is $F = A \\odot C$.",
          'No group larger than a pair exists, because corner cells are not adjacent on the folded sheet.',
        ],
        answer: 0,
        explain: "Correct — the eight ones plot into exactly two four-cell groups: the four corners $m0, m2, m8, m10$, all with $B = 0$ and $D = 0$, collected by 3.1's wrap law into the quad $B'D'$; and the centre block $m5, m7, m13, m15$, all with $B = 1$ and $D = 1$, worth $BD$. Each quad eliminates two variables, both quads kill $A$ and $C$, and the sum $B'D' + BD$ fires exactly when $B$ and $D$ agree — which is the XNOR, $F = B \\odot D$. Option 1 is refuted by any zero: $m1$ is 0, so the constant 1 is not a cover of this function. Option 2 half-remembers the wrap law and then denies it: the four corners are adjacent on the folded sheet, and the centre block is a plain quad — two quads exist. Option 3 prices the right grouping with the wrong variables: the corners share $B = 0$ and $D = 0$, not $A$ and $C$, and the centre block has both $A$ values in it. Option 4 denies the wrap law outright, so it misses the corner quad — the ones are scattered on the unfolded page, never on the folded one.",
      },
      {
        q: 'In the binary mod-6 flagship of Craft 2 — states 000 through 101 on three JK flip-flops — what do the two unused codes 110 and 111 do under the finished excitation equations?',
        options: [
          'They are stuck: 110 ↔ 111 forever, and only a forced reset can break the loop — the Johnson counter\u2019s own defect.',
          'Both fall straight back to 000 in one clock, because the design wires an explicit reset detector for the spare pair.',
          '110 walks home to 000 in one pulse, while 111 is unreachable and can be ignored without an audit.',
          'The pair re-enters the ring at 001, skipping 000 — the count resumes mid-ring and the phase order is lost.',
          '110 → 111 → 000: the equations themselves heal the spare pair back into the ring within two pulses, with no extra gates.',
        ],
        answer: 4,
        explain: "Correct — run 6.2's analysis on the finished equations: at 110 (with $B = 1, C = 0$), $J_A = BC = 0$ and $K_A = C = 0$ so A holds, B holds the same way ($J_B = A'C = 0$, $K_B = C = 0$), and $J_C = C' = 1$ with $K_C = C = 0$ sets C — giving 111. At 111, $J_A = BC = 1$ and $K_A = C = 1$ toggle A to 0, while $K_B = K_C = 1$ with $J_B = J_C = 0$ reset B and C — giving 000, the ring's home, and the count resumes. The binary code bought self-correction for free. Option 0 imports the ch.7 Johnson cousin's defect: the shift-code counter's spare pair 010 ↔ 101 is the stuck one — same N, different code, different trap. Option 1 pays for a guard the design does not need — though the honest contrast is that the Johnson variant genuinely does need the forced reset. Option 2 is half a walk and no audit: 110 goes to 111 first, not 000, and 'unreachable' is exactly the assumption the unused-state audit exists to kill — a power-up glitch can land anywhere. Option 3 invents a destination: nothing in the equations sends the pair to 001, and a machine that resumed at 001 would carry a phase it cannot account for.",
      },
      {
        q: 'A register-to-register path runs through one inverter (1.2 ns), two serial 2-input AND stages (2.4 ns each) and arrives at a register whose setup is 0.8 ns. What does the path cost, and what clock does it permit?',
        options: [
          '6.0 ns — the three gate delays sum, the setup is the register\u2019s business, so $f \\le 1/(6.0\\ \\text{ns}) \\approx 167$ MHz.',
          '6.8 ns — all four serial terms, $1.2 + 2.4 + 2.4 + 0.8$, so $T \\ge 6.8$ ns and $f \\le 1/(6.8\\ \\text{ns}) \\approx 147$ MHz.',
          '4.4 ns — the two ANDs run in parallel, so only one 2.4 ns counts: $1.2 + 2.4 + 0.8$, and $f \\le 1/(4.4\\ \\text{ns}) \\approx 227$ MHz.',
          '5.6 ns — the inverter merges into the first AND in this family, leaving $2.4 + 2.4 + 0.8$ to sum.',
          '7.2 ns — the setup counts twice because both ends of the path hold registers: the four terms plus 0.8 again.',
        ],
        answer: 1,
        explain: "Correct — every term on the chain is serial, because each stage's output is the next stage's input, and the setup is the receiving register's price for a safe capture, so $t_{path} = 1.2 + 2.4 + 2.4 + 0.8 = 6.8$ ns; the period must cover the whole sum, $T \\ge 6.8$ ns, and the frequency is its reciprocal, $1/(6.8\\ \\text{ns}) \\approx 147$ MHz — the census's own witness. Option 0 is the classic forgotten term: a path summed without its setup fails exactly at the edge it was promised — the trap Craft 3 named first. Option 2 is the parallel-eyes error: these ANDs are drawn in series, each feeding the next; only stages fed from the same node count once, and these do not. Option 3 dissolves a stage that exists — the inverter's 1.2 ns buys the first AND a stable input, and no family merges the two delays for free. Option 4 double-charges the setup: one receiving register, one setup term — a launching register would contribute a clk-to-Q delay if the paper handed its number, but that is a different term, not the setup twice.",
      },
      {
        q: 'Run $7 - 3$ in 4-bit two\u2019s complement. What is the negation of 3, and what does the subtraction print?',
        options: [
          '−3 is 1100, and $0111 + 1100 = (1)0011$, so the answer is 0011 = 3.',
          '−3 is 1011, and $0111 + 1011 = (1)0010$, so the answer is 0010 = 2.',
          '−3 is 1101, and the answer is $(1)0100 = 20$ — the carry belongs in the result.',
          '−3 is 1101, and $0111 + 1101 = (1)0100$ with the carry discarded: 0100 = 4.',
          '−3 cannot be named in 4 bits — the range is −7 to +7, so the subtraction needs 5 bits.',
        ],
        answer: 3,
        explain: "Correct — the ritual runs: 3 is 0011; inverted, 1100; plus one, 1101 — that is −3's lawful four-bit name, and the range check passes first ($-8 \\le -3 \\le +7$). Then $0111 + 1101 = (1)0100$ with every column carrying; the carry-out is worth $2^4 = 16$, exactly what the method smuggled in, so it falls off the four-bit register and the register keeps 0100 = 4 = 7 − 3. Option 0 stops one step short: 1100 is the 1's complement, which is really −4, so the sum computes $7 - 4 = 3$ — the missing +1 is where complement marks die. Option 1 negates the wrong word: 1011 is the two's complement of 0101, the banked witness, and using it computes $7 - 5 = 2$. Option 2 keeps the smuggle: 20 is true in five bits, but the register is four wide and the question is four-bit — sixteen of the twenty is the method's own 16 coming home, not part of the answer. Option 4 misstates the range: four bits name −8 through +7 in two's complement, so −3 lives comfortably — and so does the result, 4.",
      },
      {
        q: "The 4-bit accumulator excerpt is pushed through the stations of 9.3's flow. What does the synthesis report count, and what does the timing report check?",
        options: [
          '8 LUTs at depth 4 — four adder slices, a sum LUT and a carry LUT each — and every register-to-register path totalled against the clock budget, the 1.2 + 2.4 + 2.4 + 0.8 pattern with a slack column.',
          '4 LUTs at depth 1 — one LUT per bit, all resolving together — with timing checked only after the bitstream loads, by the testbench.',
          '16 LUTs at depth 2 — the $2^4$ truth table stored whole — and timing closure waived for adders, because the carry chain is dedicated.',
          '1 LUT — the accumulator is a single memory read by a 4-bit address — and the flow has no timing station at all.',
          'The report counts flip-flops only — the LUT census belongs to 9.2\u2019s ladder, and the flow\u2019s only verifier is the lint at the front.',
        ],
        answer: 0,
        explain: "Correct — the adder inside the transfer is four full-adder slices of 4.2, and each slice's sum and carry are separate 3-input functions — 8-row tables — so the LUT law stores each as one LUT: $4 \\times 2 = 8$ LUTs, with the carry walking slice to slice for depth 4. The timing station's verifier is the static timing analyzer, totalling each register-to-register path exactly as Craft 3 did by hand — the 1.2 + 2.4 + 2.4 + 0.8 pattern — and printing a slack column beside it. Option 1 undercounts twice: a slice computes two functions, not one, and depth 1 would mean the carries resolve instantly, which the ripple's own structure forbids. Option 2 confuses the ledgers: $2^4 = 16$ is the stored bits of a four-input function's LUT, or the cells of Craft 1's map — the adder is not one 4-input function but eight 3-input ones. Option 3 asks one LUT to read a table far wider than its address pins and then deletes the one station that gives the flow its teeth. Option 4 hands the report the wrong noun: the synthesis report's whole job is the resource census — LUTs first — and every one of the five stations has its own named verifier, not just the lint at the front.",
      },
    ],
  },
  // ======================================================================
  // EXERCISES — L1/L2/L3 with worked chains
  // ======================================================================
  { kind: 'heading', text: 'Exercises' },
  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Group the flagship from the list: given $F(A,B,C,D) = \\Sigma m(0, 2, 5, 7, 8, 10, 13, 15)$, plot the ones on the sixteen-cell sheet, name both quads together with the variables each eliminates, and state the collapse.',
            solution: [
              'Take the sheet: rows $AB$ and columns $CD$ in Gray order 00, 01, 11, 10 — sixteen cells, neighbours (including wrapped ones) differing in exactly one variable.',
              'So, plot the eight ones: the four corners $m0, m2, m8, m10$ and the centre four $m5, m7, m13, m15$.',
              "Now, group: the corners form one quad by the wrap law — left edge meets right, top meets bottom — and all four have $B = 0$, $D = 0$, worth $B'D'$; the centre four all have $B = 1$, $D = 1$, worth $BD$. Each quad eliminates $g = 2$ variables, and both kill $A$ and $C$.",
              'Check the cover: $4 + 4 = 8$ cells gathered, no zero touched, and neither quad can grow.',
              'Hence $F = B\u2032D\u2032 + BD$, which fires exactly when $B$ and $D$ agree — the collapse $F = B \\odot D$.',
            ],
            answer: 'Two quads — the wrapped corners $B\u2032D\u2032$ and the centre block $BD$, each eliminating A and C — collapsing to $F = B \\odot D$.',
          },
          {
            q: 'Negate the two banked nibbles with every intermediate printed: form the two\u2019s complement of 0101 and of 1010 in four bits, and prove each answer by addition.',
            solution: [
              'Take 0101: invert every bit for 1010 — the 1\u2019s complement, one step short — then add one for 1011.',
              'So, check by addition: $0101 + 1011 = (1)0000$ — discarding the carry leaves 0000, because a number plus its negation is nothing.',
              'Now, take 1010: invert for 0101, add one for 0110.',
              'Check again: $1010 + 0110 = (1)0000$ — the same witness, the same nothing.',
              'Hence both negations hold, and read the symmetry: 1011 names −5, while 0110 names +6 — because 1010 was already −6 to begin with, so negating it hands back a positive. Each witness passes through the other\u2019s front room: 0101\u2019s intermediate 1010 is the second witness\u2019s starting word.',
            ],
            answer: 'The two\u2019s complement of 0101 is 1011 (−5); of 1010 it is 0110 (+6, since 1010 names −6); each pair sums to (1)0000, leaving 0000 on the four-bit register.',
          },
          {
            q: 'Run $7 - 3$ in 4-bit two\u2019s complement with the books open: print the negation of 3, the column-by-column addition with its carries, and the discarded carry named for what it is worth.',
            solution: [
              'Take the subtrahend: $3 = 0011$ in four bits.',
              'So, negate: invert to 1100, add one to reach 1101 — that is −3, and the range check passes before anything moves: $-8 \\le -3 \\le +7$.',
              'Now, add: $0111 + 1101$, column by column from the right — $1+1$ carries, $1+0+1$ carries, $1+1+1$ carries, $0+1+1$ carries — every column produces a carry, and the raw sum is $(1)0100$.',
              'Check the discard: in five bits the sum is $10100 = 20 = 16 + 4$; the method smuggled in $2^4 = 16$, so 16 rides the carry-out and falls off the four-bit register.',
              'Hence the register keeps 0100, which reads 4 — and the machine never subtracted: an adder did all the work.',
            ],
            answer: '−3 = 1101; $0111 + 1101 = (1)0100$; the discarded carry is worth 16; the answer is 0100 = 4.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Price the witness path twice — as drawn (inverter 1.2 ns, two serial 2-input AND stages at 2.4 ns each, setup 0.8 ns) and with the second AND stage removed. Give each path sum, each period bound and each maximum frequency; then name the total the careless sum prints when the setup is forgotten, and the size of the failure it hides.',
            solution: [
              'Take the path as drawn: all four terms are serial, so $t_{path} = 1.2 + 2.4 + 2.4 + 0.8 = 6.8$ ns.',
              'So, the bound: $T \\ge 6.8$ ns, and $f \\le 1/(6.8\\ \\text{ns}) \\approx 147$ MHz — one division after the sum.',
              'Now, remove the second AND: the chain is inverter, one AND, setup — $1.2 + 2.4 + 0.8 = 4.4$ ns, so $T \\ge 4.4$ ns and $f \\le 1/(4.4\\ \\text{ns}) \\approx 227$ MHz.',
              'Check the careless sum: dropping the setup prints 6.0 ns ($1.2 + 2.4 + 2.4$) — a clock chosen off that number is too fast for the true edge by exactly 0.8 ns, which is the failure the forgotten term hides.',
              'Hence the ledger discipline: draw the chain, label every link, add the chain, then divide — the forgotten term is the whole margin of the question.',
            ],
            answer: 'As drawn: 6.8 ns, $T \\ge 6.8$ ns, $f \\le \\approx 147$ MHz; without the second AND: 4.4 ns, $f \\le \\approx 227$ MHz; the setup-less sum prints 6.0 ns and hides a failure of exactly 0.8 ns.',
          },
          {
            q: 'Audit the mod-6 flagship from the equations, not the diagram: with $J_A = BC$, $K_A = C$, $J_B = A\u2032C$, $K_B = C$, $J_C = C\u2032$ and $K_C = C$, walk the machine out of the spare word 110 and prove exactly where it heals.',
            solution: [
              'Take the spare word 110: $A = 1$, $B = 1$, $C = 0$.',
              'So, evaluate at 110: $J_A = BC = 0$ with $K_A = C = 0$ — A holds; $J_B = A\u2032C = 0$ with $K_B = 0$ — B holds; $J_C = C\u2032 = 1$ with $K_C = C = 0$ — C sets. The word becomes 111.',
              'Now, evaluate at 111: $J_A = BC = 1$ and $K_A = C = 1$ — A toggles to 0; $J_B = A\u2032C = 0$ and $K_B = 1$ — B resets; $J_C = C\u2032 = 0$ and $K_C = 1$ — C resets. The word becomes 000.',
              'Check: 000 is the ring\u2019s home — the next pulse walks 001, and the count resumes with no extra gate ever wired.',
              'Hence the design is self-correcting — 110 → 111 → 000 — and the unused-state audit that 6.4 demands is closed by the same equations that build the count. The Johnson cousin in shift code is the one whose spare pair 010 ↔ 101 is stuck and needs the forced reset: same N, different code, different trap.',
            ],
            answer: '110 → 111 → 000 → 001: the spare pair heals in two pulses through the equations alone — self-correcting, no forced reset needed.',
            figures: [
              {
                caption: 'The mod-6 state ring with the healing arc drawn: the six used states, the spare pair 110 and 111 marked, and the 110 → 111 → 000 walk that returns a lost counter home in two pulses.',
                svg: dld102Mod6RingSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Read the accumulator excerpt through the stations: name the station whose verifier catches each planted fault — (a) a 5-bit $d$ feeds the 4-bit $q$; (b) the $q$-to-$q$ path totals 6.8 ns against a 6.0 ns budget; (c) the adder\u2019s outputs disagree with the spec table on two rows — and state what each verifier reports.',
            solution: [
              'Take fault (a): a width mismatch is a property of the description, not the physics — the linter at elaborate-and-lint catches it before synthesis begins, reporting the mismatched widths by name.',
              'So, fault (b): a path against a budget is timing\u2019s own question — the static timing analyzer at timing closure totals $1.2 + 2.4 + 2.4 + 0.8 = 6.8$ ns against the 6.0 ns budget and prints slack $6.0 - 6.8 = -0.8$ ns: a violation.',
              'Now, fault (c): wrong outputs against the spec is 4.1\u2019s step six — the testbench drives the inputs, compares against the table the spec began from, and reports the two disagreeing rows.',
              'Check the division of labour: the lint checks the description is a machine, timing checks the machine is fast enough, the bench checks it is the right machine — three different questions, three named verifiers, and no station may do another\u2019s work.',
              'Hence the craft: when the examiner names a fault, name the station whose verifier owns it — the flow is a chain of guards, and every guard has a jurisdiction.',
            ],
            answer: '(a) elaborate and lint — the linter reports the width mismatch; (b) timing closure — the static timing analyzer reports slack −0.8 ns (6.8 ns path against the 6.0 ns budget); (c) verification — the testbench reports the two failing rows.',
          },
          {
            q: 'Run the full census on the 4-bit accumulator: (a) show why the synthesis report prints 8 LUTs at depth 4; (b) say what the depth-4 chain has to do with the 200-vs-70 law; (c) give the maximum clock frequency if the critical path is the 6.8 ns witness; (d) state what the timing report prints when the budget tightens to 6.0 ns, and what the designer must then do.',
            solution: [
              'Take the adder inside the transfer: four full-adder slices of 4.2, each computing sum and carry as 3-input functions — 8-row tables apiece — so the LUT law stores each as one LUT: $4 \\times 2 = 8$ LUTs.',
              'So, the depth: the carry out of bit 0 feeds bit 1, and so on up the adder — the carry crosses four chained slices, so the logic runs four deep: depth 4.',
              'Now, the law: the chained carry is the ripple\u2019s structure at cell scale — delays in series add, which is why 7.2\u2019s ripple settles in stacks (≈200 ns in the census witness) while the shared-edge design waits only for the slowest single stage (≈70 ns); the fabric\u2019s dedicated carry chain is the tool\u2019s own answer to the very same stacking.',
              'Check the frequency: $T \\ge 6.8$ ns, so $f \\le 1/(6.8\\ \\text{ns}) \\approx 147$ MHz — craft 3\u2019s division, printed by a machine this time.',
              'Hence the tightened budget: the analyzer prints slack $6.0 - 6.8 = -0.8$ ns — a failing path — and the design must either shrink the path or slow the clock; the report does not negotiate.',
            ],
            answer: '(a) 4 slices × 2 LUTs (sum + carry, each an 8-row 3-input table) = 8 LUTs; (b) the carry chain stacks stage on stage — the ripple\u2019s structure priced at cell scale; (c) $f \\le \\approx 147$ MHz; (d) slack −0.8 ns — the path fails closure, so shrink the path or slow the clock.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Seat 6.3 — part B (sections 5-6): excitation tables; state assignment.
// CS RUN 29 swarm.
// ---------------------------------------------------------------------------
import type { Block } from '../../../src/data/library/types'

// The pricing triptych: the reduced four-state machine built with D flip-flops
// under all three distinct assignments — 15 / 10 / 13 literal verdicts, the
// one-literal winner highlighted.
export function dld63PricingSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const success = '#059669'
  const warn = '#d97706'
  const neutral = '#475569'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'

  const panels = [
    {
      x: 12,
      title: 'Assignment 1',
      winner: false,
      tone: warn,
      codes: [['p0', '00'], ['p1', '01'], ['p3', '10'], ['p5', '11']],
      rows: [
        { f: 'A', expr: 'A′B + AB′ + Ax', n: '6', hot: false },
        { f: 'B', expr: 'B′ + Ax', n: '3', hot: false },
        { f: 'z', expr: 'AB′x + ABx′', n: '6', hot: false },
      ],
      total: 'total 15 literals',
    },
    {
      x: 260,
      title: 'Assignment 2',
      winner: true,
      tone: success,
      codes: [['p0', '00'], ['p1', '01'], ['p3', '11'], ['p5', '10']],
      rows: [
        { f: 'A', expr: 'B + Ax', n: '3', hot: false },
        { f: 'B', expr: 'A′', n: '1', hot: true },
        { f: 'z', expr: 'AB′x′ + ABx', n: '6', hot: false },
      ],
      total: 'total 10 — the winner',
    },
    {
      x: 508,
      title: 'Assignment 3',
      winner: false,
      tone: neutral,
      codes: [['p0', '00'], ['p1', '11'], ['p3', '01'], ['p5', '10']],
      rows: [
        { f: 'A', expr: 'A′ + B′x', n: '3', hot: false },
        { f: 'B', expr: 'A′B′ + AB', n: '4', hot: false },
        { f: 'z', expr: 'A′Bx + AB′x′', n: '6', hot: false },
      ],
      total: 'total 13 literals',
    },
  ]

  let s = ''
  s += `<svg viewBox="0 0 760 330" role="img" aria-label="The pricing triptych: three state assignments of the same four-state machine priced in D flip-flop literals, with totals 15, 10 (the winner) and 13">`
  for (const p of panels) {
    // the panel card
    s += `<rect x="${p.x}" y="16" width="232" height="300" rx="10" fill="${p.winner ? success : muted}" fill-opacity="${p.winner ? 0.06 : 0.04}" stroke="${p.winner ? success : '#94a3b8'}" stroke-width="${p.winner ? 2 : 1.2}"></rect>`
    s += `<text x="${p.x + 24}" y="44" font-size="14" font-weight="700" fill="${ink}" ${halo}>${p.title}</text>`
    if (p.winner) {
      s += `<rect x="${p.x + 148}" y="29" width="72" height="17" rx="8.5" fill="${success}"></rect>`
      s += `<text x="${p.x + 184}" y="41" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff" letter-spacing="1">WINNER</text>`
    }
    // the assignment table (state → code)
    s += `<rect x="${p.x + 52}" y="58" width="128" height="76" rx="4" fill="${muted}" fill-opacity="0.05" stroke="#94a3b8" stroke-width="1"></rect>`
    s += `<line x1="${p.x + 112}" y1="58" x2="${p.x + 112}" y2="134" stroke="#94a3b8" stroke-width="0.8"></line>`
    for (let i = 1; i < 4; i++) {
      s += `<line x1="${p.x + 52}" y1="${58 + 19 * i}" x2="${p.x + 180}" y2="${58 + 19 * i}" stroke="#94a3b8" stroke-width="0.6"></line>`
    }
    p.codes.forEach(([st, code], i) => {
      const by = 58 + 19 * i + 13.5
      s += `<text x="${p.x + 82}" y="${by}" text-anchor="middle" font-size="11" font-weight="600" fill="#334155" ${halo}>p<tspan font-size="8" dy="2">${st[1]}</tspan></text>`
      s += `<text x="${p.x + 142}" y="${by}" text-anchor="middle" font-size="11" font-weight="700" fill="${accent}" ${halo}>${code}</text>`
    })
    // the literal-cost ledger
    s += `<text x="${p.x + 24}" y="158" font-size="9" font-weight="600" fill="#94a3b8" letter-spacing="0.5">LITERAL COST · D FLIP-FLOPS</text>`
    p.rows.forEach((r, i) => {
      const y = 182 + 22 * i
      if (r.f === 'z') {
        s += `<text x="${p.x + 24}" y="${y}" font-size="11.5" font-weight="600" fill="${muted}" ${halo}>z</text>`
      } else {
        s += `<text x="${p.x + 24}" y="${y}" font-size="11.5" font-weight="600" fill="${muted}" ${halo}>D<tspan font-size="8" dy="2">${r.f}</tspan></text>`
      }
      s += `<text x="${p.x + 54}" y="${y}" font-size="11.5" font-weight="${r.hot ? '800' : '500'}" fill="${r.hot ? success : ink}" ${halo}>${r.expr}</text>`
      s += `<text x="${p.x + 208}" y="${y}" text-anchor="end" font-size="13" font-weight="700" fill="${r.hot ? success : ink}" ${halo}>${r.n}</text>`
    })
    // the verdict bar
    s += `<rect x="${p.x + 20}" y="240" width="192" height="28" rx="6" fill="${p.tone}" fill-opacity="${p.winner ? 0.14 : 0.12}" stroke="${p.tone}" stroke-width="${p.winner ? 1.5 : 1.1}"></rect>`
    s += `<text x="${p.x + 116}" y="259" text-anchor="middle" font-size="12.5" font-weight="700" fill="${p.tone}" ${halo}>${p.total}</text>`
    // the footnote
    if (p.winner) {
      s += `<text x="${p.x + 116}" y="290" text-anchor="middle" font-size="10" font-weight="600" fill="${success}" ${halo}>D<tspan font-size="7.5" dy="2">B</tspan><tspan dy="-2"> is the single literal A′</tspan></text>`
    } else if (p.title === 'Assignment 3') {
      s += `<text x="${p.x + 116}" y="290" text-anchor="middle" font-size="10" fill="${muted}" ${halo}>D<tspan font-size="7.5" dy="2">B</tspan><tspan dy="-2"> pays for the swap</tspan></text>`
    } else {
      s += `<text x="${p.x + 116}" y="290" text-anchor="middle" font-size="10" fill="${muted}" ${halo}>the plain binary-order code</text>`
    }
  }
  s += `</svg>`
  return s
}

// The assignment-count ladder: 4 states / 2 FFs → 3 distinct assignments;
// 5 states / 3 FFs → 140; 6 → 420; 7 → 840 — with the counting formula.
export function dld63OrbitsSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'

  const rungs = [
    { line1: '4 states · 2 flip-flops · N = 4', line2: '4! / (0! · 2² · 2!) = 24 / 8', count: '3', w: 20, cw: 9, ours: true },
    { line1: '5 states · 3 flip-flops · N = 8', line2: '8! / (3! · 2³ · 3!) = 40320 / 288', count: '140', w: 139, cw: 26, ours: false },
    { line1: '6 states · 3 flip-flops · N = 8', line2: '8! / (2! · 2³ · 3!) = 40320 / 96', count: '420', w: 240, cw: 26, ours: false },
    { line1: '7 states · 3 flip-flops · N = 8', line2: '8! / (1! · 2³ · 3!) = 40320 / 48', count: '840', w: 340, cw: 26, ours: false },
  ]

  let s = ''
  s += `<svg viewBox="0 0 760 300" role="img" aria-label="The assignment-count ladder: 3 distinct assignments for 4 states in 2 flip-flops, then 140 for 5 states, 420 for 6 and 840 for 7, with the counting formula">`
  // the formula band
  s += `<rect x="16" y="14" width="728" height="46" rx="10" fill="${accent}" fill-opacity="0.06" stroke="${accent}" stroke-opacity="0.35" stroke-width="1"></rect>`
  s += `<text x="380" y="34" text-anchor="middle" font-size="13.5" font-weight="700" fill="${ink}" ${halo}>N! / ( (N − S)! · 2<tspan font-size="9" dy="-4">m</tspan><tspan dy="4"> · m! ) with N = 2</tspan><tspan font-size="9" dy="-4">m</tspan></text>`
  s += `<text x="380" y="51" text-anchor="middle" font-size="10" fill="${muted}" ${halo}>N = 2<tspan font-size="7.5" dy="-3">m</tspan><tspan dy="3"> codes available · S lettered states to seat · m flip-flops</tspan></text>`
  // the ladder rungs
  for (let i = 0; i < rungs.length; i++) {
    const r = rungs[i]
    const y0 = 74 + 50 * i
    s += `<text x="28" y="${y0 + 15}" font-size="11.5" font-weight="600" fill="${ink}" ${halo}>${r.line1}</text>`
    s += `<text x="28" y="${y0 + 31}" font-size="10" fill="${muted}" ${halo}>${r.line2}</text>`
    s += `<rect x="300" y="${y0 + 4}" width="${r.w}" height="22" rx="5" fill="${accent}" fill-opacity="0.16" stroke="${accent}" stroke-width="1.2"></rect>`
    const cx = 300 + r.w + 10
    s += `<text x="${cx}" y="${y0 + 20}" font-size="15" font-weight="800" fill="${accent}" ${halo}>${r.count}</text>`
    s += `<text x="${cx + r.cw + 5}" y="${y0 + 20}" font-size="9.5" fill="${muted}" ${halo}>distinct</text>`
    if (r.ours) {
      s += `<text x="${cx + r.cw + 50}" y="${y0 + 20}" font-size="9.5" font-weight="600" fill="${success}" ${halo}>— our machine</text>`
    }
  }
  s += `<text x="380" y="278" text-anchor="middle" font-size="9.5" fill="#94a3b8" ${halo}>bar lengths on a square-root scale — the count 3 would vanish on a linear scale</text>`
  s += `</svg>`
  return s
}

export const blocks63b: Block[] = [
  { kind: 'heading', text: 'Excitation tables: the designer’s reverse gear' },
  { kind: 'para', text: "Every flip-flop we have met in this chapter arrived with a characteristic table — a forward lookup. Hand it the present state and the inputs, and it answers “what will the next state be?” The D flip-flop owns the shortest law in the book, $Q(t+1) = D$; the RS answers with $Q(t+1) = S + R'Q$; the JK with $Q(t+1) = JQ' + K'Q$; the toggle with $Q(t+1) = T \\oplus Q$. All four read in the same direction — inputs in, next state out — and that is the **analysis** direction, the exact direction 6.2 used when it took wired circuits apart and predicted them row by row." },
  { kind: 'para', text: "Design runs the film backwards. By synthesis time the state table has already settled every transition: when the machine sits in $p_0$ and the input reads $x = 0$, the next state shall be $p_1$ — decided, not asked. The designer’s question is no longer “what happens if I apply these inputs?” but “which inputs must I apply to make exactly this transition happen?” Reverse the characteristic table and you hold the answer key: an **excitation table**, one row per possible transition $Q \\to Q(t+1)$, and in the columns the input values that license it. This little table is the hinge of the whole design procedure — the state table hands its transitions to the excitation table, the excitation table hands its X-rich columns to the K-maps of 3.1 and 3.2, and 4.1’s six-step combinational recipe takes over from there." },
  { kind: 'callout', tone: 'definition', title: 'Excitation table', text: "The design-time lookup of a flip-flop: for each of the four transitions $0 \\to 0$, $0 \\to 1$, $1 \\to 0$ and $1 \\to 1$, the input values that produce it, with a don’t-care X wherever an input has no influence on the outcome. The characteristic table maps inputs to next state; the excitation table maps the transition to the required inputs." },
  { kind: 'para', text: "The RS flip-flop shows where the don’t-cares come from. Its law is $Q(t+1) = S + R'Q$, and the pair $S = R = 1$ is the one forbidden combination. Take the four transitions one at a time and let the algebra volunteer its own freedom." },
  { kind: 'derivation', title: 'Deriving the RS excitation table row by row', statement: "For each transition $Q \\to Q(t+1)$, find every input pair $(S, R)$ that the law $Q(t+1) = S + R'Q$ permits, then compress the answer to its shortest form.", steps: [
    { label: 'Row 0 → 0', formula: "Q(t+1) = 0", explanation: "With $Q = 0$ the law collapses to $Q(t+1) = S$: the flip-flop is empty, so $R$ has nothing to release and cannot matter. Setting $S = 0$ holds the 0; $S = 1$ would set it, which this row forbids. So $S = 0$ while $R$ floats — the entry is $0\\,X$." },
    { label: 'Row 0 → 1', formula: "Q(t+1) = 1", explanation: "With $Q = 0$ the law is still $Q(t+1) = S$, so $S = 1$ is forced; and since $S$ and $R$ may not both be 1, $R = 0$ is forced too. Setting is the only route — the entry is $1\\,0$." },
    { label: 'Row 1 → 0', formula: "Q(t+1) = 0", explanation: "With $Q = 1$ the law reads $Q(t+1) = S + R'$. To drive it to 0 both products must die: $S = 0$ and $R' = 0$, that is $R = 1$. Clearing is the only route — the entry is $0\\,1$." },
    { label: 'Row 1 → 1', formula: "Q(t+1) = 1", explanation: "With $Q = 1$ we need $S + R' = 1$ with $S$ and $R$ never equal. Either $S = 1$, $R = 0$ (set a flip-flop that is already set) or $S = 0$, $R = 0$ (hold). Both keep $R = 0$; $S$ floats — the entry is $X\\,0$." },
  ], result: "The RS excitation table: $0 \\to 0$ needs $S\\,R = 0\\,X$; $0 \\to 1$ needs $1\\,0$; $1 \\to 0$ needs $0\\,1$; $1 \\to 1$ needs $X\\,0$. Two of the eight entries are don’t-cares — one on each holding row." },
  { kind: 'table', caption: 'The excitation-table family: what each flip-flop type needs to make each transition happen (X = don’t-care — an input the transition does not constrain)', head: ['Transition', 'S', 'R', 'J', 'K', 'D', 'T'], rows: [
    ['$0 \\to 0$', '0', 'X', '0', 'X', '0', '0'],
    ['$0 \\to 1$', '1', '0', '1', 'X', '1', '1'],
    ['$1 \\to 0$', '0', '1', 'X', '1', '0', '1'],
    ['$1 \\to 1$', 'X', '0', 'X', '0', '1', '0'],
  ] },
  { kind: 'para', text: "Now ask the same four questions of the JK law $Q(t+1) = JQ' + K'Q$ and watch the don’t-cares multiply. With $Q = 0$ the term $K'Q$ is dead no matter what $K$ reads — so $K$ floats on both rows that leave 0, and $J$ alone chooses between holding and setting. With $Q = 1$ the term $JQ'$ is dead — so $J$ floats on both rows that leave 1, and $K$ alone chooses between holding and clearing. Every JK row frees exactly one input: $0\\,X$, $1\\,X$, $X\\,1$, $X\\,0$. Four don’t-cares in eight entries — half of every JK-driven map is unconstrained before the first cover is drawn." },
  { kind: 'para', text: "This is the chapter-3 craft coming home. In 3.4 a don’t-care was a cell the specification never visits, free to join whichever cover made the bigger block; here an excitation don’t-care is a cell the flip-flop itself does not care about, free in exactly the same way. When a design fills its $J$ and $K$ maps, every X in this table lands on the map as an X, and covers grow fat on it — in 6.4, the JK route through a six-state counter will beat the D route by three literals (10 against 13) on precisely this account. A flip-flop that doesn’t care is a discount coupon: “draw me into your biggest group.”" },
  { kind: 'para', text: "The D and T columns are X-free, and each buys a different simplicity instead. D’s excitation table is its characteristic equation standing still — $D = Q(t+1)$ — so designing a D input is pure transcription: copy the next-state column of the state table straight into the map, no translation layer at all. That is exactly why the pricing experiment below runs on D flip-flops; with D, whatever the maps cost is charged purely to the assignment, not to excitation cleverness. T’s table is the XOR lens, $T = Q \\oplus Q(t+1)$: T is 1 exactly on the two rows where the bit must change, 0 on the two rows where it rests. Toggle when you change, rest when you don’t." },
  { kind: 'para', text: "A quick contact with the machine this lesson has been carrying since the reduction. The survivor’s first row sends $p_0$ to $p_1$ under both inputs, and one of the codes we price below writes $p_0 = 00$ and $p_1 = 01$. On that row the A bit holds 0 while the B bit climbs $0 \\to 1$, and the excitation table reads off the wiring demands instantly: for A, the row $0 \\to 0$ demands $J\\,K = 0\\,X$ (or $S\\,R = 0\\,X$); for B, the row $0 \\to 1$ demands $J\\,K = 1\\,X$. The row leaving $p_5$ under $x = 0$ is a $11 \\to 00$ plunge in that code — both bits take the $1 \\to 0$ row, $X\\,1$ on each. Nothing was re-derived from a characteristic law; the designer looks up. In 6.4 this lookup becomes a production step: an 18-entry excitation census turns a six-state counter’s table straight into JK covers." },
  { kind: 'callout', tone: 'warn', title: 'Do not design from the characteristic table', text: "The classic slip is reading the characteristic table at synthesis time. It answers “what happens if I apply these inputs?” — but the state table has already fixed what must happen; the unknown is the inputs. Design reads the excitation table, transition first. If you catch yourself scanning a characteristic table for a row with your chosen inputs, you are solving the wrong problem in the right table." },
  { kind: 'heading', text: 'State assignment: counting the orbits' },
  { kind: 'para', text: "Reduction left us a four-state machine with lettered names — $p_0$, $p_1$, $p_3$, $p_5$ — and a promise kept: two flip-flops now suffice, because $2^2 = 4$ codes seat four states exactly. But flip-flops hold bits, not letters; they are 1.6’s storage-register idea, now asked to carry a state’s name instead of a data value. The **state assignment** is the decision nobody has made yet: the one-to-one map from the lettered states onto the binary codes carried by the flip-flops we keep. The map cannot touch the machine’s contract — build the next-state logic honestly and the input-output behaviour is the lettered machine’s behaviour, whatever codes ride underneath — but it touches the bill. Which ones land adjacent on the next-state maps decides which ones can be covered together, and adjacency, as 3.1 and 3.2 taught, is money." },
  { kind: 'para', text: "How many ways can the assignment even go? With $m$ flip-flops there are $N = 2^m$ codes, and seating $S$ states in order gives $\\frac{N!}{(N-S)!}$ injections. But most of those are one circuit wearing different labels. Two relabelings leave every gate, every wire and every literal untouched: permuting the flip-flops — which physical chip’s output we happen to call $A$ — folds $m!$ injections into one, and complementing — reading the $\\bar{Q}$ pin instead of the $Q$ pin on any subset of the flip-flops — folds $2^m$ more into one. Divide both out, and only the genuinely distinct assignments remain." },
  { kind: 'derivation', title: 'Counting the distinct assignments', statement: "Seat $S$ lettered states into the $N = 2^m$ codes of $m$ flip-flops, then quotient out the two relabelings that leave the circuit and its cost untouched.", steps: [
    { label: 'Seat the states in order', formula: "\\frac{N!}{(N-S)!}", explanation: "An injection from states to codes: the first state picks any of $N$ codes, the next any of the remaining, and so on for all $S$ states." },
    { label: 'Divide out flip-flop permutations', formula: "\\div\\, m!", explanation: "Relabeling which flip-flop is called A, B, and so on merely renames variables and permutes the functions; the gate structure and its literal count never notice. All $m!$ relabelings of one assignment are one circuit." },
    { label: 'Divide out complementations', formula: "\\div\\, 2^m", explanation: "Reading the complementary pin of any subset of the flip-flops also just renames literals — every expression survives with the same count. Each of the $m$ bits can be complemented or not: $2^m$ choices." },
    { label: 'Apply it to our survivor', formula: "\\frac{4!}{0! \\cdot 2^2 \\cdot 2!} = \\frac{24}{8} = 3", explanation: "Four states, two flip-flops, $N = 4$: exactly 3 distinct assignments — the three the pricing audit below will exhaust." },
  ], result: "Distinct assignments: $\\frac{N!}{(N-S)!\\,2^m\\,m!}$ with $N = 2^m$ — for our four-state machine, exactly 3." },
  { kind: 'formula', name: 'The state-assignment census', latex: "\\frac{N!}{(N-S)!\\;2^{m}\\,m!}\\,,\\quad N = 2^{m}", note: "$N = 2^m$ codes available in $m$ flip-flops, $S$ states to seat; the divisions by $m!$ and $2^m$ quotient out flip-flop permutations and complementations." },
  { kind: 'table', caption: 'The assignment census: distinct assignments as the state count grows, with $N = 2^m$ codes available and both symmetries divided out. Five states is the classic 140.', head: ['States $S$', 'Flip-flops $m$', 'Codes $N$', 'Distinct assignments'], rows: [
    ['4', '2', '4', '3'],
    ['5', '3', '8', '140'],
    ['6', '3', '8', '420'],
    ['7', '3', '8', '840'],
  ] },
  { kind: 'figure', caption: "The assignment-count ladder: the distinct assignments for 4, 5, 6 and 7 states, with the flip-flop count each needs and the arithmetic of $\\frac{N!}{(N-S)!\\,2^m\\,m!}$ with $N = 2^m$. Bar lengths are drawn on a square-root scale — a linear scale would shrink the count 3 to an invisible sliver.", svg: dld63OrbitsSvg() },
  { kind: 'para', text: "Our survivor sits at the polite end of the ladder: exactly 3 distinct assignments, few enough to price exhaustively by hand — and because the three exhaust every orbit, the best of them is not merely the best we found; it is the best there is. The ladder also explains a professional habit. Five states in three flip-flops already means 140 distinct assignments; six means 420; seven means 840. Exhaustive pricing is a dead end almost immediately, and state assignment turns out to be a genuine optimization problem hiding inside a bookkeeping step." },
  { kind: 'callout', tone: 'exam', title: 'The census is a thirty-second mark', text: "Examination papers love this formula. Read off $m$, compute $N = 2^m$, substitute, divide. Six states in three flip-flops: $\\frac{8!}{2!\\,2^3\\,3!} = \\frac{40320}{96} = 420$ — done in half a minute. The trap options are the un-quotiented $\\frac{8!}{2!} = 20160$ and the half-quotiented 2520 (only $2^m$ divided out) or 3360 (only $m!$ divided out). Both halves of the symmetry division must appear, every time." },
  { kind: 'heading', text: 'The pricing table: the same machine, three bills' },
  { kind: 'para', text: "Here is the experiment. Take the reduced machine — the survivor whose table the first half of this lesson earned — and implement it three times over with D flip-flops, once per distinct assignment. D is the honest baseline: its excitation table is bare transcription, so nothing but the coding can influence the cost. For each implementation, read three maps over the variables $(A, B, x)$ — $A$ the high code bit, $B$ the low, $x$ the input — and count the literals in minimal sums of products for $D_A$, for $D_B$, and for the output $z$. In 5.4’s vocabulary the three functions would live together in one PLA, and the assignment chooses how that PLA’s input wires are strung: recoding the states is re-routing its AND plane. The machine is fixed, the behaviour is fixed, only the code moves — watch the bill move with it. The gate census of 2.4 taught us to count literals as the price of wiring; this table is that census applied to memory." },
  { kind: 'table', caption: 'The machine being priced: the four-state survivor of the 6 → 4 reduction, with next state and output $z$ under each input value.', head: ['Present state', 'Next, $x=0$', 'Next, $x=1$', 'Output $z$, $x=0$', 'Output $z$, $x=1$'], rows: [
    ['$p_0$', '$p_1$', '$p_1$', '0', '0'],
    ['$p_1$', '$p_3$', '$p_3$', '0', '0'],
    ['$p_3$', '$p_5$', '$p_5$', '0', '1'],
    ['$p_5$', '$p_0$', '$p_5$', '1', '0'],
  ] },
  { kind: 'para', text: "Assignment 1 is the code you would type first — the states in binary order: $p_0 = 00$, $p_1 = 01$, $p_3 = 10$, $p_5 = 11$. Recoded, the table reads $00 \\to 01$ (either input), $01 \\to 10$, $10 \\to 11$, and $11 \\to 00$ when $x = 0$ but $11 \\to 11$ when $x = 1$; the output still fires on the pair ($p_3$, $x = 1$) and the pair ($p_5$, $x = 0$). Now the maps. $D_A$ carries ones at $\\Sigma m(2,3,4,5,7)$: the $A'B$ pair from the $p_1$ row, the $AB'$ pair from the $p_3$ row, and the lone cell 111, which hitches to its neighbour 101 as $Ax$. Three terms, six literals: $D_A = A'B + AB' + Ax$. $D_B$ carries ones at $\\Sigma m(0,1,4,5,7)$: the $B'$ block swallows four of them and the stray 111 again rides $Ax$, so $D_B = B' + Ax$, three literals. The output’s two ones — cells 101 and 110 — are adjacent to nothing, so each stands alone: $z = AB'x + ABx'$, six literals. Assignment 1’s bill: $6 + 3 + 6 = 15$." },
  { kind: 'para', text: "Assignment 2 is assignment 1 with a single swap — $p_3$ takes 11 and $p_5$ takes 10 — and it wins by a mile. Walk its three maps, and the anatomy of the win is visible." },
  { kind: 'example', title: 'Illustration 2. Walk assignment 2’s three maps to the 3/1/6 covers', steps: [
    "Take the recoded table: $00 \\to 01$ (either input), $01 \\to 11$, $11 \\to 10$, and $10 \\to 00$ when $x = 0$ but $10 \\to 10$ when $x = 1$; the output still fires on ($p_3$, $x = 1$) and ($p_5$, $x = 0$), now cells 111 and 100.",
    "Now the $D_B$ map. The B bit climbs to 1 exactly on the rows leaving $p_0$ and $p_1$ — cells 000, 001, 010 and 011, which is $\\Sigma m(0,1,2,3)$. That is one clean block: the whole $A = 0$ half of the map. So $D_B = A'$ — ONE literal, a single wire.",
    "So, for $D_A$: its ones land at $\\Sigma m(2,3,5,6,7)$. The four $B = 1$ cells (010, 011, 110, 111) fold into the single literal $B$, and the leftover cell 101 joins 111 in the pair $Ax$. Hence $D_A = B + Ax$, three literals.",
    "Check $z$: its ones sit at cells 100 and 111, which differ in two positions — too far apart to pair with each other — and each of their map neighbours is a 0, so both stand alone: $z = AB'x' + ABx$, six literals, the same bill the output charged in assignment 1.",
    "Hence assignment 2 costs $3 + 1 + 6 = 10$ literals. The input-output behaviour is indistinguishable from assignment 1’s; a third of its next-state logic has simply vanished into the coding.",
  ], answer: "$D_A = B + Ax$ (3 literals), $D_B = A'$ (1 literal), $z = AB'x' + ABx$ (6 literals) — total 10, the winner." },
  { kind: 'para', text: "The third orbit swaps the other way: $p_1$ takes 11 while $p_3$ takes 01 (and $p_5$ slides to 10). The recoded table now reads $00 \\to 11$, $11 \\to 01$, $01 \\to 10$, and $10 \\to 00$ or $10 \\to 10$ by the input. The $D_A$ map gets lucky — its ones at $\\Sigma m(0,1,2,3,5)$ give the $A'$ block four cells and let the stray 101 pair with 001 as $B'x$: $D_A = A' + B'x$, three literals. But $D_B$ pays for the swap: its ones at $\\Sigma m(0,1,6,7)$ are two separated pairs, $A'B'$ and $AB$, four literals. The output’s two ones — cells 011 and 100 — are maximally separated and stand alone again: $z = A'Bx + AB'x'$, six. Assignment 3’s bill: $3 + 4 + 6 = 13$." },
  { kind: 'table', caption: 'The pricing table: literal counts for the reduced machine under D flip-flops, all three distinct assignments audited (totals in bold).', head: ['Assignment', 'Codes for $p_0, p_1, p_3, p_5$', '$D_A$', '$D_B$', '$z$', 'Total'], rows: [
    ["1 — binary order", '00 · 01 · 10 · 11', "$A'B + AB' + Ax$ (6)", "$B' + Ax$ (3)", "$AB'x + ABx'$ (6)", '**15**'],
    ['2 — the swap', '00 · 01 · 11 · 10', "$B + Ax$ (3)", "$A'$ (1)", "$AB'x' + ABx$ (6)", '**10**'],
    ['3 — the other swap', '00 · 11 · 01 · 10', "$A' + B'x$ (3)", "$A'B' + AB$ (4)", "$A'Bx + AB'x'$ (6)", '**13**'],
  ] },
  { kind: 'para', text: "The three totals differ, and that difference is itself evidence: two codes drawn from the same orbit would bill identically, so 15, 10 and 13 certify that these really are the three distinct assignments the census promised. Same machine, same behaviour, same flip-flops — a third of the logic saved or wasted on the coding alone." },
  { kind: 'figure', caption: "The pricing triptych: the same four-state machine built three times over with D flip-flops, one panel per distinct assignment. The literal bills read 15, 10 and 13; the middle panel’s swap of codes between $p_3$ and $p_5$ collapses $D_B$ to the single literal $A'$ — and wins.", svg: dld63PricingSvg() },
  { kind: 'para', text: "Look closely at what the winner did. Under assignment 2, the B bit of the code answers the question “is the machine still in the front half of its chain?” — $p_0$ and $p_1$ are exactly the states with $A = 0$, every transition out of that half lands on a state with $B = 1$, and no transition out of the back half ever does. So “B will be 1 next” condenses to “A is 0 now”: $D_B = A'$, one literal, one wire. The next-state function was not simplified — it was encoded away. Even $D_A$’s three literals have a plain reading: $B + Ax$ says “A is 1 next when the machine is leaving a middle state ($B = 1$ — the $p_1$ and $p_3$ rows) or when $p_5$ holds its ground under $x = 1$.” The coding is the logic." },
  { kind: 'callout', tone: 'insight', title: 'The coding is the logic', text: "A state assignment is not a nameplate; it is a layer of combinational design. Assignment 2 placed the chain’s first two states in the $A = 0$ half of the code space, and the next-state map paid for that structure with a one-literal function, $D_B = A'$. The cheapest gate is the one the encoding makes unnecessary: the flip-flop’s next-state logic was designed by the choice of codes, before a single K-map was read." },
  { kind: 'para', text: "Two honest footnotes close the audit. First, the output never moved: in all three orbits the two cells carrying $z = 1$ — the pair ($p_3$, $x = 1$) and the pair ($p_5$, $x = 0$) — stayed mutually isolated on the map, so the z bill held at six literals every time; in this machine the coding buys next-state logic, not output logic. Second, the exhaustiveness itself is the lesson: four states in two flip-flops admit exactly three distinct assignments, so pricing the three is a complete search, and 10 is the proven minimum among D-flip-flop implementations of this machine in minimal two-level form — not the best we found, the best there is. That luxury dies fast. Five states already means 140 assignments, seven means 840, and no procedure known to the trade guarantees the minimum. The working engineer reaches for heuristics — give states that share a next state adjacent codes, give states with a common predecessor adjacent codes — and then verifies the result with 6.2’s analysis procedure. State assignment is a genuine optimization problem wearing a flip-flop costume, and nobody has a general shortcut." },
  { kind: 'para', text: "One last bookkeeping note. Our survivor seats all four of its flip-flop codes — four states, four codes, nothing spare — so this particular machine has no unused states to worry about. The moment $S$ falls below $2^m$, spare codes appear, and what the built circuit does if it ever lands in one becomes a live question: self-correction or lockout. That audit belongs to the final third of this lesson, and 6.4’s counters will live entirely inside it." },
  { kind: 'terms', items: [
    { term: 'Excitation table', def: "the design-time lookup of a flip-flop: for each transition $Q \\to Q(t+1)$, the input values that produce it, with X where an input has no influence." },
    { term: 'State assignment', def: "the one-to-one mapping of a machine’s $S$ lettered states onto distinct binary codes carried by its $m$ flip-flops, where $2^m \\ge S$." },
    { term: 'Distinct assignments', def: "assignments counted up to flip-flop permutation and complementation: $\\frac{N!}{(N-S)!\\,2^m\\,m!}$ with $N = 2^m$ — 3 for four states in two flip-flops, 140 for five in three." },
    { term: 'Literal cost', def: "the bill of an implementation: the count of literals in the minimal sum-of-products forms of the flip-flop input functions and the output function." },
  ] },
]

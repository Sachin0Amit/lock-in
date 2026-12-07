import type { Block } from '../../../src/data/library/types'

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
  const neutral = '#475569'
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
  const neutral = '#475569'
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
  { kind: 'para', text: "The SR latch of the previous section is an honest device but an undisciplined one: it acts the instant its inputs move, and in a system of many latches the inputs move at many different instants for many different reasons. The synchronous discipline that section 1 promised asks for stricter behaviour — memory elements that stand still between pulses and step together when the clock says step. The repair costs two AND gates. Gate $S$ with the clock and $R$ with the clock, and feed the two gated signals into the latch's inputs: while $CP = 0$ the latch sees the hold pair $00$ no matter what the outside world is doing, and the bit is frozen; while $CP = 1$ the gates open and the latch receives $S$ and $R$ verbatim, transparent exactly as in section 2 — but only for as long as the pulse lasts. This is the **clocked RS flip-flop**, and every member of the family surveyed in this section is the same skeleton plus one engineering decision about the forbidden pair. The census will take four positions on that pair in turn: forbid it, wire it unreachable, redefine it, and embrace it." },
  { kind: 'callout', tone: 'definition', title: 'Characteristic table, characteristic equation', text: "A flip-flop's **characteristic table** states its law in the forward direction: the inputs and the present state $Q$ on the left, the next state $Q(t+1)$ on the right, one row per combination. The **characteristic equation** compresses the same law into a single Boolean expression for $Q(t+1)$. The two are one object in two dresses — precisely the relationship 2.3 established between a truth table and its canonical sum of products, now with the state variable $Q$ standing among the inputs." },
  { kind: 'para', text: "The clocked RS takes the first position: forbid. Its characteristic table has four rows, three of them peaceful. $SR = 00$ holds the bit — the memory row, the whole point of the device. $SR = 01$ clears, driving $Q$ to 0; $SR = 10$ sets, driving $Q$ to 1. The fourth row is the disgraced pair: $SR = 11$ is forbidden, because during the pulse it forces both outputs low — the invalid NOR condition of section 2 — and when the clock drops, both gated inputs return to $00$ together, which is exactly the release race we met there. Count the census honestly in the full $(Q, S, R)$ space: eight combinations, six legal, and exactly two rows carrying $S = R = 1$ — one at each present state. On the six legal rows the law $Q(t+1) = S + R'Q$ holds throughout; on the two illegal ones the device has no answer at all." },
  { kind: 'table', caption: 'The clocked RS characteristic table, compressed to four input pairs. Expanded over (Q, S, R) the law Q(t+1) = S + R′Q holds on all 6 legal rows; exactly 2 rows carry the forbidden pair S = R = 1.', head: ['S', 'R', 'Q(t+1)', 'reads as'], rows: [
    ['0', '0', '$Q$', 'hold — the memory row'],
    ['0', '1', '0', 'clear'],
    ['1', '0', '1', 'set'],
    ['1', '1', '?', 'forbidden: forces Q = Q′ = 0 during the pulse, then the release race'],
  ] },
  { kind: 'derivation', title: 'Reading the RS characteristic equation off the map', statement: 'Compress the six legal rows of the clocked RS law into one Boolean expression for the next state, over the three variables S, R and Q.', steps: [
    { label: 'Mark the 1-cells', formula: "Q(t+1) = \\Sigma m(1,4,5) \\text{ over } (S,R,Q)", explanation: 'Expand the table over $(S, R, Q)$. Set fires from either present state — cells 100 and 101. Hold-at-1 keeps a stored 1 — cell 001, the pair $SR = 00$ sitting at $Q = 1$. That is three 1-cells among the six legal ones.' },
    { label: 'Enter the forbidden pair as X', formula: "X \\text{ at } m(6,7)", explanation: "The two cells with $S = R = 1$ are never visited by a legal input, so they enter the map as don't-cares — 3.4's X reappearing as the forbidden input combination. A cover may recruit them; the constraint itself stays in force." },
    { label: 'Group the S column', formula: "\\{4,5,6,7\\} \\Rightarrow S", explanation: 'The two set cells sit in the $S = 1$ column together with that column’s two X’s, so the whole column folds into the single literal $S$ — one group, one literal, two 1-cells and two don’t-cares swallowed.' },
    { label: 'Pair the leftover 1', formula: "\\{1,5\\} \\Rightarrow R'Q", explanation: "The hold-at-1 cell 001 has no 1-neighbour left inside the legal region, but it pairs with the set cell 101 across the $S$ boundary: both have $R = 0$ and $Q = 1$, so the pair reads $R'Q$. Nothing further is needed." },
  ], result: "The clocked RS characteristic equation: $Q(t+1) = S + R'Q$, valid under the standing constraint $SR = 0$ — three 1-cells, two don't-cares, one equation." },
  { kind: 'equation', latex: "Q(t+1) = S + R'Q \\quad \\text{with the constraint } SR = 0", note: 'The characteristic equation of the clocked RS flip-flop. The constraint is part of the law: the pair $S = R = 1$ must never be applied, or the release race of section 2 returns at the end of every pulse.' },
  { kind: 'para', text: "Table and equation are the same law seen twice, and the trade between them is 2.3's trade. The table is exhaustive — every row visible, nothing to remember; the equation is compact — one line a synthesis tool can substitute into and simplify. When a later lesson wires a counter, it is the equations that get manipulated; when you meet an unfamiliar flip-flop in an examination, it is the table you write first to see what the device is claiming." },
  { kind: 'para', text: "The same map craft — 3.1 and 3.2's readings, now with $Q$ among the variables — finishes the rest of the family in one line apiece. The D map over $(D, Q)$ carries ones at $\\Sigma m(2,3)$, the whole $D = 1$ column, which collapses to the single literal $D$: the shortest law in the family. The JK map over $(J, K, Q)$ carries ones at $\\Sigma m(1,4,5,6)$; the pair $\\{4,6\\}$ reads $JQ'$ and the pair $\\{1,5\\}$ reads $K'Q$, reproducing the JK equation from the map without any substitution at all. The T map over $(T, Q)$ carries ones at $\\Sigma m(1,2)$ — the two diagonal cells — and no single group can swallow them: the honest two-pair read is $T'Q + TQ'$, which is exactly the XOR $T \\oplus Q$ wearing its sum-of-products work clothes. Four maps, four equations, one craft." },
  { kind: 'para', text: "The second position: wire the pair unreachable. Bolt one inverter between the two input lines, and the forbidden combination stops being a rule violation — it becomes a physical impossibility. A single external line $D$ drives $S$ directly and $R$ through the inverter, so the skeleton forever receives $01$ or $10$ and the pair $11$ cannot be built from outside. While $CP = 1$ the device is transparent: whatever $D$ reads is what $Q$ becomes, which is why it is called the data latch. The characteristic law shrinks to a shadow of the RS one: over all four $(Q, D)$ rows the next state equals the data — $Q(t+1) = D$, on 4 out of 4 — and $Q$ has vanished from the right-hand side entirely. The D law is the family's only equation that forgets the present state: pure transcription, memory as a copying clerk. That is exactly the behaviour 1.6's storage register wanted — a bank of D flip-flops on one clock line is a register that takes a word per pulse, which is where chapter 7 picks the idea up and never puts it down. Chapter 5's ROM was the opposite trade, logic pretending to be memory; the D latch is memory proper, one bit per device." },
  { kind: 'table', caption: 'The D characteristic table over all four (Q, D) rows: the next state is the data, whatever the present state — the law that forgets Q.', head: ['D', 'Q', 'Q(t+1)', 'reads as'], rows: [
    ['0', '0', '0', 'holds 0'],
    ['0', '1', '0', 'clears'],
    ['1', '0', '1', 'sets'],
    ['1', '1', '1', 'holds 1'],
  ] },
  { kind: 'para', text: "The third position is the boldest: redefine the pair. Keep the RS skeleton, but gate the inputs by the state itself — drive the skeleton with $S = JQ'$ and $R = KQ$, so the flip-flop can only ever be asked to set while it is presently 0, and only ever be asked to clear while it is presently 1. Now interrogate the old forbidden pair $J = K = 1$: with $Q = 0$ the set gate opens ($S = Q' = 1$) and the clear gate stays shut ($R = Q = 0$), so the device sets; with $Q = 1$ the roles swap and it clears. From either state, the pair that used to be a defect delivers the complement. The conflict became an instruction: **toggle**. The construction is certified on all eight rows — gating $S = JQ'$, $R = KQ$ inside the SR skeleton removes the illegal pair outright." },
  { kind: 'derivation', title: 'Deriving the JK characteristic equation', statement: 'Substitute the gated inputs S = JQ′ and R = KQ into the RS characteristic equation and simplify — the whole refinement in one line of algebra.', steps: [
    { label: 'Substitute the gating', formula: "Q(t+1) = S + R'Q = JQ' + (KQ)'Q", explanation: 'The gated skeleton still obeys the RS law; replacing $S$ and $R$ by their gated expressions is a change of notation, not of behaviour.' },
    { label: 'Open the complement', formula: "(KQ)' = K' + Q'", explanation: "De Morgan from chapter 2 — the complement of a product is the sum of the complements." },
    { label: 'Distribute and absorb', formula: "Q(t+1) = JQ' + (K' + Q')Q = JQ' + K'Q", explanation: "The distribution leaves the cross term $Q'Q$ — the impossible product, 0 in both states — which vanishes without ceremony. What survives is two terms: $J$ gated by the complement of the present state, $K'$ gated by the present state itself." },
    { label: 'Count the legal rows', formula: "\\text{all 8 rows of } (J,K,Q) \\text{ legal}", explanation: 'Nothing in the result requires a constraint: $JK = 00$ holds, $01$ clears, $10$ sets, and $11$ toggles — the two toggle rows being $110 \\to 1$ and $111 \\to 0$. Every one of the eight combinations is legal; the JK law needs no asterisk.' },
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
  { kind: 'para', text: "The fourth position: embrace the toggle and drop everything else. Tie the two inputs together — $J = K = T$, T for toggle — and the JK collapses to a one-input device with exactly two instructions. $T = 0$ is the hold pair $JK = 00$; $T = 1$ is the toggle pair $11$; and since there is only one input wire, no other combination exists. The characteristic table has four rows and every one is legal: $Q(t+1) = T \\oplus Q$, on 4 out of 4 — the XOR of 2.4's gate census promoted from arithmetic to memory. A flip-flop that complements on command is the counter's atom: 6.4's reflected-Gray counter and the binary counters of chapter 7 are columns of T flip-flops whose toggle inputs are told, bit by bit, exactly when to flip." },
  { kind: 'table', caption: 'The T characteristic table: four rows, all legal — the XOR law Q(t+1) = T ⊕ Q in tabular form.', head: ['T', 'Q', 'Q(t+1)', 'reads as'], rows: [
    ['0', '0', '0', 'hold'],
    ['0', '1', '1', 'hold'],
    ['1', '0', '1', 'toggle'],
    ['1', '1', '0', 'toggle'],
  ] },
  { kind: 'figure', caption: 'The family strip, one panel per member: the clocked RS forbids the pair 1·1 (the red row), the D pre-wires it unreachable with one inverter, the JK redefines it as the toggle row (green) by gating S = JQ′ and R = KQ, and the T ties J = K into a single toggle input. Censuses: 6 legal + 2 forbidden rows for the RS, 4/4 for the D with Q ignored, 8/8 for the JK, 4/4 for the T.', svg: dld61CharFamilySvg() },
  { kind: 'para', text: "Stand back and the census reads as one argument told four ways, priced in three currencies. The RS keeps the pair forbidden and pays in constraints — every user of the device must promise $SR = 0$. The D buys its safety by construction and pays in expressiveness: one input can write any bit but cannot toggle on demand. The JK buys the same safety by redirection and pays in wiring: two AND terms inside the skeleton. The T specialises the JK and pays in range: it holds or complements, but cannot set or clear a chosen value in one step. Two ideas organise the whole family — gate by Q, the JK gating that kills the illegal pair, and XOR feeding, the toggle — and they are load-bearing ideas: they return as the two recurring tricks of the eight-route conversion census later in this lesson, and again as the design engines of 6.4's counter flagship." },
  { kind: 'formula', name: 'The characteristic quartet', latex: "\\begin{aligned} \\text{RS: }&\\ Q(t+1) = S + R'Q, \\quad SR = 0 \\\\ \\text{D: }&\\ Q(t+1) = D \\\\ \\text{JK: }&\\ Q(t+1) = JQ' + K'Q \\\\ \\text{T: }&\\ Q(t+1) = T \\oplus Q \\end{aligned}", note: 'The four laws of the clocked family, in census order: forbid the pair, wire it away, redefine it, embrace it.' },
  { kind: 'callout', tone: 'exam', title: 'The quartet is thirty-second marks', text: "The GATE Digital Logic section asks characteristic equations by name, and the answers are exactly the quartet: RS $Q(t+1) = S + R'Q$ with the constraint $SR = 0$; D $Q(t+1) = D$; JK $Q(t+1) = JQ' + K'Q$; T $Q(t+1) = T \\oplus Q$. Two traps recur. An RS answer without the constraint is claiming two rows the device cannot honour — the pair $S = R = 1$ is indeterminate, and the examiner knows that you know. And a JK answer with the primes swapped — $JQ + K'Q'$ — is the classic near-miss: re-derive it from the gating $S = JQ'$, $R = KQ$ rather than trusting memory under pressure." },
  { kind: 'heading', text: 'Triggering: the timing problem' },
  { kind: 'para', text: "The census gave every member a law — and every law quietly assumed it would be consulted once per pulse. The characteristic equations answer what; they are silent about when, and when is exactly where the level-triggered family breaks. A clocked JK as built so far is level-triggered: its input gates stand open for the entire stretch that $CP = 1$, so its law holds continuously through the pulse, not at one instant of it. Load the toggle pair $J = K = 1$ and hold the clock high, and the device complements — after which its own fresh output feeds back around the input gates and complements it again, once per trip around the loop, once every propagation delay $\\Delta t$. The output does not settle; it races. This is the race-around condition, and it is not an exotic corner case: it is what happens on every pulse, to every level-triggered JK that is asked to count." },
  { kind: 'table', caption: 'The race-around witness: a level-triggered JK with J = K = 1 and CP held high, starting from Q = 0 — the state after each propagation delay Δt around the feedback loop.', head: ['Propagation deltas elapsed', '1', '2', '3', '4', '5'], rows: [
    ['Q after each delta', '1', '0', '1', '0', '1'],
  ] },
  { kind: 'para', text: "Five deltas in, the flip-flop has been 1, 0, 1, 0, 1 — and the bit that survives is whichever value the state happened to hold when the clock finally dropped. At five deltas the survivor is 1; shave one propagation delay off the pulse and the survivor is 0. A memory device whose stored bit depends on the nanosecond width of a pulse is not a memory device; it is a coin flip with a clock input. The race needs three ingredients at once: a level-sensitive trigger, the toggle pair $J = K = 1$ on the inputs, and a pulse wider than the loop propagation delay. The second cannot be surrendered without giving up the toggle instruction — the whole reason the JK exists — so the cures attack the first and the third." },
  { kind: 'callout', tone: 'warn', title: 'When the characteristic table lies', text: "Every characteristic table in this lesson silently assumes one update per clock pulse. A level-triggered flip-flop under a wide pulse does not make one update — it makes one per propagation delay, and the table's promise dissolves. The table is not wrong; the clocking is. Timing discipline is what buys the characteristic table the right to speak at all — which is why the rest of this section exists." },
  { kind: 'list', items: [
    "**Cure i — pulse-width discipline:** keep $CP$ high for less than one loop delay $\\Delta t$, so the feedback cannot complete a second complement. Fragile.",
    "**Cure ii — the master-slave construction:** two flip-flops and an inverter; the sample and the publication move to opposite flanks of the pulse. One transition per pulse by structure.",
    "**Cure iii — edge-triggering:** respond to the transition itself, not the level; sample once at the edge, then go deaf.",
  ] },
  { kind: 'para', text: "Every beginner invents cure i, and every professional retires it. If $CP$ stays high for less than one propagation delay around the loop, the feedback cannot finish a second complement before the gates close — at most one toggle survives, which is all the table ever promised. The arithmetic works on paper and fails in the field, because $\\Delta t$ is not a number: it drifts with temperature, supply voltage, loading and the individual die. A machine that stores bits correctly only while its clock pulses are narrower than its own gate delays has a race wired in, waiting for a hot day. The discipline survives only where a dedicated narrow-pulse generator sits beside each flip-flop; as a general clocking scheme it was retired with good reason, and the two structural cures took its place." },
  { kind: 'para', text: "Cure ii buys one transition per pulse with structure, not timing. Cascade two flip-flops: the first — the **master** — is clocked by $CP$ itself; the second — the **slave** — is clocked by $CP$ inverted. Call the master's output $Y$ and the slave's $Q$. At the positive edge the master opens and takes its sample — $Y$ steps after the master's propagation delay — while the slave is held frozen by the inverted clock, so $Q$, the only output the outside world sees, does not move. When $CP$ falls, the master disables and the slave opens, copying $Y$ into $Q$ at the negative edge. The world-visible output can change only at that negative edge — and by then the assembly's input gates are already shut, so nothing the output's movement does to the inputs can race back inside. Whatever the gate delays happen to be that day, one pulse delivers exactly one visible transition. Devices built this way are also called pulse-triggered: the sample is taken on one flank, the publication on the other, and the whole pulse is consumed between them." },
  { kind: 'figure', caption: 'The master-slave timeline as three aligned waveforms: CP pulses once; the master output Y samples at the positive edge — after its propagation delay Δ — and holds for the rest of the pulse; the slave output Q copies Y at the negative edge, after its own delay, and then rests. The five snapshot triples read (CP, Y, Q) = 000, 110, 110, 011, 011 — the pulse width cannot change the story.', svg: dld61TimelineSvg() },
  { kind: 'derivation', title: 'Walking the five snapshots', statement: 'Read the pinned timeline (CP, master Y, slave Q) = 000 → 110 → 110 → 011 → 011 and check that each step is forced by the construction, not by any delay.', steps: [
    { label: 'Snapshot 1 — before the pulse', formula: "(CP,Y,Q) = 000", explanation: '$CP = 0$: the master is disabled, so $Y$ rests; the slave is enabled, but there is nothing new to copy, so $Q$ rests with it.' },
    { label: 'Snapshot 2 — the positive edge', formula: "(CP,Y,Q) = 110", explanation: 'CP rises and the master opens, sampling its input — here a 1 — into $Y$ after its propagation delay. The slave is still gated shut, so $Q$ has not moved. The outside world sees nothing yet.' },
    { label: 'Snapshot 3 — CP still high', formula: "(CP,Y,Q) = 110", explanation: 'The pulse continues and the master holds its sample: the master’s output cannot loop back through $Q$ — the slave is frozen — so no feedback path reaches it while the clock is up. The repeated triple is the entire point: however wide the pulse, the master samples once.' },
    { label: 'Snapshot 4 — the negative edge', formula: "(CP,Y,Q) = 011", explanation: 'CP falls: the master disables, the slave opens, and $Y = 1$ is copied into $Q$ after the slave’s delay. The world-visible output moves exactly once, at the negative edge — snapshot 3’s $Q = 0$ becomes 1 with the clock already low.' },
    { label: 'Snapshot 5 — between pulses', formula: "(CP,Y,Q) = 011", explanation: 'The assembly is inert until the next pulse: the master cannot sample, the slave has already copied. The triple repeats, and the next pulse replays the same five-step walk.' },
  ], result: 'One pulse, one sample, one visible transition: the timeline 000 → 110 → 110 → 011 → 011 is the race-around condition dissolved by structure rather than by luck.' },
  { kind: 'para', text: "The construction also answers the feedback question, and the answer is its finest property. In a real sequential circuit the flip-flop's output feeds the combinational logic that computes its own $J$ and $K$ — so the instant $Q$ moves, the inputs may move with it, at the very same negative edge. The master-slave is indifferent: its sample was taken at the positive edge and is already locked away, so inputs may change at the same edge the output changes and the captured bit does not care. One honest footnote: in the classic master-slave the master is itself level-sensitive for the whole of $CP = 1$, so an input that changes mid-pulse can still be caught by a still-open master — the ones-catching habit. Our timeline fed the master a steady 1, so the question never arose; when it matters, the third cure is waiting." },
  { kind: 'para', text: "Cure iii changes what the device listens to. An **edge-triggered** flip-flop responds to the transition of $CP$, not to its level: it captures the input values current at the instant of the edge, and afterwards — even with $CP$ still high — its input gates are dead. The race-around witness becomes harmless: hold $J = K = 1$ across a dozen pulses and the device toggles exactly once per edge, once per pulse, because mid-pulse changes are locked out by construction. The price is a pair of obligations on the input, both stated relative to the edge. The **setup time** is the interval before the edge during which the input must already be stable; the **hold time** is the interval after the edge during which it must remain stable. Violate either and the capture is unreliable — the device may take the old value, the new one, or teeter between them, a failure with the same ancestry as the release race of section 2. Setup and hold are the edge-triggered descendants of the pulse-width constraint, with one decisive difference: they are specifications with margins a designer can verify and meet, not races to be lost on a hot day." },
  { kind: 'figure', caption: 'The triggering triptych, one clock story in three stacked panels. Top: the level-triggered JK with J = K = 1 races 1, 0, 1, 0, 1 across a wide pulse, the surviving bit decided by the pulse width. Middle: the master-slave pair — the master samples at the positive edge, the frozen slave publishes one transition at the negative edge. Bottom: the edge-triggered device samples once at the transition, and mid-pulse input changes are locked out.', svg: dld61TriptychSvg() },
  { kind: 'para', text: "Which transition does the listening? Both kinds are manufactured. A **positive-edge** device captures on the $0 \\to 1$ transition of $CP$; a **negative-edge** device captures on the $1 \\to 0$. The schematic notation settles the question without a word of text. On a flip-flop symbol, the clock input carries the **dynamic indicator** — a small triangle pointing into the body of the symbol — marking that input as transition-operated rather than level-operated. Add the standard negation bubble outside the triangle and the selection inverts: triangle alone reads positive-edge; bubble-plus-triangle reads negative-edge — the same bubble that turned an AND into a NAND in chapter 2's gate symbols, doing the same job on a timing flank. Read the symbol before wiring: a board designed for positive edges and populated with negative-edge devices does not fail subtly — it clocks on the wrong flank of every pulse, and 6.2's analysis procedure will trace exactly where the state walk goes wrong." },
  { kind: 'callout', tone: 'insight', title: 'Three cures, one invariant', text: "Each cure restores the same quiet guarantee the characteristic table assumed all along: one update per clock pulse. Pulse-width discipline buys it with arithmetic on gate delays — fragile, because delays drift. The master-slave buys it with structure — sample on one flank, publish on the other, and no delay in the chain can produce a second transition. Edge-triggering buys it with capture — listen to the transition, then go deaf. The last two are robust for the same deep reason: their correctness never consults a propagation delay at all." },
  { kind: 'para', text: "One loose end remains before this lesson turns to its final craft. Everything a flip-flop does so far needs a clock — but a digital system must begin somewhere, and on power-up the flip-flops hold whatever the silicon happens to deliver. The **direct inputs**, preset and clear, are the override that reaches past the clock entirely, and they are the next section's subject: the override census, the master-reset ritual that gives every state machine in this book its start state, and the reason a direct clear must reach both the master and the slave. After that, the conversion census — building any flip-flop out of any other — closes the lesson, and Computer Organization and Architecture will receive these devices as the state holders of the register-transfer machine." },
  { kind: 'terms', items: [
    { term: 'Characteristic table', def: "a flip-flop's forward law: the inputs and the present state $Q$ in, the next state $Q(t+1)$ out, one row per combination." },
    { term: 'Characteristic equation', def: "the same law as one Boolean expression — RS $Q(t+1) = S + R'Q$ with $SR = 0$; D $Q(t+1) = D$; JK $Q(t+1) = JQ' + K'Q$; T $Q(t+1) = T \\oplus Q$." },
    { term: 'JK refinement', def: "gating the RS skeleton with $S = JQ'$ and $R = KQ$ so the forbidden pair becomes the toggle instruction — the illegal pair removed, all 8 rows legal." },
    { term: 'Race-around condition', def: "level-triggered JK with $J = K = 1$ and CP high for longer than the loop delay: $Q$ complements once per propagation delay — the witness 1, 0, 1, 0, 1 — and the final value depends on how long CP stayed high." },
    { term: 'Master-slave flip-flop', def: "two cascaded flip-flops, the slave clock-inverted: the master samples at the positive edge, the slave publishes at the negative edge — one transition per pulse, and inputs may change at the same edge the output does." },
    { term: 'Setup and hold time', def: "the intervals before and after the triggering edge during which an edge-triggered input must stay stable for a reliable capture." },
    { term: 'Dynamic indicator', def: "the triangle on a flip-flop's clock input marking edge operation; with a bubble outside it, negative-edge triggering." },
  ] },
]

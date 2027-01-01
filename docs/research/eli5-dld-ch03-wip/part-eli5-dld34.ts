
// ==================== seat 3.4 — part-dld34-a.ts ====================

/* ------------------------------------------------------------------ */
/* Seat 3.4 — Don't-Cares and the Tabulation Method                   */
/* part a: SVG builders + first third (incompletely specified         */
/* functions; the BCD flagship priced twice)                          */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* SVG builders — self-contained, house palette, no cross-file imports */
/* ------------------------------------------------------------------ */

export function dld34BcdDcMapSvg(): string {
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const INK = '#1e293b', MUT = '#64748b', ACC = '#2563eb', AC2 = '#7c3aed',
    SUC = '#059669', WAR = '#d97706'
  const rows = ['00', '01', '11', '10']
  const cols = ['00', '01', '11', '10']
  const cw = 38, ch = 36
  const gx = 44, gy = 42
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
    o.push(`<text x="${gx + gw + 8}" y="${gy - 8}" font-size="12" fill="${MUT}" ${halo}>B1B0</text>`)
    for (let r = 0; r < 4; r++)
      o.push(`<text x="${gx - 8}" y="${gy + r * ch + ch / 2 + 4}" font-size="12" fill="${MUT}" text-anchor="end" ${halo}>${rows[r]}</text>`)
    o.push(`<text x="${gx - 8}" y="${gy - 8}" font-size="12" fill="${MUT}" text-anchor="end" ${halo}>B3B2</text>`)
    // geometry first (cell rects, grid frame, group outlines), THEN the cell
    // labels — the house halo law lets the minterm id and value interrupt
    // every outline painted beneath them instead of being cut by it
    const cellTexts: string[] = []
    for (let r = 0; r < 4; r++)
      for (let c = 0; c < 4; c++) {
        const m = midOf(r, c)
        const x = gx + c * cw, y = gy + r * ch
        const v = val(m)
        o.push(`<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="none" stroke="${MUT}" stroke-width="1"/>`)
        cellTexts.push(`<text x="${x + 4}" y="${y + 15}" font-size="12" fill="${v === '1' ? INK : MUT}" ${halo}>${m}</text>`)
        const vf = v === '1' ? INK : v === 'X' ? WAR : MUT
        const vw = v === '0' ? '400' : '700'
        cellTexts.push(`<text x="${x + cw / 2}" y="${y + 30}" font-size="14" font-weight="${vw}" fill="${vf}" text-anchor="middle" ${halo}>${v}</text>`)
      }
    o.push(`<rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" fill="none" stroke="${INK}" stroke-width="1.5"/>`)
    for (const g of groups) {
      const x = gx + g.c0 * cw + g.inset, y = gy + g.r0 * ch + g.inset
      const w = (g.c1 - g.c0 + 1) * cw - 2 * g.inset, h = (g.r1 - g.r0 + 1) * ch - 2 * g.inset
      o.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="none" stroke="${g.color}" stroke-width="2"/>`)
    }
    o.push(...cellTexts)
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

  const leftVal = (m: number) => (m >= 5 && m <= 9 ? '1' : '0')
  const rightVal = (m: number) => (m >= 5 && m <= 9 ? '1' : m >= 10 ? 'X' : '0')

  const left = panel(
    28,
    "X's refused — the pure function",
    'the six unused words read as 0',
    leftVal,
    [
      { r0: 1, r1: 1, c0: 1, c1: 2, color: WAR, inset: 3 },
      { r0: 1, r1: 1, c0: 2, c1: 3, color: AC2, inset: 7 },
      { r0: 3, r1: 3, c0: 0, c1: 1, color: ACC, inset: 3 },
    ],
    [
      { color: WAR, label: "x'yw" },
      { color: AC2, label: "x'yz" },
      { color: ACC, label: "xy'z'" },
    ],
    '3 pairs · 9 literals',
    'the answer on rows 10–15 is a hard 0',
  )
  const right = panel(
    304,
    "X's spent as 1s — the dc budget",
    'the same six words read as X',
    rightVal,
    [
      { r0: 2, r1: 3, c0: 0, c1: 3, color: ACC, inset: -3 },
      { r0: 1, r1: 2, c0: 2, c1: 3, color: AC2, inset: 4 },
      { r0: 1, r1: 2, c0: 1, c1: 2, color: SUC, inset: 8 },
    ],
    [
      { color: ACC, label: 'B3 (octet)' },
      { color: AC2, label: 'B2B1' },
      { color: SUC, label: 'B2B0' },
    ],
    '1 octet + 2 quads · 5 literals',
    'the six Xs saved 4 literals',
  )

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 300" role="img" aria-label="Two four-variable Karnaugh maps of the BCD greater-than-4 detector F = Sigma(5,6,7,8,9). Left map: the six unused code words 10 through 15 forced to 0, covered by the three pairs x'yw, x'yz and xy'z' totalling 9 literals. Right map: the same six cells marked X and spent as 1s, with the octet B3 spanning rows B3B2 = 11 and 10 plus the quads B2B1 and B2B0, totalling 5 literals." font-family="${F}">
${left}
${right}
</svg>`
}

/* ------------------------------------------------------------------ */
/* Lesson 3.4 — part a: incompletely specified functions; the         */
/* BCD flagship priced twice                                          */
/* ------------------------------------------------------------------ */

export const blocks34a: Block[] = [
  { kind: 'heading', text: 'Missing Answers: Incompletely Specified Functions' },

  {
    kind: 'para',
    text: "Play a tiny game first. A teacher asks a question at every seat in a room, and every seat must answer — 0 or 1. Every function minimized so far in this unit worked like that room: for each of the $2^n$ input combinations the specification demanded a definite answer, and the map method of lessons 3.1 and 3.2 charged us honestly for every answer. But real specifications are rarely so generous. A decimal digit stored in four bits as BCD — lesson 1.6's code — fills only ten of the sixteen seats. The other six, 1010 through 1111, never reach the circuit at all, because no working counter, keypad or register will ever emit them. If such a word arrives anyway, the system around us has already failed, and no output we choose there can make the failure worse. So the specification stays silent on those six rows. What may we do there? Almost anything — and this lesson is about **spending** that silence wisely. Silence, it turns out, carries a price tag. The price is paid in literals. (A literal is one written variable, plain or complemented.)",
  },

  {
    kind: 'para',
    text: "Now some seats in the room get no question at all. The sheet just says: answer 0 or answer 1 — you choose, free. A function with such rows is called an **incompletely specified function**, and each free row is a **don't-care condition**. The bookkeeping extends the Σ-notation of lesson 2.3 with a third list: we write $F = \\Sigma(5,6,7,8,9) + d(10,11,12,13,14,15)$ to say three things. The answer must be 1 at the minterms of the Σ-list. It must be 0 at every minterm in neither list. And it is free at the minterms of the **d-list**. On the Karnaugh map a don't-care is written X. That X is genuine purchasing power: read it as 1 and a group may grow across it; read it as 0 and the map may ignore it — whichever is cheaper. This lesson first prices that freedom on a real BCD circuit. Then it builds the algorithm — the **tabulation method** of Quine and McCluskey — that turns map-reading into table-work a machine can perform at variable counts no human eye could survive.",
  },

  {
    kind: 'terms',
    items: [
      {
        term: 'incompletely specified function',
        def: "a function whose specification leaves at least one input combination without a required answer; the designer may write 0 or 1 there, and the pick is a design decision, not an error.",
      },
      {
        term: "don't-care condition",
        def: "an input combination for which nobody demands an output value; don't-cares are collected in the d-list and drawn as X on the map.",
      },
      {
        term: 'd-list',
        def: "the list $d(\\dots)$ written after a Σ-list, naming the minterms where the answer is free; for a four-bit decimal code it is exactly that code's never-occur set.",
      },
      {
        term: 'never-occur set',
        def: 'the combinations an encoding or an interface cannot produce. For any four-bit code of the ten digits, exactly six of the sixteen words are like this.',
      },
      {
        term: 'spending',
        def: "the designer's decision at each X: spent as 1 (taken inside some group) or as 0 (left outside every group). In the shipped circuit each X receives exactly one of the two values.",
      },
      {
        term: 'prime implicant',
        def: 'a product of literals that covers only 1s and Xs, and that no legal product of fewer literals contains. These are the maximal groups of lessons 3.1 and 3.2, now defined without geometry.',
      },
      {
        term: 'essential prime implicant',
        def: 'a prime implicant that is the only cover of some specified 1. In chart language: the only cross in some column.',
      },
      {
        term: 'prime implicant chart',
        def: 'the stage-II table of the tabulation method. One row per prime implicant, one column per specified 1-minterm, and a cross wherever the row covers the column.',
      },
      {
        term: 'tabulation method',
        def: 'the Quine–McCluskey algorithm. Stage I generates every prime implicant by systematic combination of minterms. Stage II selects a minimum cover from the chart.',
      },
    ],
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: "The don't-care contract",
    text: "At a don't-care row you may answer 0 or 1, and the cheaper answer wins. At every specified row the answer is fixed: 1 where the Σ-list says so, 0 where neither list mentions the row. A cover is graded only on the specified rows — the engine behind this chapter verifies every shipped form on exactly those rows — and inside those rows the ordinary laws of chapter 2 and chapter 3 apply unchanged. The contract carries one clause the map must respect at all times: an X may enlarge a group, but no group may lean on an X — you may cover a don't-care, never require one. In five-year-old words: a free row is a spare chair. You may pull it up to your table, and the group gets bigger. You may leave it where it is. But your answer may never sit on a spare chair alone — a group must hold at least one real, specified 1.",
  },

  {
    kind: 'formula',
    name: 'The d-list notation',
    latex: "F = \\Sigma(5,6,7,8,9) + d(10,11,12,13,14,15)",
    note: "How to read it: answer 1 at the minterms 5 through 9. Answer 0 at every minterm in neither list — here 0 through 4. Answer as you please at 10 through 15. The d-list is the third column of the minterm bookkeeping of lesson 2.3.",
  },

  {
    kind: 'list',
    items: [
      "Unused code words. A four-bit code for the ten digits must waste six words — BCD never emits 10 through 15 — and each code wastes a different six. The census is tabulated later in this lesson.",
      "Signals that cannot co-occur. Suppose the wiring promises that one line is 0 whenever another is 1. Then the combinations claiming otherwise never occur, and the map may treat them as X.",
      "Outputs nobody reads. In Computer Organization you will meet a control unit whose unused opcodes trigger no micro-operations. Whatever a decoder emits there, no downstream block is listening. That is a don't-care on the output side of the spec.",
    ],
  },

  {
    kind: 'para',
    text: "All three sources share one shape: a promise, made outside the Boolean function, that certain inputs or certain outputs will never matter. That is why the d-list is a property of the system and not of the algebra. Chapter 2's theorems never mention it. An algebraist handed only the Σ-list could not even detect it. The designer reads the d-list out of the specification, carries it to the map or to the tabulation, and spends it. Our spending ground for the first half of this lesson is the most classical of the three sources: the six wasted words of BCD, which returned from chapter 1 exactly so that chapter 3 could cash them.",
  },

  { kind: 'heading', text: 'The BCD Flagship: What the Freedom Costs' },

  {
    kind: 'para',
    text: "Meet the flagship. It is a threshold detector — a tiny flag-raiser. A BCD digit arrives on the inputs $B_3B_2B_1B_0$; we also call them $x\\,y\\,z\\,w$ when the algebra wants to be compact, with $B_3 = x$ the most significant bit. The circuit must raise its flag exactly when the digit exceeds 4. Digits 5 through 9 force $F = 1$. Digits 0 through 4 force $F = 0$. And the six unused words 10 through 15 are free. In the notation just introduced, the whole specification is $F = \\Sigma(5,6,7,8,9) + d(10,11,12,13,14,15)$. The table below walks the ten live digits. It is the specification — and, at the same time, the complete set of rows on which any answer we ship will be graded.",
  },

  {
    kind: 'table',
    caption: 'The BCD threshold detector: the ten specified digits',
    head: ['Digit', '$B_3B_2B_1B_0$', 'Minterm', 'F (digit > 4)'],
    rows: [
      ['0', '0000', '$m_0$', '0'],
      ['1', '0001', '$m_1$', '0'],
      ['2', '0010', '$m_2$', '0'],
      ['3', '0011', '$m_3$', '0'],
      ['4', '0100', '$m_4$', '0'],
      ['5', '0101', '$m_5$', '1'],
      ['6', '0110', '$m_6$', '1'],
      ['7', '0111', '$m_7$', '1'],
      ['8', '1000', '$m_8$', '1'],
      ['9', '1001', '$m_9$', '1'],
    ],
  },

  {
    kind: 'para',
    text: "First price the circuit with the freedom refused. Say the six unused words must all be 0. Then the function becomes the pure $F = \\Sigma(5,6,7,8,9)$ — sixteen specified rows, not an X in sight. The engine's minimum over all 16 rows is the three-pair sum below. The 1s at 5 and 7 share the pair $x'yw$. The 1s at 6 and 7 share $x'yz$. The 1s at 8 and 9 share $xy'z'$. That is three gate terms of three literals each — 9 literals in all. Why so stubborn? Look at the geometry. Cells 10 through 15 are fenced off as 0s. No group can grow past a pair, because every enlargement would step on a fencepost.",
  },

  {
    kind: 'equation',
    latex: "F = x'yw + x'yz + xy'z'",
    note: "The pure minimum of $\\Sigma(5,6,7,8,9)$, engine-verified on all 16 rows. Three terms of three literals — 9 literals in all. The pairs cover {5, 7}, {6, 7} and {8, 9}.",
  },

  {
    kind: 'para',
    text: "Now spend the freedom. Mark cells 10 through 15 with X and reread the same map. The four Xs of row $B_3B_2 = 11$ lie directly beneath the row holding 5, 6 and 7. The two Xs of row $B_3B_2 = 10$ sit beside the 1s 8 and 9. So the pairs can grow. The pair {5, 7} grows into the quad $B_2B_0 = \\{5,7,13,15\\}$ — a quad is a group of four. The pair {6, 7} grows into the quad $B_2B_1 = \\{6,7,14,15\\}$. And the 1s 8 and 9 can join all six Xs in the octet of every cell with $B_3 = 1$ — an octet is a group of eight, and it is the single-literal term $B_3$, covering {8, 9, 10, 11, 12, 13, 14, 15}. The engine's minimum with the d-list in hand is the three-term form below, verified on all ten digits 0 through 9.",
  },

  {
    kind: 'equation',
    latex: "F = B_3 + B_2B_1 + B_2B_0",
    note: "Engine-verified on all ten digits 0–9: three gate terms costing $1 + 2 + 2 = 5$ literals. One octet and two quads — and none of them exists without the X cells.",
  },

  {
    kind: 'figure',
    caption:
      "The BCD threshold detector priced twice, rows and columns in Gray order as in lesson 3.2. Left: the six unused words forced to 0 — the best cover is the three pairs x'yw, x'yz, xy'z' at 9 literals. Right: the same six cells marked X and spent as 1s — the octet B3 spans rows B3B2 = 11 and 10, the quads B2B1 and B2B0 double the pairs {6,7} and {5,7}, and the cover B3 + B2B1 + B2B0 costs only 5 literals.",
    svg: dld34BcdDcMapSvg(),
  },

  {
    kind: 'example',
    title: "Illustration 1. Price a BCD detector twice: with and without its don't-care set",
    steps: [
      "Take the specification $F = \\Sigma(5,6,7,8,9) + d(10,\\dots,15)$ on the inputs $B_3B_2B_1B_0$. Price it twice: once refusing every X, once spending them.",
      "So, refuse the freedom first: cells 10–15 become 0s, the function is the pure $\\Sigma(5,6,7,8,9)$, and the engine's minimum over all 16 rows is $x'yw + x'yz + xy'z'$ — three pairs covering {5, 7}, {6, 7} and {8, 9}, at $3 \\times 3 = 9$ literals.",
      "Now, spend the freedom: mark 10–15 as X. Grow {5, 7} into the quad $B_2B_0 = \\{5,7,13,15\\}$, grow {6, 7} into the quad $B_2B_1 = \\{6,7,14,15\\}$, and let the 1s 8 and 9 join all six Xs in the octet $B_3 = \\{8,\\dots,15\\}$.",
      "Check the candidate $B_3 + B_2B_1 + B_2B_0$ against the specification: the engine tried it on all ten digits 0 through 9, and it agrees at every one. The answer is legal wherever an answer is owed.",
      "Check the price: three gate terms at $1 + 2 + 2 = 5$ literals, against three gate terms at 9 literals when the freedom was refused.",
      "Hence the six don't-cares bought 4 literals. In hardware terms the literal $B_3$ needs no AND gate at all, and the two remaining ANDs slim from three inputs to two.",
    ],
    answer:
      "With $d(10,\\dots,15)$: $F = B_3 + B_2B_1 + B_2B_0$, 5 literals, legal on all ten digits. Without it: $F = x'yw + x'yz + xy'z'$, 9 literals. The freedom is worth exactly 4 literals here.",
  },

  {
    kind: 'para',
    text: "The engine also audited what the chosen cover does at the six silent rows, and the census deserves a slow reading. $B_3 + B_2B_1 + B_2B_0$ answers 1 on every one of them — the row-by-row evaluation reads {10: 1, 11: 1, 12: 1, 13: 1, 14: 1, 15: 1}. All six don't-cares end the day spent as 1s — covered, never owed. The per-term census names the spender. The octet $B_3 = \\{8, 9, 10, 11, 12, 13, 14, 15\\}$ reaches all six silent cells on its own. The quads reach only three of them: $B_2B_0 = \\{5, 7, 13, 15\\}$ leans on 13 and 15, and $B_2B_1 = \\{6, 7, 14, 15\\}$ on 14 and 15. So $d(13)$, $d(14)$ and $d(15)$ are the X cells the quads genuinely spend, $d(12)$ rides with the octet, and $d(10)$, $d(11)$ are spent as 1s by the octet alone — unavoidable passengers of a single-literal term, which cannot swerve around two cells of its eight. Nothing is owed for any of this — those rows never occur in a BCD digit — and that is exactly why the price fell from 9 literals to 5. A cover may of course refuse an X and answer 0 there; refusing all six simply returns us to the 9-literal pure form. So the freedom is worth precisely what the ledger says, and not one literal less.",
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Freedom priced in literals',
    text: "Read the flagship's ledger line by line. The pair {8, 9} at three literals ($xy'z'$) grows into the octet $B_3$ at one literal — two literals deleted. The pair {5, 7} ($x'yw$) grows into the quad $B_2B_0$ — one literal deleted. The pair {6, 7} ($x'yz$) grows into the quad $B_2B_1$ — one literal deleted. Total: $9 - 4 = 5$ literals, with the term count unchanged at three. That is the entire economics of don't-cares: each X admitted as 1 lets some group double, and each doubling strikes one literal from one term. When an examination hands you a d-list, ask one question first: which Xs let the existing groups grow?",
  },

  {
    kind: 'para',
    text: "Lesson 3.3's two-level law carries the saving straight into hardware: an AND-OR network realizes as NAND-NAND with the same shape. The 5-literal cover wires as two 2-input ANDs and one direct wire for the lone literal $B_3$, meeting in a 3-input OR. And because the expression contains not one complemented variable, the AND-OR wiring needs no input inverters at all. In NAND dress the same cover costs two 2-input NANDs and one 3-input NAND, plus a single inverter on the $B_3$ branch — the De Morgan bubble that the two-level law charges for a bare literal feeding the output stage. The 9-literal pure form, by contrast, pays for the three inverters $x'$, $y'$ and $z'$, three 3-input ANDs and the output OR. A don't-care set spent well deletes gates as well as literals — the silences of the specification become silences on the circuit board.",
  },

  {
    kind: 'para',
    text: "One flagship is priced; two questions remain. First: exactly where does the freedom live? Which six cells are X under BCD — and what changes when the system uses excess-3 or 2421 instead? Second: the map settled this four-variable case by eye, but the eye is a finite instrument. Lesson 3.2 already needed two layered maps at five variables, and at six variables the wraparound geometry stops being readable at all. The answer to both questions is the same program. Fix the census of free cells. State the discipline that keeps X-honesty on the map. Then hand the whole business to the tabulation method — the algorithm of which the Karnaugh map is a picture.",
  },
]

// ==================== seat 3.4 — part-dld34-b.ts ====================

/* ------------------------------------------------------------------ */
/* Seat 3.4 — Don't-Cares and the Tabulation Method                   */
/* part b: the code census; the X-cell discipline; the tabulation     */
/* method; QM Run 1 walked end to end (Illustration 2)                */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* SVG builders — self-contained, house palette, no cross-file imports */
/* ------------------------------------------------------------------ */

/** Body figure 2: the Run 1 tabulation ladder — 1-count groups (left, all */
/* words ticked), the six merges as arrows, the six boxed prime implicants. */
export function dld34QmRun1LadderSvg(): string {
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const INK = '#1e293b', MUT = '#64748b', ACC = '#2563eb', AC2 = '#7c3aed', SUC = '#059669'

  // chips: [word, minterm label, y] — grouped by 1-count
  const chips: { word: string; label: string; y: number; band: number }[] = [
    { word: '000', label: 'm0', y: 74, band: 0 },
    { word: '001', label: 'm1', y: 122, band: 1 },
    { word: '010', label: 'm2', y: 156, band: 1 },
    { word: '101', label: 'm5', y: 194, band: 2 },
    { word: '110', label: 'm6', y: 228, band: 2 },
    { word: '111', label: 'm7', y: 268, band: 3 },
  ]
  const bands = [
    { y: 66, h: 46, label: '0 ones', ly: 93 },
    { y: 114, h: 72, label: '1 one', ly: 155 },
    { y: 188, h: 72, label: '2 ones', ly: 229 },
    { y: 262, h: 40, label: '3 ones', ly: 287 },
  ]
  // PI boxes: [term, covers, y]
  const boxes: { term: string; cov: string; y: number }[] = [
    { term: "x'y'", cov: 'covers m0, m1', y: 72 },
    { term: "x'z'", cov: 'covers m0, m2', y: 120 },
    { term: "y'z", cov: 'covers m1, m5', y: 154 },
    { term: "yz'", cov: 'covers m2, m6', y: 192 },
    { term: 'xz', cov: 'covers m5, m7', y: 226 },
    { term: 'xy', cov: 'covers m6, m7', y: 264 },
  ]
  // arrows: [chipIndex, boxIndex] — every merge, engine order
  const arrows: [number, number][] = [
    [0, 0], [0, 1], [1, 0], [1, 2], [2, 1], [2, 3],
    [3, 2], [3, 4], [4, 3], [4, 5], [5, 4], [5, 5],
  ]
  const chipCy = (i: number) => chips[i].y + 15
  const boxCy = (i: number) => boxes[i].y + 17

  let g = ''
  g += `<text x="330" y="24" font-size="14" font-weight="600" fill="${INK}" text-anchor="middle" ${halo}>Run 1 — the tabulation ladder: F = Σ(0, 1, 2, 5, 6, 7)</text>`
  g += `<text x="330" y="42" font-size="12" fill="${MUT}" text-anchor="middle" ${halo}>stage I: sort the words by 1-count, merge neighbours that differ in one bit, tick the absorbed</text>`
  g += `<text x="161" y="58" font-size="11.5" font-weight="600" fill="${MUT}" text-anchor="middle" ${halo}>words, grouped by 1-count</text>`
  g += `<text x="532" y="58" font-size="11.5" font-weight="600" fill="${MUT}" text-anchor="middle" ${halo}>merged terms — round one</text>`

  for (const b of bands) {
    g += `<rect x="96" y="${b.y}" width="130" height="${b.h}" rx="8" fill="${ACC}" fill-opacity="0.10"/>`
    g += `<text x="90" y="${b.ly}" font-size="12" fill="${MUT}" text-anchor="end" ${halo}>${b.label}</text>`
  }
  for (const c of chips) {
    g += `<rect x="102" y="${c.y}" width="118" height="30" rx="5" fill="none" stroke="${INK}" stroke-width="1.2"/>`
    g += `<text x="114" y="${c.y + 20}" font-size="13" font-weight="600" fill="${INK}" ${halo}>${c.word}</text>`
    g += `<text x="178" y="${c.y + 20}" font-size="11.5" fill="${MUT}" text-anchor="middle" ${halo}>${c.label}</text>`
    g += `<text x="212" y="${c.y + 20}" font-size="13" font-weight="700" fill="${SUC}" ${halo}>✓</text>`
  }
  for (const [a, b] of arrows) {
    const x1 = 224, x2 = 424
    const y1 = chipCy(a), y2 = boxCy(b)
    g += `<path d="M ${x1} ${y1} C ${x1 + 80} ${y1}, ${x2 - 80} ${y2}, ${x2} ${y2}" fill="none" stroke="${ACC}" stroke-width="1.2" marker-end="url(#dld34arr)"/>`
  }
  for (const b of boxes) {
    g += `<rect x="430" y="${b.y}" width="204" height="34" rx="7" fill="${AC2}" fill-opacity="0.10" stroke="${AC2}" stroke-width="1.6"/>`
    g += `<text x="444" y="${b.y + 22}" font-size="14" font-weight="700" fill="${INK}" ${halo}>${b.term}</text>`
    g += `<text x="620" y="${b.y + 22}" font-size="11.5" fill="${MUT}" text-anchor="end" ${halo}>${b.cov}</text>`
  }
  g += `<text x="330" y="330" font-size="11.5" fill="${MUT}" text-anchor="middle" ${halo}>✓ ticked = absorbed by a merge (every word merges here) · boxed = unticked = prime implicant</text>`
  g += `<text x="330" y="350" font-size="12.5" font-weight="600" fill="${AC2}" text-anchor="middle" ${halo}>round two merges nothing — so all six pairs stand prime</text>`

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 660 364" role="img" aria-label="The Quine-McCluskey stage-one ladder for F equals Sigma of 0, 1, 2, 5, 6, 7: six binary words grouped by count of ones (zero ones: 000; one one: 001 and 010; two ones: 101 and 110; three ones: 111), each word ticked as absorbed; twelve merge arrows pair the words into the six terms x-prime-y-prime, x-prime-z-prime, y-prime-z, y-z-prime, x-z and x-y, each boxed as a prime implicant with its two covered minterms; a note records that the second round merges nothing." font-family="${F}">
<defs><marker id="dld34arr" markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="${ACC}"/></marker></defs>
${g}
</svg>`
}

/* ------------------------------------------------------------------ */
/* Lesson 3.4 — part b: the code census; X discipline; the            */
/* tabulation method; Run 1 end to end                                */
/* ------------------------------------------------------------------ */

export const blocks34b: Block[] = [
  { kind: 'heading', text: 'Where the Freedom Lives: The Code Census' },

  {
    kind: 'para',
    text: "The BCD flagship priced one particular silence, but the silence itself belongs to the code, not to the function. Lesson 1.6 introduced three four-bit codes for the ten decimal digits — BCD, excess-3 and 2421. Each of them wastes exactly $16 - 10 = 6$ of the sixteen four-bit words. But which six? That was decided by the code, long before the logic designer arrived. Picture the code as a little printer that owns only ten stamps, one for each digit. The six words it never prints are the free cells. A threshold detector built for an excess-3 keypad works from a completely different d-list than the same detector built for BCD — even though the visible job, flag the digits above 4, is identical. So the designer reads the specification twice: once for the function, and once for the code that delivers its inputs. The second reading decides where the X cells sit on the map.",
  },

  {
    kind: 'para',
    text: "The engine behind this chapter counted the never-occur set of each code, and the census deserves its own table. BCD encodes digit $d$ as the plain binary numeral for $d$. Its valid words run 0000 through 1001, so the six unused words $1010$ through $1111$ are exactly the minterms $m_{10}$ through $m_{15}$. Excess-3 shifts every digit up by three — digit $d$ rides as the binary numeral for $d + 3$. Its valid words run 0011 through 1100, minterms 3 through 12. Its **never-occur set** splits into the three smallest words and the three largest: $\\{0, 1, 2, 13, 14, 15\\}$. The 2421 code is self-complementing and weighted $2$-$4$-$2$-$1$. It validates $\\{0, 1, 2, 3, 4, 11, 12, 13, 14, 15\\}$ and discards the middle band $\\{5, 6, 7, 8, 9, 10\\}$ — for that code the freedom sits exactly where BCD's obligations sit.",
  },

  {
    kind: 'table',
    caption: 'The engine census of never-occurring words, code by code',
    head: ['Code', 'Valid words', 'Never-occur set (the d-list)', 'Free cells'],
    rows: [
      ['BCD (8-4-2-1)', '$m_0$–$m_9$', '$\\{10, 11, 12, 13, 14, 15\\}$', '6'],
      ['Excess-3', '$m_3$–$m_{12}$', '$\\{0, 1, 2, 13, 14, 15\\}$', '6'],
      ['2421', '$m_0$–$m_4$, $m_{11}$–$m_{15}$', '$\\{5, 6, 7, 8, 9, 10\\}$', '6'],
    ],
  },

  {
    kind: 'para',
    text: "Read the table as three different freedom maps. Under BCD the six X cells crowd the map's two $B_3 = 1$ rows — every cell there except the working 1s at 8 and 9. That is precisely why the flagship's octet $B_3$ was available for the taking. Under excess-3 the six X cells split into the three smallest and the three largest words, $\\{0, 1, 2\\}$ and $\\{13, 14, 15\\}$. The freedom hugs the two ends of the minterm range, and the middle stays pure obligation. Under 2421 the X cells are the middle band $\\{5, 6, 7, 8, 9, 10\\}$ — very nearly the mirror image of BCD's freedom — and any group that wants to grow must grow through the centre. Same ten digits, same sixteen words, three incompatible silences: the d-list is a fingerprint of the code.",
  },

  {
    kind: 'para',
    text: "Now the discipline that keeps all this freedom honest on the map. An X cell may join any group — read as 1 — or join no group — read as 0 — and the choice is made group by group, purely on price. Which reading wins? Whichever is cheaper. Two hard rules fence the freedom. First, a group may lean on X cells but must contain at least one specified 1. A rectangle of pure Xs covers nothing that is owed — on the BCD map the four cells $\\{12, 13, 14, 15\\}$ form one — so it buys no term, and no answer may depend on it. Second, and this is the rule the whole lesson leans on: an X must never force the function. You may cover a don't-care, never require one — the Σ-list's obligations are the only obligations the circuit has.",
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'The three classic X-cell errors',
    text: "Three classic errors — learn them now, and never make them. Error one: treating X as a mandatory 1 and reshaping groups to swallow every X cell. The map owes nothing at those cells, and contorted groups usually cost literals. Error two: the mirror mistake — treating X as a mandatory 0 and refusing every group that touches one. That forfeits the entire d-list, which is precisely the 9-literal mistake of the pure flagship. Error three: building a group entirely out of X cells and reading it as a term. The term covers no specified 1, so it is worthless, and the examination will charge you for writing it. Remember what the X really is: purchasing power, not obligation. Spend it where it buys a literal. Refuse it where it does not. And never let it into the answer on its own.",
  },

  {
    kind: 'para',
    text: "Spending is a design decision, and once the groups are chosen the decision is fixed. Every X inside some group is answered 1 by the shipped circuit. Every X outside every group is answered 0. The specification is satisfied either way. The flagship spent all six — its octet $B_3$ could not avoid cells 10 and 11 — so the shipped detector answers 1 on all six unused words, and nobody is harmed, because nobody ever asks. In other problems the cheaper reading leaves X cells outside every group, and the shipped circuit answers 0 there. What is never available is the third option — answering 'it depends'. A physical gate outputs a definite voltage whether the word was supposed to occur or not.",
  },

  { kind: 'heading', text: 'The Tabulation Method' },

  {
    kind: 'para',
    text: "The map method has a ceiling, and lesson 3.2 brushed against it. At five variables the map splits into two layers joined mostly by an act of faith. At six variables — four layers deep — nobody honestly sees the groups any more. What the eye does badly, a procedure can do mindlessly, and minimization has such a procedure: the tabulation method, first formulated by Quine in 1952 and streamlined by McCluskey in 1956, known ever since as **Quine–McCluskey**. Its premise: everything the map shows by geometry can be recovered from the minterm list by arithmetic. Two minterms are adjacent — combinable into one term with one literal deleted — exactly when their binary words differ in a single bit position. The map finds such pairs by looking. The algorithm finds them by comparing. And comparing is something a computer does without complaint at ten variables and beyond.",
  },

  {
    kind: 'para',
    text: "Stage I generates every prime implicant by exhaustive combination. List the minterms of the Σ-list — and, crucially, the minterms of the d-list with them, for don't-cares are free building material — as binary words. Sort the words into groups by their count of 1s. The sort does the map's work in advance: combining two words flips exactly one bit, which changes the 1-count by exactly one, so a word can only pair with words in the group above or the group below — never its own group, never one farther away. Compare across neighbouring groups. Whenever two words differ in exactly one position, merge them into a combined term with a dash in that position, and tick both parents to record that they have been absorbed. Repeat the routine on the merged terms themselves — pairs combine into quads, quads into octets — until a round produces no mergers. The unticked survivors, at every level, are the **prime implicants**.",
  },

  {
    kind: 'formula',
    name: 'The combining theorem (stage I in one line)',
    latex: "ab + ab' = a",
    note: "Two product terms that agree everywhere except one literal collapse into the shorter term, with that literal deleted. That is the algebra behind every merge. The dash in a tabulated word is the deleted literal.",
  },

  {
    kind: 'algorithm',
    title: 'The tabulation method (Quine–McCluskey)',
    lines: [
      { code: 'Stage I — generate every prime implicant', note: "combining is the theorem ab + ab' = a applied to binary words" },
      { code: '1. words ← binary words of the Σ-minterms ∪ d-minterms', note: "don't-cares enter stage I as free material" },
      { code: '2. sort the words into groups by their count of 1s', note: 'partners can only sit in adjacent groups' },
      { code: '3. compare each word with the words of the next group;' },
      { code: '   merge two words differing in exactly one bit (write a', note: 'the merged term inherits both parents\u2019 minterm sets' },
      { code: '   dash there) and tick both parents' },
      { code: '4. repeat step 3 on the merged terms, level by level,', note: 'pairs → quads → octets; stop when a level merges nothing' },
      { code: '   until a level produces no merge' },
      { code: '5. prime implicants ← every unticked term, at every level' },
      { code: 'Stage II — select a minimum cover' },
      { code: '6. chart: one row per prime implicant, one column per Σ-minterm', note: 'd-minterms get NO column — no obligation attaches to them' },
      { code: '7. cross cell (row, column) whenever the row covers the column' },
      { code: '8. essential rows ← rows holding the only cross of some column' },
      { code: '9. take all essential rows; add the cheapest rows until', note: 'fewest new terms first, then fewest literals' },
      { code: '   every column is crossed' },
    ],
    note: 'Stage I is sorting and matching, no judgment anywhere; stage II is the set-cover problem the map solves by eye.',
  },

  {
    kind: 'para',
    text: "Stage II reads the prime implicants against the obligations. Build a **prime implicant chart** with one row per prime implicant and one column per minterm of the Σ-list — the d-list gets no columns, for a don't-care is material in stage I and nothing at all in stage II. Cross every cell where the row's term covers the column's minterm. A column holding exactly one cross names an **essential prime implicant**: no other term reaches that 1, so the term is forced into every answer. Take all the essentials, cross off the columns they cover, and close what remains with the cheapest available rows — fewest new terms first, then fewest literals. What the map asked you to see, the chart asks you to count. The two instruments agree — and the chart does not tire at ten variables.",
  },

  {
    kind: 'para',
    text: "To watch both stages turn, run the method on an old friend: the cyclic flagship $F = \\Sigma(0, 1, 2, 5, 6, 7)$ of lesson 3.1 — three variables $x\\,y\\,z$, no don't-cares. We call it cyclic because its 1s sit in a ring, each 1 shared by two legal groups, so no group owns a cell alone — the map refused to offer a single essential group. Stage I groups the six minterms by 1-count as tabulated below: one word with no 1s, two with one, two with two, one with three. Every number that follows — groups, combines, chart, covers — is the engine's own output, transcribed line by line.",
  },

  {
    kind: 'table',
    caption: 'Run 1, stage I: the minterms grouped by count of 1s',
    head: ['Group (1-count)', 'Words', 'Minterms'],
    rows: [
      ['0 ones', '000', '$m_0$'],
      ['1 one', '001, 010', '$m_1, m_2$'],
      ['2 ones', '101, 110', '$m_5, m_6$'],
      ['3 ones', '111', '$m_7$'],
    ],
  },

  {
    kind: 'para',
    text: "Comparisons run only between neighbouring groups, and each of the six words finds its partners quickly. The word 000 differs in one position from 001 — the last bit — so $m_0$ and $m_1$ merge into $x'y'$, with the variable $z$ dashed away. The word 000 also pairs with 010, giving $x'z'$. Group 1 pairs upward as well: 001 with 101 gives $y'z$, and 010 with 110 gives $yz'$. Then group 2 pairs with group 3: 101 with 111 gives $xz$, and 110 with 111 gives $xy$. Six comparisons succeed — the engine's complete list — and all six parent words are ticked.",
  },

  {
    kind: 'table',
    caption: "Run 1, stage I: the engine's six first-level combines (there is no second level)",
    head: ['Combine', 'Merged term', 'Covers'],
    rows: [
      ["$x'y'z' + x'y'z$", "$x'y'$", '{0, 1}'],
      ["$x'y'z' + x'yz'$", "$x'z'$", '{0, 2}'],
      ["$x'y'z + xy'z$", "$y'z$", '{1, 5}'],
      ["$x'yz' + xyz'$", "$yz'$", '{2, 6}'],
      ["$xy'z + xyz$", "$xz$", '{5, 7}'],
      ["$xyz' + xyz$", "$xy$", '{6, 7}'],
    ],
  },

  {
    kind: 'para',
    text: "Then the ladder stops, and it is worth seeing exactly why. A second-level merge would need two first-level terms whose dashes sit in the same position and whose remaining bits differ in exactly one place. Dash positions do repeat — $x'z'$ and $xz$ both dash $y$, for instance. But their remaining bits differ in both positions, zero against one twice over. And the same holds for every same-dash pair in the list. So the second round produces nothing, and the six pairs of round one — never absorbed by anything bigger — stand as the complete prime implicant set. The map said the same thing in 3.1's language: no quad exists inside this function, every group is a pair. Here is that fact arrived at without a single glance at geometry.",
  },

  {
    kind: 'figure',
    caption:
      "The tabulation ladder for Run 1. Left: the four 1-count groups — {000}, {001, 010}, {101, 110}, {111} — with every word ticked ✓ as absorbed. Right: the six merged terms, each reached by the two arrows of its parents — x'y' from m0+m1, x'z' from m0+m2, y'z from m1+m5, yz' from m2+m6, xz from m5+m7, xy from m6+m7. Every merged term is boxed because no second-level merge exists: all six pairs are prime implicants.",
    svg: dld34QmRun1LadderSvg(),
  },

  {
    kind: 'para',
    text: "Stage II lays the six prime implicants against the six obligations. The chart below crosses each row where its term covers the column's minterm, and its structure is visible at a glance: the crosses march in a diagonal braid, and every column catches exactly two of them. A column with one cross would force an essential prime implicant. A column with two offers a choice. This chart offers nothing but choices. The engine's count per column reads $\\{0{:}\\,2,\\ 1{:}\\,2,\\ 2{:}\\,2,\\ 5{:}\\,2,\\ 6{:}\\,2,\\ 7{:}\\,2\\}$, and so no essential prime implicant exists. This is 3.1's cyclic map translated into table form: the same function, the same structural tie — discovered this time by counting instead of seeing.",
  },

  {
    kind: 'table',
    caption: 'Run 1, stage II: the prime implicant chart — every column carries exactly two crosses (the cyclic chart)',
    head: ['PI', '$m_0$', '$m_1$', '$m_2$', '$m_5$', '$m_6$', '$m_7$'],
    rows: [
      ["$x'y'$ (0, 1)", 'X', 'X', '.', '.', '.', '.'],
      ["$x'z'$ (0, 2)", 'X', '.', 'X', '.', '.', '.'],
      ["$y'z$ (1, 5)", '.', 'X', '.', 'X', '.', '.'],
      ["$yz'$ (2, 6)", '.', '.', 'X', '.', 'X', '.'],
      ["$xz$ (5, 7)", '.', '.', '.', 'X', '.', 'X'],
      ["$xy$ (6, 7)", '.', '.', '.', '.', 'X', 'X'],
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 2. Run the tabulation method end to end on the cyclic flagship',
    steps: [
      "Take $F = \\Sigma(0, 1, 2, 5, 6, 7)$ — three variables, no don't-cares — and list the words grouped by 1-count: $\\{000\\}$, $\\{001, 010\\}$, $\\{101, 110\\}$, $\\{111\\}$.",
      "So, compare neighbouring groups: six merges succeed — $m_0 + m_1 \\to x'y'$, $m_0 + m_2 \\to x'z'$, $m_1 + m_5 \\to y'z$, $m_2 + m_6 \\to yz'$, $m_5 + m_7 \\to xz$, $m_6 + m_7 \\to xy$ — and every parent word is ticked.",
      "Now, attempt the second level: same-dash pairs exist, but none differs in exactly one remaining bit. So no quad forms, and all six pairs are prime implicants.",
      "Check the chart: six rows, six columns, and the column census $\\{0{:}\\,2, 1{:}\\,2, 2{:}\\,2, 5{:}\\,2, 6{:}\\,2, 7{:}\\,2\\}$ — no single-cross column, hence no essential prime implicant.",
      "Now, close the cover by choice: $\\{x'y', yz', xz\\}$ crosses every column — $m_0, m_1$ by $x'y'$, $m_2, m_6$ by $yz'$, $m_5, m_7$ by $xz$ — and the alternative $\\{x'z', y'z, xy\\}$ does the same in a different braid.",
      "Hence both covers are minimum at $3 \\times 2 = 6$ literals, both engine-verified on all 8 rows — and the tie is genuine: the cyclic chart forces a choice, not a single answer.",
    ],
    answer:
      "No essential PI exists; the two minimum covers are $x'y' + yz' + xz$ and $x'z' + y'z + xy$, at 6 literals either way.",
  },

  {
    kind: 'para',
    text: "Both covers cost $3 \\times 2 = 6$ literals, and the chart also proves that nothing cheaper exists. Each prime implicant crosses exactly two columns. Six columns need crossing. So at least three rows are required, and three two-literal rows cost six literals — that is the floor. The choice between the two braids is a genuine tie, exactly as the map showed in 3.1, and the tabulation method does not break it for you: stage II can end in a set-cover decision where two options cost the same, and either may ship. What the algorithm adds is not a unique answer but a certificate — every prime implicant enumerated, every obligation counted, the tie itself explained. When a function is not cyclic, the same machinery forces an answer instead, and Run 2 below does exactly that.",
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The chart is the map, in table form',
    text: "Pair the two readings of $\\Sigma(0, 1, 2, 5, 6, 7)$. On 3.1's map: six 1s, each sitting in exactly two legal pairs. In this lesson's chart: six columns, each carrying exactly two crosses. Cyclic map, cyclic chart — one structure in two costumes. The map wears geometry: adjacent rectangles, wraparound edges. The chart wears arithmetic: covers and crosses. And every property 3.1 read off the picture — no essentials, two tied covers, six literals either way — the table recovers by counting. That is the whole promise of tabulation: what the eye certifies on a small map, the loop certifies at any size.",
  },
]

// ==================== seat 3.4 — part-dld34-c.ts ====================

/* ------------------------------------------------------------------ */
/* Seat 3.4 — Don't-Cares and the Tabulation Method                   */
/* part c: QM Run 2 (Illustration 3); why tabulation scales; the      */
/* unit arc; the quiz; the exercises                                  */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* SVG builders — self-contained, house palette, no cross-file imports */
/* ------------------------------------------------------------------ */

/** Body figure 3: the Run 2 prime implicant chart — 3 PI rows × 10 */
/* obligation columns, essential columns shaded, the dc column set apart. */
export function dld34QmRun2ChartSvg(): string {
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const INK = '#1e293b', MUT = '#64748b', WAR = '#d97706', SUC = '#059669'

  const cols = [0, 1, 2, 3, 4, 6, 8, 9, 10, 14]
  const essential = new Set([1, 3, 4, 6, 7, 9]) // column indices with a single cross
  const rows: { term: string; cov: string; marks: number[] }[] = [
    { term: "x'w'", cov: 'covers 0, 2, 4, 6', marks: [0, 2, 4, 5] },
    { term: "zw'", cov: 'covers 2, 6, 10, 14', marks: [2, 5, 8, 9] },
    { term: "y'", cov: 'covers 0–3, 8–11', marks: [0, 1, 2, 3, 6, 7, 8] },
  ]
  const x0 = 150, y0 = 62, cw = 44, rh = 44

  let g = ''
  g += `<text x="345" y="22" font-size="14" font-weight="600" fill="${INK}" text-anchor="middle" ${halo}>Run 2 — the prime implicant chart</text>`
  g += `<text x="345" y="40" font-size="12" fill="${MUT}" text-anchor="middle" ${halo}>F = Σ(0, 1, 2, 3, 4, 6, 8, 9, 10, 14) + d(11) — three PI rows, ten obligation columns</text>`

  for (let i = 0; i < cols.length; i++) {
    const cx = x0 + i * cw + cw / 2
    if (essential.has(i))
      g += `<rect x="${x0 + i * cw}" y="${y0}" width="${cw}" height="${3 * rh}" fill="${WAR}" fill-opacity="0.12"/>`
    g += `<text x="${cx}" y="56" font-size="12" font-weight="600" fill="${essential.has(i) ? WAR : MUT}" text-anchor="middle" ${halo}>m${cols[i]}</text>`
  }
  for (let r = 0; r < rows.length; r++) {
    const y = y0 + r * rh
    g += `<text x="142" y="${y + 19}" font-size="13.5" font-weight="700" fill="${INK}" text-anchor="end" ${halo}>${rows[r].term}</text>`
    g += `<text x="142" y="${y + 35}" font-size="10.5" fill="${MUT}" text-anchor="end" ${halo}>${rows[r].cov}</text>`
    for (const m of rows[r].marks)
      g += `<text x="${x0 + m * cw + cw / 2}" y="${y + rh / 2 + 5}" font-size="15" font-weight="700" fill="${INK}" text-anchor="middle" ${halo}>X</text>`
  }
  // grid lines
  for (let i = 0; i <= cols.length; i++)
    g += `<line x1="${x0 + i * cw}" y1="${y0}" x2="${x0 + i * cw}" y2="${y0 + 3 * rh}" stroke="${MUT}" stroke-width="1"/>`
  for (let r = 0; r <= rows.length; r++)
    g += `<line x1="${x0}" y1="${y0 + r * rh}" x2="${x0 + 10 * cw}" y2="${y0 + r * rh}" stroke="${MUT}" stroke-width="1"/>`
  g += `<rect x="${x0}" y="${y0}" width="${10 * cw}" height="${3 * rh}" fill="none" stroke="${INK}" stroke-width="1.5"/>`

  // the dc column, set apart
  const dx = 614
  g += `<rect x="${dx}" y="${y0}" width="46" height="${3 * rh}" fill="${WAR}" fill-opacity="0.06" stroke="${WAR}" stroke-width="1.4" stroke-dasharray="5 3"/>`
  g += `<text x="${dx + 23}" y="56" font-size="12" font-weight="600" fill="${WAR}" text-anchor="middle" ${halo}>m11</text>`
  g += `<text x="${dx + 23}" y="${y0 + 2 * rh + rh / 2 + 5}" font-size="15" font-weight="700" fill="${INK}" text-anchor="middle" ${halo}>X</text>`
  g += `<text x="${dx + 23}" y="${y0 + 3 * rh + 18}" font-size="10.5" fill="${WAR}" text-anchor="middle" ${halo}>dc — no</text>`
  g += `<text x="${dx + 23}" y="${y0 + 3 * rh + 32}" font-size="10.5" fill="${WAR}" text-anchor="middle" ${halo}>obligation</text>`

  g += `<text x="345" y="240" font-size="12" fill="${INK}" text-anchor="middle" ${halo}>shaded columns carry a single cross — each names an essential prime implicant</text>`
  g += `<text x="345" y="258" font-size="12" fill="${INK}" text-anchor="middle" ${halo}>m1, m3, m8, m9 → y' · m4 → x'w' · m14 → zw'</text>`
  g += `<text x="345" y="278" font-size="12.5" font-weight="600" fill="${SUC}" text-anchor="middle" ${halo}>all three rows essential → the cover is forced: F = x'w' + zw' + y' (5 literals)</text>`
  g += `<text x="345" y="296" font-size="11.5" fill="${MUT}" text-anchor="middle" ${halo}>the dashed dc column is set apart: stage I spent it as a 1, stage II owes it nothing</text>`

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 690 308" role="img" aria-label="The Run 2 prime implicant chart: rows x-prime-w-prime covering minterms 0, 2, 4 and 6; z-w-prime covering 2, 6, 10 and 14; y-prime covering 0, 1, 2, 3, 8, 9 and 10. Columns m1, m3, m4, m8, m9 and m14 are shaded and carry a single cross each, naming all three rows essential and forcing the cover x-prime-w-prime plus z-w-prime plus y-prime at five literals. A dashed column for the don't-care minterm 11 sits apart, crossed only by y-prime, with no obligation." font-family="${F}">
${g}
</svg>`
}

/** Solution figure: the cyclic chart of Run 1 — six PI rows × six minterm */
/** columns, two crosses per column, the two tied covers listed below. */
export function dld34Run1ChartSvg(): string {
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const INK = '#1e293b', MUT = '#64748b', ACC = '#2563eb', AC2 = '#7c3aed'

  const cols = [0, 1, 2, 5, 6, 7]
  const rows: { term: string; cov: string; marks: number[] }[] = [
    { term: "x'y'", cov: '0, 1', marks: [0, 1] },
    { term: "x'z'", cov: '0, 2', marks: [0, 2] },
    { term: "y'z", cov: '1, 5', marks: [1, 3] },
    { term: "yz'", cov: '2, 6', marks: [2, 4] },
    { term: 'xz', cov: '5, 7', marks: [3, 5] },
    { term: 'xy', cov: '6, 7', marks: [4, 5] },
  ]
  const x0 = 150, y0 = 62, cw = 48, rh = 36

  let g = ''
  g += `<text x="280" y="22" font-size="14" font-weight="600" fill="${INK}" text-anchor="middle" ${halo}>The cyclic chart — F = Σ(0, 1, 2, 5, 6, 7)</text>`
  g += `<text x="280" y="40" font-size="12" fill="${MUT}" text-anchor="middle" ${halo}>six prime implicants against six minterms — two crosses in every column</text>`
  for (let i = 0; i < cols.length; i++)
    g += `<text x="${x0 + i * cw + cw / 2}" y="56" font-size="12" font-weight="600" fill="${MUT}" text-anchor="middle" ${halo}>m${cols[i]}</text>`
  for (let r = 0; r < rows.length; r++) {
    const y = y0 + r * rh
    g += `<text x="142" y="${y + rh / 2 + 2}" font-size="12.5" font-weight="700" fill="${INK}" text-anchor="end" ${halo}>${rows[r].term}</text>`
    g += `<text x="142" y="${y + rh / 2 + 15}" font-size="10" fill="${MUT}" text-anchor="end" ${halo}>covers ${rows[r].cov}</text>`
    for (const m of rows[r].marks)
      g += `<text x="${x0 + m * cw + cw / 2}" y="${y + rh / 2 + 5}" font-size="14" font-weight="700" fill="${INK}" text-anchor="middle" ${halo}>X</text>`
  }
  for (let i = 0; i <= cols.length; i++)
    g += `<line x1="${x0 + i * cw}" y1="${y0}" x2="${x0 + i * cw}" y2="${y0 + 6 * rh}" stroke="${MUT}" stroke-width="1"/>`
  for (let r = 0; r <= rows.length; r++)
    g += `<line x1="${x0}" y1="${y0 + r * rh}" x2="${x0 + 6 * cw}" y2="${y0 + r * rh}" stroke="${MUT}" stroke-width="1"/>`
  g += `<rect x="${x0}" y="${y0}" width="${6 * cw}" height="${6 * rh}" fill="none" stroke="${INK}" stroke-width="1.5"/>`
  g += `<text x="142" y="${y0 + 6 * rh + 18}" font-size="10.5" fill="${MUT}" text-anchor="end" ${halo}>crosses per column:</text>`
  for (let i = 0; i < cols.length; i++)
    g += `<text x="${x0 + i * cw + cw / 2}" y="${y0 + 6 * rh + 18}" font-size="11.5" font-weight="600" fill="${MUT}" text-anchor="middle" ${halo}>2</text>`
  g += `<text x="280" y="${y0 + 6 * rh + 44}" font-size="12.5" fill="${INK}" text-anchor="middle" ${halo}>no single-cross column → no essential prime implicant — the chart is cyclic</text>`
  g += `<rect x="42" y="${y0 + 6 * rh + 56}" width="10" height="10" rx="2" fill="${ACC}" fill-opacity="0.18" stroke="${ACC}" stroke-width="1.4"/>`
  g += `<text x="58" y="${y0 + 6 * rh + 65}" font-size="12" fill="${INK}" ${halo}>cover A: x'y' + yz' + xz — 6 literals, engine-verified</text>`
  g += `<rect x="42" y="${y0 + 6 * rh + 74}" width="10" height="10" rx="2" fill="${AC2}" fill-opacity="0.18" stroke="${AC2}" stroke-width="1.4"/>`
  g += `<text x="58" y="${y0 + 6 * rh + 83}" font-size="12" fill="${INK}" ${halo}>cover B: x'z' + y'z + xy — 6 literals, engine-verified</text>`

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 372" role="img" aria-label="The cyclic prime implicant chart for F equals Sigma of 0, 1, 2, 5, 6, 7: six rows x-prime-y-prime, x-prime-z-prime, y-prime-z, y-z-prime, x-z and x-y against columns m0 through m7 of the ones list; every column carries exactly two crosses, shown by a count of 2 under each column, so no row is essential; two tied covers of three terms each close the chart at six literals." font-family="${F}">
${g}
</svg>`
}

/** Solution figure: the don't-care map walk for the BCD flagship — the */
/** 1s and Xs placed, the octet and two quads outlined, the ledger at right. */
export function dld34DcWalkSvg(): string {
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const INK = '#1e293b', MUT = '#64748b', ACC = '#2563eb', AC2 = '#7c3aed', SUC = '#059669', WAR = '#d97706'

  const rowsG = ['00', '01', '11', '10']
  const colsG = ['00', '01', '11', '10']
  const cw = 40, ch = 32, gx = 48, gy = 54
  const midOf = (r: number, c: number) => parseInt(rowsG[r] + colsG[c], 2)
  const valOf = (m: number) => (m >= 5 && m <= 9 ? '1' : m >= 10 ? 'X' : '0')

  let g = ''
  g += `<text x="250" y="20" font-size="13.5" font-weight="600" fill="${INK}" text-anchor="middle" ${halo}>The don't-care walk — F = Σ(5, 6, 7, 8, 9) + d(10, …, 15)</text>`
  g += `<text x="250" y="36" font-size="11.5" fill="${MUT}" text-anchor="middle" ${halo}>place the 1s and Xs, then grow every pair to the biggest group the Xs permit</text>`
  for (let c = 0; c < 4; c++)
    g += `<text x="${gx + c * cw + cw / 2}" y="${gy - 6}" font-size="11.5" font-weight="600" fill="${MUT}" text-anchor="middle" ${halo}>${colsG[c]}</text>`
  g += `<text x="${gx + 4 * cw + 8}" y="${gy - 6}" font-size="11.5" fill="${MUT}" ${halo}>B1B0</text>`
  for (let r = 0; r < 4; r++)
    g += `<text x="${gx - 8}" y="${gy + r * ch + ch / 2 + 4}" font-size="11.5" font-weight="600" fill="${MUT}" text-anchor="end" ${halo}>${rowsG[r]}</text>`
  g += `<text x="${gx - 8}" y="${gy - 6}" font-size="11.5" fill="${MUT}" text-anchor="end" ${halo}>B3B2</text>`
  for (let r = 0; r < 4; r++)
    for (let c = 0; c < 4; c++) {
      const m = midOf(r, c)
      const x = gx + c * cw, y = gy + r * ch
      const v = valOf(m)
      g += `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="none" stroke="${MUT}" stroke-width="1"/>`
      g += `<text x="${x + 4}" y="${y + 12}" font-size="10" fill="${MUT}">${m}</text>`
      const vf = v === '1' ? INK : v === 'X' ? WAR : MUT
      g += `<text x="${x + cw / 2}" y="${y + 26}" font-size="13.5" font-weight="${v === '0' ? '400' : '700'}" fill="${vf}" text-anchor="middle" ${halo}>${v}</text>`
    }
  g += `<rect x="${gx}" y="${gy}" width="${4 * cw}" height="${4 * ch}" fill="none" stroke="${INK}" stroke-width="1.5"/>`
  // octet B3: rows '11' and '10' (the two bottom rows), all four columns
  g += `<rect x="${gx - 3}" y="${gy + 2 * ch - 3}" width="${4 * cw + 6}" height="${2 * ch + 6}" rx="7" fill="none" stroke="${ACC}" stroke-width="2"/>`
  // quad B2B1: rows '01','11', cols '11','10'
  g += `<rect x="${gx + 2 * cw + 6}" y="${gy + ch + 6}" width="${2 * cw - 12}" height="${2 * ch - 12}" rx="6" fill="none" stroke="${AC2}" stroke-width="2"/>`
  // quad B2B0: rows '01','11', cols '01','11'
  g += `<rect x="${gx + cw + 11}" y="${gy + ch + 11}" width="${2 * cw - 22}" height="${2 * ch - 22}" rx="6" fill="none" stroke="${SUC}" stroke-width="2"/>`

  // ledger rail
  const rx = 226
  g += `<text x="${rx}" y="74" font-size="12.5" font-weight="600" fill="${INK}" ${halo}>the purchases</text>`
  const entry = (y: number, color: string, l1: string, l2: string) => {
    let s = `<rect x="${rx}" y="${y - 9}" width="10" height="10" rx="2" fill="${color}" fill-opacity="0.18" stroke="${color}" stroke-width="1.4"/>`
    s += `<text x="${rx + 16}" y="${y}" font-size="11.5" fill="${INK}" ${halo}>${l1}</text>`
    s += `<text x="${rx + 16}" y="${y + 15}" font-size="10.5" fill="${MUT}" ${halo}>${l2}</text>`
    return s
  }
  g += entry(98, ACC, 'pair {8, 9} + all six Xs → octet B3', '1 literal — the pair xy' + "'" + 'z' + "'" + ' was 3')
  g += entry(134, AC2, 'pair {5, 7} + d13, d15 → quad B2B0', "2 literals — the pair x'yw was 3")
  g += entry(170, SUC, 'pair {6, 7} + d14, d15 → quad B2B1', "2 literals — the pair x'yz was 3")
  g += `<text x="${rx}" y="208" font-size="12.5" font-weight="600" fill="${INK}" ${halo}>cover: B3 + B2B1 + B2B0 = 5 literals</text>`
  g += `<text x="${rx}" y="228" font-size="11.5" font-weight="600" fill="${WAR}" ${halo}>all six Xs spent as 1s — none refused</text>`

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 252" role="img" aria-label="The don't-care walk for the BCD threshold detector: a four-variable map with 1s at minterms 5 through 9, X at 10 through 15 and 0s at 0 through 4; the octet B3 outlines the two bottom rows and sweeps all six X cells; the quads B2B1 and B2B0 double the pairs 6-7 and 5-7; the ledger lists the three purchases, the 5-literal cover and the census that every X is spent as 1." font-family="${F}">
${g}
</svg>`
}

/* ------------------------------------------------------------------ */
/* Lesson 3.4 — part c: Run 2 with a don't-care inside the algorithm; */
/* why tabulation scales; the unit arc; quiz; exercises               */
/* ------------------------------------------------------------------ */

export const blocks34c: Block[] = [
  { kind: 'heading', text: "Run 2: A Don't-Care Inside the Algorithm" },

  {
    kind: 'para',
    text: "Run 1 was pure obligation — no X cells, the chart doing the map's honest work on an honest function. Run 2 adds one don't-care and scales to four variables, and it is built so that the single X cell decides the answer: $F = \\Sigma(0, 1, 2, 3, 4, 6, 8, 9, 10, 14) + d(11)$ on the inputs $x\\,y\\,z\\,w$. Ten specified 1s, one freedom — and, as the walk will show, an octet that exists only because that freedom is spent. Every table below is the engine's output, transcribed in the engine's own order. Nothing is rearranged. Nothing is pruned.",
  },

  {
    kind: 'para',
    text: "Stage I opens by listing the ten 1-minterms and the don't-care together — eleven words — sorted into 1-count groups. The groups run from zero ones up to three. No word with four 1s appears, because 1111 is neither a 1 nor a don't-care here. Now notice which group swallows the dc. The word 1011 carries three 1s, so $m_{11}$ rides in the 3-ones group alongside $m_{14} = 1110$, indistinguishable from any obligation. That anonymity is the whole trick: to stage I, material is material.",
  },

  {
    kind: 'table',
    caption: "Run 2, stage I: eleven words — ten obligations and one don't-care — grouped by 1-count",
    head: ['Group (1-count)', 'Words', 'Minterms'],
    rows: [
      ['0 ones', '0000', '$m_0$'],
      ['1 one', '0001, 0010, 0100, 1000', '$m_1, m_2, m_4, m_8$'],
      ['2 ones', '0011, 0110, 1001, 1010', '$m_3, m_6, m_9, m_{10}$'],
      ['3 ones', '1011, 1110', "$m_{11}$ (dc), $m_{14}$"],
    ],
  },

  {
    kind: 'para',
    text: "The first round of comparisons produces seventeen merges, and the pattern is worth reading before the list. The all-zero word 0000 pairs with all four one-bit words — 0001, 0010, 0100, 1000. Each one-bit word then pairs upward with its own one-flip neighbours among the two-bit words, and the ladder climbs on. Every merged term ticks both its parents. And the dc word 1011 participates three times — with 0011, with 1001 and with 1010 — exactly as an obligation would. The engine's seventeen combines, in the engine's order:",
  },

  {
    kind: 'table',
    caption: "Run 2, stage I, round one: the engine's seventeen first-level combines",
    head: ['Combine', 'Merged term', 'Covers'],
    rows: [
      ["$x'y'z'w' + x'y'z'w$", "$x'y'z'$", '{0, 1}'],
      ["$x'y'z'w' + x'y'zw'$", "$x'y'w'$", '{0, 2}'],
      ["$x'y'z'w' + x'yz'w'$", "$x'z'w'$", '{0, 4}'],
      ["$x'y'z'w' + xy'z'w'$", "$y'z'w'$", '{0, 8}'],
      ["$x'y'z'w + x'y'zw$", "$x'y'w$", '{1, 3}'],
      ["$x'y'z'w + xy'z'w$", "$y'z'w$", '{1, 9}'],
      ["$x'y'zw' + x'y'zw$", "$x'y'z$", '{2, 3}'],
      ["$x'y'zw' + x'yzw'$", "$x'zw'$", '{2, 6}'],
      ["$x'y'zw' + xy'zw'$", "$y'zw'$", '{2, 10}'],
      ["$x'y'zw + xy'zw$", "$y'zw$", '{3, 11}'],
      ["$x'yz'w' + x'yzw'$", "$x'yw'$", '{4, 6}'],
      ["$x'yzw' + xyzw'$", "$yzw'$", '{6, 14}'],
      ["$xy'z'w' + xy'z'w$", "$xy'z'$", '{8, 9}'],
      ["$xy'z'w' + xy'zw'$", "$xy'w'$", '{8, 10}'],
      ["$xy'z'w + xy'zw$", "$xy'w$", '{9, 11}'],
      ["$xy'zw' + xy'zw$", "$xy'z$", '{10, 11}'],
      ["$xy'zw' + xyzw'$", "$xzw'$", '{10, 14}'],
    ],
  },

  {
    kind: 'para',
    text: "Round two merges the pairs into quads, and the dash rule now does real work: only terms dashing the same variable can merge, and the engine finds eight quads. The pairs $x'y'z'$ and $x'y'z$ — both dashing $w$ — fuse into $x'y'$ over $\\{0, 1, 2, 3\\}$. The pairs $x'y'w'$ and $x'yw'$ fuse into $x'w'$ over $\\{0, 2, 4, 6\\}$. And so on through the engine's list of eight. Round three then delivers the climax. The quads $x'y'$ and $xy'$ differ in exactly one literal, the $x$, so they fuse into the octet $y' = \\{0, 1, 2, 3, 8, 9, 10, 11\\}$ — a one-literal term, the biggest prize the method can hand out. Pause on what that octet contains: the eight cells with $y = 0$, and among them cell 11 — the don't-care.",
  },

  {
    kind: 'table',
    caption: 'Run 2, stage I, rounds two and three: eight quads, then one octet',
    head: ['Combine', 'Merged term', 'Covers'],
    rows: [
      ["$x'y'z' + x'y'z$", "$x'y'$", '{0, 1, 2, 3}'],
      ["$x'y'z' + xy'z'$", "$y'z'$", '{0, 1, 8, 9}'],
      ["$x'y'w' + x'yw'$", "$x'w'$", '{0, 2, 4, 6}'],
      ["$x'y'w' + xy'w'$", "$y'w'$", '{0, 2, 8, 10}'],
      ["$x'y'w + xy'w$", "$y'w$", '{1, 3, 9, 11}'],
      ["$x'y'z + xy'z$", "$y'z$", '{2, 3, 10, 11}'],
      ["$x'zw' + xzw'$", "$zw'$", '{2, 6, 10, 14}'],
      ["$xy'z' + xy'z$", "$xy'$", '{8, 9, 10, 11}'],
      ["$x'y' + xy'$ (the octet)", "$y'$", '{0, 1, 2, 3, 8, 9, 10, 11}'],
    ],
  },

  {
    kind: 'para',
    text: "Now tick everything that merged and read off the survivors. Of the twenty-six combined terms — seventeen pairs, eight quads, one octet — twenty-three were absorbed by something bigger, and the engine's prime implicant list holds exactly three names. $x'w'$ covers $\\{0, 2, 4, 6\\}$ and was never contained in a larger legal term. $zw'$ covers $\\{2, 6, 10, 14\\}$. And $y'$ — the dc-extended octet — covers $\\{0, 1, 2, 3, 8, 9, 10, 11\\}$. Every other term in the two tables above folds into one of these three: $x'z'w'$ and $x'yw'$ fold into $x'w'$; $yzw'$ and $xzw'$ fold into $zw'$; and the entire $y$-family — $y'z'$, $y'w'$, $y'w$, $y'z$, $xy'$ and the rest — folds into $y'$.",
  },

  {
    kind: 'para',
    text: "The three survivors deserve one more look, because two of them are ordinary and one is a purchase. $x'w'$ and $zw'$ cover nothing but specified 1s — they would stand prime even if the d-list were empty. $y'$ is different: its eight cells include the don't-care $m_{11}$, and the term is legal only because stage I spent that cell as a 1. Take the spending away — demand a 0 at 11, or simply refuse to let groups touch it — and the octet collapses. The pairs $\\{3, 11\\}$, $\\{9, 11\\}$ and $\\{10, 11\\}$ vanish from round one. The quads $y'w$, $y'z$ and $xy'$ vanish from round two. The one-literal term is gone. One X cell bought an entire octet. That is the purchasing power of a don't-care inside an algorithm.",
  },

  {
    kind: 'para',
    text: "Stage II now separates the material from the obligation, and this is where the don't-care exits the story. The chart's rows are the three prime implicants. Its columns are the ten specified 1s, $m_0$ through $m_{14}$ in the engine's order — the dc minterm gets no column, because no obligation attaches to it. Crossing covers gives each row its pattern: $x'w'$ crosses $m_0, m_2, m_4, m_6$; $zw'$ crosses $m_2, m_6, m_{10}, m_{14}$; $y'$ crosses $m_0, m_1, m_2, m_3, m_8, m_9, m_{10}$. Printed as strings, the engine's chart rows read “X.X.XX....”, “..X..X..XX” and “XXXX..XXX.” — ten columns each, dc excluded.",
  },

  {
    kind: 'figure',
    caption:
      "The Run 2 prime implicant chart: three PI rows against the ten specified 1s, with the don't-care column set apart at the right (dashed, crossed only by y', owed nothing). Six shaded columns carry a single cross — m1, m3, m8, m9 belong to y' alone, m4 to x'w' alone, m14 to zw' alone — so all three rows are essential and the minimum cover is forced: x'w' + zw' + y', five literals.",
    svg: dld34QmRun2ChartSvg(),
  },

  {
    kind: 'table',
    caption: "Run 2, stage II: the chart — six single-cross columns make all three prime implicants essential",
    head: ['PI', '$m_0$', '$m_1$', '$m_2$', '$m_3$', '$m_4$', '$m_6$', '$m_8$', '$m_9$', '$m_{10}$', '$m_{14}$'],
    rows: [
      ["$x'w'$ (0, 2, 4, 6)", 'X', '.', 'X', '.', 'X', 'X', '.', '.', '.', '.'],
      ["$zw'$ (2, 6, 10, 14)", '.', '.', 'X', '.', '.', 'X', '.', '.', 'X', 'X'],
      ["$y'$ (0–3, 8–11)", 'X', 'X', 'X', 'X', '.', '.', 'X', 'X', 'X', '.'],
    ],
  },

  {
    kind: 'para',
    text: "Now count the crosses column by column, the way the engine does. $m_1$, $m_3$, $m_8$ and $m_9$ each carry exactly one cross, and every one of them belongs to $y'$. $m_4$'s single cross belongs to $x'w'$. $m_{14}$'s single cross belongs to $zw'$. Six single-cross columns, and together they name all three prime implicants — every one of them essential. There is nothing left to choose: the essentials already cross the doubly-covered columns $m_0, m_2, m_6$ and $m_{10}$ as well. So the minimum cover is $x'w' + zw' + y'$, unique and forced, at $2 + 2 + 1 = 5$ literals. The engine verified the shipped answer on all sixteen rows: it equals $\\Sigma(0, 1, 2, 3, 4, 6, 8, 9, 10, 11, 14)$ — the ten obligations plus the spent dc, exactly as the census predicted.",
  },

  {
    kind: 'example',
    title: "Illustration 3. Close Run 2's chart: essentials first, then the forced cover",
    steps: [
      "Take the three-row chart of $F = \\Sigma(0, 1, 2, 3, 4, 6, 8, 9, 10, 14) + d(11)$ and count crosses column by column, ignoring the dc — it has no column.",
      "So, read off the single-cross columns: $m_1, m_3, m_8, m_9$ name $y'$; $m_4$ names $x'w'$; $m_{14}$ names $zw'$ — all three prime implicants are essential, and all three enter the answer.",
      "Check completeness: the essentials also cover $m_0, m_2, m_6$ and $m_{10}$ (each doubly crossed), so every column is crossed and no choice remains.",
      "Hence the minimum is forced: $F = x'w' + zw' + y'$ at $2 + 2 + 1 = 5$ literals, unique, and engine-verified on all 16 rows as $\\Sigma(0, 1, 2, 3, 4, 6, 8, 9, 10, 11, 14)$ — the spent dc included among the covered cells.",
    ],
    answer:
      "All three PIs are essential; the unique minimum cover is $x'w' + zw' + y'$ — 5 literals, forced by the chart.",
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'One X cell, one octet',
    text: "Set the two purchases side by side. The BCD flagship spent six X cells and bought four literals — 9 down to 5. Run 2 spent a single X cell and bought the octet $y'$: refuse $d(11)$ and the one-literal term is gone, and the pairs and quads that fed it are illegal. In both cases the spending happens invisibly, inside stage I, where dc words sit shoulder to shoulder with obligations; the chart never mentions them again. That division of labour is the algorithm's answer to the map's X discipline: material in, obligation out.",
  },

  { kind: 'heading', text: 'Why Tabulation Scales — and the Unit Arc' },

  {
    kind: 'para',
    text: "Compare the two instruments on the axis that matters: size. The map's power is perception, and perception saturates. It is comfortable at four variables. It is strained at five, where lesson 3.2 needed two layered maps and a rule for merging across them. And it is gone at six, where the groups live four layers deep and nobody honestly sees rectangles any more. The tabulation method's power is bookkeeping: sort words into groups, compare neighbours, tick the absorbed. Bookkeeping does not saturate. That is why computers run the combine loop at ten variables and beyond, where a Karnaugh map would be an unreadable wall of $2^{10} = 1{,}024$ cells. Can you picture that wall? Nobody can — and nobody needs to. Nothing in stage I requires judgment: two words either differ in one bit or they do not. Stage II reduces what remains to a plain set-cover problem — cross columns, find the single-cross essentials, close the rest as cheaply as possible — and set-cover is exactly the kind of work machines are good at.",
  },

  {
    kind: 'para',
    text: "The honest costs, though, are real, and the method's own history acknowledges them. Stage I can explode: the number of prime implicants can grow exponentially with the variable count — the classic worst case. Enumerating all of them is precisely the method's guarantee of completeness, and sometimes it is the most expensive thing a minimizer can do. Industrial logic synthesis therefore runs the method's descendants rather than the plain algorithm: ESPRESSO-style tools generate and prune implicant covers heuristically, trading the guarantee of a true minimum for speed at hundreds of inputs. For the scales that examinations ask about — three and four variables, with at most a handful of don't-cares — the full method runs comfortably by hand, which is why GATE's Digital Logic papers keep returning to minimization with and without d-lists. The map and the table are not rivals. They are the same mathematics at two scales, and knowing when to switch instruments is itself part of the skill.",
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'What GATE asks of this lesson',
    text: "Three question shapes recur. Spending: given $F = \\Sigma(\\dots) + d(\\dots)$ on a four-variable map, find the minimum SOP — the d-list is there to be spent, and the answer usually contains a group that exists only because of an X, with the BCD flagship as the template. Charts: given a small prime implicant chart, identify the essentials by their single-cross columns and close the cover, exactly as Run 2 forced its answer. Census: which X cells did the chosen cover spend as 1s? Answer by evaluating the shipped form at the dc rows — the same audit the engine ran on the BCD detector. What is never asked is anything that requires inventing a number: every answer is pinned by the specification.",
  },

  {
    kind: 'para',
    text: "Step back and the unit reads as one arc. Chapter 2 built the algebra — the identities, De Morgan's theorems, the minterm bookkeeping behind every Σ-list. Lessons 3.1 and 3.2 turned that algebra into seeing: Gray-coded maps on which the biggest legal group is simply the biggest visible rectangle. Lesson 3.3 wired the minimal forms into two-level NAND and NOR networks. And this lesson added the two freedoms real design lives with: the don't-cares that specifications leave behind, and the algorithms that outlast the human eye. Simplification is now a solved problem at every scale this book will ask of you — by eye where the eye suffices, by table where it does not. Chapter 4 picks these minimal forms up and builds real circuits from them: adders, multiplexers, decoders and the combinational blocks of every processor, each leaning on the literal counts this unit fought to reduce.",
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'In the specification $F = \\Sigma(5, 6, 7, 8, 9) + d(10, 11, 12, 13, 14, 15)$, what does the d-list ask the circuit to do?',
        options: [
          'The output must be 1 at the minterms 10 through 15.',
          'The output must be 0 at the minterms 10 through 15.',
          'The output must hold its previous value at the minterms 10 through 15 — those rows are frozen.',
          'Nothing — the output may be 0 or 1 at each of those minterms, whichever the minimization finds cheaper.',
          'The d-minterms are removed from the input space, so the circuit needs fewer input pins.',
        ],
        answer: 3,
        explain:
          "A d-list names minterms at which no output value is demanded. The circuit may answer 0 or 1 there, and a good minimization spends each X where it buys a literal — the BCD flagship's octet spends all six as 1s. Option 0 confuses the d-list with the Σ-list, which alone carries the obligation to answer 1. Option 1 describes the refuse-everything choice — legal, but it is a choice, not a requirement, and it cost the flagship four literals. Option 2 invents a memory the circuit does not have: a gate outputs a definite voltage at every row, frozen or not. Option 4 confuses the specification with the packaging — the four input pins exist regardless, and the wasted words are simply the six d-cells.",
      },
      {
        q: 'A decimal digit arrives in the 2421 code of lesson 1.6. Which input combinations are don\'t-cares for a circuit that reads it?',
        options: [
          '$\\{10, 11, 12, 13, 14, 15\\}$ — the same six as BCD, since both encode decimal digits.',
          '$\\{5, 6, 7, 8, 9, 10\\}$ — the middle band; the valid 2421 words are $\\{0, 1, 2, 3, 4, 11, 12, 13, 14, 15\\}$.',
          '$\\{0, 1, 2, 13, 14, 15\\}$ — the two extreme triplets, as in excess-3.',
          '$\\{0, 1, 2, 3, 4, 11, 12, 13, 14, 15\\}$ — exactly the valid words of the code.',
          'None — the 2421 code uses all sixteen words.',
        ],
        answer: 1,
        explain:
          'The engine census pins the 2421 valid set at $\\{0, 1, 2, 3, 4, 11, 12, 13, 14, 15\\}$. So its never-occur set — the d-list — is the complement: the middle band $\\{5, 6, 7, 8, 9, 10\\}$ (option 1). Option 0 imports BCD\'s d-list: every four-bit decimal code wastes six words, but which six is a fingerprint of the code. Option 2 is excess-3\'s list — digits 3 through 12 occupy the middle, leaving the extremes free. Option 3 lists the VALID words, answering the opposite question. Option 4 is impossible: ten digits cannot fill sixteen words.',
      },
      {
        q: 'In stage I of the tabulation method, two terms from the combined list may be merged when —',
        options: [
          'their binary words differ in exactly one bit position, with all dashes aligned.',
          'their minterm numbers differ by exactly 1.',
          'they sit in the same 1-count group.',
          'they share at least one literal.',
          'both have already been ticked in a previous round.',
        ],
        answer: 0,
        explain:
          "The merge is the theorem $ab + ab' = a$: two words differing in exactly one position, dashes matching, drop that variable and gain a dash — 000 with 001 gives 00–, which is $m_0 + m_1 \\to x'y'$. Option 1 is the classic trap: minterm numbers differing by 1 can differ in several bits. For example $m_1 = 001$ versus $m_2 = 010$ differs in two positions, so the two never merge. Option 2 is impossible — a one-bit flip always changes the 1-count by exactly one, so partners sit in adjacent groups, never the same one. Option 3 is far too weak: $x'y'z'$ and $x'yz$ share the literal $x'$, yet they differ in two bits and never merge. Option 4 inverts the meaning of the tick — ticked terms have already been absorbed and are finished.",
      },
      {
        q: "Run 2's chart has three rows — $x'w'$, $zw'$, $y'$ — and ten columns. A prime implicant is called essential when —",
        options: [
          'it covers the largest number of columns in the chart.',
          'it has the fewest literals among the prime implicants.',
          'some column carries its cross and no other — a specified 1 that no other prime implicant covers.',
          'it survived every round of stage I combining unticked.',
          'it covers at least one don\'t-care cell.',
        ],
        answer: 2,
        explain:
          "Essentiality is private ownership: a column whose single cross belongs to row $r$ forces $r$ into every cover, because no other term reaches that 1. In Run 2, $m_4$'s lone cross forces $x'w'$, $m_{14}$'s forces $zw'$, and four lone crosses force $y'$. Option 0 confuses essential with big: $y'$ does cover the most columns here, but a large term whose columns are all doubly covered is never essential, while a small term with one private column always is. Option 1 confuses essential with cheap — $y'$ happens to be both, but literal count has nothing to do with compulsion. Option 3 defines prime, not essential: surviving stage I makes a term a candidate, and a private column makes it compulsory. Option 4 inverts the dc rule — don't-cares carry no obligation, so covering one proves nothing.",
      },
      {
        q: 'Where do the don\'t-care minterms enter the tabulation method?',
        options: [
          'Nowhere — they are discarded before stage I begins.',
          'Into stage I as building material, and into the chart as columns that must be crossed.',
          'Into stage I only, and the final answer must cover every one of them.',
          'Into the chart only, as columns the cover is free to ignore.',
          'Into stage I as building material — they merge like 1s — but never into the chart: no column, no obligation.',
        ],
        answer: 4,
        explain:
          "Stage I treats dc words exactly like 1s: Run 2's $m_{11}$ rode in the 3-ones group and merged three times, completing the octet $y'$. Stage II's chart, though, carries columns only for the specified 1s — the cover is graded on obligations alone. Option 0 wastes the d-list entirely and would have forfeited $y'$. Option 1 gets stage I right but fabricates obligations: a dc column would falsely make covering 11 compulsory. Option 2 adds a different false obligation — the cover may cover a dc, as $y'$ covers 11, but is never required to. Option 3 keeps the useless half and discards the useful one: without dc material in stage I, the octet never forms.",
      },
    ],
  },

  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Write the d-list a decimal-digit circuit enjoys under each of the three four-bit codes of lesson 1.6 — BCD, excess-3 and 2421. Then state how many free cells each provides.',
            solution: [
              "Take the engine's code census: BCD's valid words are $m_0$ through $m_9$, so its never-occur set is $\\{10, 11, 12, 13, 14, 15\\}$.",
              'So, excess-3 shifts every digit up by three: its valid words run $m_3$ through $m_{12}$. The two extreme triplets $\\{0, 1, 2\\}$ and $\\{13, 14, 15\\}$ never occur.',
              'Now, 2421 validates $\\{0, 1, 2, 3, 4, 11, 12, 13, 14, 15\\}$, so its never-occur set is the middle band $\\{5, 6, 7, 8, 9, 10\\}$.',
              'Check the count: each code uses ten of the sixteen words, so each d-list holds $16 - 10 = 6$ cells — the same budget, three different maps.',
              'Hence the d-lists: BCD $d(10, \\dots, 15)$; excess-3 $d(0, 1, 2, 13, 14, 15)$; 2421 $d(5, \\dots, 10)$.',
            ],
            answer: 'BCD d(10–15); excess-3 d(0, 1, 2, 13, 14, 15); 2421 d(5–10) — six free cells each',
          },
          {
            q: 'Place $F = \\Sigma(5, 6, 7, 8, 9) + d(10, \\dots, 15)$ on the four-variable map. Grow the cheapest groups. Then audit which X cells your cover spends.',
            solution: [
              'Take the four-variable map with rows $B_3B_2$ and columns $B_1B_0$ in Gray order: place 1s at $m_5, m_6, m_7, m_8, m_9$, 0s at $m_0$ through $m_4$, and X at $m_{10}$ through $m_{15}$.',
              'So, grow from the pairs: $\\{5, 7\\}$ doubles into the quad $B_2B_0 = \\{5, 7, 13, 15\\}$; $\\{6, 7\\}$ doubles into $B_2B_1 = \\{6, 7, 14, 15\\}$; and $\\{8, 9\\}$ joins all six X cells in the octet $B_3 = \\{8, \\dots, 15\\}$.',
              'Now, read the cover: $F = B_3 + B_2B_1 + B_2B_0$, three terms costing $1 + 2 + 2 = 5$ literals, engine-verified on all ten digits 0 through 9.',
              'Check the spending: the row-by-row evaluation reads {10: 1, 11: 1, 12: 1, 13: 1, 14: 1, 15: 1} — the octet spends all six X cells as 1s, the quads lean on 13, 14 and 15, and cells 10, 11 and 12 ride with the octet alone.',
              "Hence the audit: no X is spent as 0 in the cheapest cover. Refusing all six returns the 9-literal pure form $x'yw + x'yz + xy'z'$.",
            ],
            answer:
              'F = B3 + B2B1 + B2B0 at 5 literals; all six Xs spent as 1s (the octet alone reaches 10, 11, 12); refusing them costs 9 literals',
            figures: [
              {
                caption:
                  "The don't-care walk: 1s at 5–9, X at 10–15. The octet B3 (blue) sweeps the two B3 = 1 rows and all six X cells; the quads B2B1 and B2B0 (violet, green) double the pairs {6,7} and {5,7}. The ledger prices each purchase, and the census confirms: every X spent as 1.",
                svg: dld34DcWalkSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: "Build the stage-II chart for the cyclic flagship $F = \\Sigma(0, 1, 2, 5, 6, 7)$ from its six pinned prime implicants. Prove that no essential exists. Then exhibit both minimum covers.",
            solution: [
              "Take the six prime implicants with their engine covers: $x'y'$ over $\\{0, 1\\}$, $x'z'$ over $\\{0, 2\\}$, $y'z$ over $\\{1, 5\\}$, $yz'$ over $\\{2, 6\\}$, $xz$ over $\\{5, 7\\}$, $xy$ over $\\{6, 7\\}$.",
              'So, lay six columns — $m_0, m_1, m_2, m_5, m_6, m_7$ — and cross each row where it covers: the row patterns are “XX....”, “X.X...”, “.X.X..”, “..X.X.”, “...X.X” and “....XX”.',
              'Now, count the columns: every one carries exactly two crosses — the census $\\{0{:}\\,2, 1{:}\\,2, 2{:}\\,2, 5{:}\\,2, 6{:}\\,2, 7{:}\\,2\\}$ — so no single-cross column exists and no prime implicant is essential: the cyclic chart.',
              'Check the floor: each row crosses two columns and six columns need crossing, so at least three rows are required, and three 2-literal rows cost 6 literals.',
              "Hence the two minimum covers: $\\{x'y', yz', xz\\}$ and $\\{x'z', y'z, xy\\}$ — both cross all six columns, both cost 6 literals, and both are engine-verified on all 8 rows.",
            ],
            answer:
              "no essential PI (two crosses in every column); the tied covers are x'y' + yz' + xz and x'z' + y'z + xy at 6 literals each",
            figures: [
              {
                caption:
                  "The cyclic chart of Run 1: six prime implicants against six minterms, two crosses per column (counted beneath the grid), no essential row — and the two tied covers that close it, 6 literals either way.",
                svg: dld34Run1ChartSvg(),
              },
            ],
          },
          {
            q: "Run 2 refuses its don't-care. List every stage-I combine of Run 2 that touches the dc cell $m_{11}$. Then name the prime implicants that disappear when the designer refuses to spend $d(11)$ as a 1.",
            solution: [
              "Take the engine's combine tables and pick out every term whose cover set contains 11: the first-level pairs $\\{3, 11\\}$ ($y'zw$), $\\{9, 11\\}$ ($xy'w$) and $\\{10, 11\\}$ ($xy'z$).",
              "So, follow them upward: those pairs feed the second-level quads $y'w = \\{1, 3, 9, 11\\}$, $y'z = \\{2, 3, 10, 11\\}$ and $xy' = \\{8, 9, 10, 11\\}$, and the quads feed the octet $y' = \\{0, 1, 2, 3, 8, 9, 10, 11\\}$.",
              'Now, refuse the spending: with $d(11)$ answered 0, every one of those six terms becomes illegal — each would output 1 at a cell now fixed to 0 — so the octet and the three quads vanish.',
              "Check the survivors: $x'w' = \\{0, 2, 4, 6\\}$ and $zw' = \\{2, 6, 10, 14\\}$ touch no dc cell and stand unchanged.",
              'Hence the dc purchased exactly the octet: one X cell made the difference between a one-literal prime implicant and its absence.',
            ],
            answer:
              "combines touching m11: the pairs {3,11}, {9,11}, {10,11}, then the quads y'w, y'z, xy' and the octet y' — all illegal once d(11) is spent as 0; x'w' and zw' survive untouched",
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Run the complete tabulation method on $F = \\Sigma(0, 1, 2, 3, 4, 6, 8, 9, 10, 14) + d(11)$. Give the 1-count groups, the shape of the combine rounds, the surviving prime implicants, the essential census, and the final cover.',
            solution: [
              'Take the eleven words — the ten 1s and the dc — and group by 1-count: 0 ones $\\{0000\\}$; 1 one $\\{0001, 0010, 0100, 1000\\}$; 2 ones $\\{0011, 0110, 1001, 1010\\}$; 3 ones $\\{1011, 1110\\}$.',
              'So, run the rounds: seventeen first-level pairs merge, eight second-level quads merge, and one octet — $x\'y\' + xy\' \\to y\'$ — closes stage I.',
              'Now, tick the absorbed: twenty-six terms were formed and twenty-three were contained in larger ones, leaving exactly three prime implicants — $x\'w\'$ over $\\{0, 2, 4, 6\\}$, $zw\'$ over $\\{2, 6, 10, 14\\}$, and the dc-extended $y\'$ over $\\{0, 1, 2, 3, 8, 9, 10, 11\\}$.',
              'Check the chart: three rows, ten columns; the single-cross columns are $m_1, m_3, m_8, m_9$ (all $y\'$), $m_4$ ($x\'w\'$) and $m_{14}$ ($zw\'$), so all three prime implicants are essential.',
              'Hence the cover is forced: $F = x\'w\' + zw\' + y\'$ at $2 + 2 + 1 = 5$ literals — unique, and engine-verified on all 16 rows as $\\Sigma(0, 1, 2, 3, 4, 6, 8, 9, 10, 11, 14)$.',
            ],
            answer: "prime implicants x'w', zw', y' — all three essential; the unique minimum is x'w' + zw' + y' (5 literals)",
          },
          {
            q: 'A classmate argues: "The Karnaugh map is the professional tool for six-variable minimization — with practice, all the groups are visible." Refute the claim in two sentences. Name the instrument that replaces the map, and what it does with don\'t-cares.',
            solution: [
              'Take the geometry: a six-variable map is four layered four-variable grids whose adjacencies run through a third dimension. Lesson 3.2 already needed an act of faith at five variables with two layers, and no amount of practice makes 64 cells in four layers visible as rectangles.',
              'So, hand the job to the tabulation method: stage I\'s sort-and-combine loop finds every prime implicant by comparing binary words — don\'t-cares included, as free merging material. Stage II\'s chart turns the choice into set-cover, running mechanically at ten variables and beyond, where the map is decoration.',
            ],
            answer:
              'maps die as instruments at about six variables; Quine–McCluskey replaces them — dc words enter stage I as material, never the chart as obligation — and scales to 10+ variables',
          },
        ],
      },
    ],
  },
]

export const lesson34: Lesson = {
  id: 'dld-dont-cares-tabulation-method',
  number: '3.4',
  title: 'Don’t-Cares and the Tabulation Method',
  concepts: ['don’t-care conditions', 'incompletely specified functions', 'the BCD/excess-3/2421 never-occur sets', 'spending don’t-cares as 1s or 0s', 'the tabulation (Quine-McCluskey) method', 'prime implicant chart', 'essential prime implicants', 'the cover choice', 'why tabulation scales'],
  objectives: ['exploit don’t-care minterms honestly on the map', 'run the full tabulation method on a four-variable function', 'build and read a prime implicant chart', 'extract essential PIs and close the cover', 'explain when the map hands over to the algorithm'],
  prerequisites: ['dld-four-variable-maps-beyond', 'dld-map-method-two-three-vars', 'dld-binary-codes-and-storage-registers'],
  sources: ['cs-dld-mano-ch3', 'cs-dld-nptel-kmap-qm'],
  blocks: [...blocks34a, ...blocks34b, ...blocks34c],
}

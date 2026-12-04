import type { Block } from '../../../src/data/library/types'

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
  const cw = 38, ch = 30
  const gx = 44, gy = 36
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
    for (let r = 0; r < 4; r++)
      for (let c = 0; c < 4; c++) {
        const m = midOf(r, c)
        const x = gx + c * cw, y = gy + r * ch
        const v = val(m)
        o.push(`<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="none" stroke="${MUT}" stroke-width="1"/>`)
        o.push(`<text x="${x + 4}" y="${y + 13}" font-size="12" fill="${v === '1' ? INK : MUT}" ${halo}>${m}</text>`)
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
  { kind: 'heading', text: 'Incompletely Specified Functions' },

  {
    kind: 'para',
    text: "Every function minimized so far in this unit arrived fully specified: for each of the $2^n$ input combinations the specification demanded a definite answer, 0 or 1, and the map method of lessons 3.1 and 3.2 charged us honestly for every answer. Real specifications are rarely so generous. A decimal digit stored in four bits as BCD — lesson 1.6's code — occupies ten of the sixteen combinations; the other six, 1010 through 1111, never reach the circuit, because no working counter, keypad or register will ever emit them. If such a word arrives anyway, the system around us has already failed, and no output we choose there can make the failure worse. The specification is silent on those six rows, and this lesson is about spending that silence wisely — silence, it turns out, carries a price tag, and the price is paid in literals.",
  },

  {
    kind: 'para',
    text: "A function with silent rows is an incompletely specified function, and each silent row is a don't-care condition. The bookkeeping extends the Σ-notation of lesson 2.3 with a third list: we write $F = \\Sigma(5,6,7,8,9) + d(10,11,12,13,14,15)$ to say that the answer must be 1 at the minterms of the Σ-list, must be 0 at every minterm in neither list, and is free at the minterms of the d-list. On the Karnaugh map a don't-care is written X, and that X is genuine purchasing power: it may be read as 1, letting a group grow across it, or as 0, letting the map ignore it — whichever is cheaper. This lesson first prices that freedom on a real BCD circuit, then builds the algorithm — the tabulation method of Quine and McCluskey — that turns map-reading into table-work a machine can perform at variable counts no human eye could survive.",
  },

  {
    kind: 'terms',
    items: [
      {
        term: 'incompletely specified function',
        def: "a function whose specification leaves at least one input combination without a required output; the designer may answer 0 or 1 there, and the choice is a design decision, not an error.",
      },
      {
        term: "don't-care condition",
        def: "an input combination for which no output value is demanded; don't-cares are collected in the d-list and drawn as X on the map.",
      },
      {
        term: 'd-list',
        def: "the list $d(\\dots)$ appended to a Σ-list, naming the minterms where the answer is free; for a four-bit decimal code it is exactly that code's never-occur set.",
      },
      {
        term: 'never-occur set',
        def: 'the combinations an encoding or an interface cannot produce — for any four-bit code of the ten digits, exactly six of the sixteen words.',
      },
      {
        term: 'spending',
        def: "the designer's decision at each X: spent as 1 (taken inside some group) or as 0 (left outside every group); in the shipped circuit each X receives exactly one of the two values.",
      },
      {
        term: 'prime implicant',
        def: 'a product of literals that covers only 1s and Xs and that no legal product of fewer literals contains — the maximal groups of lessons 3.1 and 3.2, now defined without geometry.',
      },
      {
        term: 'essential prime implicant',
        def: 'a prime implicant that is the only cover of some specified 1; in chart language, the only cross in some column.',
      },
      {
        term: 'prime implicant chart',
        def: 'the stage-II table of the tabulation method: one row per prime implicant, one column per specified 1-minterm, a cross wherever the row covers the column.',
      },
      {
        term: 'tabulation method',
        def: 'the Quine–McCluskey algorithm: stage I generates every prime implicant by systematic combination of minterms, stage II selects a minimum cover from the chart.',
      },
    ],
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: "The don't-care contract",
    text: "At a don't-care row you may answer 0 or 1, and the cheaper answer wins. At every specified row the answer is fixed: 1 where the Σ-list says so, 0 where neither list mentions the row. A cover is graded only on the specified rows — the engine behind this chapter verifies every shipped form on exactly those rows — and inside those rows the ordinary laws of chapter 2 and chapter 3 apply unchanged. The contract carries one clause the map must respect at all times: an X may enlarge a group, but no group may lean on an X — you may cover a don't-care, never require one.",
  },

  {
    kind: 'formula',
    name: 'The d-list notation',
    latex: "F = \\Sigma(5,6,7,8,9) + d(10,11,12,13,14,15)",
    note: "Read: answer 1 at the minterms 5 through 9; answer 0 at every minterm in neither list (here 0 through 4); answer as you please at 10 through 15. The d-list is the third column of the minterm bookkeeping of lesson 2.3.",
  },

  {
    kind: 'list',
    items: [
      "Unused code words. A four-bit code for the ten digits necessarily wastes six words — BCD never emits 10 through 15 — and each code wastes a different six; the census is tabulated later in this lesson.",
      "Signals that cannot co-occur. When the wiring guarantees that one line is 0 whenever another is 1, the combinations claiming otherwise never occur, and the map may treat them as X.",
      "Outputs nobody reads. In Computer Organization you will meet a control unit whose unused opcodes trigger no micro-operations: whatever a decoder emits there, no downstream block is listening — a don't-care on the output side of the spec.",
    ],
  },

  {
    kind: 'para',
    text: "The three sources share one shape: a promise, made outside the Boolean function, that certain inputs or certain outputs will never matter. That is why the d-list is a property of the system and not of the algebra — chapter 2's theorems never mention it, and an algebraist handed only the Σ-list could not even detect it. The designer reads the d-list out of the specification, carries it to the map or to the tabulation, and spends it. Our spending ground for the first half of this lesson is the most classical of the three sources: the six wasted words of BCD, which returned from chapter 1 exactly so that chapter 3 could cash them.",
  },

  { kind: 'heading', text: 'The BCD Flagship: Pricing the Freedom' },

  {
    kind: 'para',
    text: "The flagship is a threshold detector. A BCD digit arrives on the inputs $B_3B_2B_1B_0$ — which we also call $x\\,y\\,z\\,w$ when the algebra wants to be compact, with $B_3 = x$ the most significant bit — and the circuit must raise its flag exactly when the digit exceeds 4. Digits 5 through 9 force $F = 1$; digits 0 through 4 force $F = 0$; the six unused words 10 through 15 are free. In the notation just introduced, the whole specification is $F = \\Sigma(5,6,7,8,9) + d(10,11,12,13,14,15)$. The table below walks the ten live digits — it is the specification and, simultaneously, the complete set of rows on which any answer we ship will be graded.",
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
    text: "Price the circuit first with the freedom refused. Declare the six unused words to be 0s and the function becomes the pure $F = \\Sigma(5,6,7,8,9)$ — sixteen specified rows, not an X in sight. The engine's minimum over all 16 rows is the three-pair sum below: the 1s at 5 and 7 share the pair $x'yw$, the 1s at 6 and 7 share $x'yz$, and the 1s at 8 and 9 share $xy'z'$ — three gate terms of three literals each, 9 literals in all. The geometry explains the stubbornness: with cells 10 through 15 fenced off as 0s, no group can grow past a pair, because every enlargement would step on a fencepost.",
  },

  {
    kind: 'equation',
    latex: "F = x'yw + x'yz + xy'z'",
    note: "The pure minimum of $\\Sigma(5,6,7,8,9)$, engine-verified on all 16 rows: three terms of three literals, 9 literals in all. The pairs cover {5, 7}, {6, 7} and {8, 9}.",
  },

  {
    kind: 'para',
    text: "Now spend the freedom. Mark cells 10 through 15 with X and reread the same map: the four Xs of row $B_3B_2 = 11$ lie directly beneath the row holding 5, 6 and 7, and the two Xs of row $B_3B_2 = 10$ sit beside the 1s 8 and 9. The pair {5, 7} can grow into the quad $B_2B_0 = \\{5,7,13,15\\}$; the pair {6, 7} can grow into the quad $B_2B_1 = \\{6,7,14,15\\}$; and the 1s 8 and 9 can join all six Xs in the octet of every cell with $B_3 = 1$ — the single-literal term $B_3$, covering {8, 9, 10, 11, 12, 13, 14, 15}. The engine's minimum with the d-list in hand is the three-term form below, verified on all ten digits 0 through 9.",
  },

  {
    kind: 'equation',
    latex: "F = B_3 + B_2B_1 + B_2B_0",
    note: "Engine-verified on all ten digits 0–9: three gate terms costing $1 + 2 + 2 = 5$ literals — one octet and two quads, none of which exists without the X cells.",
  },

  {
    kind: 'figure',
    caption:
      "The BCD threshold detector priced twice, rows and columns in Gray order as in lesson 3.2. Left: the six unused words forced to 0 — the best cover is the three pairs x'yw, x'yz, xy'z' at 9 literals. Right: the same six cells marked X and spent as 1s — the octet B3 spans rows B3B2 = 11 and 10, the quads B2B1 and B2B0 double the pairs {6,7} and {5,7}, and the cover B3 + B2B1 + B2B0 costs 5 literals.",
    svg: dld34BcdDcMapSvg(),
  },

  {
    kind: 'example',
    title: "Illustration 1. Price a BCD threshold detector with and without its don't-care set",
    steps: [
      "Take the specification $F = \\Sigma(5,6,7,8,9) + d(10,\\dots,15)$ on the inputs $B_3B_2B_1B_0$, and price it twice: once refusing every X, once spending them.",
      "So, refuse the freedom first: cells 10–15 become 0s, the function is the pure $\\Sigma(5,6,7,8,9)$, and the engine's minimum over all 16 rows is $x'yw + x'yz + xy'z'$ — three pairs covering {5, 7}, {6, 7} and {8, 9} at $3 \\times 3 = 9$ literals.",
      "Now, spend the freedom: mark 10–15 as X, grow {5, 7} into the quad $B_2B_0 = \\{5,7,13,15\\}$, grow {6, 7} into the quad $B_2B_1 = \\{6,7,14,15\\}$, and let the 1s 8 and 9 join all six Xs in the octet $B_3 = \\{8,\\dots,15\\}$.",
      "Check the candidate $B_3 + B_2B_1 + B_2B_0$ against the specification: the engine evaluated it on all ten digits 0 through 9, and it agrees at every one — the answer is legal wherever an answer is owed.",
      "Check the price: three gate terms at $1 + 2 + 2 = 5$ literals, against three gate terms at 9 literals when the freedom was refused.",
      "Hence the six don't-cares bought 4 literals — and in hardware terms the literal $B_3$ needs no AND gate at all, while the two remaining ANDs slim from three inputs to two.",
    ],
    answer:
      "With $d(10,\\dots,15)$: $F = B_3 + B_2B_1 + B_2B_0$, 5 literals, legal on all ten digits. Without: $F = x'yw + x'yz + xy'z'$, 9 literals. The freedom is worth exactly 4 literals here.",
  },

  {
    kind: 'para',
    text: "The engine also audited what the chosen cover does at the six silent rows, and the census deserves a slow reading: $B_3 + B_2B_1 + B_2B_0$ answers 1 on every one of them — the row-by-row evaluation reads {10: 1, 11: 1, 12: 1, 13: 1, 14: 1, 15: 1}. All six don't-cares end the day spent as 1s — covered, never owed — and the per-term census names the spender: the octet $B_3 = \\{8, 9, 10, 11, 12, 13, 14, 15\\}$ reaches all six silent cells on its own, while the quads reach only three of them — $B_2B_0 = \\{5, 7, 13, 15\\}$ leans on 13 and 15, and $B_2B_1 = \\{6, 7, 14, 15\\}$ on 14 and 15. So $d(13)$, $d(14)$ and $d(15)$ are the X cells the quads genuinely spend, $d(12)$ rides with the octet, and $d(10)$, $d(11)$ are spent as 1s by the octet alone — unavoidable passengers of a single-literal term, which cannot swerve around two cells of its eight. Nothing is owed for any of this — those rows never occur in a BCD digit — which is exactly why the price fell from 9 literals to 5. A cover may of course refuse an X and answer 0 there; refusing all six simply returns us to the 9-literal pure form, so the freedom is worth precisely what the ledger says, and not one literal less.",
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Freedom priced in literals',
    text: "The flagship's ledger, line by line: the pair {8, 9} at three literals ($xy'z'$) grows into the octet $B_3$ at one literal — two literals deleted; the pair {5, 7} ($x'yw$) grows into the quad $B_2B_0$ — one literal deleted; the pair {6, 7} ($x'yz$) grows into the quad $B_2B_1$ — one literal deleted. Total: $9 - 4 = 5$ literals, with the term count unchanged at three. That is the entire economics of don't-cares: each X admitted as 1 lets some group double, and each doubling strikes one literal from one term. When an examination hands you a d-list, the first question to ask is always which Xs let the existing groups grow.",
  },

  {
    kind: 'para',
    text: "Lesson 3.3's two-level law carries the saving straight into hardware: an AND-OR network realizes as NAND-NAND with the same shape. The 5-literal cover wires as two 2-input ANDs and one direct wire for the lone literal $B_3$, meeting in a 3-input OR — and because the expression contains not one complemented variable, the AND-OR wiring needs no input inverters at all. In NAND dress the same cover costs two 2-input NANDs and one 3-input NAND, plus a single inverter on the $B_3$ branch — the De Morgan bubble that the two-level law charges for a bare literal feeding the output stage. The 9-literal pure form, by contrast, pays for the three inverters $x'$, $y'$ and $z'$, three 3-input ANDs and the output OR. A don't-care set spent well deletes gates as well as literals — the silences of the specification become silences on the circuit board.",
  },

  {
    kind: 'para',
    text: "One flagship is priced; two questions remain. First, exactly where does the freedom live — which six cells are X under BCD, and what changes when the system uses excess-3 or 2421 instead? Second, the map settled this four-variable case by eye, but the eye is a finite instrument: lesson 3.2 already needed two layered maps at five variables, and at six variables the wraparound geometry stops being readable at all. The answer to both questions is the same program. Fix the census of free cells, state the discipline that keeps X-honesty on the map, then hand the entire business over to the tabulation method — the algorithm of which the Karnaugh map is a picture.",
  },
]


// ==================== SEAT 2.3 ====================

// ----- part-dld23-a.ts -----
// ---------------------------------------------------------------------------
// Figure builder — self-contained design-system SVG (CS-19, seat 2.3, part a)
// ---------------------------------------------------------------------------

function dld23CensusSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const W = 620
  const H = 272
  const x0 = 10
  const y0 = 10
  const headH = 26
  const rowH = 28
  const widths = [50, 60, 46, 148, 46, 252] // row | xyz | m_i | minterm | M_i | maxterm
  const xs: number[] = [x0]
  for (const w of widths) xs.push(xs[xs.length - 1] + w)
  const right = xs[xs.length - 1]
  const yHead = y0 + headH
  const gridH = 8 * rowH
  const yEnd = yHead + gridH
  const centers = widths.map((w, i) => xs[i] + w / 2)
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const R: Array<{ bits: string; m: string; M: string }> = [
    { bits: '000', m: "x'y'z'", M: 'x+y+z' },
    { bits: '001', m: "x'y'z", M: "x+y+z'" },
    { bits: '010', m: "x'yz'", M: "x+y'+z" },
    { bits: '011', m: "x'yz", M: "x+y'+z'" },
    { bits: '100', m: "xy'z'", M: "x'+y+z" },
    { bits: '101', m: "xy'z", M: "x'+y+z'" },
    { bits: '110', m: "xyz'", M: "x'+y'+z" },
    { bits: '111', m: 'xyz', M: "x'+y'+z'" },
  ]
  const text = (x: number, y: number, body: string, fill: string, weight = 'normal'): string =>
    `<text x="${x}" y="${y}" text-anchor="middle" font-size="12" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const sub = (base: string, idx: string): string =>
    `${base}<tspan dy="3" font-size="9">${idx}</tspan>`
  const parts: string[] = []
  // translucent bands: minterm side, maxterm side, row-5 highlight, header
  parts.push(`<rect x="${xs[2]}" y="${yHead}" width="${xs[4] - xs[2]}" height="${gridH}" fill="${accent2}" opacity="0.10"/>`)
  parts.push(`<rect x="${xs[4]}" y="${yHead}" width="${right - xs[4]}" height="${gridH}" fill="${accent}" opacity="0.10"/>`)
  parts.push(`<rect x="${x0}" y="${yHead + 5 * rowH}" width="${right - x0}" height="${rowH}" fill="${accent2}" opacity="0.14"/>`)
  parts.push(`<rect x="${x0}" y="${y0}" width="${right - x0}" height="${headH}" fill="${accent}" opacity="0.14"/>`)
  // thin grid lines
  for (let k = 1; k < 8; k++) {
    parts.push(`<line x1="${x0}" y1="${yHead + k * rowH}" x2="${right}" y2="${yHead + k * rowH}" stroke="${muted}" stroke-width="1" opacity="0.4"/>`)
  }
  for (let j = 1; j < 6; j++) {
    parts.push(`<line x1="${xs[j]}" y1="${y0}" x2="${xs[j]}" y2="${yEnd}" stroke="${muted}" stroke-width="1" opacity="0.4"/>`)
  }
  parts.push(`<rect x="${x0}" y="${y0}" width="${right - x0}" height="${yEnd - y0}" fill="none" stroke="${ink}" stroke-width="1.5"/>`)
  parts.push(`<line x1="${x0}" y1="${yHead}" x2="${right}" y2="${yHead}" stroke="${ink}" stroke-width="1"/>`)
  // header row
  const hy = y0 + headH / 2 + 4
  parts.push(text(centers[0], hy, 'row', ink, '600'))
  parts.push(text(centers[1], hy, 'xyz', ink, '600'))
  parts.push(text(centers[2], hy, sub('m', 'i'), ink, '600'))
  parts.push(text(centers[3], hy, 'minterm term', ink, '600'))
  parts.push(text(centers[4], hy, sub('M', 'i'), ink, '600'))
  parts.push(text(centers[5], hy, 'maxterm term', ink, '600'))
  // data rows
  R.forEach((r, k) => {
    const cy = yHead + k * rowH + rowH / 2 + 4
    parts.push(text(centers[0], cy, String(k), ink))
    parts.push(text(centers[1], cy, r.bits, muted))
    parts.push(text(centers[2], cy, sub('m', String(k)), accent2))
    parts.push(text(centers[3], cy, r.m, ink))
    parts.push(text(centers[4], cy, sub('M', String(k)), accent))
    parts.push(text(centers[5], cy, r.M, ink))
  })
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Census grid of the eight minterms m0 through m7 and the eight maxterms M0 through M7 for variables x, y, z, with x as the most significant bit; row 5, the row used in Illustration 1, is tinted" font-family="ui-sans-serif, system-ui, sans-serif">${parts.join('')}</svg>`
}

// ---------------------------------------------------------------------------
// Lesson 2.3 · Canonical and Standard Forms — part a (first third)
// ---------------------------------------------------------------------------

export const blocks23a: Block[] = [
  { kind: 'heading', text: '2.3 Canonical and Standard Forms' },

  { kind: 'para', text: 'Seat 2.1 gave Boolean algebra its axioms. Seat 2.2 gave it the working theorems. Yet every result so far has been one expression shown equal to another. This lesson changes the game. We go back to the truth tables of chapter 1, and we ask the question every designer must face: here is a function as a table — what is its expression? Guessing will not do. With three variables there are $2^{2^3} = 256$ possible columns. Nobody guesses through all of those! We need a machine-like dictionary instead. It turns any column into a formula, and any formula back into a column. The dictionary has two entries, one for each of the twin operators. One entry is the **canonical sum of products**, built from **minterms**. The other is the **canonical product of sums**, built from **maxterms**. This opening section names both building blocks. It takes the complete census — a full head-count of every row — for the three variables $x$, $y$, $z$, and it builds the row-by-row bridge between the two families.' },

  { kind: 'heading', text: 'Minterms, Maxterms, and the Row Census' },

  { kind: 'para', text: 'Here comes the first building block. Take every variable of the function, exactly once each, primed or unprimed, and AND them together. That little AND term is a **minterm**. For the three-variable world of this lesson, each minterm has exactly three literals (a literal is one variable letter, primed or not) — no variable repeated, none missing. The name is earned by where the term is true. $m_i$ gives 1 on exactly one row of the table, row $i$, and 0 on every other row. So it covers a minimal slice of the table. There is also a rule that turns a row number into its minterm, with no guessing. Write the row index in binary, with $x$ as the most significant bit. Leave a variable unprimed where its bit is 1, and prime it where its bit is 0. Row 101, for instance, fixes $x = 1$, $y = 0$, $z = 1$ and produces the minterm $xy\'z$. One row, one term — that is the whole trick.' },

  { kind: 'callout', tone: 'definition', title: 'Definition — minterm mᵢ', text: 'For a function of the variables $x$, $y$, $z$, the minterm $m_i$ is the AND of all three variables, each appearing once: a variable is left unprimed when its bit in the binary expansion of $i$ is 1 and is primed when that bit is 0. In five-year-old words: a minterm is a little AND sentence that switches on for its own row alone and stays off for every other row. Thus $m_5 = xy\'z$ for row 101, and $m_i$ is 1 on exactly row $i$.' },

  { kind: 'para', text: 'Now meet the **maxterm** — the minterm\'s De Morgan twin. $M_i$ is an OR term that contains every variable exactly once. Its name comes from the opposite behavior: it gives 0 on exactly row $i$ and 1 on every other row, so it covers a maximal slice of the table. Because the zero-row is now the signature, the literal rule reverses. A variable is unprimed where its bit is 0, and primed where its bit is 1. Row 101 again fixes $x = 1$, $y = 0$, $z = 1$, but this time it produces $M_5 = x\' + y + z\'$ — primed where the bit is 1, unprimed where it is 0. Can you keep the two directions straight? For minterms, the 1-bits survive unprimed. For maxterms, the 0-bits survive unprimed. Say it twice; it will stick.' },

  { kind: 'callout', tone: 'definition', title: 'Definition — maxterm Mᵢ', text: 'The maxterm $M_i$ is the OR of all the function variables, each appearing once: unprimed where the bit of $i$ is 0, primed where it is 1. In five-year-old words: a maxterm is a little OR sentence that switches off for its own row alone and stays on for every other row. Thus $M_5 = x\' + y + z\'$ for row 101, and $M_i$ is 0 on exactly row $i$ while staying 1 on all the other rows.' },

  { kind: 'para', text: 'The two families are not strangers — each is the flip side of the other, row by row. $m_i$ is 1 only on row $i$, and $M_i$ is 0 only on row $i$. So their two columns are exact complements of each other. De Morgan\'s law from seat 2.2 shows the same fact algebraically: $(xy\'z)\' = x\' + y + z\'$, the general pattern being $m_i\' = M_i$. And since each one is the other\'s flip side, the friendly form $m_i = M_i\'$ holds too. The engine verified the bridge exhaustively, checking $m_i = M_i\'$ for all eight index values against all eight rows — 64 checks, all True. Two mirror identities come free with it: $m_i\' = M_i$ and $M_i\' = m_i$. So complementing a canonical expression will later be simple bookkeeping, not new algebra.' },

  { kind: 'para', text: 'Everything now hangs on one reading habit: the row number in binary *is* the bit pattern. With $x$ the most significant bit, row 5 reads 101, so $x = 1$, $y = 0$, $z = 1$. The census assigns that row the pair $m_5 = xy\'z$ and $M_5 = x\' + y + z\'$. The full census $m_0$ through $m_7$ over rows 000 through 111 is the complete dictionary between row indices and three-literal terms. Learn it well before any conversion machinery appears — it will carry you through the whole lesson. Illustration 1 builds one pair from scratch and probes it on three rows, so you can watch both rules work.' },

  { kind: 'example', title: 'Illustration 1. Build and probe m₅ and M₅ on row 101', steps: [
    'Take row 5 and write the index in binary, with $x$ as the most significant bit: $5 = 101$, so $x = 1$, $y = 0$, $z = 1$.',
    'So, the minterm keeps the 1-bits unprimed and primes the 0-bit: $m_5 = xy\'z$. Look — unprimed $x$, primed $y$, unprimed $z$.',
    'Now, the maxterm reverses the rule: prime the 1-bits, keep the 0-bit. That gives $M_5 = x\' + y + z\'$.',
    'Check the minterm on three probe rows. At 101 it evaluates $1 \\cdot 1 \\cdot 1 = 1$. At 000 it evaluates $0 \\cdot 1 \\cdot 1 = 0$. At 111 it evaluates $1 \\cdot 0 \\cdot 1 = 0$ — so $m_5$ is 1 on exactly row 101 and nowhere else.',
    'Check the maxterm on the same three rows. At 101 it evaluates $0 + 0 + 0 = 0$. At 000 it evaluates $1 + 0 + 1 = 1$. At 111 it evaluates $0 + 1 + 0 = 1$ — so $M_5$ is 0 on exactly row 101 and nowhere else.',
    'Hence $m_5 = M_5\'$ at every probe: $1$ against $0$ at row 101, then $0$ against $1$ at rows 000 and 111 — the very pattern the engine confirmed on all 64 checks. Two rules, two terms, one row each. That is the whole census idea.',
  ], answer: 'Row 101 carries the pair $m_5 = xy\'z$ and $M_5 = x\' + y + z\'$, with $m_5 = M_5\'$ verified at rows 101, 000 and 111.' },

  { kind: 'figure', caption: 'The eight-row census of minterms and maxterms for $x$, $y$, $z$, with $x$ as the most significant bit. Each row lists the index, its bits, the minterm that is 1 there, and the maxterm that is 0 there. Row 5 — the row probed in Illustration 1 — is tinted. The minterm side (violet) and the maxterm side (blue) are shaded apart, so you can see the two families side by side.', svg: dld23CensusSvg() },

  { kind: 'terms', items: [
    { term: 'Literal', def: 'One variable letter, or its complement — $x$, $x\'$, $y$, $y\'$ — the little letters that every Boolean expression is spelled with.' },
    { term: 'Minterm', def: 'An AND term that carries every function variable exactly once. $m_i$ is 1 on exactly row $i$ of the truth table, and 0 on all the other rows.' },
    { term: 'Maxterm', def: 'An OR term that carries every function variable exactly once. $M_i$ is 0 on exactly row $i$, and 1 on all the other rows.' },
    { term: 'Canonical sum of products', def: 'The OR of the minterms of a function\'s 1-rows, written F = Σ(rows where F = 1). It is the one SOP spelling where every product term carries all the variables — so it is unique.' },
    { term: 'Canonical product of sums', def: 'The AND of the maxterms of a function\'s 0-rows, written F = Π(rows where F = 0). It is the one POS spelling where every sum term carries all the variables — so it is unique.' },
  ] },

  { kind: 'table', caption: 'The full census. Every row number expands to one minterm and one maxterm, and $m_i = M_i\'$ holds on every row. Read it slowly, row by row.', head: ['row', 'xyz', 'mᵢ', 'minterm term', 'Mᵢ', 'maxterm term'], rows: [
    ['0', '000', '$m_0$', "$x'y'z'$", '$M_0$', '$x+y+z$'],
    ['1', '001', '$m_1$', "$x'y'z$", '$M_1$', "$x+y+z'$"],
    ['2', '010', '$m_2$', "$x'yz'$", '$M_2$', "$x+y'+z$"],
    ['3', '011', '$m_3$', "$x'yz$", '$M_3$', "$x+y'+z'$"],
    ['4', '100', '$m_4$', "$xy'z'$", '$M_4$', "$x'+y+z$"],
    ['5', '101', '$m_5$', "$xy'z$", '$M_5$', "$x'+y+z'$"],
    ['6', '110', '$m_6$', "$xyz'$", '$M_6$', "$x'+y'+z$"],
    ['7', '111', '$m_7$', '$xyz$', '$M_7$', "$x'+y'+z'$"],
  ] },

  { kind: 'heading', text: 'Canonical Sum of Products and Canonical Product of Sums' },

  { kind: 'para', text: 'With the census in hand, any function column can be rebuilt term by term. Here is the claim of the **canonical sum of products**. OR together the minterms of exactly the rows where the function is 1, and the result reproduces the column — every row, every bit. You can see why straight from the definitions. Each minterm is 1 on its own row and 0 on the other seven, so no minterm can help anywhere except its home row. On a 1-row, exactly one term hands the OR a 1, so the OR outputs 1. On a 0-row, every term hands it a 0, so the OR stays 0. Write Σ for the list of row numbers. Then F = Σ(rows where F = 1) is called the canonical SOP, or sum of minterms, and it is unique for a given column — only one such spelling exists.' },

  { kind: 'para', text: 'The witness function for this section is $F = \\Sigma(1, 3, 5)$, whose column over rows 000 through 111 reads $[0, 1, 0, 1, 0, 1, 0, 0]$. Now read it through the census dictionary, row by row. Row 001 contributes $m_1 = x\'y\'z$. Row 011 contributes $m_3 = x\'yz$. Row 101 contributes $m_5 = xy\'z$. So the canonical SOP is $F = x\'y\'z + x\'yz + xy\'z$. The engine evaluated this OR on all eight rows and confirmed that it reproduces the pinned column exactly. Watch the mechanics — it is almost like rows going to sleep and waking up. On a 1-row, the matching minterm wakes up and the OR outputs 1. On a 0-row, all three minterms lie asleep and the OR outputs 0. Seat 2.2\'s function $F_1 = x\'yz\' + x\'y\'z$ was already an accidental canonical SOP of this kind. Its ones sit at rows 1 and 2, so the same function is written $F_1 = \\Sigma(1, 2)$. The Σ-notation and the expanded expression are two spellings of one object.' },

  { kind: 'para', text: 'The duality principle from seat 2.2 suggests a mirror construction, and it works with no new machinery at all. The **canonical product of sums** ANDs together the maxterms of exactly the rows where the function is 0. Each maxterm is 0 on its own row and 1 on the other seven. So the product is forced to 0 precisely on the zero-rows, and stays 1 everywhere else. Write Π for the list of zero-rows. Then F = Π(rows where F = 0) is the canonical POS, or product of maxterms, and it is just as unique as the Σ spelling. For the witness $F$ the zero-rows are 0, 2, 4, 6, 7 — five rows against three. That is a standing reminder: the two lists always split rows 0…7 between them.' },

  { kind: 'para', text: 'Read the census at those zero-rows and the maxterms fall out: $M_0 = x+y+z$, $M_2 = x+y\'+z$, $M_4 = x\'+y+z$, $M_6 = x\'+y\'+z$ and $M_7 = x\'+y\'+z\'$. So the canonical POS is $F = (x+y+z)(x+y\'+z)(x\'+y+z)(x\'+y\'+z)(x\'+y\'+z\')$, and the engine confirmed that this product also reproduces the column $[0, 1, 0, 1, 0, 1, 0, 0]$ on all eight rows. See the twin pictures? In the SOP, a 1-row is carried by its own minterm. In the POS, a 0-row is carried by its own maxterm. That is the dual symmetry in action, plain as day.' },

  { kind: 'callout', tone: 'insight', title: 'Σ and Π are complementary bookkeeping', text: 'For any column of a three-variable table, Σ lists the rows where the function is 1 and Π lists the rows where it is 0. The two lists always split rows 0…7 between them. So either list decides the other — tell me one, and you can write the other. And both encodings evaluate to the very same column. The SOP wakes up on the 1-rows. The POS shuts down on the 0-rows. The remaining rows are carried by the definitions of the atoms themselves.' },

  { kind: 'example', title: 'Illustration 2. Read both canonical forms of F off one table', steps: [
    'Take the pinned column of $F$ across rows 000 to 111: $[0, 1, 0, 1, 0, 1, 0, 0]$. The 1-rows are 1, 3, 5. The 0-rows are 0, 2, 4, 6, 7.',
    'So, the sum side reads three minterms straight off the census: $m_1 = x\'y\'z$, $m_3 = x\'yz$, $m_5 = xy\'z$. That gives $F = x\'y\'z + x\'yz + xy\'z$.',
    'Now, the product side reads five maxterms: $M_0 = x+y+z$, $M_2 = x+y\'+z$, $M_4 = x\'+y+z$, $M_6 = x\'+y\'+z$, $M_7 = x\'+y\'+z\'$. That gives $F = (x+y+z)(x+y\'+z)(x\'+y+z)(x\'+y\'+z)(x\'+y\'+z\')$.',
    'Check the SOP at row 011. $m_3$ evaluates to $1$ while the other two minterms evaluate to $0$, so the OR outputs $1$ — matching the column\'s fourth entry.',
    'Check the POS at row 010. $M_2$ evaluates to $0 + 0 + 0 = 0$ while every other maxterm is $1$ there, so the AND outputs $0$ — again matching the column.',
    'Hence both spellings — three minterms ORed and five maxterms ANDed — evaluate to the same column $[0, 1, 0, 1, 0, 1, 0, 0]$, exactly as the engine confirmed on all eight rows.',
  ], answer: 'F = Σ(1, 3, 5) = Π(0, 2, 4, 6, 7) — one table, two canonical spellings.' },

  { kind: 'table', caption: 'Both readings of $F$ in one view. A 1-row gives its minterm to the Σ-list. A 0-row gives its maxterm to the Π-list.', head: ['row', 'xyz', 'F', 'Σ-list (minterm)', 'Π-list (maxterm)'], rows: [
    ['0', '000', '0', '—', '$x+y+z$'],
    ['1', '001', '1', "$x'y'z$", '—'],
    ['2', '010', '0', '—', "$x+y'+z$"],
    ['3', '011', '1', "$x'yz$", '—'],
    ['4', '100', '0', '—', "$x'+y+z$"],
    ['5', '101', '1', "$xy'z$", '—'],
    ['6', '110', '0', '—', "$x'+y'+z$"],
    ['7', '111', '0', '—', "$x'+y'+z'$"],
  ] },

  { kind: 'para', text: 'Canonical forms are faithful but expensive. The SOP spelling of $F$ spends nine literals across three AND gates and one OR. Its POS spelling spends fifteen literals across five OR gates and one AND — and that is before counting any input inverters. So why keep them at all? Uniqueness is precisely the point. These are the reference spellings, and every cheaper form is measured against them. The next section develops the conversion machinery that reaches them from any expression, then relaxes them into standard forms whose terms may drop literals. Chapter 3\'s minimization takes such a canonical starting point and shrinks it systematically with grouping maps. And the dictionary built here — row number, then bits, then term — is also the key that unlocks those maps. So the eight-row census above is worth more than its size suggests.' },
]

// ----- part-dld23-b.ts -----
function dld23ExpandSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const label = (x: number, y: number, size: number, fill: string, weight: number, text: string) =>
    `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${text}</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 348" role="img" aria-label="Rewrite chain from the standard form G = xy + x'z with 4 literals, through inserting (z + z') and (y + y'), to the canonical sum of products xyz + xyz' + x'yz + x'y'z with 12 literals, then collecting by row to Sigma of 1, 3, 6, 7 with minterms m1 = x'y'z, m3 = x'yz, m6 = xyz', m7 = xyz." font-family="ui-sans-serif, system-ui, sans-serif">
  <defs>
    <marker id="dld23x-arr" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${muted}"/></marker>
  </defs>
  ${label(320, 26, 14, ink, 600, 'Standard → canonical: the expansion rewrite chain for G = xy + x\'z')}
  <rect x="200" y="40" width="240" height="52" rx="6" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.5"/>
  ${label(320, 60, 13, ink, 600, 'xy + x\'z')}
  ${label(320, 79, 12, muted, 400, 'standard SOP — 4 literals')}
  <line x1="320" y1="92" x2="320" y2="120" stroke="${muted}" stroke-width="1.4" marker-end="url(#dld23x-arr)"/>
  <text x="334" y="110" font-size="12" fill="${muted}" ${halo}>insert (z + z'), (y + y')</text>
  <rect x="150" y="124" width="340" height="52" rx="6" fill="${accent2}" fill-opacity="0.12" stroke="${accent2}" stroke-width="1.5"/>
  ${label(320, 144, 13, ink, 600, 'xyz + xyz\' + x\'yz + x\'y\'z')}
  ${label(320, 163, 12, muted, 400, 'canonical SOP — 12 literals, 4 minterms')}
  <line x1="320" y1="176" x2="320" y2="204" stroke="${muted}" stroke-width="1.4" marker-end="url(#dld23x-arr)"/>
  <text x="334" y="194" font-size="12" fill="${muted}" ${halo}>collect by row</text>
  <rect x="120" y="208" width="400" height="106" rx="6" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.5"/>
  ${label(320, 232, 14, ink, 600, 'Σ(1, 3, 6, 7)')}
  <text x="140" y="258" font-size="12" fill="${ink}" ${halo}>m<tspan font-size="9" dy="3">1</tspan><tspan dy="-3"> = x'y'z</tspan></text>
  <text x="330" y="258" font-size="12" fill="${ink}" ${halo}>m<tspan font-size="9" dy="3">6</tspan><tspan dy="-3"> = xyz'</tspan></text>
  <text x="140" y="282" font-size="12" fill="${ink}" ${halo}>m<tspan font-size="9" dy="3">3</tspan><tspan dy="-3"> = x'yz</tspan></text>
  <text x="330" y="282" font-size="12" fill="${ink}" ${halo}>m<tspan font-size="9" dy="3">7</tspan><tspan dy="-3"> = xyz</tspan></text>
  ${label(320, 330, 12, muted, 400, 'inserting the missing variable as (v + v\') changes names, not the column')}
</svg>`
}

export const blocks23b: Block[] = [
  { kind: 'heading', text: 'Conversion Laws: Complementing a Function Swaps Its Lists' },

  { kind: 'para', text: "Section 2 dressed the witness function in both canonical costumes. As a sum of minterms: $F = \\Sigma(1,3,5)$, written $x'y'z + x'yz + xy'z$. As a product of maxterms: $F = \\Pi(0,2,4,6,7)$. The engine verified the two forms equal on all eight rows of $xyz$. Now one question begs to be asked. What happens to those row lists when the function itself is complemented? The column view answers before any algebra does. Complementing a function flips every output bit. So the column of $F$, which reads $[0,1,0,1,0,1,0,0]$ over the rows $xyz = 000\\ldots111$, turns into the column $[1,0,1,0,1,0,0,1]$ for $F'$. The ones of $F'$ land exactly on the zero rows of $F$ — rows 0, 2, 4, 6, 7. And the zeros of $F'$ land exactly on the one rows of $F$ — rows 1, 3, 5. Two canonical descriptions of the complement fall straight out of the table. And the engine checks that both readings name one and the same function." },

  { kind: 'equation', latex: "F' = \\Sigma(0,2,4,6,7) = \\Pi(1,3,5)", note: "The complement conversion laws on the witness $F = \\Sigma(1,3,5)$. The Σ reading collects the zero rows of F. The Π reading collects the one rows of F. Both columns read [1,0,1,0,1,0,0,1] over xyz = 000…111, engine-checked." },

  { kind: 'para', text: "Why do the two readings agree? The bridge is the law $m_i = M_i'$, the one the census section verified on all 64 minterm–maxterm pairs. Spot-check the pair at $i = 1$ and watch the mechanism. The minterm $m_1 = x'y'z$ equals 1 exactly on row 001. At $(x,y,z) = (0,0,1)$ all three factors read 1·1·1 = 1. On any other row, at least one factor collapses to 0. The maxterm $M_1 = x + y + z'$ equals 0 exactly on row 001. There it reads 0 + 0 + 0 = 0. Row 000 supplies $z' = 1$, row 010 supplies $y = 1$, and row 100 supplies $x = 1$ — so every other row keeps the sum at 1. Now complement the minterm with De Morgan: $(x'y'z)' = x + y + z'$. It lands exactly on that maxterm. Every index behaves the same way. So complementing a whole sum of minterms turns each one into the maxterm of the same index." },

  { kind: 'derivation', title: "From Σ(1,3,5) to Π(1,3,5) by De Morgan alone", statement: "Complement the canonical SOP $F = x'y'z + x'yz + xy'z$ and watch each minterm flip into the maxterm of its own index. The goal: recover $F' = \\Pi(1,3,5)$ by algebra alone. The truth table waits at the end, only as a check.", steps: [
    { label: 'De Morgan over the three-term sum', formula: "(x'y'z + x'yz + xy'z)' = (x'y'z)' \\cdot (x'yz)' \\cdot (xy'z)'", explanation: "Use the three-variable clause $(A + B + C)' = A' \\cdot B' \\cdot C'$ — Theorem T5, engine-verified in seat 2.2. It breaks the complement of a sum into the product of the complements. Each factor is now the complement of one minterm." },
    { label: 'De Morgan inside each minterm', formula: "(x'y'z)' = x + y + z', \\qquad (x'yz)' = x + y' + z', \\qquad (xy'z)' = x' + y + z'", explanation: "Apply the AND-side clause $(ABC)' = A' + B' + C'$ factor by factor, with the involution $T3$ cancelling the primed letters that were already complements. Each result is an OR term that reads 0 on exactly one row — 001, 011 and 101 in that order. That is precisely the maxterm signature: the three factors are $M_1$, $M_3$, $M_5$." },
    { label: 'Assemble the product of maxterms', formula: "F' = (x + y + z')(x + y' + z')(x' + y + z') = M_1 \\cdot M_3 \\cdot M_5 = \\Pi(1,3,5)", explanation: "Each factor forces its own row to 0. So the product reads 0 exactly on rows 1, 3, 5, and 1 on the other five rows. That is a canonical POS for the complement — built without evaluating a single row of $F$." },
  ], result: "$F' = M_1 M_3 M_5 = \\Pi(1,3,5)$. It is the same function the column reading reports as $\\Sigma(0,2,4,6,7)$. One complement, two canonical costumes, both engine-checked." },

  { kind: 'para', text: "So here are the conversion laws, stated once and for all. A function's one-list and its zero-list are complements of each other inside the row set $\\{0, 1, \\ldots, 2^n - 1\\}$, and complementing the function exchanges the two lists. In the four-entry form the engine verified for our witness: $F = \\Sigma(1,3,5) = \\Pi(0,2,4,6,7)$, and $F' = \\Sigma(0,2,4,6,7) = \\Pi(1,3,5)$. The eight rows split cleanly into the pair of lists $\\{1,3,5\\}$ and $\\{0,2,4,6,7\\}$ — five rows against three, and $3 + 5 = 8$ is the honest arithmetic of $2^3$. The same bookkeeping ran in seat 2.2 for the smaller witness $F_1 = x'yz' + x'y'z$, whose ones sit at rows 1 and 2. The law predicts $F_1' = \\Pi(1,2) = (x + y + z')(x + y' + z)$. And that is exactly the factorization $(x + y' + z)(x + y + z')$ the engine confirmed equals $1 - F_1$ on all eight rows. No new machinery was needed — only the lists moved." },

  { kind: 'callout', tone: 'theorem', title: 'The conversion laws, boxed', text: "Take any $n$-variable function with one-list $A$ (the rows where $F = 1$). Then $F = \\Sigma(A) = \\Pi(\\text{rows missing from } A)$, and $F' = \\Sigma(\\text{rows missing from } A) = \\Pi(A)$. On the witness: $F = \\Sigma(1,3,5) = \\Pi(0,2,4,6,7)$ and $F' = \\Sigma(0,2,4,6,7) = \\Pi(1,3,5)$ — all four readings engine-verified. The lists of $F$ and $F'$ are row-complements, exactly as the functions are column-complements." },

  { kind: 'para', text: "The engine's double reading deserves one walked example. The two forms of $F'$ must agree row by row, or the conversion law cannot be trusted. Evaluate the Π form $M_1 M_3 M_5$ at row 000. $M_1 = 0 + 0 + 1 = 1$. $M_3 = 0 + 1 + 1 = 1$. $M_5 = 1 + 0 + 1 = 1$. So the product is 1 — matching $F'$ at row 000, whose bit reads 1 in the complement column. Row 010 gives the same verdict, $1 \\cdot 1 \\cdot 1 = 1$, and so does row 110. Row 011 is the kill shot for any rival form. There $M_3 = x + y' + z' = 0 + 0 + 0 = 0$, so the whole product collapses to 0 — exactly as the Σ reading demands. Row 3 is a one-row of $F$, so it must be a zero-row of $F'$. A single row where the two forms disagreed would veto the conversion law outright. Every row agreeing is the perfect-induction stamp the engine applied." },

  { kind: 'para', text: "These laws are the workhorses of every exercise that hands you one canonical form and asks for another. Give them a moment of respect before the standard forms arrive. A prompt that hands you $F = \\Sigma(\\ldots)$ and demands a product of maxterms? It is only asking for the missing rows. A prompt that demands the complement in the other dress? It is asking for the same list, worn by the other function. Chapter 3 will add the map method, which minimizes a function before you ever fix a form. But the map itself is drawn from a canonical reading. So a reader who can move between Σ and Π without hesitation has already done the chapter's bookkeeping in advance. The GATE paper's Digital Logic section asks this conversion as a routine one-marker. The two boxed laws reduce it to list arithmetic every time." },

  { kind: 'heading', text: 'Standard Forms: When a Term Drops a Variable' },

  { kind: 'para', text: "Canonical forms are uniform, and uniformity is expensive. Every product term of a three-variable canonical SOP carries three literals, and a four-variable table would demand four. Real expressions rarely pay that price. Consider $G = xy + x'z$ — the very expression seat 2.2's consensus theorem arrived at when it trimmed $xy + x'z + yz$ down. Neither term carries all three variables. $xy$ drops $z$. $x'z$ drops $y$. That is the signature of a *standard* form (also called a reduced form): a sum of products in which no product term need include every variable — or dually, a product of sums in which no sum term need include every variable. The function is perfectly well defined without the padding. The engine pins its column at $[0,1,0,1,0,0,1,1]$ over $xyz = 000\\ldots111$. But the terms no longer announce their rows by name. And that is exactly why a vocabulary for restoring the padding exists." },

  { kind: 'terms', items: [
    { term: 'Standard (reduced) form', def: "A Boolean expression whose product terms (or sum terms) need not carry every variable. G = xy + x'z is standard: xy drops z, and x'z drops y." },
    { term: 'Expansion law', def: "Multiply each short term by (v + v') for its missing variable v. Since v + v' = 1 by P5(a), and x·1 = x, the column never changes — and every term grows into a full minterm." },
    { term: 'Dual vs complement', def: "The dual swaps · with + and leaves every variable alone. The complement swaps the operators AND primes every variable. For G = xy + x'z the dual (x+y)(x'+z) fails as a POS, while the complement G' = (x'+y')(x+z') is engine-verified on all 8 rows." },
  ] },

  { kind: 'para', text: "Restoring the canonical dress is one multiplication away. A product term missing a variable $v$ can be multiplied by $(v + v')$. Why is that allowed? Because $v + v' = 1$ — the complement law P5(a) from chapter 1 — and multiplying by 1 changes nothing, by the identity law. The term $xy$ is missing $z$, so it grows into $xy(z + z') = xyz + xyz'$. The term $x'z$ is missing $y$, so it grows into $x'z(y + y') = x'yz + x'y'z$. Spread both, and the standard form becomes four full products of three literals each:" },

  { kind: 'equation', latex: "G = xy + x'z = xy(z + z') + x'z(y + y') = xyz + xyz' + x'yz + x'y'z = \\Sigma(1,3,6,7)", note: "The expansion law at work on the standard form. Each insertion costs nothing. The engine column [0,1,0,1,0,0,1,1] pins the ones at rows 1, 3, 6, 7." },

  { kind: 'para', text: "Each expanded product now carries every variable exactly once. So each one is a minterm, and it announces its row by name. $xyz$ is $m_7$. $xyz'$ is $m_6$. $x'yz$ is $m_3$. And $x'y'z$ is $m_1$. Collecting the rows and sorting them ascending gives the canonical reading $G = \\Sigma(1,3,6,7)$. (The pin table lists the raw collection order as $\\Sigma(7,6,3,1)$ before the sort — the same set either way.) Nothing was simplified and nothing was lost. The column the engine computes for the expanded form is the same $[0,1,0,1,0,0,1,1]$ it computes for the standard form. The rewrite chain below is the whole procedure. Memorize it as a little dance: insert, spread, collect." },

  { kind: 'figure', caption: "The expansion rewrite chain. The standard form xy + x'z (4 literals) gains its missing variables as (z + z') and (y + y'). It spreads into the canonical SOP xyz + xyz' + x'yz + x'y'z (12 literals). Then it collects by row into Σ(1,3,6,7), with its four minterms named.", svg: dld23ExpandSvg() },

  { kind: 'para', text: "The same insert-and-collect discipline runs in the POS direction too — provided the lists are read honestly. The engine column of $G$ has zeros at rows 0, 2, 4, 5, so the canonical POS is $G = \\Pi(0,2,4,5)$. Name each maxterm by the mirror rule: a literal is unprimed where its row bit is 0, and primed where the bit is 1. That gives $M_0 = x + y + z$, $M_2 = x + y' + z$, $M_4 = x' + y + z$, $M_5 = x' + y + z'$, and indeed $G = (x + y + z)(x + y' + z)(x' + y + z)(x' + y + z')$. Notice: these four factors each carry all three variables. This is the canonical POS. A *standard* POS for $G$ would be shorter, and ch.3's map method is the tool that finds it. What matters here: the zero rows decide what multiplies — not the dual instinct." },

  { kind: 'callout', tone: 'warn', title: 'The honest note: the dual of G is not a POS of G', text: "It is tempting to dualize $G = xy + x'z$ into $(x + y)(x' + z)$ and call it G's product of sums. The engine refuses — and here are the receipts. At row $(x,y,z) = (0,0,1)$ the true $G$ reads $0 \\cdot 0 + 1 \\cdot 1 = 1$. The dual candidate reads $(0 + 0)(1 + 1) = 0 \\cdot 1 = 0$. The two disagree. Why? Duality swaps operators but leaves the variables untouched; the complement also primes every variable. The engine-verified complement is $G' = (x' + y')(x + z')$ — De Morgan on the whole expression, since $(xy + x'z)' = (xy)'(x'z)' = (x' + y')(x + z')$, equal to $1 - G$ on all 8 rows. And the honest POS for $G$ itself is read from the zero rows 0, 2, 4, 5 as $\\Pi(0,2,4,5)$." },

  { kind: 'para', text: "The failed candidate repays a second look, because the trap is structural. The dual $(x + y)(x' + z)$ is a perfectly good product of sums. It is the POS face of G's *dual function* — and seat 2.2's duality principle promised exactly such mirrors. But the dual of a function is almost never the complement of the function. Dualizing keeps $x$, $y$, $z$ standing. The complement flips them all. On the witness row $(0,0,1)$ the two notions split — 0 for the dual against 1 for $G$. One disagreement is enough to disqualify the identity forever, by the same perfect-induction discipline that settled every theorem in seat 2.1. So: need a POS of a function? Read its zero rows. Need the complement? Apply De Morgan to the whole expression. Two different jobs, two different constructions." },

  { kind: 'para', text: "Curiosity can settle exactly what function the dual $(x + y)(x' + z)$ does name, and the POS-side expansion law does it in one move. Where a deficient product gains $(v + v') = 1$, a deficient sum gains $v \\cdot v' = 0$, since $A + 0 = A$. The term $(x + y)$ is missing $z$: $(x + y) = (x + y + z \\cdot z') = (x + y + z)(x + y + z')$. The term $(x' + z)$ is missing $y$, and it splits the same way: $(x' + z + y \\cdot y') = (x' + y + z)(x' + y' + z)$. Four maxterms result — $M_0, M_1, M_4, M_6$ — so the dual is canonically $\\Pi(0,1,4,6)$, while $G$ itself is $\\Pi(0,2,4,5)$. The lists differ at rows 1, 2, 5, 6. And row 001 is precisely the engine's witness where the dual reads 0 against G's 1. One honest expansion, and the impostor is not merely rejected. It is identified, named, and filed away as a different function entirely." },

  { kind: 'para', text: "Now price the two dresses, because the ledger explains why both vocabularies survive side by side. The standard form $xy + x'z$ carries 4 literals in 3 gate terms — two AND gates and one OR gate, with the inverter for $x'$ understood. The canonical form $\\Sigma(1,3,6,7)$ carries 12 literals — four minterms of three literals each — in 4 AND gates plus 1 OR gate. That is the engine's pinned census. Three times the literals, five gates instead of three: that is the cost of making every term carry every variable. So why keep both? Canonical forms are the truth table's native tongue — one minterm per one-row, one maxterm per zero-row, no thought required. Standard forms exist because every real circuit is built to be paid for. Chapter 3's minimization maps will take a canonical or standard starting point and drive the literal count back down. Seat 2.4 will re-price this same circuit once more, when the gates are all NANDs." },

  { kind: 'example', title: 'Illustration 3. Expand G = xy + x\'z to canonical form and price both versions.', steps: [
    "Take the standard form $G = xy + x'z$. Spot the short terms: $xy$ carries no $z$, and $x'z$ carries no $y$.",
    "So, insert each missing variable as a sum with its complement: $G = xy(z + z') + x'z(y + y')$. This is a no-op by P5(a), since $z + z' = 1$ and $y + y' = 1$.",
    "Now, spread the products: $xy(z + z') = xyz + xyz'$ and $x'z(y + y') = x'yz + x'y'z$. Four product terms, three literals each — 12 literals in all.",
    "Now, name each product by the one row where it equals 1: $xyz = m_7$, $xyz' = m_6$, $x'yz = m_3$, $x'y'z = m_1$.",
    "Check a few rows against the engine column $[0,1,0,1,0,0,1,1]$. Row 001 gives $0 \\cdot 0 + 1 \\cdot 1 = 1$. Row 101 gives $1 \\cdot 0 + 0 \\cdot 1 = 0$. Row 110 gives $1 \\cdot 1 + 0 \\cdot 0 = 1$. Ones exactly at rows 1, 3, 6, 7.",
    "Hence $G = \\Sigma(1,3,6,7)$ in canonical dress, and the price of uniformity is pinned. The standard form carries 4 literals in 3 gate terms (2 AND + 1 OR). The canonical form carries 12 literals in 4 AND gates + 1 OR gate. Three times the literals, for the identical column.",
  ], answer: "$G = \\Sigma(1,3,6,7)$; standard form 4 literals vs canonical form 12 literals (pinned), 3 gate terms vs 4 AND + 1 OR." },

  { kind: 'callout', tone: 'insight', title: 'Canonical is the interface, standard is the economy', text: "Keep both vocabularies — each for its own job. The canonical Σ/Π forms are the *interface*. They convert to each other by list arithmetic. They feed the Karnaugh maps of ch.3. They make two-level circuits uniform. The standard forms are the *economy*. They are what simplification leaves behind. And the scoreboard is the literal count — 4 against 12 on today's witness." },
]

// ----- part-dld23-c.ts -----
// ---------------------------------------------------------------------------
// Figure builders — self-contained design-system SVGs (CS-20, seat 2.3, part c)
// ---------------------------------------------------------------------------

function dld23TwoLevelSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const txt = (x: number, y: number, body: string, fill: string, weight = 'normal', anchor = 'middle', size = 12) =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const wire = (x1: number, y1: number, x2: number, y2: number) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${ink}" stroke-width="1.4"/>`
  const box = (x: number, y: number, w: number, h: number, label: string, stroke: string) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${stroke}" fill-opacity="0.12" stroke="${stroke}" stroke-width="1.5"/>` +
    txt(x + w / 2, y + h / 2 + 4, label, ink, '600')
  const p: string[] = []
  // level bands (translucent, behind everything)
  p.push(`<rect x="195" y="55" width="110" height="190" rx="10" fill="${accent}" fill-opacity="0.08"/>`)
  p.push(`<rect x="350" y="110" width="100" height="85" rx="10" fill="${accent2}" fill-opacity="0.08"/>`)
  // input rails
  p.push(txt(46, 86, 'x', ink, '600', 'end'))
  p.push(txt(46, 116, 'y', ink, '600', 'end'))
  p.push(txt(46, 221, 'z', ink, '600', 'end'))
  // x wire to AND1 + junction drop to the inverter
  p.push(wire(56, 82, 210, 82))
  p.push(`<circle cx="140" cy="82" r="3" fill="${ink}"/>`)
  p.push(wire(140, 82, 140, 197))
  // y wire to AND1
  p.push(wire(56, 112, 210, 112))
  // inverter (level 0 — outside the AND-plane band)
  p.push(box(152, 182, 40, 30, 'NOT', muted))
  p.push(wire(140, 197, 152, 197))
  p.push(txt(196, 210, "x'", muted, '600', 'start'))
  // x' and z wires into AND2
  p.push(wire(192, 197, 200, 197))
  p.push(wire(200, 197, 200, 187))
  p.push(wire(200, 187, 210, 187))
  p.push(wire(56, 217, 210, 217))
  // the gates
  p.push(box(210, 67, 80, 60, 'AND', accent))
  p.push(box(210, 172, 80, 60, 'AND', accent))
  p.push(box(360, 122, 80, 60, 'OR', accent2))
  // AND outputs into the OR
  p.push(wire(290, 97, 330, 97))
  p.push(wire(330, 97, 330, 137))
  p.push(wire(330, 137, 360, 137))
  p.push(wire(290, 202, 330, 202))
  p.push(wire(330, 202, 330, 167))
  p.push(wire(330, 167, 360, 167))
  // output
  p.push(wire(440, 152, 492, 152))
  p.push(txt(500, 156, "G = xy + x'z", ink, '600', 'start', 13))
  // level labels
  p.push(txt(250, 262, 'level 1 — the product plane', accent, '600'))
  p.push(txt(400, 214, 'level 2 — the sum', accent2, '600'))
  p.push(txt(320, 292, "the inverter conditions x before level 1 — counted separately, or absorbed into a NAND network (seat 2.4)", muted, 'normal', 'middle', 11))
  return `<svg viewBox="0 0 640 304" role="img" aria-label="Two-level circuit shape of the sum-of-products G = xy + x'z: an inverter produces x prime, two AND gates form the products xy and x prime z at level one, and one OR gate sums them at level two; the AND plane and the OR sum are tinted as the two levels." font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

function dld23SigmaPiSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed', success = '#059669'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const txt = (x: number, y: number, body: string, fill: string, weight = 'normal', anchor = 'middle', size = 12) =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const arrow = `marker-end="url(#dld23sp)"` 
  const p: string[] = []
  p.push(`<defs><marker id="dld23sp" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${muted}"/></marker></defs>`)
  p.push(txt(320, 24, 'The Σ ↔ Π conversion flow on F = Σ(1, 3, 5)', ink, '600', 'middle', 14))
  // the truth column (left)
  p.push(`<rect x="62" y="44" width="112" height="196" rx="8" fill="${accent}" fill-opacity="0.06" stroke="${muted}" stroke-width="1"/>`)
  p.push(txt(96, 62, 'row', muted, '600'))
  p.push(txt(128, 62, 'xyz', muted, '600'))
  p.push(txt(158, 62, 'F', muted, '600'))
  const rows = [
    ['0', '000', '0'], ['1', '001', '1'], ['2', '010', '0'], ['3', '011', '1'],
    ['4', '100', '0'], ['5', '101', '1'], ['6', '110', '0'], ['7', '111', '0'],
  ]
  rows.forEach((r, i) => {
    const y = 82 + i * 19
    if (r[2] === '1') p.push(`<rect x="64" y="${y - 13}" width="108" height="17" fill="${success}" fill-opacity="0.14"/>`)
    p.push(txt(96, y, r[0], muted))
    p.push(txt(128, y, r[1], ink))
    p.push(txt(158, y, r[2], r[2] === '1' ? success : muted, r[2] === '1' ? '600' : 'normal'))
  })
  // Sigma box (ones of F)
  p.push(`<rect x="230" y="52" width="180" height="58" rx="8" fill="${success}" fill-opacity="0.10" stroke="${success}" stroke-width="1.4"/>`)
  p.push(txt(320, 74, 'Σ(1, 3, 5)', ink, '600', 'middle', 13))
  p.push(txt(320, 96, "ones of F → m<tspan font-size=\"9\" dy=\"3\">1</tspan><tspan dy=\"-3\"> m</tspan><tspan font-size=\"9\" dy=\"3\">3</tspan><tspan dy=\"-3\"> m</tspan><tspan font-size=\"9\" dy=\"3\">5</tspan>", muted, 'normal', 'middle', 11))
  // Pi box (zeros of F)
  p.push(`<rect x="230" y="130" width="180" height="58" rx="8" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1.4"/>`)
  p.push(txt(320, 152, 'Π(0, 2, 4, 6, 7)', ink, '600', 'middle', 13))
  p.push(txt(320, 174, "zeros of F → M<tspan font-size=\"9\" dy=\"3\">0</tspan><tspan dy=\"-3\"> M</tspan><tspan font-size=\"9\" dy=\"3\">2</tspan><tspan dy=\"-3\"> M</tspan><tspan font-size=\"9\" dy=\"3\">4</tspan><tspan dy=\"-3\"> M</tspan><tspan font-size=\"9\" dy=\"3\">6</tspan><tspan dy=\"-3\"> M</tspan><tspan font-size=\"9\" dy=\"3\">7</tspan>", muted, 'normal', 'middle', 11))
  // arrows from the column to the two boxes
  p.push(`<line x1="174" y1="90" x2="228" y2="80" stroke="${muted}" stroke-width="1.3" ${arrow}/>`)
  p.push(`<line x1="174" y1="168" x2="228" y2="160" stroke="${muted}" stroke-width="1.3" ${arrow}/>`)
  // the m_i = M_i' bridge between the two boxes (label sits left of the arrows,
  // clear of both the truth column at x<=174 and the complement box at x>=462)
  p.push(`<line x1="320" y1="110" x2="320" y2="128" stroke="${muted}" stroke-width="1.3" ${arrow}/>`)
  p.push(`<line x1="332" y1="128" x2="332" y2="110" stroke="${muted}" stroke-width="1.3" ${arrow}/>`)
  p.push(txt(306, 122, "m<tspan font-size=\"9\" dy=\"3\">i</tspan><tspan dy=\"-3\"> = M</tspan><tspan font-size=\"9\" dy=\"3\">i</tspan><tspan dy=\"-3\">' — 64 checks</tspan>", muted, 'normal', 'end', 11))
  // the complement box (right)
  p.push(`<rect x="462" y="80" width="166" height="82" rx="8" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.4"/>`)
  p.push(txt(545, 102, "F' = Σ(0, 2, 4, 6, 7)", ink, '600', 'middle', 12))
  p.push(txt(545, 124, "= Π(1, 3, 5)", ink, '600', 'middle', 12))
  p.push(txt(545, 148, 'the lists trade places', muted, 'normal', 'middle', 11))
  p.push(`<line x1="410" y1="74" x2="456" y2="106" stroke="${muted}" stroke-width="1.3" ${arrow}/>`)
  p.push(`<line x1="410" y1="168" x2="456" y2="138" stroke="${muted}" stroke-width="1.3" ${arrow}/>`)
  p.push(txt(395, 122, 'ones → Π of F′', muted, 'normal', 'middle', 10))
  p.push(txt(400, 202, 'zeros → Σ of F′', muted, 'normal', 'middle', 10))
  // bottom note
  p.push(txt(320, 296, 'one column, two lists, four canonical readings — the lists partition rows 0…7 between them', muted, 'normal', 'middle', 11))
  p.push(txt(320, 276, '3 + 5 = 8 = 2³ rows: the two lists are complements exactly as the columns are', muted, 'normal', 'middle', 11))
  return `<svg viewBox="0 0 640 306" role="img" aria-label="Conversion flow between canonical forms for F = Sigma of 1, 3, 5: the truth column's one rows feed the Sigma box listing minterms m1, m3, m5, the zero rows feed the Pi box listing maxterms M0, M2, M4, M6, M7, a double arrow between the boxes marks the bridge m i equals M i prime on all 64 checks, and a complement box shows F prime equals Sigma of 0, 2, 4, 6, 7 equals Pi of 1, 3, 5 with the lists swapped." font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

function dld23CostSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const txt = (x: number, y: number, body: string, fill: string, weight = 'normal', anchor = 'middle', size = 12) =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const p: string[] = []
  p.push(txt(320, 24, 'The cost census: standard 4 literals vs canonical 12', ink, '600', 'middle', 14))
  // left panel — the standard form
  p.push(`<rect x="30" y="42" width="260" height="204" rx="10" fill="${accent2}" fill-opacity="0.08" stroke="${accent2}" stroke-width="1.2"/>`)
  p.push(txt(160, 62, "standard: xy + x'z", ink, '600', 'middle', 13))
  const chip = (x: number, y: number, lit: string) =>
    `<rect x="${x}" y="${y}" width="36" height="24" rx="6" fill="${accent2}" fill-opacity="0.14" stroke="${accent2}" stroke-width="1"/>` +
    txt(x + 18, y + 16, lit, ink, '600')
  chip(70, 74, 'x'); chip(114, 74, 'y'); chip(158, 74, "x'"); chip(202, 74, 'z')
  p.push(txt(160, 122, 'AND · AND · OR — 3 gate terms', muted, 'normal', 'middle', 11))
  p.push(txt(160, 146, '4 literals', ink, '600', 'middle', 13))
  p.push(txt(160, 168, 'gate inputs: 6 (+1 inverter)', muted, 'normal', 'middle', 11))
  p.push(txt(160, 192, 'terms may drop variables', muted, 'normal', 'middle', 11))
  p.push(txt(160, 222, 'column [0,1,0,1,0,0,1,1]', muted, 'normal', 'middle', 11))
  // right panel — the canonical form
  p.push(`<rect x="350" y="42" width="260" height="204" rx="10" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.2"/>`)
  p.push(txt(480, 62, 'canonical: Σ(1, 3, 6, 7)', ink, '600', 'middle', 13))
  const minRows: Array<[string, string[]]> = [
    ['1', ["x'", "y'", 'z']], ['3', ["x'", 'y', 'z']], ['6', ['x', 'y', "z'"]], ['7', ['x', 'y', 'z']],
  ]
  minRows.forEach((mr, i) => {
    const y = 76 + i * 30
    p.push(`<text x="366" y="${y + 16}" text-anchor="start" font-size="11" font-weight="600" fill="${muted}" ${halo}>m<tspan font-size="8" dy="3">${mr[0]}</tspan></text>`)
    mr[1].forEach((lit, j) => {
      const x = 392 + j * 48
      p.push(`<rect x="${x}" y="${y}" width="40" height="24" rx="6" fill="${accent}" fill-opacity="0.14" stroke="${accent}" stroke-width="1"/>`)
      p.push(txt(x + 20, y + 16, lit, ink, '600'))
    })
  })
  p.push(txt(480, 206, '4 AND + 1 OR', muted, 'normal', 'middle', 11))
  p.push(txt(480, 228, '12 literals · 16 gate inputs (+3 shared inverters)', muted, 'normal', 'middle', 11))
  // the expansion arrow between the panels
  p.push(`<defs><marker id="dld23ca" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${muted}"/></marker></defs>`)
  p.push(`<line x1="292" y1="144" x2="348" y2="144" stroke="${muted}" stroke-width="1.4" marker-end="url(#dld23ca)"/>`)
  p.push(txt(320, 130, 'expand', muted, '600', 'middle', 11))
  p.push(txt(320, 164, "(z+z'), (y+y')", muted, 'normal', 'middle', 10))
  // bottom strip
  p.push(txt(320, 274, 'uniformity costs 3× the literals for the identical column — ch.3 map method drives the count back down', muted, 'normal', 'middle', 11))
  return `<svg viewBox="0 0 640 286" role="img" aria-label="Cost census comparing the standard form xy + x prime z, drawn as four literal chips x, y, x prime, z over three gate terms with 4 literals and 6 gate inputs, against the canonical Sigma of 1, 3, 6, 7 drawn as four minterm rows of three literal chips each, twelve literals in 4 AND gates plus one OR with 16 gate inputs; an arrow labeled expand with the insertions z plus z prime and y plus y prime runs from the standard panel to the canonical panel." font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

// ---------------------------------------------------------------------------
// Lesson 2.3 · Canonical and Standard Forms — part c (final third)
// ---------------------------------------------------------------------------

export const blocks23c: Block[] = [
  { kind: 'heading', text: 'Two-Level Implementation: The Shape of a Sum of Products' },

  { kind: 'para', text: "The last section priced the two vocabularies in literals. This one asks what the prices buy in wire. A sum of products is not merely a notation — it is a **circuit shape** (a picture of gates and wires). Every product term is one AND gate. The term $xy$ is a gate that reads the wires $x$ and $y$. The term $x'z$ is a gate that reads $x'$ and $z$. The sum that joins the terms is one OR gate, collecting every AND's output. So an SOP expression maps onto a network in which every signal path from an input to the output passes through **at most two gates**. First an AND (or its inverted-input helper). Then the final OR. That is the **two-level** structure. Chapter 1 sketched it when it first split combinational circuits from their stored counterparts. This chapter has been quietly preparing it ever since." },

  { kind: 'para', text: "Walk the standard witness $G = xy + x'z$ through the mapping. Level one is the product plane: two AND gates. One computes $xy$. The other computes $x'z$. Level two is the sum: a single OR gate, reading both AND outputs and delivering $G$. One honest asterisk rides along. The literal $x'$ is not a primary input — it is a conditioned one, produced by an inverter ahead of the AND plane. Convention counts that inverter as *level zero*, a conditioning stage. Every SOP network needs it at most once per variable, and chapter 3 will often absorb it entirely. The figure below draws the whole arrangement. Look for the inverter sitting outside the two tinted levels." },

  { kind: 'figure', caption: "The two-level shape of G = xy + x'z. An inverter conditions x to x' (level zero). Two AND gates form the products xy and x'z (level one — the product plane). One OR gate sums them (level two). Every input-to-output path crosses at most two gates.", svg: dld23TwoLevelSvg() },

  { kind: 'para', text: "The product of sums wears the mirrored shape. A POS expression is an OR-plane feeding an AND-plane. Each sum term is one OR gate, and the product that joins them is a final AND. For the witness $F = \\Pi(0,2,4,6,7)$ that means five OR gates — one per maxterm — whose outputs meet in a single AND. Duality, met in seat 2.2 as an algebraic craft, here shows up as a layout symmetry. Swap the planes. Swap the shapes. Keep the column. The canonical forms are the *uniform* members of each family. In a canonical SOP every AND gate reads exactly $n$ inputs, one per variable, so the whole plane looks like a regular grid rather than a tailored cluster. Uniformity is exactly what makes canonical forms the reference spelling. A Karnaugh map of chapter 3 is, in effect, this regular AND-plane drawn as a table, waiting to be simplified." },

  { kind: 'callout', tone: 'insight', title: 'Two forms, two shapes — and a NAND shadow', text: "An SOP is an AND-plane into an OR. A POS is an OR-plane into an AND. Chapter 4's combinational blocks — the adders, decoders and multiplexers — are two-level networks at heart. So the shape you are looking at is the shape of designed hardware. And there is a shadow worth naming now. By De Morgan, an AND-plane feeding an OR is equivalent to a plane of NANDs feeding one NAND. That is why seat 2.4's universality story will feel like the same picture, redrawn in a single gate type." },

  { kind: 'para', text: "Level counting matters because levels cost time. A signal crossing two gates collects two gate delays. A network that wanders through six gates is roughly three times slower at the same technology — however clever its algebra. Two-level form is the fastest shape a sum-of-products can take. And the price of staying two-level is precisely the literal count. You could fold the expression into fewer gates by sharing sub-expressions — that is multi-level logic — but it buys area at the cost of depth. This unit stays two-level and prices honestly in literals. The multi-level trade-offs belong to later chapters, where timing becomes a first-class citizen rather than a promissory note." },

  { kind: 'heading', text: 'The Cost Census: Pricing a Form Before You Buy It' },

  { kind: 'para', text: "The pricing begun after the expansion law deserves its own ledger, because two different currencies are in circulation. **Literals** count the appearances of variables. Each literal is an input pin on a gate — a wire into the plane. **Gate terms** count the gates themselves. Each product term is an AND, and the sum adds one OR. The standard form $xy + x'z$ carries 4 literals in 3 gate terms — two ANDs and one OR, with the inverter for $x'$ understood. Its canonical expansion $\\Sigma(1,3,6,7)$ carries 12 literals — four minterms of three literals each — in 4 AND gates plus 1 OR. The engine pinned this census. The table below lays the two receipts side by side and adds the third currency: raw gate inputs." },

  { kind: 'table', caption: "The cost census for G in both dresses — literals, gate terms and gate inputs. The AND/OR pin counts are one-step sums of the pinned gate counts, with input inverters listed separately (one counting scheme, stated honestly).", head: ['form of G', 'literals', 'gate terms', 'gate inputs (AND/OR pins)', 'inverters'], rows: [
    ["standard — xy + x'z", '4', '2 AND + 1 OR', '2 + 2 + 2 = 6', '1 (for x\')'],
    ['canonical — Σ(1, 3, 6, 7)', '12', '4 AND + 1 OR', '4·3 + 4 = 16', '3 shared (x\', y\', z\')'],
  ] },

  { kind: 'para', text: "Read the gate-input column the way an engineer would. The standard form presents 6 pins to the AND/OR gates — two per two-input AND, two to the two-term OR — plus one inverter. The canonical form presents 16. Four three-input ANDs draw twelve pins. The four-term OR draws four more. And up to three shared inverters manufacture $x'$, $y'$ and $z'$. Every extra pin is a physical connection on a real die. That is why datasheets and textbooks alike count literals as the honest unit cost of a form. The same census prices the lesson's other witness $F = \\Sigma(1,3,5)$. Its SOP dress spends 9 literals in 3 AND + 1 OR. Its POS dress $\\Pi(0,2,4,6,7)$ spends 15 literals in 5 OR + 1 AND. Five maxterms against three minterms — the arithmetic of a column with more zeros than ones. And that is the reason a designer flips to whichever list is shorter." },

  { kind: 'para', text: "The general law behind the census scales with the variables. A canonical SOP of an $n$-variable function spends exactly $n$ literals per one-row. Three-variable minterms cost 3 apiece. Four-variable minterms cost 4. A function with $k$ one-rows bills $k \\cdot n$ literals before the OR. The standard form exists precisely because that bill is negotiable. $xy + x'z$ keeps 4 literals where its canonical dress would bill 12 — a 3-for-1 discount, bought by letting terms drop variables. Chapter 3's map method is the systematic negotiation. It starts from the canonical reading, because maps are drawn from Σ-lists. Then it drives the literal count toward the standard form's economy — or below it, when adjacent minterms merge. The census here is the price tag before the haggling begins." },

  { kind: 'example', title: 'Illustration 4. Price both dresses of G in all three currencies.', steps: [
    "Take the standard form $G = xy + x'z$. Literals first: $x$, $y$, $x'$, $z$ — four appearances, so 4 literals.",
    "So, count the gate terms. One AND for $xy$, one AND for $x'z$, one OR to sum them — 3 gate terms, plus the understood inverter for $x'$.",
    "Now, sum the gate inputs. The ANDs draw 2 pins each and the OR draws 2, so $2 + 2 + 2 = 6$ gate inputs, plus 1 inverter pin.",
    "Now, take the canonical dress $\\Sigma(1,3,6,7) = x'y'z + x'yz + xyz' + xyz$: four minterms of three literals each bill 12 literals.",
    "Check the gates. Four ANDs (one per minterm) plus the final four-input OR — 4 AND + 1 OR, drawing $4 \\cdot 3 + 4 = 16$ gate inputs, with up to three shared inverters for $x'$, $y'$ and $z'$.",
    "Hence the receipt: 4 literals / 6 pins against 12 literals / 16 pins, both delivering the identical column $[0,1,0,1,0,0,1,1]$ — uniformity triples the price, and chapter 3 exists to haggle.",
  ], answer: "Standard: 4 literals, 2 AND + 1 OR, 6 gate inputs (+1 inverter). Canonical: 12 literals, 4 AND + 1 OR, 16 gate inputs (+3 shared inverters)." },

  { kind: 'callout', tone: 'exam', title: 'GATE drill: literal counts and level identification', text: "The examination favorites from this section are one-markers. Count the literals in a given form — watch the repeats, $x$ appearing twice counts twice. State the number of gates in the two-level realization. Or identify the levels a given network crosses. Remember the two honest footnotes. Input inverters are usually counted separately (or absorbed). And a two-level count assumes no term shares sub-expressions. When the options include both a literal count and a gate count, read the question twice. The two currencies are deliberately mixed in the distractors." },

  { kind: 'para', text: "With the shape priced and the receipts filed, the lesson's arc is complete. A column of bits became minterms and maxterms. The minterms became a canonical sum. The sum relaxed into a standard form. The form mapped onto a two-level shape. And the shape acquired a price. The quiz and exercises below drill every link of that chain. Then the unit review will run one function through the whole machinery, end to end. You are ready." },

  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'Use the census convention of this lesson (x the most significant bit). The minterm $m_5$ of the three variables $x$, $y$, $z$ is:',
      options: [
        "$x'yz$ — prime the bits that read 1",
        "$x' + y + z'$ — the term that is 0 on row 101",
        "$xy'z$ — leave unprimed the bits that read 1",
        "$x'y'z$ — the minterm of row 001",
        "$xy'z'$ — leave unprimed the bits that read 0",
      ],
      answer: 2,
      explain: "Row 5 is 101, so $x = 1$, $y = 0$, $z = 1$. The minterm rule keeps the 1-bits unprimed: $m_5 = xy'z$. Option 0 primes the wrong bits — that is the maxterm's rule. (And $x'yz$ is in fact $m_3$, the row 011 term.) Option 1 belongs to the mirrored family: it is $M_5$, the maxterm that is 0 on row 101 — an OR rather than an AND. Option 3 names $m_1$, the row 001 minterm. Option 4 unprimes the 0-bits in an AND. That gives $xy'z'$, which is $m_4$ — awake on the wrong row.",
    },
    {
      q: "A three-variable function's column over rows 000…111 reads $[0, 1, 0, 1, 0, 1, 0, 0]$. What is its canonical product of sums?",
      options: [
        '$\\Sigma(1, 3, 5)$',
        '$\\Pi(1, 3, 5)$',
        '$\\Sigma(0, 2, 4, 6, 7)$',
        '$\\Pi(0, 2, 4, 6)$',
        '$\\Pi(0, 2, 4, 6, 7)$',
      ],
      answer: 4,
      explain: "A canonical Π lists the zero rows. The zeros of this column sit at rows 0, 2, 4, 6, 7 — five maxterms, so $\\Pi(0,2,4,6,7)$, engine-verified against the column. Option 0 is the same function's Σ spelling (the one-rows 1, 3, 5). It is a true description — but a sum of minterms, not a product of maxterms. Option 1 is the complement's Π: $F' = \\Pi(1,3,5)$. Option 2 is the complement's Σ. Option 3 forgets the zero at row 7. That product would read 0 on only four rows, and it would flip the function's value at 111.",
    },
    {
      q: 'Use the conversion laws. For $F = \\Sigma(1, 3, 5)$, the complement $F\'$ equals:',
      options: [
        '$\\Sigma(0, 2, 4, 6, 7)$',
        '$\\Pi(0, 2, 4, 6, 7)$',
        '$\\Sigma(1, 3, 5)$',
        '$\\Pi(0, 1, 2, 3, 4)$',
        '$\\Sigma(0, 2, 4, 6)$',
      ],
      answer: 0,
      explain: "Complementing flips every bit. So the ones of $F'$ land on the zeros of $F$ — rows 0, 2, 4, 6, 7. That gives $F' = \\Sigma(0,2,4,6,7)$, and the same law reads it dually as $\\Pi(1,3,5)$; both engine-verified. Option 1 is $F$ itself in POS dress, not the complement. Option 2 is $F$ itself. Option 3 lists five consecutive rows as its zero set — a perfectly good function, but not this complement, whose zeros sit exactly at 1, 3 and 5. Option 4 drops row 7, leaving a function that differs from $F'$ at 111.",
    },
    {
      q: "Expand the standard form $xy + x'z$ into a canonical sum of products. What do you get?",
      options: [
        '$\\Sigma(1, 3, 5)$',
        '$\\Sigma(1, 3, 6, 7)$',
        '$\\Pi(1, 3, 6, 7)$',
        '$\\Sigma(1, 2, 6, 7)$',
        '$\\Sigma(3, 6, 7)$',
      ],
      answer: 1,
      explain: "Insert the missing variables. $xy(z + z') = xyz + xyz'$ covers rows 7 and 6. And $x'z(y + y') = x'yz + x'y'z$ covers rows 3 and 1. Collect them into $\\Sigma(1,3,6,7)$, whose column $[0,1,0,1,0,0,1,1]$ the engine confirmed identical to the standard form. Option 0 is the other witness's list. Option 2 is a product of maxterms over those same indexes — a different function (it reads 0 exactly on rows 1, 3, 6, 7). Option 3 invents a row-2 minterm that neither term covers. Option 4 loses the $x'y'z$ term, and with it row 1.",
    },
    {
      q: 'Read this lesson\'s cost census. The standard form $xy + x\'z$ and its canonical expansion $\\Sigma(1, 3, 6, 7)$ price at:',
      options: [
        '9 vs 15 literals — the two dresses of the witness F',
        '4 vs 8 literals',
        '6 vs 12 literals',
        '4 vs 12 literals',
        '12 vs 4 literals — canonical is the cheaper dress',
      ],
      answer: 3,
      explain: "The standard form carries 4 literals ($x$, $y$, $x'$, $z$) in 3 gate terms. The canonical form carries 12 — four minterms at three literals each — in 4 AND + 1 OR. That is the pinned census. Option 0 quotes the other witness $F$: 9 literals in its SOP dress against 15 in its POS dress. Option 1 underprices the canonical dress — no whole number of three-literal minterms bills 8. Option 2 gets the canonical 12 right but overprices the standard form at 6. Option 4 reverses the census: uniformity is the expensive dress, not the cheap one.",
    },
  ] },

  { kind: 'exercises', title: 'Exercises', sets: [
    {
      level: 'L1',
      questions: [
        {
          q: 'Build $m_2$ and $M_2$ from the census rules (x the most significant bit). Then verify $m_2 = M_2\'$ at rows 010, 000 and 111.',
          solution: [
            'Take row 2 and write it in binary: $2 = 010$, so $x = 0$, $y = 1$, $z = 0$.',
            "So, build the minterm by priming the 0-bits: $m_2 = x'yz'$. It is the AND term that is 1 exactly on row 010.",
            "Now, build the maxterm by priming the 1-bits instead: $M_2 = x + y' + z$. It is the OR term that is 0 exactly on row 010.",
            "Check row 010: $m_2 = 1 \\cdot 1 \\cdot 1 = 1$ and $M_2 = 0 + 0 + 0 = 0$. The two disagree — as complements must.",
            "Check row 000: $m_2 = 1 \\cdot 0 \\cdot 1 = 0$ and $M_2 = 0 + 1 + 0 = 1$; check row 111: $m_2 = 0 \\cdot 1 \\cdot 0 = 0$ and $M_2 = 1 + 0 + 1 = 1$.",
            "Hence $m_2 = M_2'$ at every probe. It is one instance of the bridge the engine verified on all 64 minterm–maxterm pairs.",
          ],
          answer: "$m_2 = x'yz'$ and $M_2 = x + y' + z$, complementary on rows 010, 000 and 111 — $m_2 = M_2'$.",
        },
        {
          q: "The column of a function $J$ over rows 000…111 reads $[1, 1, 0, 0, 1, 0, 0, 1]$. Read both canonical forms of $J$. Name every minterm and maxterm involved. Then verify one row for each form.",
          solution: [
            'Take the one-rows first. The column is 1 at rows 0, 1, 4, 7, so the canonical sum of products is $J = \\Sigma(0, 1, 4, 7)$.',
            "So, name the minterms from the census: $m_0 = x'y'z'$, $m_1 = x'y'z$, $m_4 = xy'z'$, $m_7 = xyz$ — four three-literal terms, 12 literals in 4 AND + 1 OR.",
            "Now, take the zero-rows: 2, 3, 5, 6, so the canonical product of sums is $J = \\Pi(2, 3, 5, 6)$.",
            "So, name the maxterms: $M_2 = x + y' + z$, $M_3 = x + y' + z'$, $M_5 = x' + y + z'$, $M_6 = x' + y' + z$ — four factors, 12 literals in 4 OR + 1 AND.",
            'Check the Σ at row 001. Only $m_1$ wakes ($1 \\cdot 1 \\cdot 1 = 1$); the others sleep. So the OR outputs 1 — matching the column. Check the Π at row 010: $M_2 = 0 + 0 + 0 = 0$ forces the product to 0 — also matching.',
            "Hence $J = \\Sigma(0,1,4,7) = \\Pi(2,3,5,6)$. One column, two canonical spellings. And look: the two lists split the eight rows evenly, 4 against 4.",
          ],
          answer: '$J = \\Sigma(0, 1, 4, 7) = x\'y\'z\' + x\'y\'z + xy\'z\' + xyz$ and $J = \\Pi(2, 3, 5, 6)$, each verified at a witness row.',
        },
      ],
    },
    {
      level: 'L2',
      questions: [
        {
          q: "Starting from $F = \\Sigma(1, 3, 5)$, write the complement $F'$ in BOTH canonical dresses. Then verify your answer at rows 011 and 000.",
          solution: [
            'Take the conversion law. Complementing a function exchanges its one-list and zero-list. So the ones of $F\'$ are the zeros of $F$ — rows 0, 2, 4, 6, 7.',
            "So, the Σ dress of the complement is $F' = \\Sigma(0, 2, 4, 6, 7)$, with minterms $m_0, m_2, m_4, m_6, m_7$.",
            "Now, the Π dress reads the complement's zero-rows — which are $F$'s one-rows 1, 3, 5 — so $F' = \\Pi(1, 3, 5)$, with maxterms $M_1, M_3, M_5$.",
            "Check row 011 (a one-row of $F$, hence a zero-row of $F'$): the Σ dress has no minterm awake — $m_3$ is absent — so the OR outputs 0 ✓; the Π dress evaluates $M_3 = 0 + 0 + 0 = 0$, killing the product ✓.",
            'Check row 000 (a zero-row of $F$, hence a one-row of $F\'$): $m_0 = 1 \\cdot 1 \\cdot 1 = 1$ wakes the OR ✓, and every maxterm in the Π dress reads 1 there, so the product stays 1 ✓.',
            "Hence $F' = \\Sigma(0,2,4,6,7) = \\Pi(1,3,5)$ — both dresses engine-verified. The flow diagram below is the whole mechanism at a glance.",
          ],
          answer: "$F' = \\Sigma(0, 2, 4, 6, 7) = \\Pi(1, 3, 5)$, verified at rows 011 and 000 in both dresses.",
          figures: [
            {
              caption: "The Σ ↔ Π conversion flow on the witness $F = \\Sigma(1,3,5)$. The column's one-rows feed the Σ box, and the zero-rows feed the Π box. The $m_i = M_i'$ bridge ties the two boxes. Complementing swaps the lists into $F' = \\Sigma(0,2,4,6,7) = \\Pi(1,3,5)$ — the same flow this exercise runs by hand.",
              svg: dld23SigmaPiSvg(),
            },
          ],
        },
        {
          q: "Expand the standard form $H = xz + yz$ into a canonical sum of products. Then price both dresses in literals and gate terms.",
          solution: [
            "Take the short terms: $xz$ is missing $y$, and $yz$ is missing $x$.",
            "So, insert the missing variables: $xz(y + y') = xyz + xy'z$ and $yz(x + x') = xyz + x'yz$. Each insertion multiplies by 1 and changes nothing.",
            "Now, spread and collect: the products are $xyz$, $xy'z$ and $x'yz$. Note $xyz$ arises from both terms, and an OR absorbs the duplicate by idempotence $x + x = x$.",
            "Check the rows: $xyz$ covers row 7, $xy'z$ covers row 5, $x'yz$ covers row 3 — so $H = \\Sigma(3, 5, 7)$, with column $[0, 0, 0, 1, 0, 1, 0, 1]$.",
            "Check a couple of rows against the original: row 011 gives $xz + yz = 0 \\cdot 1 + 1 \\cdot 1 = 1$ ✓; row 110 gives $1 \\cdot 0 + 1 \\cdot 0 = 0$ ✓.",
            'Hence the pricing. The standard form carries 4 literals in 3 gate terms (2 AND + 1 OR). The canonical form carries 9 literals — three minterms of three literals — in 3 AND + 1 OR. Uniformity bills more than twice the literals for the identical column.',
          ],
          answer: "$H = \\Sigma(3, 5, 7) = x'yz + xy'z + xyz$; standard 4 literals / 3 gate terms vs canonical 9 literals / 3 AND + 1 OR.",
        },
      ],
    },
    {
      level: 'L3',
      questions: [
        {
          q: "Price the standard form $xy + x'z$ and its canonical expansion $\\Sigma(1, 3, 6, 7)$ in all three currencies — literals, gate terms, gate inputs. State your inverter policy explicitly. Then name the two-level shape each realizes.",
          solution: [
            "Take the standard form: literals $x$, $y$, $x'$, $z$ — 4; gate terms 2 AND + 1 OR; gate inputs $2 + 2 + 2 = 6$ across the AND/OR gates, with one inverter manufacturing $x'$ (counted separately, level zero).",
            "So, its two-level shape: an AND-plane of two gates feeding one OR — every path crosses exactly two gates, the fastest shape an SOP can take.",
            "Now, the canonical form: four minterms of three literals bill 12 literals; gates 4 AND + 1 OR; gate inputs $4 \\cdot 3 + 4 = 16$, with up to three shared inverters for $x'$, $y'$ and $z'$.",
            "So, its shape is the uniform version of the same picture: every AND reads exactly three inputs, one per variable — the regular grid the Karnaugh maps of chapter 3 are drawn from.",
            'Check the moral in the census figure below: 4 literals and 6 pins against 12 literals and 16 pins, for the identical column $[0,1,0,1,0,0,1,1]$.',
            "Hence the two receipts — standard: 4 / 2 AND + 1 OR / 6 (+1 inverter); canonical: 12 / 4 AND + 1 OR / 16 (+3 shared) — the price of uniformity, and the reason chapter 3 starts from canonical and haggles down.",
          ],
          answer: "Standard: 4 literals, 2 AND + 1 OR, 6 gate inputs (+1 inverter), two-level AND-into-OR. Canonical: 12 literals, 4 AND + 1 OR, 16 gate inputs (+3 shared inverters), uniform two-level.",
          figures: [
            {
              caption: 'The cost census side by side. The standard form: four literal chips over three gate terms (4 literals, 6 gate inputs). The canonical form: four minterm rows of three chips each (12 literals, 16 gate inputs). The expansion insertions $(z+z\')$ and $(y+y\')$ bridge the two panels.',
              svg: dld23CostSvg(),
            },
          ],
        },
        {
          q: "Implement $J = \\Sigma(0, 1, 4, 7)$ as a two-level network. Name the gates in each plane. Count the levels and the gate inputs. Then say what changes if the same function is built from its Π reading.",
          solution: [
            'Take the Σ reading: four minterms — $x\'y\'z\'$, $x\'y\'z$, $xy\'z\'$, $xyz$ — so level one is four AND gates, one per minterm.',
            'So, level two is a single four-input OR collecting the AND outputs: the network is an AND-plane into an OR, and every path crosses exactly two gates.',
            "Now, count the gate inputs: the ANDs draw $4 \\cdot 3 = 12$ pins, the OR draws 4, so 16 gate inputs — plus shared inverters for $x'$ (twice), $y'$ (three times: rows 0, 1, 4 carry $y'$), and $z'$ (rows 0 and 4) — up to three distinct inverters, shared across the plane.",
            "Check the uniformity: every AND reads exactly three inputs, one per variable — the signature of a canonical SOP, and the reason the plane is a regular grid.",
            "Now, the Π reading $J = \\Pi(2, 3, 5, 6)$ mirrors everything: level one becomes four OR gates (one per maxterm), level two a four-input AND, still two levels, still 16 gate inputs — duality as a layout symmetry.",
            'Hence both readings realize the same column $[1,1,0,0,1,0,0,1]$ in two levels and 16 AND/OR pins. Choosing between them is about which literal family the surrounding circuit prefers — not about speed or cost.',
          ],
          answer: "Σ reading: 4 AND + 1 OR, two levels, 16 gate inputs (+ up to 3 shared inverters). Π reading: 4 OR + 1 AND — the mirrored two-level shape at the same price.",
        },
      ],
    },
  ] },
]

export const lesson23: Lesson = {
  id: 'dld-canonical-standard-forms',
  number: '2.3',
  title: 'Canonical and Standard Forms',
  concepts: ['minterm', 'maxterm', 'the m_i = M_i\u2019 bridge', 'canonical SOP \u03a3', 'canonical POS \u03a0', 'conversion between canonical forms', 'standard (reduced) forms', 'the expansion law', 'two-level implementation preview', 'gate-input cost'],
  objectives: ['build the minterm/maxterm census for three variables', 'read canonical forms straight off a truth table', 'convert \u03a3-\u03a0 and expand standard forms to canonical', 'price a form in literals and gate inputs'],
  prerequisites: ['dld-boolean-theorems-duality'],
  sources: ['cs-dld-mano-ch2', 'cs-dld-nptel-ds'],
  blocks: [...blocks23a, ...blocks23b, ...blocks23c],
}

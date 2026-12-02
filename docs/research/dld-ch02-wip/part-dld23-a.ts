import type { Block } from '../../../src/data/library/types'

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

  { kind: 'para', text: 'Seat 2.1 gave Boolean algebra its axioms and seat 2.2 gave it the working theorems, yet every result so far has been an identity between expressions. This lesson changes the subject: from algebra back to the truth tables of chapter 1, and it asks the question every designer eventually faces — given a function as a table, what is its expression? With three variables there are $2^{2^3} = 256$ possible columns, so ad-hoc guessing will not scale; we need a mechanical dictionary that turns any column into a formula and any formula back into a column. The dictionary has two entries, one for each of the dual operators: a canonical sum of products built from minterms, and a canonical product of sums built from maxterms. This opening section defines both atoms, takes the complete census of them for the three variables $x$, $y$, $z$, and builds the row-by-row bridge between the two families.' },

  { kind: 'heading', text: 'Minterms, Maxterms, and the Row Census' },

  { kind: 'para', text: 'A **minterm** is an AND term that contains every variable of the function exactly once, primed or unprimed, and nothing else. For the three-variable world of this lesson each minterm therefore has exactly three literals — no variable repeated, none missing. The definition earns its name by where the term is true: $m_i$ evaluates to 1 on exactly one row of the table, row $i$, and to 0 on every other row, so it covers a minimal slice of the table. The literal rule converts a row number into a term mechanically: write the row index in binary with $x$ as the most significant bit, then leave a variable unprimed where its bit is 1 and prime it where its bit is 0. Row 101, for instance, fixes $x = 1$, $y = 0$, $z = 1$ and produces the minterm $xy\'z$.' },

  { kind: 'callout', tone: 'definition', title: 'Definition — minterm mᵢ', text: 'For a function of the variables $x$, $y$, $z$, the minterm $m_i$ is the AND of all three variables, each appearing once: a variable is left unprimed when its bit in the binary expansion of $i$ is 1 and is primed when that bit is 0. Thus $m_5 = xy\'z$ for row 101, and $m_i$ is 1 on exactly row $i$.' },

  { kind: 'para', text: 'The **maxterm** is the De Morgan twin of the minterm. $M_i$ is an OR term that contains every variable exactly once, and it earns its name from the opposite behavior: it evaluates to 0 on exactly row $i$ and to 1 on every other row, so it covers a maximal slice of the table. Because the zero-row is now the signature, the literal rule reverses: a variable is unprimed where its bit is 0 and primed where its bit is 1. Row 101 again fixes $x = 1$, $y = 0$, $z = 1$, but this time it produces $M_5 = x\' + y + z\'$ — primed where the bit is 1, unprimed where it is 0. Keep the two directions straight: for minterms the 1-bits survive unprimed, for maxterms the 0-bits survive unprimed.' },

  { kind: 'callout', tone: 'definition', title: 'Definition — maxterm Mᵢ', text: 'The maxterm $M_i$ is the OR of all the function variables, each appearing once: unprimed where the bit of $i$ is 0, primed where it is 1. Thus $M_5 = x\' + y + z\'$ for row 101, and $M_i$ is 0 on exactly row $i$ while staying 1 on all the other rows.' },

  { kind: 'para', text: 'The two families are not independent — each is the complement of the other, row by row. Since $m_i$ is 1 only on row $i$ and $M_i$ is 0 only on row $i$, their two columns are exact complements of each other, and De Morgan\'s law from seat 2.2 shows the same fact algebraically: $(xy\'z)\' = x\' + y + z\'$, the general pattern being $m_i\' = M_i$. The engine verified the bridge exhaustively, checking $m_i = M_i\'$ for all eight index values against all eight rows — 64 checks, all True. Two mirror identities come free with it: $m_i\' = M_i$ and $M_i\' = m_i$, so complementing a canonical expression will later be a bookkeeping exercise rather than new algebra.' },

  { kind: 'para', text: 'Everything now hangs on one reading convention: the row number in binary *is* the bit pattern. With $x$ the most significant bit, row 5 is 101, so $x = 1$, $y = 0$, $z = 1$, and the census assigns that row the pair $m_5 = xy\'z$ and $M_5 = x\' + y + z\'$. The full census $m_0$ through $m_7$ over rows 000 through 111 is the complete dictionary between row indices and three-literal terms, and it is worth internalizing before any conversion machinery appears. Illustration 1 builds one pair from scratch and probes it on three rows to make both rules concrete.' },

  { kind: 'example', title: 'Illustration 1. Building and probing m₅ and M₅ on row 101', steps: [
    'Take row 5 and expand the index in binary with $x$ as the most significant bit: $5 = 101$, so $x = 1$, $y = 0$, $z = 1$.',
    'So the minterm keeps the 1-bits unprimed and primes the 0-bit: $m_5 = xy\'z$ — unprimed $x$, primed $y$, unprimed $z$.',
    'Now the maxterm reverses the rule, priming the 1-bits and keeping the 0-bit: $M_5 = x\' + y + z\'$.',
    'Check the minterm on three probe rows: at 101 it evaluates $1 \\cdot 1 \\cdot 1 = 1$; at 000 it evaluates $0 \\cdot 1 \\cdot 1 = 0$; at 111 it evaluates $1 \\cdot 0 \\cdot 1 = 0$ — so $m_5$ is 1 on exactly row 101 and nowhere else.',
    'Check the maxterm on the same three rows: at 101 it evaluates $0 + 0 + 0 = 0$; at 000 it evaluates $1 + 0 + 1 = 1$; at 111 it evaluates $0 + 1 + 0 = 1$ — so $M_5$ is 0 on exactly row 101 and nowhere else.',
    'Hence $m_5 = M_5\'$ at every probe: $1$ against $0$ at row 101, then $0$ against $1$ at rows 000 and 111 — the very pattern the engine confirmed on all 64 checks.',
  ], answer: 'Row 101 carries the pair $m_5 = xy\'z$ and $M_5 = x\' + y + z\'$, with $m_5 = M_5\'$ verified at rows 101, 000 and 111.' },

  { kind: 'figure', caption: 'The eight-row minterm/maxterm census for $x$, $y$, $z$ with $x$ as the most significant bit: each row lists the index, its bits, the minterm that is 1 there, and the maxterm that is 0 there. Row 5 — the row probed in Illustration 1 — is tinted, and the minterm side (violet) and maxterm side (blue) are shaded apart.', svg: dld23CensusSvg() },

  { kind: 'terms', items: [
    { term: 'Literal', def: 'A single variable or its complement — $x$, $x\'$, $y$, $y\'$ — the atomic letters out of which every Boolean expression is spelled.' },
    { term: 'Minterm $m_i$', def: 'An AND term containing every function variable exactly once; $m_i$ evaluates to 1 on exactly row $i$ of the truth table and to 0 on all the other rows.' },
    { term: 'Maxterm $M_i$', def: 'An OR term containing every function variable exactly once; $M_i$ evaluates to 0 on exactly row $i$ and to 1 on all the other rows.' },
    { term: 'Canonical sum of products', def: 'The OR of the minterms of a function\'s 1-rows, written F = Σ(rows where F = 1); the unique SOP spelling in which every product term contains all the variables.' },
    { term: 'Canonical product of sums', def: 'The AND of the maxterms of a function\'s 0-rows, written F = Π(rows where F = 0); the unique POS spelling in which every sum term contains all the variables.' },
  ] },

  { kind: 'table', caption: 'The full census: every row number expands to one minterm and one maxterm, and $m_i = M_i\'$ holds on every row.', head: ['row', 'xyz', 'mᵢ', 'minterm term', 'Mᵢ', 'maxterm term'], rows: [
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

  { kind: 'para', text: 'With the census in hand, any function column can be rebuilt term by term. The claim of the **canonical sum of products** is this: OR together the minterms of exactly the rows where the function is 1, and the result reproduces the column. The reason is visible straight from the definitions — each minterm is 1 on its own row and 0 on the other seven, so no minterm can contribute anywhere except its home row. On a 1-row exactly one term in the OR contributes a 1; on a 0-row every term contributes 0, so the OR stays 0. Writing Σ for the list of row numbers, F = Σ(rows where F = 1) is called the canonical SOP, or sum of minterms, and it is unique for a given column.' },

  { kind: 'para', text: 'The witness function for this section is $F = \\Sigma(1, 3, 5)$, whose column over rows 000 through 111 is $[0, 1, 0, 1, 0, 1, 0, 0]$. Expanding through the census dictionary, row 001 contributes $m_1 = x\'y\'z$, row 011 contributes $m_3 = x\'yz$, and row 101 contributes $m_5 = xy\'z$, so the canonical SOP is $F = x\'y\'z + x\'yz + xy\'z$. The engine evaluated this OR on all eight rows and confirmed that it reproduces the pinned column exactly. Notice the mechanics: on a 1-row the matching minterm wakes up and the OR outputs 1, while on a 0-row all three minterms lie dormant and the OR outputs 0. Seat 2.2\'s function $F_1 = x\'yz\' + x\'y\'z$ was already an accidental canonical SOP of this kind — its ones sit at rows 1 and 2, so the same function is written $F_1 = \\Sigma(1, 2)$. The Σ-notation and the expanded expression are two spellings of one object.' },

  { kind: 'para', text: 'The duality principle from seat 2.2 suggests a mirror construction, and it works with no new machinery. The **canonical product of sums** ANDs together the maxterms of exactly the rows where the function is 0: each maxterm is 0 on its own row and 1 on the other seven, so the product is forced to 0 precisely on the zero-rows and stays 1 everywhere else. Writing Π for the list of zero-rows, F = Π(rows where F = 0) is the canonical POS, or product of maxterms, and it is just as unique as the Σ spelling. For the witness $F$ the zero-rows are 0, 2, 4, 6, 7 — five rows against three, a standing reminder that the two lists always partition rows 0…7 between them.' },

  { kind: 'para', text: 'Reading the census at those zero-rows gives $M_0 = x+y+z$, $M_2 = x+y\'+z$, $M_4 = x\'+y+z$, $M_6 = x\'+y\'+z$ and $M_7 = x\'+y\'+z\'$. The canonical POS is therefore $F = (x+y+z)(x+y\'+z)(x\'+y+z)(x\'+y\'+z)(x\'+y\'+z\')$, and the engine confirmed that this product also reproduces the column $[0, 1, 0, 1, 0, 1, 0, 0]$ on all eight rows. In the SOP a 1-row is carried by its own minterm; in the POS a 0-row is carried by its own maxterm — the dual symmetry in action.' },

  { kind: 'callout', tone: 'insight', title: 'Σ and Π are complementary bookkeeping', text: 'For any column of a three-variable table, Σ lists the rows where the function is 1 and Π lists the rows where it is 0, and the two lists always partition rows 0…7 between them. That is why either list determines the other, and why both encodings evaluate to the same column — the SOP wakes up on the 1-rows, the POS shuts down on the 0-rows, and the remaining rows are carried by the definitions of the atoms themselves.' },

  { kind: 'example', title: 'Illustration 2. Reading both canonical forms of F off one table', steps: [
    'Take the pinned column of $F$ across rows 000 to 111: $[0, 1, 0, 1, 0, 1, 0, 0]$ — 1-rows at 1, 3, 5 and 0-rows at 0, 2, 4, 6, 7.',
    'So the sum side reads three minterms straight off the census: $m_1 = x\'y\'z$, $m_3 = x\'yz$, $m_5 = xy\'z$, giving $F = x\'y\'z + x\'yz + xy\'z$.',
    'Now the product side reads five maxterms: $M_0 = x+y+z$, $M_2 = x+y\'+z$, $M_4 = x\'+y+z$, $M_6 = x\'+y\'+z$, $M_7 = x\'+y\'+z\'$, giving $F = (x+y+z)(x+y\'+z)(x\'+y+z)(x\'+y\'+z)(x\'+y\'+z\')$.',
    'Check the SOP at row 011: $m_3$ evaluates to $1$ while the other two minterms evaluate to $0$, so the OR outputs $1$ — matching the column\'s fourth entry.',
    'Check the POS at row 010: $M_2$ evaluates to $0 + 0 + 0 = 0$ while every other maxterm is $1$ there, so the AND outputs $0$ — again matching the column.',
    'Hence both spellings — three minterms ORed and five maxterms ANDed — evaluate to the same column $[0, 1, 0, 1, 0, 1, 0, 0]$, exactly as the engine confirmed on all eight rows.',
  ], answer: 'F = Σ(1, 3, 5) = Π(0, 2, 4, 6, 7) — one table, two canonical spellings.' },

  { kind: 'table', caption: 'Both readings of $F$ in one view: a 1-row contributes its minterm to the Σ-list, a 0-row contributes its maxterm to the Π-list.', head: ['row', 'xyz', 'F', 'Σ-list (minterm)', 'Π-list (maxterm)'], rows: [
    ['0', '000', '0', '—', '$x+y+z$'],
    ['1', '001', '1', "$x'y'z$", '—'],
    ['2', '010', '0', '—', "$x+y'+z$"],
    ['3', '011', '1', "$x'yz$", '—'],
    ['4', '100', '0', '—', "$x'+y+z$"],
    ['5', '101', '1', "$xy'z$", '—'],
    ['6', '110', '0', '—', "$x'+y'+z$"],
    ['7', '111', '0', '—', "$x'+y'+z'$"],
  ] },

  { kind: 'para', text: 'Canonical forms are faithful but expensive: the SOP spelling of $F$ spends nine literals across three AND gates and one OR, and its POS spelling spends fifteen literals across five OR gates and one AND, before counting any input inverters. Uniqueness is precisely the point — these are the reference spellings against which every cheaper form is measured — and the next section develops the conversion machinery that reaches them from any expression, then relaxes them into standard forms whose terms may drop literals. Chapter 3\'s minimization takes such a canonical starting point and shrinks it systematically with grouping maps. The dictionary built here — row number → bits → term — is also the key that unlocks those maps, so the eight-row census above is worth more than its size suggests.' },
]

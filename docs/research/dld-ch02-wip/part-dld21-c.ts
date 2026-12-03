import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* SVG builders — self-contained, house palette, no cross-file imports */
/* ------------------------------------------------------------------ */

export function dld21VerifySvg(): string {
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const head = (x: number, s: string) =>
    `<text x="${x}" y="62" font-size="12" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>${s}</text>`
  const val = (x: number, y: number, s: string) =>
    `<text x="${x}" y="${y}" font-size="13" fill="#1e293b" text-anchor="middle" ${halo}>${s}</text>`
  const note = (x: number, y: number, s: string, fill: string) =>
    `<text x="${x}" y="${y}" font-size="12" fill="${fill}" ${halo}>${s}</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 232" role="img" aria-label="Verification grid for postulate P5 on the two-element set: row x = 0 shows x' = 1, x + x' = 1, x · x' = 0; row x = 1 shows x' = 0, x + x' = 1, x · x' = 0; both rows meet the demanded sum 1 and product 0." font-family="${F}">
  <text x="24" y="30" font-size="13" font-weight="600" fill="#1e293b" ${halo}>P5 check — x + x' = 1 and x · x' = 0</text>
  <rect x="24" y="44" width="496" height="28" fill="#1e293b" fill-opacity="0.10"/>
  <rect x="104" y="72" width="80" height="52" fill="#7c3aed" fill-opacity="0.10"/>
  <rect x="184" y="72" width="168" height="52" fill="#059669" fill-opacity="0.12"/>
  <rect x="352" y="72" width="168" height="52" fill="#059669" fill-opacity="0.12"/>
  <rect x="24" y="44" width="496" height="80" fill="none" stroke="#1e293b" stroke-width="1.5"/>
  <line x1="104" y1="44" x2="104" y2="124" stroke="#1e293b" stroke-width="1.5"/>
  <line x1="184" y1="44" x2="184" y2="124" stroke="#1e293b" stroke-width="1.5"/>
  <line x1="352" y1="44" x2="352" y2="124" stroke="#1e293b" stroke-width="1.5"/>
  <line x1="24" y1="72" x2="520" y2="72" stroke="#1e293b" stroke-width="1.5"/>
  <line x1="24" y1="98" x2="520" y2="98" stroke="#64748b" stroke-width="1"/>
  ${head(64, 'x')}
  ${head(144, "x'")}
  ${head(268, "x + x'   (law: 1)")}
  ${head(436, "x · x'   (law: 0)")}
  ${val(64, 89, '0')}${val(144, 89, '1')}${val(268, 89, '1')}${val(436, 89, '0')}
  ${val(64, 115, '1')}${val(144, 115, '0')}${val(268, 115, '1')}${val(436, 115, '0')}
  <rect x="24" y="148" width="496" height="52" rx="8" fill="#1e293b" fill-opacity="0.10"/>
  ${note(40, 166, 'Exhaustive: two rows, four lookups — OR (0, 1) = 1, AND (0, 1) = 0,', '#1e293b')}
  ${note(40, 184, 'OR (1, 0) = 1, AND (1, 0) = 0 — P5 met on both rows. Engine: True.', '#64748b')}
</svg>`
}

export function dld21EightRowsSvg(): string {
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const head = (x: number, s: string) =>
    `<text x="${x}" y="62" font-size="12" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>${s}</text>`
  const val = (x: number, y: number, s: string) =>
    `<text x="${x}" y="${y}" font-size="12" fill="#1e293b" text-anchor="middle" ${halo}>${s}</text>`
  const note = (x: number, y: number, s: string, fill: string) =>
    `<text x="${x}" y="${y}" font-size="12" fill="${fill}" ${halo}>${s}</text>`
  const rows: string[][] = [
    ['000', '1', '1', '0', '0', '0', '0'],
    ['001', '1', '1', '1', '0', '0', '1'],
    ['010', '1', '0', '0', '0', '1', '1'],
    ['011', '1', '0', '1', '0', '1', '1'],
    ['100', '0', '1', '0', '1', '0', '1'],
    ['101', '0', '1', '0', '1', '0', '1'],
    ['110', '0', '0', '0', '0', '0', '0'],
    ['111', '0', '0', '0', '0', '0', '0'],
  ]
  const cx = [52, 102, 146, 198, 260, 322, 390]
  let body = ''
  rows.forEach((r, k) => {
    const top = 72 + 26 * k
    const base = top + 17
    if (r[6] === '1') {
      body += `<rect x="352" y="${top}" width="76" height="26" fill="#059669" fill-opacity="0.12"/>`
    }
    r.forEach((cell, j) => {
      body += val(cx[j], base, cell)
    })
    if (k < 7) {
      body += `<line x1="24" y1="${top + 26}" x2="428" y2="${top + 26}" stroke="#64748b" stroke-width="1"/>`
    }
  })
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 348" role="img" aria-label="Eight-row evaluation table for E = x'z + xy' + x'y over xyz from 000 to 111: the term columns x'·z, x·y', x'·y and the derived E column, which reads 0, 1, 1, 1, 1, 1, 0, 0, so E equals 1 on rows 001, 010, 011, 100 and 101." font-family="${F}">
  <text x="24" y="30" font-size="13" font-weight="600" fill="#1e293b" ${halo}>E = x'z + xy' + x'y — all 8 rows</text>
  <rect x="24" y="44" width="404" height="28" fill="#1e293b" fill-opacity="0.10"/>
  <rect x="24" y="44" width="56" height="28" fill="#2563eb" fill-opacity="0.14"/>
  <rect x="352" y="44" width="76" height="28" fill="#059669" fill-opacity="0.14"/>
  <rect x="24" y="44" width="404" height="236" fill="none" stroke="#1e293b" stroke-width="1.5"/>
  <line x1="80" y1="44" x2="80" y2="280" stroke="#1e293b" stroke-width="1.5"/>
  <line x1="124" y1="44" x2="124" y2="280" stroke="#64748b" stroke-width="1"/>
  <line x1="168" y1="44" x2="168" y2="280" stroke="#64748b" stroke-width="1"/>
  <line x1="228" y1="44" x2="228" y2="280" stroke="#64748b" stroke-width="1"/>
  <line x1="292" y1="44" x2="292" y2="280" stroke="#64748b" stroke-width="1"/>
  <line x1="352" y1="44" x2="352" y2="280" stroke="#1e293b" stroke-width="1.5"/>
  <line x1="24" y1="72" x2="428" y2="72" stroke="#1e293b" stroke-width="1.5"/>
  ${head(cx[0], 'xyz')}
  ${head(cx[1], "x'")}
  ${head(cx[2], "y'")}
  ${head(cx[3], "x'·z")}
  ${head(cx[4], "x·y'")}
  ${head(cx[5], "x'·y")}
  ${head(cx[6], 'E')}
  ${body}
  <rect x="24" y="292" width="404" height="44" rx="8" fill="#1e293b" fill-opacity="0.10"/>
  ${note(40, 310, 'E = 1 on rows 001, 010, 011, 100, 101 — Σ(1, 2, 3, 4, 5);', '#1e293b')}
  ${note(40, 328, 'E = 0 on rows 000, 110, 111 — 5 of the 8 rows carry a 1.', '#64748b')}
</svg>`
}

/* ------------------------------------------------------------------ */
/* Lesson 2.1 — part c: section 6 (why the axioms matter) + quiz +     */
/* exercises. Closes the seat; orchestrator concatenates a + b + c.    */
/* ------------------------------------------------------------------ */

export const blocks21c: Block[] = [
  { kind: 'heading', text: 'Why the Axioms Matter — the License and the Craft' },

  {
    kind: 'para',
    text: "Everything chapter 2 does from here is derived, not assumed: it is pulled out of the six postulates you have just verified, plus nothing. The theorems of the next seat — idempotence, De Morgan's laws, absorption, the whole ladder T1 through T6 — are proved from P1–P6 and earlier theorems alone, and that discipline is precisely what makes them theorems rather than new assumptions. Lesson 2.3 assembles canonical forms from those theorems, and lesson 2.4 turns the operator tables of this lesson into gate symbols and the 16-function census into the gate census. The postulates are the license; the theorems are the craft. Any 'law' that cannot be traced back along that chain — and the ordinary-algebra habits of section 4 are exactly such impostors — is not Boolean law, no matter how familiar it feels.",
  },

  {
    kind: 'para',
    text: "The forward map is short. Seat 2.2 climbs the theorem ladder one rung at a time, each rung citing only the postulates and the rungs below it, and pairs every rung with its dual — the mirror structure Huntington built into the postulate list halves the proving work. Seat 2.3 uses the ladder to build canonical and standard forms, the bridge from algebra to circuit descriptions. And seat 2.4 is the chapter door into hardware: the AND, OR and NOT tables you verified become gates, the two-element set becomes voltage levels on a wire, and the census of functions becomes a census of gates, ending in the IC families of real parts. None of those doors opens without the six postulates — each later proof, form and gate is the axioms wearing different clothes.",
  },

  {
    kind: 'para',
    text: "You now own a certification procedure, and that is the section's real payoff. Given any proposed algebra — a set, two binary operators, one unary operator — you can audit it postulate by postulate, and when the set is finite the audit is exhaustive: look up every row. That is how B = {0, 1} was certified in this lesson, and the same four-lookup discipline settles any impostor on the spot. Chapter 1 supplies the reasons this matters: lesson 1.1's two levels gave the symbols, and lesson 1.3's complement returns here as the operator of P5, promoted from bit-flip to algebraic citizen. Chapter 3 will spend the axioms' credit, compressing expressions to fewer literals; the GATE exam's Digital Logic section keeps billing the same account — see the radar below.",
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'B = {0, 1} is a Boolean algebra, not the Boolean algebra',
    text: "The six postulates never name their elements. Any set carrying two operators that satisfy P1–P6 is a Boolean algebra: the power set of any universe, with union, intersection and set-complement in the roles of +, · and ', is one of any size, and four-element and larger algebras exist as well. What singles out B = {0, 1} is P6's floor plus hardware: a wire holds one of two levels, so the smallest Boolean algebra is the one circuits speak. Larger carriers matter elsewhere in mathematics, but every gate behind chapter 2's door implements the two-element tables — {0, 1} is not unique as an algebra, only as the algebra hardware talks.",
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'Exam radar: derivations, not lookups',
    text: "GATE CS's Digital Logic section asks for postulate-based derivations as standard fare: prove a stated law from P1–P6 and the theorems before it, or pick the genuine identity among plausible fakes. The scoring habit to build here: cite the postulate or theorem behind each step, and never justify a step with 'it works for ordinary numbers' — that is exactly the license violation section 4 outlawed. The theorem ladder of the next seat rehearses the genre; the quiz below drills the citation reflex on the postulates themselves.",
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: "Huntington's postulates come in pairs — a + clause and a · clause. Which line states the distributive pair P4 correctly?",
        options: [
          'x · (y + z) = x · y + x · z alone — one distributive clause is enough',
          'x · (y + z) = x · y + x · z and x + y · z = (x + y)(x + z)',
          'x + y = y + x and x · y = y · x',
          'x + y · z = (x + y)(x + z) alone — the familiar clause is inherited from arithmetic',
          'x · (y + z) = (x + y)(x + z) and x + y · z = x · y + x · z — the same pair with the clauses swapped',
        ],
        answer: 1,
        explain:
          'P4 postulates distribution in both directions: · over +, the clause arithmetic shares (2 · (3 + 4) = 14 = 2 · 3 + 2 · 4), and + over ·, the alien clause only Boolean algebra obeys. Option 1 names both, so it is the pair as the lesson wrote it. Option 0 keeps only the familiar clause — but the alien clause is a genuinely new law, which is exactly why Huntington had to postulate it separately; a one-clause P4 is not the postulate the exhaustive audit marked True. Option 2 is P3 — the commutativity pair, the wrong postulate entirely. Option 3 smuggles in an ordinary-algebra inheritance: section 4’s first warning is that arithmetic’s habits do not transfer automatically, so the familiar clause must be postulated, not assumed. Option 4 swaps the right-hand sides, and the swap fails on B: at (x, y, z) = (1, 0, 0), x · (y + z) = 1 · (0 + 0) = 0 while (x + y)(x + z) = (1 + 0)(1 + 0) = 1 · 1 = 1.',
      },
      {
        q: "Which statement is P4's second clause — the alien distributive law that ordinary algebra does not satisfy?",
        options: [
          'x · (y + z) = x · y + x · z',
          '(x + y) + z = x + (y + z)',
          'x + 0 = x',
          'x + y · z = (x + y)(x + z)',
          "x · x' = 0",
        ],
        answer: 3,
        explain:
          'The alien law is + distributing over ·: option 3. Arithmetic refutes it — 2 + 3 · 4 = 14 while (2 + 3)(2 + 4) = 5 · 6 = 30, the lesson’s printed counterexample — yet it holds on all 8 rows of B, as Illustration 1 verified. Option 0 is P4’s first clause, · over +, which ordinary numbers do satisfy — familiar, not alien. Option 1 is associativity, which this postulate list does not even contain; on B it holds, but as the derived theorem T4, not as a postulate. Option 2 is P2’s identity clause — an anchor element, not a distribution of anything. Option 4 is P5’s complement clause, a law relating x to its own complement x’ with no second operator being distributed at all.',
      },
      {
        q: "P5 demands x + x' = 1 and x · x' = 0. The NOT table fixes x' = 1 when x = 0. Which lookup pair completes the P5 check at x = 0?",
        options: [
          '1 + 0 = 1 and 1 · 0 = 0',
          '0 + 0 = 0 and 0 · 0 = 0',
          '0 + 1 = 1 and 0 · 1 = 1',
          '1 + 1 = 1 and 1 · 1 = 1',
          '0 + 1 = 1 and 0 · 1 = 0',
        ],
        answer: 4,
        explain:
          'At x = 0 the complement is x’ = 1, so both lookups read the tables at the row (0, 1): the OR column gives 0 + 1 = 1 and the AND column gives 0 · 1 = 0 — option 4, and both demanded values land (sum 1, product 0). Option 0 is a genuine P5 check but at the other element: 1 + 0 = 1 and 1 · 0 = 0 belong to x = 1, where the NOT table gives x’ = 0. Option 1 pairs x = 0 with x’ = 0, contradicting NOT(0) = 1, and its sum 0 + 0 = 0 fails the demand x + x’ = 1 outright. Option 2 gets the sum right but reads the AND row (0, 1) as 1 — the pinned AND column 0, 0, 0, 1 has row (0, 1) = 0. Option 3 pairs x = 1 with x’ = 1, contradicting NOT(1) = 0, and its product 1 · 1 = 1 fails the demand x · x’ = 0.',
      },
      {
        q: 'How many distinct Boolean functions do 3 variables admit, and what does the exponent count?',
        options: [
          '8 — one output choice per variable: 2³',
          '16 — the two-variable census carries over unchanged',
          '256 — $2^{2^3} = 2^8$: each of the 8 rows independently takes 0 or 1',
          '64 — $2^{2\cdot 3}$, one bit per variable pair',
          '65,536 — $2^{2^4}$, the census of four variables',
        ],
        answer: 2,
        explain:
          'A function is decided row by row: n = 3 gives 2³ = 8 input rows, and each row’s output is an independent 0-or-1 choice, so the count is 2⁸ = 256 — option 2, the pinned census value. Option 0 counts the rows (the domain, 2³) and mistakes them for functions; the row count is the exponent’s inner story, not the answer. Option 1 is n = 2’s census; adding a variable doubles the rows, and doubling the rows squares the count — 16 becomes 256, it does not carry over. Option 3 misreads the structure as $2^{2\cdot 3} = 2^6 = 64$; the true form is 2 raised to $2^3$, a tower, not a product in the exponent. Option 4 is the pinned n = 4 value, $2^{2^4} = 65{,}536$ — one variable too many for the question asked.',
      },
      {
        q: "Under the discipline NOT > AND > OR, how does the unparenthesized expression x' + yz bind?",
        options: [
          "x' + (y · z) — NOT forms x' first, AND forms yz next, OR combines them last",
          "(x' + y) · z — reading left to right so the OR groups first",
          "(x' · y) + z — the AND grabs x' and abandons yz",
          "x' + (y + z) — · and + bind equally tightly, so the grouping is free",
          "(x + y' · z) — the complement slides from x onto y",
        ],
        answer: 0,
        explain:
          'The discipline ranks NOT above AND above OR, so x’ + yz reads x’ + (y · z) — option 0. Option 1 is precisely the binding trap the lesson exposed: it is a different function, differing from x’ + yz at the pinned rows (0, 0, 0) and (0, 1, 0), where it evaluates (1 + 0) · 0 = 1 · 0 = 0 and (1 + 1) · 0 = 1 · 0 = 0 while x’ + yz evaluates 1 + (0 · 0) = 1 + 0 = 1 on both rows. Option 2 attaches the product to the wrong pair — the expression as written contains yz, not x’y. Option 3 erases the ranking that makes · tighter than +; if the two bound equally, the pinned differing-row pair could never exist, since the readings would always coincide. Option 4 moves the complement onto a variable it does not belong to: x’ is x’s complement only, defined through the NOT table that sends 0 → 1 and 1 → 0.',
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
            q: "Verify the complement postulate P5 row by row on B = {0, 1}: for x = 0 and x = 1, check both x + x' = 1 and x · x' = 0 against the pinned operator tables.",
            solution: [
              "Take the NOT table as the whole story of x': it sends 0 → 1 and 1 → 0, so x' = 1 when x = 0 and x' = 0 when x = 1.",
              'Now check x = 0: the sum lookup is the OR row (0, 1) — 0 + 1 = 1 ✓ — and the product lookup is the AND row (0, 1) — 0 · 1 = 0 ✓. Both demands of P5 are met at once.',
              "Now check x = 1: the OR row (1, 0) gives 1 + 0 = 1 ✓ and the AND row (1, 0) gives 1 · 0 = 0 ✓ — both demands met again.",
              'So the sum column of the grid reads 1, 1 and the product column reads 0, 0 — every cell lands on the value its law demands, which is why both columns are tinted green.',
              'Check exhaustiveness: x has only the values 0 and 1, and both were visited — there is no third row to betray the proof.',
              'Hence P5 holds on B by four table lookups, matching the engine’s pinned verdict “P5 complement holds: True”.',
            ],
            answer: "P5 verified on both rows: at x = 0, 0 + 1 = 1 and 0 · 1 = 0; at x = 1, 1 + 0 = 1 and 1 · 0 = 0.",
            figures: [
              {
                caption: 'The P5 verification grid: two rows, four lookups, both complement laws landing on their demanded values (sum 1, product 0).',
                svg: dld21VerifySvg(),
              },
            ],
          },
          {
            q: 'Use the census formula $2^{2^n}$ to count the distinct Boolean functions of 3 variables and of 4 variables, showing the one-step arithmetic at each stage.',
            solution: [
              'Take the census rule from the lesson: n variables occupy 2ⁿ input rows, and a function is an independent 0-or-1 choice on every row — hence 2 raised to the number of rows.',
              'Now n = 3: rows = 2³ = 8, so functions = 2⁸ = 256.',
              'Now n = 4: rows = 2⁴ = 16, so functions = 2¹⁶ = 65,536.',
              'So the census ladder reads 4, 16, 256, 65,536 for n = 1, 2, 3, 4 — each new variable doubles the rows and thereby squares the census, since $2^{2\cdot 2^n} = \left(2^{2^n}\right)^2$.',
              'Check the squaring rule by hand: from n = 3 to n = 4, 256² = 65,536 ✓ — it agrees with the direct 2¹⁶.',
              'Hence 256 functions of three variables and 65,536 functions of four variables, exactly as pinned.',
            ],
            answer: 'n = 3: $2^{2^3} = 2^8 = 256$; n = 4: $2^{2^4} = 2^{16} = 65{,}536$.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: "Evaluate E = x'z + xy' + x'y on all 8 rows xyz = 000 through 111, showing each row's term arithmetic, and list the rows where E = 1.",
            solution: [
              "Take the three AND-terms apart first: x'z can be 1 only where x = 0 and z = 1; xy' only where x = 1 and y = 0; x'y only where x = 0 and y = 1 — because AND reads 1 only on the row 1 · 1.",
              "Now row 000: x' = 1, y' = 1 → x'z = 1 · 0 = 0, xy' = 0 · 1 = 0, x'y = 1 · 0 = 0; E = 0 + 0 + 0 = 0.",
              "Now row 001: x'z = 1 · 1 = 1, xy' = 0 · 1 = 0, x'y = 1 · 0 = 0; E = 1 + 0 + 0 = 1.",
              "Now row 010: x'z = 1 · 0 = 0, xy' = 0 · 0 = 0, x'y = 1 · 1 = 1; E = 0 + 0 + 1 = 1.",
              "Now row 011: x'z = 1 · 1 = 1, xy' = 0 · 0 = 0, x'y = 1 · 1 = 1; E = 1 + 0 + 1 = 1.",
              "Now row 100: x'z = 0 · 0 = 0, xy' = 1 · 1 = 1, x'y = 0 · 0 = 0; E = 0 + 1 + 0 = 1.",
              "Now row 101: x'z = 0 · 1 = 0, xy' = 1 · 1 = 1, x'y = 0 · 0 = 0; E = 0 + 1 + 0 = 1.",
              "Now rows 110 and 111: with x = 1 and y = 1, all three terms die — x'z = 0, xy' = 1 · 0 = 0, x'y = 0 · 1 = 0 — so E = 0 on both.",
              'So the column reads 0, 1, 1, 1, 1, 1, 0, 0 down xyz = 000 … 111, and the OR table guarantees each verdict: OR returns 1 the moment any term is 1, and 0 only when all three terms are 0.',
              'Check the count: five ones and three zeros — five of the eight rows carry a 1.',
              'Hence E = 1 exactly on rows 001, 010, 011, 100, 101 — the ones-list Σ(1, 2, 3, 4, 5), notation lesson 2.3 makes precise — and E = 0 on rows 000, 110, 111.',
            ],
            answer: 'E = 1 on rows 001, 010, 011, 100, 101 — Σ(1, 2, 3, 4, 5); E = 0 on rows 000, 110, 111.',
            figures: [
              {
                caption: "The 8-row evaluation of E = x'z + xy' + x'y: the complement columns, the three term columns, and the derived E column reading 0, 1, 1, 1, 1, 1, 0, 0.",
                svg: dld21EightRowsSvg(),
              },
            ],
          },
          {
            q: "The lesson's binding trap: x' + yz and (x' + y)z agree at (x, y, z) = (1, 0, 0) but not everywhere. Find every row where the two readings differ, showing the arithmetic.",
            solution: [
              "Take the two readings apart: x' + yz forms NOT, then AND, then OR; (x' + y)z computes the OR first and ANDs last — same symbols, different bindings.",
              "Now row (0, 0, 0): x' = 1 → x' + yz = 1 + (0 · 0) = 1 + 0 = 1, while (x' + y)z = (1 + 0) · 0 = 1 · 0 = 0 — the AND row (1, 0) is 0. The readings differ: 1 ≠ 0.",
              "Now row (0, 1, 0): x' + yz = 1 + (1 · 0) = 1 + 0 = 1, while (x' + y)z = (1 + 1) · 0 = 1 · 0 = 0 — differ again.",
              'So every other row must agree; check the lesson’s printed witness row (1, 0, 0): x’ = 0 → x’ + yz = 0 + (0 · 0) = 0 and (x’ + y)z = (0 + 0) · 0 = 0 — equal, exactly as pinned.',
              'Check one more agreeing row, (1, 1, 1): x’ + yz = 0 + (1 · 1) = 1 and (x’ + y)z = (0 + 1) · 1 = 1 — equal again.',
              'Hence the two bindings differ exactly on rows (0, 0, 0) and (0, 1, 0) — both showing x’ + yz = 1 against (x’ + y)z = 0, the pinned differing pair — while agreeing on the other six rows. Inserting parentheses changed the function, which is why the precedence discipline is not decoration.',
            ],
            answer: "They differ at (x, y, z) = (0, 0, 0) and (0, 1, 0) — x' + yz = 1 vs (x' + y)z = 0 on both — and agree on the other six rows.",
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Show that P1 (closure), P2 (identity) and P3 (commutativity) are certified on B = {0, 1} by direct table lookup alone — count the lookups — and then state exactly what P4, P5 and P6 each add that P1–P3 do not supply.',
            solution: [
              'Take P1 first: closure asks whether outputs ever leave B. The AND column reads 0, 0, 0, 1 and the OR column reads 0, 1, 1, 1 — eight cells, every one a member of {0, 1}. Closure holds on sight: 4 lookups.',
              'Now P2: identity asks for anchors. OR rows (0, 0) and (1, 0) give 0 + 0 = 0 and 1 + 0 = 1, so x + 0 = x; AND rows (0, 1) and (1, 1) give 0 · 1 = 0 and 1 · 1 = 1, so x · 1 = x — 4 more lookups.',
              'Now P3: commutativity lives on the off-diagonal rows — 0 + 1 = 1 = 1 + 0 and 0 · 1 = 0 = 1 · 0 — just 2 lookups, since the diagonal rows (0, 0) and (1, 1) are trivially symmetric.',
              'So ten lookups in all certify P1–P3 on B — no derivation anywhere, only reading the tables.',
              'Now what the rest adds: P4 contributes the two distributive laws — statements about triples (x, y, z), which is why their audit needs the 8-row march of Illustration 1 rather than the 4-row pair tables; the alien clause + over · is a genuinely new law, not a consequence of tidy pair behavior. P5 contributes the complement operator x’, the third operator without which there is no NOT and no De Morgan machinery ahead. P6 contributes the two-element floor: it outlaws the one-point algebra {0}, where 1 = 0 and every law would collapse to 0 = 0.',
              'Check the division of labor: P1–P3 say the tables are tidy; P4–P6 say the algebra has content — two distributive directions, a real complement, and two genuinely distinct elements.',
              'Hence P1–P3 are verified by ten direct lookups (4 + 4 + 2); P4 adds bidirectional distributivity, P5 the complement operator, P6 the two-element floor.',
            ],
            answer: 'P1–P3 hold on B by ten direct lookups (4 + 4 + 2); P4 adds both distributive laws, P5 the complement operator, P6 the two-element floor.',
          },
          {
            q: "From the column view, explain why exactly 16 functions of two variables exist, then verify from the operator tables that the bit-flip of XOR's column [0, 1, 1, 0] is the column of XNOR = x'y' + xy — and not the x' column.",
            solution: [
              'Take the column view from Illustration 3: a function of two variables is its output column down the four rows (x, y) = 00, 01, 10, 11 — a 4-bit word.',
              'Now count: each of the 4 rows independently takes 0 or 1, so the words run from 0000 through 1111 and the census is 2⁴ = 16 — pinned.',
              "So every function owns exactly one word; XOR's word is the pinned column [0, 1, 1, 0] (the engine-verified x'y + xy').",
              'Now flip every bit of that word: [0, 1, 1, 0] becomes [1, 0, 0, 1] — the column of the complement function, because a function’s table column and its complement’s column differ in every row.',
              'Check which inhabitant owns [1, 0, 0, 1] by evaluating XNOR = x’y’ + xy straight from the tables: at 00 → 1 · 1 + 0 · 0 = 1 + 0 = 1; at 01 → 0 · 0 + 0 · 1 = 0 + 0 = 0; at 10 → 0 · 0 + 1 · 0 = 0 + 0 = 0; at 11 → 0 · 1 + 1 · 1 = 0 + 1 = 1. Column [1, 0, 0, 1] — it is XNOR’s.',
              "So the flip lands on XNOR, not on the x' column [1, 1, 0, 0]: x' is constant down the rows (1 wherever x = 0, 0 wherever x = 1) because it complements one variable, while flipping XOR's column complements a whole function row by row.",
              'Hence exactly 16 functions exist because there are exactly 16 four-bit columns, and XOR’s complement-check comes out [1, 0, 0, 1] = XNOR — derived from the tables and matching the pinned XNOR column.',
            ],
            answer: "16 functions = 2⁴ columns; flipping XOR's [0, 1, 1, 0] gives [1, 0, 0, 1] = XNOR's column (x'y' + xy), not the x' column [1, 1, 0, 0].",
          },
        ],
      },
    ],
  },
]

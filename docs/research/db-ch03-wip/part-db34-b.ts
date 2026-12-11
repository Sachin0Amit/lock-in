import type { Block } from '../../../src/data/library/types'

// part-db34-b.ts — CS RUN 55, seat 3.4 'Aggregation, Grouping and Subqueries', middle third:
// THE NESTED SUBQUERY — the whole select inside a predicate. The three shapes this seat's
// exam ground walks: set membership (in / not in — the algebra's difference written as a
// nest, Esha the pinned survivor), the correlated existence pair (exists / not exists —
// the four borrowers and Esha's dark corridor) and the scalar nest (the avg-102 threshold
// with Ravan 260 and Sahib 120 above it). Registry: the builder db34SubqueryNestSvg is
// defined here and used by this file's figure only. Ground: cs-db-sks7e-ch3 +
// cs-db-gate-s9; pins-db3.txt PIN D. OUR OWN film-club world throughout;
// STUDY-NEVER-REPRODUCE absolute.

function db34SubqueryNestSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const W = 780
  const H = 416
  const ledger: [string, string, number, boolean][] = [
    ['Sahib · m1', '120', 120, true],
    ['Ravan · m2', '260', 260, true],
    ['Vastra · m3', '40', 40, false],
    ['Ravan · m3', '90', 90, false],
    ['Sahib · m4', '0', 0, false],
  ]
  const barX = 95
  const barY0 = 190
  const barH = 20
  const pitch = 28
  const cx = (i: number) => barY0 + i * pitch + 10
  const baseline = (i: number) => cx(i) + 4

  const bars = ledger
    .map((r, i) => {
      const y = barY0 + i * pitch
      const w = Math.max(r[2], 3)
      const fill = r[3] ? '#059669' : '#e2e8f0'
      const stroke = r[3] ? 'none' : '#94a3b8'
      const label =
        `<text x="8" y="${baseline(i)}" font-family="${font}" font-size="12" fill="#1e293b">${r[0]}</text>`
      const bar =
        `<rect x="${barX}" y="${y}" width="${w}" height="${barH}" fill="${fill}"${r[3] ? '' : ` stroke="${stroke}" stroke-width="1.0"`}/>`
      const num = r[3]
        ? `<text x="${barX + w - 6}" y="${baseline(i)}" text-anchor="end" font-family="${font}" font-size="12" font-weight="600" fill="#ffffff">${r[1]}</text>`
        : r[2] === 0
          ? `<text x="${barX + w + 8}" y="${baseline(i)}" font-family="${font}" font-size="12" fill="#64748b">${r[1]}</text>`
          : `<text x="${barX + w - 6}" y="${baseline(i)}" text-anchor="end" font-family="${font}" font-size="12" font-weight="600" fill="#64748b">${r[1]}</text>`
      return label + bar + num
    })
    .join('')

  const chip = (y: number, text: string, kept: boolean): string =>
    `<rect x="534" y="${y}" width="200" height="22" rx="6" fill="${kept ? '#059669' : '#64748b'}" fill-opacity="${kept ? 0.08 : 0.06}" stroke="${kept ? '#059669' : '#94a3b8'}" stroke-width="1.2"/>` +
    `<text x="544" y="${y + 15}" font-family="${font}" font-size="12" font-weight="600" fill="${kept ? '#059669' : '#64748b'}">${text}</text>`

  return (
    `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The scalar subquery nest. The outer query reads: select film, amount from fee where amount greater than — followed by the inner query inset, select avg(amount) from fee, marked inner, computed first. A violet pipe carries the inner value down to the threshold line drawn at 102. The fee ledger's five amounts are drawn as bars: Sahib at 120 and Ravan at 260 in emerald, clearing the line; Vastra at 40, Ravan at 90 and Sahib at 0 in grey, below it. A side panel repeats the verdict: above 102 kept — Ravan 260, Sahib 120; below 102 dropped — Ravan 90, Vastra 40, Sahib 0. The caption reads: exactly two rows clear the line.">` +
    `<rect x="16" y="36" width="748" height="56" rx="10" fill="#e2e8f0" fill-opacity="0.5" stroke="#2563eb" stroke-width="1.4"/>` +
    `<text x="32" y="70" font-family="${font}" font-size="13" fill="#1e293b">select film, amount from fee where amount &gt;</text>` +
    `<text x="754" y="70" font-family="${font}" font-size="13" fill="#1e293b">)</text>` +
    `<rect x="470" y="44" width="280" height="40" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.4" stroke-dasharray="5 4"/>` +
    `<text x="610" y="60" text-anchor="middle" font-family="${font}" font-size="12" fill="#7c3aed">inner — computed first</text>` +
    `<text x="610" y="76" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#7c3aed">select avg(amount) from fee</text>` +
    `<path d="M 610 84 L 610 118 L 197 118 L 197 160" fill="none" stroke="#7c3aed" stroke-width="1.4"/>` +
    `<polygon points="193,158 201,158 197,166" fill="#7c3aed"/>` +
    `<text x="205" y="184" font-family="${font}" font-size="12" fill="#d97706">avg(amount) = 102 — the threshold</text>` +
    bars +
    `<line x1="197" y1="176" x2="197" y2="330" stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4"/>` +
    `<rect x="520" y="150" width="228" height="218" rx="10" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<text x="534" y="172" font-family="${font}" font-size="12.5" font-weight="600" fill="#334155">the outer where keeps</text>` +
    `<text x="534" y="194" font-family="${font}" font-size="12" fill="#059669">above 102 — kept</text>` +
    chip(202, 'Ravan — 260', true) +
    chip(230, 'Sahib — 120', true) +
    `<text x="534" y="282" font-family="${font}" font-size="12" fill="#64748b">below 102 — dropped</text>` +
    chip(290, 'Ravan — 90', false) +
    chip(314, 'Vastra — 40', false) +
    chip(338, 'Sahib — 0', false) +
    `<text x="390" y="386" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#334155">the inner query collapses five amounts into one value — 102 — before the outer where runs</text>` +
    `<text x="390" y="404" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#64748b">exactly two rows clear the line: Ravan 260 and Sahib 120 — the three below are dropped</text>` +
    `</svg>`
  )
}

export const blocks34b: Block[] = [
  { kind: 'heading', text: 'The Nested Subquery: a Whole Select Inside a Predicate' },
  { kind: 'para', text: 'Every query so far has been flat — one select, its clauses in a row, no query inside any other. The **nested subquery** breaks the flatness: a complete select statement written inside another statement, usually inside its where-clause. The outer statement is the **outer query**; the select living inside it is the **inner query**. The motivation is a question about questions: a predicate sometimes needs a value — or a set of values — that no literal can supply, because the value itself must be *computed from the tables*. Which fee rows sit above the club’s average fine? The threshold is not a constant you can type; it is whatever the average happens to be today, and tomorrow it moves. SQL’s answer is to let the predicate compute its own operand: put a select that computes the average directly inside the comparison.' },
  { kind: 'para', text: 'Chapter 2 already walked this shape in algebra, as a two-step program. To keep the above-average tuples, the algebra assigned first — a temporary relation holding the average — and selected second, σ testing against the temp. The assignment and renaming operator ρ named the temp; two statements, one intermediate value. The subquery is that walk folded into a single statement: the inner select plays the assignment’s role, the outer predicate plays σ, and the engine manages the intermediate value without your naming it. Keep the mirror in sight for the whole third — every nest is the algebra wearing a suit, and the exam’s rewrite questions are asking precisely which operator the suit hides.' },
  { kind: 'para', text: 'The nest comes in shapes, and the shapes differ in what the inner query **returns**. A **membership nest** returns a column of values — many rows — and the outer predicate tests belonging with in or not in. An **existence nest** is probed per outer row with exists or not exists, asking whether *any* row would survive it — and that per-row probing is what makes it correlated. A **scalar nest** returns exactly one row of one column — a single value — and may be compared with the ordinary operators: greater than, less than, equal. Two further shapes close the seat in the final third: the quantified comparison (some and all) and the nest in the from-clause (the derived table). This third walks the first three, in order, each on the pinned ledger.' },
  { kind: 'terms', items: [
    { term: 'subquery (nested query)', def: 'a complete select statement placed inside another SQL statement — usually the outer query’s where-clause. The inner select is computed and its result feeds the outer predicate.' },
    { term: 'inner query / outer query', def: 'the two layers of a nest: the outer query is the statement being answered; the inner query is the select inside it. Evaluation normally starts at the innermost select.' },
    { term: 'uncorrelated subquery', def: 'an inner query that names no column of the outer query’s rows — computable once, before the outer predicate runs. The average-fine nest is uncorrelated: it never mentions the outer row.' },
    { term: 'correlated subquery', def: 'an inner query that names a column of the outer row, so its answer can differ row by row — the outer query probes it once per candidate row. exists is the correlation idiom.' },
    { term: 'correlation name (alias)', def: 'a short name given to a table in the from-clause — from member m, from loan l — so the inner query can say l.mid = m.mid without ambiguity between the two tables’ columns.' },
    { term: 'scalar subquery', def: 'a nest whose inner select returns exactly one row of one column — a single value — which may then be compared with the ordinary operators: greater than, less than, equal and their kin.' },
  ] },
  { kind: 'para', text: 'Membership first, on the seat’s oldest pinned witness. Chapter 2’s tuple calculus walked the two loans due 2026-03-02 — Ana’s Sahib and Cara’s Vastra — and the same walk is the inner query here: which films are out on the second of March? The films, not the members: the question the outer query will ask is about fee rows, and fee rows carry film names. Run the inner select alone, the way the engine will, before the outer query exists.' },
  { kind: 'algorithm', title: 'The inner query alone — films out due 2026-03-02', lines: [
    { code: "select film", note: 'one column: the result is a list of film names, ready to be tested for membership' },
    { code: "from loan", note: 'the lending ledger: five rows' },
    { code: "where due = '2026-03-02';", note: 'two rows survive the date test — Ana’s Sahib and Cara’s Vastra' },
  ], note: 'Run alone, this is a complete query with its own result. Inside a nest, this result becomes the operand of the outer predicate.' },
  { kind: 'table', caption: 'The inner query’s result: the bag of films out due 2026-03-02 — two rows, one column.', head: ['film'], rows: [
    ['Sahib'],
    ['Vastra'],
  ] },
  { kind: 'para', text: 'The outer query now freezes that living result into its predicate with **in**: keep the fee rows whose film is a member of the set {Sahib, Vastra}. Read in as the algebra’s membership sign ∈ — the same relation the projection-to-set test priced in chapter 2. The nest below asks: which fines belong to discs that were out on the second of March?' },
  { kind: 'algorithm', title: 'The membership nest — fines for the discs out due 2026-03-02', lines: [
    { code: "select mid, film, amount", note: 'the outer query’s own select list: fee rows, whole' },
    { code: "from fee", note: 'the fines ledger: five rows enter the outer where' },
    { code: "where film in (select film", note: 'the nest opens: the inner select computes the due-03-02 film list' },
    { code: "from loan", note: 'the inner query’s own from-clause — a complete select, not a column name' },
    { code: "where due = '2026-03-02');", note: 'the inner where freezes the list to {Sahib, Vastra}; the outer test becomes film in (Sahib, Vastra)' },
  ], note: 'Evaluation starts inside: the inner select runs first, once; the outer predicate then filters the five fee rows against the frozen list.' },
  { kind: 'table', caption: 'The nest’s result: the fee rows whose film is in {Sahib, Vastra} — Ana’s 120, Cara’s 40 and Divya’s 0. Bala’s Ravan and Cara’s Ravan fail the membership test.', head: ['mid', 'film', 'amount'], rows: [
    ['m1', 'Sahib', '120'],
    ['m3', 'Vastra', '40'],
    ['m4', 'Sahib', '0'],
  ] },
  { kind: 'para', text: 'Three honesty notes before the nest deepens. First, the inner query here is **uncorrelated** — it names loan’s columns only, never an outer row’s — so the engine computes it once, up front, and the outer predicate is an ordinary test against a fixed list. Second, the inner result is a **bag**, and in is indifferent: had two loans due 03-02 named the same film, the list would carry the value twice and the membership answer would not move a hair — belonging does not count. Third, the outer where still filters **rows** before any grouping: a nest may sit inside a grouped query’s where-clause or inside a having-clause — the machinery composes, and the pipeline from the first third simply gains one more computed operand.' },
  { kind: 'para', text: 'The negation is where the nest earns its algebra mirror. Which members have **no** fee row? The difference operator answered this in chapter 2 — member minus the projection of fee onto mid — and the survivor was pinned there as {m5}: Esha, the member the join keeps dropping. The nest spells the same subtraction with not in: keep the members whose mid is not in the ledger’s mid list.' },
  { kind: 'algorithm', title: 'The not-in nest — members with no fee row (the difference, written as a nest)', lines: [
    { code: "select name", note: 'the outer query reads the roster' },
    { code: "from member", note: 'five candidates enter the outer where' },
    { code: "where mid not in (select mid", note: 'the inner select builds the ledger’s mid list' },
    { code: "from fee);", note: 'the list is {m1, m2, m3, m4} — Cara’s two rows give m3, and m5 is absent from it' },
  ], note: 'not in is the algebra’s difference −: member − π mid(fee), the same subtraction chapter 2 pinned as {m5}.' },
  { kind: 'table', caption: 'The nest’s result: exactly one survivor — Esha, m5, the member who built no pair with the ledger and whom every join of this chapter has dropped.', head: ['name'], rows: [
    ['Esha'],
  ] },
  { kind: 'callout', tone: 'warn', title: 'The null trap — the one way not in lies', text: 'The subtraction reading has a precise failure corner: if the inner list ever contains a null, not in empties. For a candidate x, the test x not in (…, null) must confirm x differs from every listed value — but ‘x differs from null’ is unknown, never true, so no candidate can pass and the whole answer comes back empty regardless of the data. The club’s ledger carries no null mids today, but one careless insert could plant one, and a query that ran for months would silently start returning nothing. This is the standard SQL semantics, it is a standing exam question, and the null-proof spelling of the same walk is not exists — met two paragraphs down.' },
  { kind: 'para', text: 'The existence nest inverts the machinery. Instead of computing a list and testing membership, the outer query **probes**: for each candidate row, run a small inner select that mentions that row, and keep the row if the inner select returns at least one result row. The idiom is **exists** — and the inner select’s mentioning of the outer row is what makes the nest **correlated**: the inner answer can differ per candidate, so there is no computing-it-once. The club asks its standing question: which members currently hold a loan out? The inner query will look for loan rows matching the candidate’s mid — and to say ‘this candidate’s mid’ it needs a **correlation name**, the alias m for member, l for loan.' },
  { kind: 'algorithm', title: 'The correlated existence probe — members holding a loan', lines: [
    { code: "select name", note: 'the outer query reads the roster: five candidates' },
    { code: "from member m", note: 'the alias m names the outer row’s table for the inner query to reference' },
    { code: "where exists (select *", note: 'the star is the idiom: exists never reads the inner columns, only asks did any row survive' },
    { code: "from loan l", note: 'the alias l names the lending ledger' },
    { code: "where l.mid = m.mid);", note: 'the correlation: the inner where tests each loan row against THIS candidate’s mid' },
  ], note: 'The probe runs once per member row: at least one matching loan row — keep the member; none — drop it. The select * is deliberate: existence, not content.' },
  { kind: 'table', caption: 'The probe’s result: the four borrowers — Ana (m1), Bala (m2), Cara (m3), Divya (m4). Esha (m5) probes dark: no loan row matches her mid.', head: ['name'], rows: [
    ['Ana'],
    ['Bala'],
    ['Cara'],
    ['Divya'],
  ] },
  { kind: 'para', text: 'Watch the machinery, because exists and in answer this query with the same four names by different roads. The membership spelling would build the ledger’s mid list — {m1, m2, m3, m4}, Cara’s double collapsed or not, indifferent — and test each member against it. The existence spelling never builds the list: it walks the outer rows and, for each, walks the ledger **stopping at the first match** — one lit corridor is enough, and Cara’s two loans light the same corridor one way or another. Modern engines routinely rewrite one form into the other, so the practical difference is style; the semantic difference lives exactly in the null corner the warn box priced. The scalar census agrees with the corridor, as it must: count(distinct mid) over loan is 4 — Cara’s doubled mid collapses, the bag-versus-set honesty this book has priced at distinct since chapter 2’s projection collapsed five city values to three.' },
  { kind: 'para', text: 'The flip is **not exists**, and it is more than not — it is the quantifiers changing guard. exists asks ‘at least one row matches’ — the existential quantifier, chapter 2’s calculus census; not exists asks ‘no row matches’ — and ‘no row matches’ is ‘all rows fail’, the universal quantifier recovered by double negation. That recovery is why not exists is SQL’s universal quantifier of choice, and why the null corner is safe with it: a null in the inner table simply fails the match test like any other non-matching value, and the corridor stays honestly dark. On the club, the flip returns the one member the joins keep dropping.' },
  { kind: 'algorithm', title: 'The flipped probe — members holding no loan (not exists)', lines: [
    { code: "select name", note: 'the outer query reads the roster again' },
    { code: "from member m", note: 'five candidates, probed one by one' },
    { code: "where not exists (select *", note: 'the flip: keep the member when NO loan row matches' },
    { code: "from loan l", note: 'the same correlated inner query as the exists walk' },
    { code: "where l.mid = m.mid);", note: 'for Esha the inner select survives zero rows — the corridor is dark, and dark is what she needs' },
  ], note: 'not exists (…matching…) reads as the universal: all loan rows fail to match this member. The null-proof spelling of the not-in walk above.' },
  { kind: 'table', caption: 'The flipped probe’s result: exactly one survivor — Esha, m5, agreeing with the not-in nest and with chapter 2’s pinned difference {m5}.', head: ['name'], rows: [
    ['Esha'],
  ] },
  { kind: 'para', text: 'The scalar nest closes the third with the seat’s flagship witness. When an uncorrelated inner select is built to return **exactly one row of one column**, the nest behaves as a value and may be compared with the ordinary operators — greater than, less than, equal. The flagship asks the question that motivated the whole third: which fines sit above the club’s average fine? The threshold cannot be typed — it is computed — so the computation lives inside the comparison.' },
  { kind: 'algorithm', title: 'The scalar nest — fines above the club’s average fine', lines: [
    { code: "select film, amount", note: 'the outer query reads the ledger' },
    { code: "from fee", note: 'five rows face the comparison' },
    { code: "where amount > (select avg(amount)", note: 'the nest: the inner select must return one value — avg guarantees one row, one column' },
    { code: "from fee);", note: 'the inner walk: sum 510 over count 5 — the frozen threshold is 102' },
  ], note: 'Evaluation inside out: avg collapses the ledger to 102 first; the outer where then reads where amount > 102.' },
  { kind: 'table', caption: 'The nest’s result: two rows clear the 102 line — Ana’s Sahib fine at 120 and Bala’s Ravan fine at 260. Cara’s 40 and 90 and Divya’s 0 fall below; the surviving films are exactly {Ravan, Sahib}.', head: ['film', 'amount'], rows: [
    ['Sahib', '120'],
    ['Ravan', '260'],
  ] },
  { kind: 'callout', tone: 'warn', title: 'The one-value contract — the scalar nest’s load-bearing promise', text: 'The comparison operators demand a scalar, and the engine holds the nest to it: an inner select built for a comparison must return at most one row of one column. Two result rows — say a forgotten aggregate that leaks a whole column of values — is not a truncation or a polite first-row pick; it is a runtime refusal, the query fails. And the diagonal trap on exam papers: a nest that returns one row of MANY columns is equally refused, because no single value exists to compare against. The safe habits: exactly one aggregate function in the inner select list, exactly one column, and a where-clause (or the aggregate’s own grouping) that provably narrows the inner result to one row.' },
  { kind: 'example', title: 'Illustration 2. Nest the average and price the survivors', steps: [
    'Take the inner query alone, the way the engine does: select avg(amount) from fee — the ledger’s five amounts are 120, 260, 40, 90, 0, and seat 3.3’s census pinned their sum at 510 and their count at 5.',
    'So, the threshold freezes at $510/5 = 102$, and the outer predicate reads, for the rest of the query, where amount > 102 — a plain row test against a constant.',
    'Now, walk the ledger row by row under the frozen predicate: Ana’s Sahib 120 clears it, Bala’s Ravan 260 clears it, Cara’s Vastra 40 fails, Cara’s Ravan 90 fails, Divya’s Sahib 0 fails.',
    'Check the survivors against the census the seat already owns: exactly two rows pass, and seat 3.3’s pinned maximum of 260 lives in exactly one of them — the nest located WHERE the extreme lives, which the flat max alone never said.',
    'Hence the pinned answer: the surviving films are {Ravan, Sahib} — 260 and 120, both above the 102 threshold — the algebra’s two-step assignment walk folded into one statement.',
  ], answer: 'The inner avg is 102; the rows above it are exactly (Sahib, 120) and (Ravan, 260) — the film set {Ravan, Sahib}.' },
  { kind: 'figure', caption: 'The scalar nest, drawn: the inner select avg(amount) from fee computes 102 and pipes it down as the outer predicate’s threshold; the ledger’s five amounts are bars against the dashed 102 line — Ravan 260 and Sahib 120 clear it, Vastra 40, Ravan 90 and Sahib 0 fall below.', svg: db34SubqueryNestSvg() },
  { kind: 'para', text: 'Two shapes remain, and they are the ones the exam uses to separate the careful from the lucky. The quantified comparison — some and all — lets a row value face a whole inner column at once, with the quantifiers made literal. And the nest need not live in a predicate at all: a full select in the from-clause builds a relation that exists for one query’s duration, which is precisely how one aggregates over aggregates — the question the first third parked. The final third walks both, and closes the seat on the equivalence echo: every nest in it, without exception, is chapter 2’s algebra wearing a suit.' },
]

import type { Block } from '../../../src/data/library/types'

// part-db34-c.ts — CS RUN 55, seat 3.4 'Aggregation, Grouping and Subqueries', final third:
// SOME/ALL (the quantified comparison — the pinned empty-of->-all and the non-minimal
// some-set), the SUBQUERY IN FROM (the derived table — aggregate over aggregate, the
// parked 170), the craft close (the equivalence echo: every nest is ch.2's algebra in a
// suit; the GATE S9 + UGC NET Unit 4 line; the ch.4 doorstep named) — then the quiz
// (key [3, 4, 1, 2, 0]) and the exercises with the two solution figures.
// Registry: the builders db34HavingGateSvg and db34ExistsCorridorSvg are defined here
// and used by this file's exercise figures only. Ground: cs-db-sks7e-ch3 + cs-db-gate-s9;
// pins-db3.txt PIN D. OUR OWN film-club world throughout; STUDY-NEVER-REPRODUCE absolute.

function db34HavingGateSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const W = 780
  const H = 300

  const card = (y: number, color: string, title: string, names: string): string =>
    `<rect x="16" y="${y}" width="250" height="60" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="${color}" stroke-width="1.2"/>` +
    `<path d="M 16 ${y + 22} L 16 ${y + 8} Q 16 ${y} 24 ${y} L 258 ${y} Q 266 ${y} 266 ${y + 8} L 266 ${y + 22} Z" fill="${color}"/>` +
    `<text x="141" y="${y + 15}" text-anchor="middle" font-family="${font}" font-size="13" fill="#ffffff">${title}</text>` +
    `<text x="141" y="${y + 44}" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#1e293b">${names}</text>`

  const lane = (c: number, passes: boolean, verdict: string, kept: boolean): string =>
    `<line x1="266" y1="${c}" x2="372" y2="${c}" stroke="#64748b" stroke-width="1.4"/>` +
    `<polygon points="372,${c - 4} 380,${c} 372,${c + 4}" fill="#64748b"/>` +
    `<rect x="380" y="${c - 15}" width="100" height="30" rx="8" fill="#2563eb"/>` +
    `<text x="430" y="${c + 4}" text-anchor="middle" font-family="${font}" font-size="12" fill="#ffffff">count ≥ 2 ?</text>` +
    `<line x1="480" y1="${c}" x2="552" y2="${c}" stroke="${passes ? '#059669' : '#dc2626'}" stroke-width="1.4"/>` +
    `<polygon points="552,${c - 4} 560,${c} 552,${c + 4}" fill="${passes ? '#059669' : '#dc2626'}"/>` +
    `<rect x="560" y="${c - 14}" width="204" height="28" rx="8" fill="${kept ? '#059669' : '#dc2626'}" fill-opacity="${kept ? 0.08 : 0.06}" stroke="${kept ? '#059669' : '#dc2626'}" stroke-width="1.2"${kept ? '' : ' stroke-dasharray="4 3"'}/>` +
    `<text x="572" y="${c + 4}" font-family="${font}" font-size="12" font-weight="600" fill="${kept ? '#059669' : '#dc2626'}">${verdict}</text>`

  return (
    `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The having gate. Three city piles arrive from the left: Pune with count star 2 (Ana and Cara, emerald header), Delhi with count star 2 (Bala and Esha, violet header), Nashik with count star 1 (Divya, amber header). Each pile faces a blue gate node reading count greater than or equal to 2. Pune and Delhi pass — emerald verdict chips read kept, Pune 2 and kept, Delhi 2. Nashik is refused — a dashed red-bordered chip reads refused, Nashik 1. The caption reads: the refusal is filtering, not error; the kept piles still cover 4 of the original 5 rows.">` +
    `<text x="390" y="24" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#334155">having count(*) &gt;= 2 — the gate opens only for groups of two or more</text>` +
    card(36, '#059669', 'Pune — count(*) = 2', 'Ana · Cara') +
    card(116, '#7c3aed', 'Delhi — count(*) = 2', 'Bala · Esha') +
    card(196, '#d97706', 'Nashik — count(*) = 1', 'Divya') +
    lane(66, true, 'kept — Pune 2', true) +
    lane(146, true, 'kept — Delhi 2', true) +
    lane(226, false, 'refused — Nashik 1', false) +
    `<text x="390" y="284" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">the refusal is filtering, not error — the kept piles still cover 4 of the original 5 rows</text>` +
    `</svg>`
  )
}

function db34ExistsCorridorSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const W = 780
  const H = 320
  const members: [string, string][] = [
    ['m1', 'Ana'],
    ['m2', 'Bala'],
    ['m3', 'Cara'],
    ['m4', 'Divya'],
    ['m5', 'Esha'],
  ]
  const loans: [string, string, string][] = [
    ['m1', 'Sahib', '03-02'],
    ['m2', 'Ravan', '03-05'],
    ['m3', 'Vastra', '03-02'],
    ['m3', 'Ravan', '03-12'],
    ['m4', 'Sahib', '03-12'],
  ]
  const cy = (i: number) => 80 + i * 26 + 13

  const memberCells = members
    .map(
      (r, i) =>
        `<text x="40" y="${cy(i) + 4}" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#7c3aed">${r[0]}</text>` +
        `<text x="86" y="${cy(i) + 4}" font-family="${font}" font-size="12" fill="#1e293b">${r[1]}</text>` +
        `<circle cx="258" cy="${cy(i)}" r="3" fill="${i < 4 ? '#059669' : '#d97706'}"/>`,
    )
    .join('')

  const loanCells = loans
    .map(
      (r, i) =>
        `<text x="544" y="${cy(i) + 4}" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#7c3aed">${r[0]}</text>` +
        `<text x="596" y="${cy(i) + 4}" font-family="${font}" font-size="12" fill="#1e293b">${r[1]}</text>` +
        `<text x="752" y="${cy(i) + 4}" text-anchor="end" font-family="${font}" font-size="12" fill="#334155">${r[2]}</text>`,
    )
    .join('')

  const corridor = (path: string): string =>
    `<path d="${path}" fill="none" stroke="#059669" stroke-width="1.6"/>`

  const panel = (x: number, w: number, title: string, heads: { t: string; x: number; a: 'middle' | 'start' | 'end' }[]): string =>
    `<path d="M ${x} 62 L ${x} 48 Q ${x} 40 ${x + 8} 40 L ${x + w - 8} 40 Q ${x + w} 40 ${x + w} 48 L ${x + w} 62 Z" fill="#2563eb"/>` +
    `<text x="${x + w / 2}" y="56" text-anchor="middle" font-family="${font}" font-size="13" fill="#ffffff">${title}</text>` +
    `<rect x="${x}" y="40" width="${w}" height="174" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.2"/>` +
    heads
      .map(
        (h) =>
          `<text x="${h.x}" y="76" text-anchor="${h.a}" font-family="${font}" font-size="12" fill="#64748b">${h.t}</text>`,
      )
      .join('') +
    Array.from({ length: 4 }, (_, i) => i + 1)
      .map(
        (i) =>
          `<line x1="${x + 10}" y1="${80 + i * 26}" x2="${x + w - 10}" y2="${80 + i * 26}" stroke="#94a3b8" stroke-width="1.0" stroke-opacity="0.6"/>`,
      )
      .join('')

  return (
    `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The exists corridor. The member roster on the left — m1 Ana, m2 Bala, m3 Cara, m4 Divya, m5 Esha — probes the loan ledger on the right — m1 Sahib due 03-02, m2 Ravan due 03-05, m3 Vastra due 03-02, m3 Ravan due 03-12, m4 Sahib due 03-12. Four emerald corridors light: Ana to her Sahib loan, Bala to his Ravan loan, Cara to both her loan rows, Divya to her Sahib loan. Esha's dashed amber probe ends at a chip reading no loan row — her corridor stays dark. The captions read: one match is enough, so Cara's doubled loan counts once; not exists is the same walk with every verdict flipped; count distinct mid over loan counts the lit landings only, 4.">` +
    `<text x="390" y="26" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#7c3aed">exists (select * from loan l where l.mid = m.mid) — probe every member row</text>` +
    panel(16, 250, 'member — probe every row', [
      { t: 'mid', x: 40, a: 'middle' },
      { t: 'name', x: 86, a: 'start' },
    ]) +
    memberCells +
    panel(520, 244, 'loan — where corridors land', [
      { t: 'mid', x: 544, a: 'middle' },
      { t: 'film', x: 596, a: 'start' },
      { t: 'due', x: 752, a: 'end' },
    ]) +
    loanCells +
    corridor('M 266 93 C 340 93, 420 93, 514 93') +
    corridor('M 266 119 C 340 119, 420 119, 514 119') +
    corridor('M 266 145 C 340 145, 420 145, 514 145') +
    corridor('M 266 145 C 330 145, 400 171, 514 171') +
    corridor('M 266 171 C 340 171, 420 197, 514 197') +
    `<polygon points="506,89 514,93 506,97" fill="#059669"/>` +
    `<polygon points="506,115 514,119 506,123" fill="#059669"/>` +
    `<polygon points="506,141 514,145 506,149" fill="#059669"/>` +
    `<polygon points="506,167 514,171 506,175" fill="#059669"/>` +
    `<polygon points="506,193 514,197 506,201" fill="#059669"/>` +
    `<path d="M 266 197 L 286 197 L 286 219 L 326 219" fill="none" stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4"/>` +
    `<rect x="332" y="207" width="120" height="24" rx="6" fill="#e2e8f0" fill-opacity="0.5" stroke="#d97706" stroke-width="1.2" stroke-dasharray="4 3"/>` +
    `<text x="392" y="222" text-anchor="middle" font-family="${font}" font-size="12" fill="#d97706">no loan row</text>` +
    `<text x="390" y="254" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#334155">four corridors light — one match is enough, so Cara’s doubled loan counts once</text>` +
    `<text x="390" y="274" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#64748b">Esha’s probe finds no row and stays dark; not exists is the same walk with every verdict flipped</text>` +
    `<text x="390" y="294" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#059669">count(distinct mid) over loan counts the lit landings only: 4 — the collapse the bag honesty prices at distinct</text>` +
    `</svg>`
  )
}

export const blocks34c: Block[] = [
  { kind: 'heading', text: 'SOME and ALL: the Quantified Comparison' },
  { kind: 'para', text: 'The comparison operators so far have faced one value against one value — an amount against the scalar the nest produced. The **quantified comparison** lets a row value face an entire inner column at once: v greater than **all** (S) requires v to beat **every** value of the inner set S — the universal reading; v greater than **some** (S) requires v to beat **at least one** value of S — the existential reading. The keyword **any** is some’s twin: spelled differently, meaning the same thing, so the exam’s some-versus-any distractors are noise by definition. Chapter 2’s calculus census priced exactly these two quantifiers — ∃ at least one, ∀ every one — and the quantified comparison is where SQL makes them literal syntax, hung on an ordinary comparison operator.' },
  { kind: 'para', text: 'The discipline is pinned, and it is the most surprising pair of answers in the seat. The ledger’s amounts are {0, 40, 90, 120, 260}. Test greater-than-all against them: the best candidate is the maximum 260, and 260 must beat **every** value of the set — including 260 itself, and $260 > 260$ is false. So the greater-than-all query returns **no rows**: not the maximum, nothing — the list contains the very value any candidate would have to beat, because the inner select read the same table the outer query scans. Test greater-than-some: beat at least one value — the minimum 0 will do — so the answer is every amount above zero: 120, 260, 40, 90, the four nonzero rows. **All is harder than it looks, because the list contains itself; some is easier, because one victim suffices.**' },
  { kind: 'algorithm', title: 'The universal test — fines greater than every fine (including their own kin)', lines: [
    { code: 'select film, amount', note: 'the outer query scans the ledger' },
    { code: 'from fee', note: 'five rows face the universal test' },
    { code: 'where amount > all (select amount', note: 'the quantified nest: the inner column is the ledger’s own amounts' },
    { code: 'from fee);', note: 'every candidate must beat 260 too — and 260 is itself a ledger value, so nothing passes' },
  ], note: 'The result is empty — honest emptiness, the algebra’s ∅: no row is strictly greater than every row of a set it belongs to.' },
  { kind: 'table', caption: 'The result of the greater-than-all test: no rows at all — the empty relation. The maximum 260 fails its own test, since 260 > 260 is false; emptiness here is the correct answer, not an error.', head: ['film', 'amount'], rows: [] },
  { kind: 'algorithm', title: 'The existential test — fines greater than at least one fine', lines: [
    { code: 'select film, amount', note: 'the outer query scans the ledger again' },
    { code: 'from fee', note: 'the same five rows face the existential test' },
    { code: 'where amount > some (select amount', note: 'beat at least one inner value — the minimum 0 is the softest target' },
    { code: 'from fee);', note: 'every nonzero amount beats 0; the zero row itself fails, since 0 > 0 is false' },
  ], note: 'The result is the non-minimal set: the four nonzero amounts — the some-reading needs only one victim in the inner column.' },
  { kind: 'table', caption: 'The result of the greater-than-some test: the four nonzero amounts — Sahib 120, Ravan 260, Vastra 40, Ravan 90. Divya’s zero row fails: 0 beats nothing in a set containing 0.', head: ['film', 'amount'], rows: [
    ['Sahib', '120'],
    ['Ravan', '260'],
    ['Vastra', '40'],
    ['Ravan', '90'],
  ] },
  { kind: 'para', text: 'The quantified forms are also the nest’s great rewriters, and the exam mines the equivalences hard. Membership is a special case: v **in** S says exactly v **= some** S — equal to at least one value; v **not in** S says exactly v **<> all** S — different from every value. So every membership nest can be recast as a quantified comparison and back, and a paper question that hides one spelling inside the other collapses the moment you see the rewrite. Keep the two readings straight by the quantifier they carry: some is ∃ — one hit suffices; all is ∀ — every value must fall.' },
  { kind: 'para', text: 'The null corner of the quantified comparison deserves one honest sentence, because the exam keeps it dark on purpose: a null inside the inner set poisons the universal test. If S contains a null, then v greater than all (S) demands v greater than null — which is unknown, never true — so the all-test can no longer return true for any candidate, whatever the known values say. The some-test only weakens: a null comparison can leave an answer unknown where a clean false would have decided it. This is the same lesson the not-in trap taught — negations and universals are where null semantics bite — and the standing remedy is unchanged: when existence is the question, spell it exists and not exists, the null-proof pair.' },

  { kind: 'heading', text: 'The Subquery in FROM: Aggregate over Aggregate' },
  { kind: 'para', text: 'A nest need not live in a predicate at all. A complete select may stand in the from-clause, exactly where a table name would stand: the engine computes the inner select first, and the outer query reads its result **as if it were a stored relation**. That result is the **derived table** — a relation that exists for the duration of one query and vanishes when the query ends. The as-clause gives it a name the outer query’s clauses can use; without a name, the outer clauses would have nothing to call. Nothing new is being stored — the pipe from the first third, run as a nest, is simply being handed to another query as its raw material.' },
  { kind: 'para', text: 'The question the first third parked now returns with its machinery visible: what is the **average of the per-city debts**? The join-then-group pipe produces the three piles — Pune 250, Delhi 260, Nashik 0 — and there the pipe must stop, because the standard refuses to nest one aggregate function inside another at the same select level: avg over sum has no single-pass reading, and the engine will not guess one. The derived table is the honest escape. Make the grouped result a **relation** — city_totals — and relations, unlike aggregates, can be filtered, grouped, joined and aggregated again. The nest in from is how SQL asks a question about the output of another question.' },
  { kind: 'algorithm', title: 'The derived table — the average of the per-city debts', lines: [
    { code: 'select avg(city_total) as city_average', note: 'the outer aggregate runs over the derived relation, not over fee' },
    { code: 'from (select city, sum(amount) as city_total', note: 'the nest opens in the from-clause: the inner select is the join-then-group pipe' },
    { code: 'from member join fee on member.mid = fee.mid', note: 'five pairs form; Esha’s row drops, as it has all through this seat' },
    { code: 'group by city)', note: 'the inner select closes: three piles — Pune 250, Delhi 260, Nashik 0' },
    { code: 'as city_totals;', note: 'the as-clause names the derived table so the outer from-clause can read it' },
  ], note: 'Evaluate the innermost parenthesis first — the pipe — then aggregate over its three rows. The alias city_total names the inner sum so the outer avg has a column to read.' },
  { kind: 'table', caption: 'The derived table city_totals, as the inner select computes it: the three per-city piles, one row each, still conserving the ledger’s 510.', head: ['city', 'city_total'], rows: [
    ['Pune', '250'],
    ['Delhi', '260'],
    ['Nashik', '0'],
  ] },
  { kind: 'equation', latex: '\\frac{510}{3} = 170', note: 'the outer avg over city_totals: the three piles 250, 260 and 0 collapse to one number — the average city debt, pinned at 170' },
  { kind: 'para', text: 'Notice what the derived table did and did not change. It did not change the arithmetic’s honesty — city_totals still sums to $250 + 260 + 0 = 510$, conservation riding through the nest as it rode the pipe. It changed the **denominator**: the ledger’s own average divides 510 by five fines and reads 102; the derived table’s average divides the same 510 by three cities and reads 170. Averaging averages is not averaging rows, and the two pinned numbers — 102 and 170 — are different, correct answers to different questions. That near-miss is the exam’s favorite trap on this material, and the derived table is what makes the second question askable at all.' },
  { kind: 'para', text: 'SQL also sells a reusable spelling of the same walk. The with-clause names a subquery once — **with** city_totals **as** (select city, sum(amount) … group by city) — and lets the main query use the name as often as desired, exactly as the derived table did, without re-typing the pipe. The with-name is local to its one statement: it exists for that query alone and disappears with it. Making such a named query **permanent** — stored once as its defining query, its rows materialized on demand for every future statement — is the view, seat 3.5’s opening subject: the same nesting idea, granted a life beyond the statement. The craft habit carries across unchanged: evaluate the innermost parenthesis first, treat the derived relation as first-class — filter it, group it, join it — and audit with conservation at every level.' },
  { kind: 'callout', tone: 'exam', title: 'The seat’s GATE close — the S9 line, served in full', text: 'The GATE CSE Section 9 database line names SQL query writing and nested subqueries as standing topics, and UGC NET’s Unit 4 asks the same walks with the same traps. This seat has now walked the nest in every clause position it takes: in the where-clause — membership (in, not in), existence (exists, not exists), the scalar comparison, the quantified some/all — and in the from-clause, the derived table. The paper’s favorite traps are all pinned here: where filters rows while having filters groups; a null in the inner list empties a not-in answer; a scalar nest that leaks two rows is refused, not truncated; greater-than-all over a set containing the maximum is honestly empty; averaging averages divides by piles, not rows. The rewrite habit — in as = some, not in as <> all — turns a nest question into a quantifier question in one line.' },
  { kind: 'para', text: 'Stand back, and the whole seat reads as chapter 2’s algebra wearing a suit. The membership nest is ∈; the not-in nest is the difference operator, with Esha pinned as its survivor in both chapters — the same {m5} walking out of the set in a new grammar. The correlated exists is the join’s existence probe: it keeps the left side’s rows without the duplication Cara’s doubled loan would bring into a join, which is why the corridor census and count(distinct mid) agree at 4. The scalar nest is the assignment walk folded — ρ’s temporary relation and σ’s test fused into one statement. Some and all are ∃ and ∀ made syntax; the derived table is the assignment’s temp inlined into the from-clause. Lesson 2.3’s declarative calculus said the same things in set-builder dress. Nothing in this seat is new mathematics — it is the algebra, spoken to an engine, on the same five pinned tuples the whole chapter runs on.' },
  { kind: 'para', text: 'One boundary marks the end of the seat, as it marks the end of the chapter’s query half. Everything here — the groups, the gates, the nests — ran against a schema that already existed: member, loan, fee and screening were declared before any of these queries could run, and the queries were only as honest as that declaration. Who decides the tables, the columns, the keys, the constraints a whole query arsenal stands on? That is design, and it is the named doorstep: chapter 4’s entity-relationship craft, the subject of declaring schemas that deserve the queries this chapter has taught. The doorstep stays shut until the book reaches it — the queries above close their business on the club year 2026 exactly as pinned, and the quiz and exercises below let you close yours.' },

  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'select city, count(*) from member group by city runs on the pinned roster. What does it return, and under which discipline?', options: [
      'One row carrying the single count 5, because count(*) aggregates the whole table.',
      'Five rows, one per member, each carrying that member’s city.',
      'An error — count(*) cannot appear in the same select list as a plain column.',
      'Three rows — Pune 2, Delhi 2, Nashik 1 — the group-then-count discipline: split by city, then count each pile.',
      'Three rows — Pune 2, Nashik 2, Delhi 1 — count-then-group deals the piles in scan order.',
    ], answer: 3, explain: 'The splitter forms one pile per distinct city value — Pune holds Ana and Cara, Delhi holds Bala and Esha, Nashik holds Divya — and count(*) then tallies each pile: 2, 2, 1, conserving the five input rows ($2 + 2 + 1 = 5$). Option 0 is seat 3.3’s ungrouped scalar aggregate, which would need the group by clause removed entirely. Option 1 is the raw roster — no group by means no collapse to one row per pile. Option 2 invents a rejection: the mixed-column rule refuses a column that is neither grouped nor aggregated, and city is grouped here, so the query is legal. Option 4 misdeals the piles — Nashik holds exactly one member, Divya — and count-then-group is precisely the forbidden order, not a reordering of results.' },
    { q: 'The treasurer wants the cities whose member count is at least two — the test count(*) >= 2. Which clause carries the test, and why?', options: [
      'where — because city is a column, and where is the clause that filters.',
      'the select list — compute the count there and let the reader filter it by eye.',
      'group by — the clause that forms the groups also filters them.',
      'from — a join condition can drop the single-member city before anything else runs.',
      'having — the test speaks an aggregate, and aggregates exist only after group by has formed the piles, which is exactly the stage where having runs.',
    ], answer: 4, explain: 'count(*) >= 2 is a fact about a whole pile, and piles do not exist until group by partitions the rows; having is the filter that runs after that stage, and it is the one clause outside the select list allowed to speak an aggregate. Option 0 is the standing trap: at row-filter time no count exists, and an engine refuses a where-clause that names an aggregate. Option 1 changes the job — the select list computes and displays values, it filters nothing. Option 2 assigns group by two roles; it partitions and never predicates. Option 3 is not even wrong in the right direction: member has no join partner here, and no condition on single rows can know how many rows share a city — that knowledge is born only in the grouping stage.' },
    { q: 'select name from member where mid not in (select mid from fee) runs on the pinned world. What comes back?', options: [
      'Ana and Cara — the Pune pair, because Pune’s fines are the heaviest.',
      'Esha — m5, the one member whose mid is absent from the ledger’s mid list; the algebra’s difference written as a nest.',
      'All five members — not in cannot refuse a member who exists.',
      'No rows — a not-in test against a five-row inner list is always empty.',
      'Divya — her fee row’s amount is 0, which reads as owing nothing.',
    ], answer: 1, explain: 'The inner select lists the ledger’s mids — {m1, m2, m3, m4} — and the outer test keeps exactly the members absent from that list: Esha alone, the same survivor chapter 2 pinned for the algebra difference and this seat re-pinned for both not in and not exists. Option 0 answers a city question that the predicate never asked — Pune-ness appears nowhere in the test. Option 2 forgets that not in is a test: four of the five mids are in the list and fail it. Option 3 describes the null-trap behavior, which fires only when the inner list carries a null — the pinned ledger carries none. Option 4 confuses amount 0 with absence: Divya has a fee row, her mid is in the list, and the amount’s value never enters a membership test.' },
    { q: 'select film, amount from fee where amount > (select avg(amount) from fee) runs on the pinned ledger. What does the engine return?', options: [
      'All five rows — every fine contributed to the average, so every row clears it.',
      'One row — Ravan at 260, because only the maximum can exceed an average.',
      'Exactly two rows — (Sahib, 120) and (Ravan, 260): the inner avg freezes to 102, and 120 and 260 are the only amounts above it.',
      'Exactly two rows — (Ravan, 260) and (Ravan, 90), because Ravan is the most-fined film and both its rows clear the bar.',
      'No rows — 102 is the largest amount in the ledger, so nothing is strictly greater.',
    ], answer: 2, explain: 'The inner select collapses the ledger to one value — 510 over 5 is 102 — so the outer predicate reads amount > 102; the amounts 120 and 260 clear it, 40, 90 and 0 fail, leaving Ana’s Sahib row and Bala’s Ravan row: the pinned survivor set {Ravan, Sahib}. Option 0 reverses the test — contributing to an average does not clear it, and half the ledger must sit below by construction. Option 1 undercounts: an average of 102 sits far below the maximum 260, and Ana’s 120 clears it too. Option 3 grabs the wrong rows for the wrong reason — Cara’s Ravan fine is 90, below the threshold. Option 4 swaps the threshold for the maximum: 102 is the average, and 260 is strictly greater than it.' },
    { q: 'The ledger’s amounts are {0, 40, 90, 120, 260}. The test amount > all (select amount from fee) — what does it return, and what does the all actually require?', options: [
      'No rows — all requires beating every value including 260, and 260 > 260 is false, so even the maximum fails its own test.',
      'The Ravan row at 260 — the maximum beats every other value in the list.',
      'The four nonzero amounts — each of them beats the 0 that is also in the list.',
      'All five rows — every amount beats at least one value in the list.',
      'A syntax error — all cannot follow a greater-than operator.',
    ], answer: 0, explain: 'The all reading is universal: greater than all (S) means beating every value of S, and S here contains 260 itself — so the best candidate, 260, fails at $260 > 260$, and the answer is honestly empty. Option 1 forgets the self-comparison: the maximum belongs to the very list it would have to beat. Option 2 states the some answer, not the all answer — beating one value is the existential reading. Option 3 generalizes the some reading wrongly, and it fails even as some: the zero row beats nothing in a set containing 0. Option 4 invents a grammar rule: the quantified comparison is exactly where some and all are written to live — greater-than-all is standard, legal and empty here.' },
  ] },

  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'By hand, run select city, count(*) from member group by city on the pinned roster: name the piles, tally each, and audit the tally with conservation.', solution: [
        'Take the splitter’s input first: all five member rows, since no where-clause filters anything — so the piles must account for 5 rows in the end.',
        'So, deal each row by its city value: Ana (m1, Pune) opens pile Pune and Cara (m3, Pune) joins it; Bala (m2, Delhi) opens pile Delhi and Esha (m5, Delhi) joins it; Divya (m4, Nashik) opens pile Nashik alone.',
        'Now, tally each pile with count(*): Pune 2, Delhi 2, Nashik 1 — one result row per pile, and no row for any city that never appeared.',
        'Check conservation: $2 + 2 + 1 = 5$, exactly the cardinality that entered the splitter — no member lost, none counted twice.',
        'Hence the result: Pune 2, Delhi 2, Nashik 1 — and had the club held no Nashik member at all, no pile and no row would exist; grouping reports only the classes that are present, never a polite zero.',
      ], answer: 'city → count(*): Pune 2, Delhi 2, Nashik 1 — three piles, conserved at 2 + 2 + 1 = 5.' },
      { q: 'Build the per-city debt by hand: join member to fee on member.mid = fee.mid, group by city, sum(amount) — and say precisely why Delhi’s number owes nothing to Esha while Nashik’s 0 still appears.', solution: [
        'Take the join first: fee’s mid list reads m1, m2, m3, m3, m4, so five pairs form — Ana with 120, Bala with 260, Cara with 40 and with 90, Divya with 0 — and Esha (m5) builds no pair and drops.',
        'So, the splitter deals the five pairs by city: Pune receives Ana’s 120, Cara’s 40 and Cara’s 90; Delhi receives Bala’s 260; Nashik receives Divya’s 0.',
        'Now, sum each pile: $120 + 40 + 90 = 250$ for Pune; 260 for Delhi, Bala alone; 0 for Nashik — a real pile whose single row carries amount 0.',
        'Check the two absences separately: Nashik’s 0 is a group that sums to zero, because Divya’s row exists and joined; Esha is absent outright — no pair, no pile, no row — and a written order by city would list Delhi 260, Nashik 0, Pune 250.',
        'Check conservation too: $250 + 260 + 0 = 510$, the ledger’s whole pinned sum — the join lost Esha’s nothing and nothing else.',
        'Hence the per-city debt: Pune 250, Delhi 260, Nashik 0 — with Esha missing from the table entirely, a fact the not-exists spelling of the next set can name.',
      ], answer: 'city → sum(amount): Pune 250, Delhi 260, Nashik 0 — Esha absent for want of a pair; Nashik present with an honest zero.' },
    ] },
    { level: 'L2', questions: [
      { q: 'Which cities have more than one member? Run the grouped query with the having gate — group by city having count(*) >= 2 — and narrate each pile’s verdict at the gate.', solution: [
        'Take the grouping stage first: the head-count piles form exactly as always — Pune 2 (Ana, Cara), Delhi 2 (Bala, Esha), Nashik 1 (Divya) — with no where-clause, since no row-level test was needed.',
        'So, the gate applies having count(*) >= 2 to each pile in turn: the test speaks an aggregate, so it runs after grouping — the stage where piles exist and counts are computed facts.',
        'Now, read the verdicts: Pune’s 2 passes, Delhi’s 2 passes, Nashik’s 1 is refused — refused meaning filtered, not errored; the query ran to completion over all three piles.',
        'Check the survivors’ conservation: the kept piles cover $2 + 2 = 4$ of the original 5 rows — exactly one row dropped, with the refused singleton, as the gate diagram shows.',
        'Hence the answer: {Delhi, Pune} — the two cities whose piles carry two or more members, Nashik’s group of 1 dying at the gate it could never open.',
      ], answer: 'The cities with more than one member: Delhi and Pune — Nashik’s group of 1 refused at the having gate.', figures: [
        { caption: 'The having gate: the three city piles face the test count(*) ≥ 2 — Pune and Delhi pass (kept, emerald), Nashik’s pile of 1 is refused (dashed, warning): filtering after the groups form, not an error.', svg: db34HavingGateSvg() },
      ] },
      { q: 'The borrowers census: walk the correlated probe exists (select * from loan l where l.mid = m.mid) over the five members; then give the not-exists answer and the scalar count that must agree with both.', solution: [
        'Take the probe’s contract first: for each member row m, the inner select asks whether at least one loan row l has l.mid = m.mid — existence only; the star is never read.',
        'So, probe the roster: Ana’s m1 lights loan row (m1, Sahib, 03-02); Bala’s m2 lights (m2, Ravan, 03-05); Cara’s m3 lights two rows — (m3, Vastra, 03-02) and (m3, Ravan, 03-12) — and one lit corridor is enough, so she counts once; Divya’s m4 lights (m4, Sahib, 03-12).',
        'Now, probe Esha: her m5 matches no loan row — the corridor stays dark, and exists drops her.',
        'Check the census from the ledger side: count(distinct mid) over loan is 4 — Cara’s doubled mid collapses — agreeing with the corridor exactly; and the flipped walk, not exists, returns exactly Esha, the dark corridor’s owner.',
        'Hence the borrowers: {Ana, Bala, Cara, Divya} — four names — and the non-borrower: {Esha}; the two answers partition the roster, $4 + 1 = 5$.', 
      ], answer: 'exists → Ana, Bala, Cara, Divya (4 borrowers); not exists → Esha; count(distinct mid) over loan = 4 agrees with both.', figures: [
        { caption: 'The exists corridor: each member row probes loan for a matching mid — four corridors light (emerald), Cara’s doubled loan lighting one corridor; Esha’s dashed probe finds no row and stays dark (amber) — not exists is the same walk with every verdict flipped.', svg: db34ExistsCorridorSvg() },
      ] },
    ] },
    { level: 'L3', questions: [
      { q: 'Price the above-average fines by hand: compute the inner avg, freeze the outer predicate, walk the ledger, and reconcile the survivors with seat 3.3’s census (sum 510, count 5, max 260).', solution: [
        'Take the inner query alone, the way the engine does: select avg(amount) from fee — the amounts are 120, 260, 40, 90, 0, with the pinned sum 510 and the pinned count 5.',
        'So, the threshold freezes at $510/5 = 102$, and the outer query now reads where amount > 102 — a plain row test against a computed constant.',
        'Now, walk the five rows under the frozen predicate: Ana’s Sahib 120 clears it; Bala’s Ravan 260 clears it; Cara’s Vastra 40 fails; Cara’s Ravan 90 fails; Divya’s Sahib 0 fails.',
        'Check the reconciliation: two survivors — (Sahib, 120) and (Ravan, 260) — and the pinned maximum of 260 lives in exactly one of them, so the nest located where the extreme sits; the surviving films are {Ravan, Sahib}.',
        'Hence the answer: the rows (Sahib, 120) and (Ravan, 260), both above the frozen 102 line — the algebra’s assignment-then-select walk folded into one statement.',
      ], answer: 'The survivors: (Sahib, 120) and (Ravan, 260) — the film set {Ravan, Sahib}, both amounts above the frozen threshold 102.' },
      { q: 'The average of the per-city debts: build the derived table (select city, sum(amount) … group by city) in the from-clause, average it — and explain why the answer is not the ledger’s 102.', solution: [
        'Take the inner select first: the join-then-group pipe of the first third — member join fee on member.mid = fee.mid, grouped by city — yields the three piles Pune 250, Delhi 260, Nashik 0.',
        'So, the derived table city_totals holds exactly those three rows, a relation for the duration of one query, named by its as-clause; its rows still conserve the ledger: $250 + 260 + 0 = 510$.', 
        'Now, the outer select aggregates over the derived relation: avg(city_total) reads the three piles and computes $(250 + 260 + 0)/3 = 510/3 = 170$ — an aggregate over an aggregate, which no single select level can write.',
        'Check the near-miss that gives the question its bite: the ledger’s own average is $510/5 = 102$ — the same 510 over a different count. Averaging averages is not averaging rows: 102 divides by five fines, 170 by three cities.',
        'Hence the answer: 170 — the average per-city debt — the derived table’s whole point, and the reason SQL allows a nest in the from-clause at all.',
      ], answer: 'The average per-city debt is 170 (= 510/3) — not the ledger’s 102 (= 510/5): averaging the three piles divides by three cities, not five fines.' },
    ] },
  ] },
]

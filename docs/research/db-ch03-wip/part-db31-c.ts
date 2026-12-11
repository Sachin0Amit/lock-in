import type { Block } from '../../../src/data/library/types'

// ---------------------------------------------------------------------------
// seat 31 part part-db31-c.ts
// ---------------------------------------------------------------------------

// part-db31-c.ts — CS RUN 55, seat 3.1 'The Basic Structure Walked', last third:
// the null honesty (the hypothetical sixth member, the three-valued logic, the
// is-null rescue, the chapter close into seat 3.2's DDL doorstep), then the
// quiz (pinned key V-DB31: [3, 2, 0, 4, 1]) and the exercises. Builders: the
// body figure db31NullLadderSvg plus the two SOLUTION builders —
// db31BagPanelSvg (bag vs distinct) and db31NullVerdictSvg (the four city
// tests' verdicts) — used in the exercises' figures fields below.

function db31NullLadderSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const W = 760
  const gate = (y: number): string =>
    `<rect x="250" y="${y}" width="200" height="56" rx="8" fill="#e2e8f0" fill-opacity="0.55" stroke="#94a3b8" stroke-width="1.2"/>`
  const chip = (y: number, label: string, fill: string): string =>
    `<rect x="360" y="${y}" width="76" height="22" rx="11" fill="${fill}"/>` +
    `<text x="398" y="${y + 16}" text-anchor="middle" font-family="${font}" font-size="11.5" font-weight="600" fill="#ffffff">${label}</text>`
  const lane = (y: number, stroke: string, fillOp: string): string =>
    `<rect x="510" y="${y}" width="230" height="56" rx="8" fill="${stroke}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="1.4"/>`
  return (
    `<svg viewBox="0 0 ${W} 352" role="img" aria-label="The three-valued ladder, walked on a hypothetical sixth member whose city is null. The row card meets three gates: city equals Pune reads unknown; city not-equal Pune reads unknown; city is null reads true. The unknown lane catches the first two verdicts and the row drops from both; the false lane is shown for the ladder's completeness; the true lane catches the is-null verdict and keeps the row. True keeps, false refuses, unknown refuses too.">` +
    `<rect x="16" y="70" width="190" height="84" rx="8" fill="#e2e8f0" fill-opacity="0.55" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<text x="111" y="92" text-anchor="middle" font-family="${font}" font-size="13" font-weight="600" fill="#1e293b">Farid · m6</text>` +
    `<text x="111" y="114" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#dc2626">city = null</text>` +
    `<text x="111" y="136" text-anchor="middle" font-family="${font}" font-size="11" fill="#64748b">not zero · not empty text — unknown</text>` +
    `<line x1="206" y1="112" x2="246" y2="98" stroke="#94a3b8" stroke-width="1.1" marker-end="url(#db31nl-arr)"/>` +
    `<line x1="206" y1="112" x2="246" y2="178" stroke="#94a3b8" stroke-width="1.1" marker-end="url(#db31nl-arr)"/>` +
    `<line x1="206" y1="112" x2="246" y2="258" stroke="#94a3b8" stroke-width="1.1" marker-end="url(#db31nl-arr)"/>` +
    gate(70) +
    `<text x="260" y="102" font-family="${font}" font-size="12.5" font-weight="600" fill="#1e293b">city = 'Pune'</text>` +
    chip(87, 'unknown', '#d97706') +
    gate(150) +
    `<text x="260" y="182" font-family="${font}" font-size="12.5" font-weight="600" fill="#1e293b">city &lt;&gt; 'Pune'</text>` +
    chip(167, 'unknown', '#d97706') +
    gate(230) +
    `<text x="260" y="262" font-family="${font}" font-size="12.5" font-weight="600" fill="#1e293b">city is null</text>` +
    chip(247, 'true', '#059669') +
    `<line x1="450" y1="98" x2="506" y2="86" stroke="#d97706" stroke-width="1.4" marker-end="url(#db31nl-arr2)"/>` +
    `<line x1="450" y1="178" x2="506" y2="114" stroke="#d97706" stroke-width="1.4" marker-end="url(#db31nl-arr2)"/>` +
    `<line x1="450" y1="258" x2="506" y2="258" stroke="#059669" stroke-width="1.4" marker-end="url(#db31nl-arr3)"/>` +
    lane(70, '#d97706', '0.08') +
    `<text x="614" y="102" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#d97706">unknown — the row drops</text>` +
    `<line x1="720" y1="92" x2="732" y2="104" stroke="#dc2626" stroke-width="1.8"/>` +
    `<line x1="720" y1="104" x2="732" y2="92" stroke="#dc2626" stroke-width="1.8"/>` +
    lane(150, '#94a3b8', '0.45') +
    `<text x="614" y="182" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#64748b">false — the row drops too</text>` +
    `<line x1="720" y1="172" x2="732" y2="184" stroke="#dc2626" stroke-width="1.8"/>` +
    `<line x1="720" y1="184" x2="732" y2="172" stroke="#dc2626" stroke-width="1.8"/>` +
    lane(230, '#059669', '0.08') +
    `<text x="614" y="262" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#059669">true — the row is kept</text>` +
    `<path d="M 718 258 L 724 264 L 734 250" fill="none" stroke="#059669" stroke-width="1.8"/>` +
    `<rect x="16" y="302" width="728" height="40" rx="6" fill="#e2e8f0" fill-opacity="0.55" stroke="#94a3b8" stroke-width="1.0"/>` +
    `<text x="380" y="318" text-anchor="middle" font-family="${font}" font-size="12" fill="#1e293b">the verdicts: city = ‘Pune’ → unknown · city &lt;&gt; ‘Pune’ → unknown · city is null → true</text>` +
    `<text x="380" y="336" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">the where clause keeps only true — the null row drops from both value walks and returns only to the hole-test</text>` +
    `<defs>` +
    `<marker id="db31nl-arr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#94a3b8"/></marker>` +
    `<marker id="db31nl-arr2" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#d97706"/></marker>` +
    `<marker id="db31nl-arr3" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#059669"/></marker>` +
    `</defs>` +
    `</svg>`
  )
}

function db31BagPanelSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const W = 760
  const bag: [string, string][] = [
    ['Pune', '— Ana'],
    ['Delhi', '— Bala'],
    ['Pune', '— Cara'],
    ['Nashik', '— Divya'],
    ['Delhi', '— Esha'],
  ]
  const set: [string, string][] = [
    ['Delhi', '— Bala · Esha'],
    ['Nashik', '— Divya'],
    ['Pune', '— Ana · Cara'],
  ]
  const bagChips = bag
    .map((c, i) => {
      const y = 112 + i * 26
      return (
        `<rect x="40" y="${y}" width="80" height="24" rx="4" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="1.1"/>` +
        `<text x="80" y="${y + 16}" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#1e293b">${c[0]}</text>` +
        `<text x="126" y="${y + 16}" font-family="${font}" font-size="11.5" fill="#64748b">${c[1]}</text>`
      )
    })
    .join('')
  const setChips = set
    .map((c, i) => {
      const y = 116 + i * 32
      return (
        `<rect x="420" y="${y}" width="80" height="24" rx="4" fill="#059669" fill-opacity="0.12" stroke="#059669" stroke-width="1.2"/>` +
        `<text x="460" y="${y + 16}" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#1e293b">${c[0]}</text>` +
        `<text x="508" y="${y + 16}" font-family="${font}" font-size="11.5" fill="#64748b">${c[1]}</text>`
      )
    })
    .join('')
  return (
    `<svg viewBox="0 0 ${W} 300" role="img" aria-label="The bag-versus-distinct panel: on the left, select city from member as the bag — five chips in scan order, Pune, Delhi, Pune, Nashik, Delhi, each tagged with its owner. The distinct gate sits between the panels. On the right, select distinct city as the set — three chips, Delhi, Nashik, Pune, with their owners listed beside them. Five rows collapse to three; the multiplicities die at the gate.">` +
    `<rect x="16" y="64" width="234" height="196" rx="8" fill="#e2e8f0" fill-opacity="0.45" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<text x="133" y="84" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#1e293b">the bag — 5 rows</text>` +
    `<text x="133" y="100" text-anchor="middle" font-family="${font}" font-size="11.5" fill="#64748b">select city from member</text>` +
    bagChips +
    `<rect x="286" y="64" width="64" height="196" rx="8" fill="#7c3aed" fill-opacity="0.12" stroke="#7c3aed" stroke-width="1.4"/>` +
    `<text x="318" y="166" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#7c3aed">distinct</text>` +
    `<line x1="252" y1="162" x2="280" y2="162" stroke="#334155" stroke-width="1.4" marker-end="url(#db31bp-arr)"/>` +
    `<line x1="352" y1="162" x2="390" y2="162" stroke="#334155" stroke-width="1.4" marker-end="url(#db31bp-arr)"/>` +
    `<rect x="396" y="64" width="316" height="196" rx="8" fill="#e2e8f0" fill-opacity="0.45" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<text x="554" y="84" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#059669">the set — 3 rows</text>` +
    `<text x="554" y="100" text-anchor="middle" font-family="${font}" font-size="11.5" fill="#64748b">select distinct city from member</text>` +
    setChips +
    `<text x="16" y="286" font-family="${font}" font-size="12" fill="#334155">the bag keeps every row the scan produced · the set keeps each value once — distinct is the word that buys chapter 2’s π</text>` +
    `<defs><marker id="db31bp-arr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#334155"/></marker></defs>` +
    `</svg>`
  )
}

function db31NullVerdictSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const W = 760
  const row = (top: number, test: string, verdict: string, verdictFill: string, action: string, actionColor: string): string =>
    `<text x="40" y="${top + 26}" font-family="${font}" font-size="12.5" font-weight="600" fill="#1e293b">${test}</text>` +
    `<rect x="396" y="${top + 9}" width="68" height="24" rx="12" fill="${verdictFill}"/>` +
    `<text x="430" y="${top + 25}" text-anchor="middle" font-family="${font}" font-size="11.5" font-weight="600" fill="#ffffff">${verdict}</text>` +
    `<text x="630" y="${top + 26}" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="${actionColor}">${action}</text>`
  return (
    `<svg viewBox="0 0 ${W} 320" role="img" aria-label="The verdict panel for Farid's null-city row: four city tests with their verdicts and the where clause's action. City equals Pune reads unknown and the row drops; city not-equal Pune reads unknown and the row drops; city is null reads true and the row is kept; city is not null reads false and the row drops. Only the hole-test keeps the row.">` +
    `<rect x="180" y="16" width="400" height="32" rx="6" fill="#e2e8f0" fill-opacity="0.55" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<text x="380" y="36" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#dc2626">Farid (m6) — city = null</text>` +
    `<text x="170" y="72" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#334155">the test</text>` +
    `<text x="430" y="72" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#334155">the verdict</text>` +
    `<text x="630" y="72" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#334155">the where clause</text>` +
    `<rect x="24" y="88" width="712" height="176" rx="6" fill="none" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<line x1="24" y1="132" x2="736" y2="132" stroke="#94a3b8" stroke-width="0.8" stroke-opacity="0.7"/>` +
    `<line x1="24" y1="176" x2="736" y2="176" stroke="#94a3b8" stroke-width="0.8" stroke-opacity="0.7"/>` +
    `<line x1="24" y1="220" x2="736" y2="220" stroke="#94a3b8" stroke-width="0.8" stroke-opacity="0.7"/>` +
    `<line x1="340" y1="88" x2="340" y2="264" stroke="#94a3b8" stroke-width="0.8" stroke-opacity="0.7"/>` +
    `<line x1="530" y1="88" x2="530" y2="264" stroke="#94a3b8" stroke-width="0.8" stroke-opacity="0.7"/>` +
    row(88, "city = ‘Pune’", 'unknown', '#d97706', 'row drops', '#dc2626') +
    row(132, 'city &lt;&gt; ‘Pune’', 'unknown', '#d97706', 'row drops', '#dc2626') +
    row(176, 'city is null', 'true', '#059669', 'row kept', '#059669') +
    row(220, 'city is not null', 'false', '#64748b', 'row drops', '#dc2626') +
    `<text x="380" y="298" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">unknown refuses like false — the where clause keeps only true · is null is the test that reads true for the hole itself</text>` +
    `</svg>`
  )
}

export const blocks31c: Block[] = [
  { kind: 'heading', text: 'The Null Honesty: When a Cell Holds Nothing' },
  { kind: 'para', text: 'Real ledgers have holes. A new member joins and the clerk never learns their city; a film goes out and the return date is simply not known yet; a fine is recorded and the payment stays open. SQL’s answer to the hole is **null** — a marker that the value is absent, not known, not applicable yet. The definition is worth every word of its emphasis: null is not zero (a zero fine is a fine that was measured), not the empty string (an empty city cell would claim the member lives in a place named ‘nothing’), and not a blank left by a careless clerk (the engine reads that blank as information: the value does not exist here). Null is the database’s written confession that this cell’s true value is unknown — and the club’s world, queried since chapter 2 with every cell full, is about to grow its first hole, as a supposition the engine itself models.' },
  { kind: 'para', text: 'Walk the supposition with the engine’s honesty. Say the club admits a sixth member — (m6, Farid, null) — and then asks the two natural questions: which members live in Pune, and which do not? The first walk, where city = ‘Pune’, cannot read Farid’s cell as a match — there is no value to compare — and SQL refuses to guess: the comparison null = ‘Pune’ does not read false, it reads **unknown**, a third truth value standing between the two. The second walk, where city is not ‘Pune’ (the not-equal test), hits the same wall: it is still a comparison with an unknown on one side, and it reads unknown too. And here is the rule that gives the whole section its teeth: the where clause keeps only rows whose predicate reads TRUE — unknown is refused exactly as false is. Farid’s row drops from both walks. He is not in the Pune list and not in the not-Pune list; the two answers together no longer cover the roster.' },
  { kind: 'figure', caption: 'The three-valued ladder, walked on the hypothetical sixth member. Farid’s null-city row meets the two value tests and the rescue test: city = ‘Pune’ reads unknown and the row drops; city not-equal ‘Pune’ reads unknown and the row drops again; city is null — the test about the hole itself — reads true and keeps him. True keeps, false refuses, and unknown refuses too: the where clause is a two-lane gate in a three-valued world.', svg: db31NullLadderSvg() },
  { kind: 'para', text: 'The third truth value needs connectives of its own, and the standard’s tables are worth reading once, carefully. The new rows are the ones unknown touches: a conjunction with an unknown operand is unknown unless the other operand is already false; a disjunction with an unknown operand is true unless the other operand is already false. Read two examples off the table and the pattern is clear — true and unknown is unknown, because the conjunction cannot be sure; true or unknown is true, because the disjunction already has what it needs and the unknown side cannot spoil it. The negation completes the census: not true is false, not false is true, and not unknown is unknown — the refusal to guess is closed under the connectives, not just the comparisons.' },
  { kind: 'table', caption: 'The three-valued connectives, the standard’s tables. The false row behaves as two-valued logic always did; the unknown rows are the newcomers. The negation, listed in the caption’s prose: not true is false, not false is true, not unknown is unknown.', head: ['p', 'q', 'p and q', 'p or q'], rows: [
    ['true', 'true', 'true', 'true'],
    ['true', 'unknown', 'unknown', 'true'],
    ['true', 'false', 'false', 'true'],
    ['unknown', 'unknown', 'unknown', 'unknown'],
    ['unknown', 'false', 'false', 'unknown'],
    ['false', 'false', 'false', 'false'],
  ] },
  { kind: 'derivation', title: 'The two-gate verdict, priced', statement: 'A row with city = null meets where city = ‘Pune’ and where city is not ‘Pune’. Both gates must be walked to see why the row survives neither — and why a third test is needed.', steps: [
    { label: 'Gate one', formula: '\\text{null} = \\text{Pune} \\;\\Rightarrow\\; \\text{unknown}', explanation: 'the comparison needs two values and has one; SQL refuses to invent the missing side, so the test reads unknown — not false, a third verdict.' },
    { label: 'Gate two', formula: '\\text{null} \\neq \\text{Pune} \\;\\Rightarrow\\; \\text{unknown}', explanation: 'not-equal is the same comparison wearing the other sign; an unknown on either side leaves the whole test unknown.' },
    { label: 'The gate’s rule', formula: '\\text{where keeps } t \\iff \\theta(t) = \\text{true}', explanation: 'the where clause admits only true; unknown and false both drop the row, which is why the same row can be lost by two opposite tests.' },
    { label: 'The rescue', formula: '\\text{city is null} \\;\\Rightarrow\\; \\text{true}', explanation: 'is null does not compare a value — it asks whether the hole exists; for Farid’s row the hole is real, so the test reads true and the gate admits him.' },
  ], result: 'The null row drops from = ‘Pune’ and from the not-equal walk alike — both read unknown — and only is null reads true: the drop from both sides is the pinned verdict, and the rescue is a different kind of test.' },
  { kind: 'para', text: 'The rescue test deserves its own paragraph because it is the ONLY honest way to ask about holes. is null — and its negation is not null — does not compare values; it asks directly whether the cell is filled or empty, so it always has a definite answer: true or false, never unknown. where city is null returns exactly the rows whose city holds the marker; where city is not null returns exactly the rows with real values. The grammar is a trap for hands trained on equality: write city = null and the query is not an error — it is a comparison against null, which reads unknown for every row, including the null ones, and returns NOTHING, always. The equation test cannot see the hole; is null can.' },
  { kind: 'algorithm', title: 'The rescue walks — and the standing trap', lines: [
    { code: 'select name from member where city is null;', note: 'the hole-seekers: exactly the rows whose city holds the marker — on the supposition, Farid alone' },
    { code: 'select name from member where city is not null;', note: 'the filled cells: the original five — the negation flips the verdict honestly' },
    { code: 'select name from member where city = null;', note: 'the trap: a comparison against null reads unknown for every row — this query returns nothing, always' },
  ], note: 'The first two are the honest pair; the third is the error every SQL course must name. The engine runs it without complaint — silence, not an error message, is how three-valued logic punishes the wrong question.' },
  { kind: 'callout', tone: 'warn', title: 'The three traps null sets for the unwary', text: 'First trap: = null never finds anything — the comparison form reads unknown universally, and the is null form is the only finder. Second trap: null in arithmetic propagates — a computed expression over an unknown reads unknown, so a value computed from an unrecorded base is itself unrecorded, not zero. Third trap: null in aggregates is skipped — the counting and averaging functions of seat 3.3 quietly ignore null cells, so a column with holes counts fewer than the table has rows. None of the three is a bug; all three are the three-valued logic being consistent — and all three are standing examination questions.' },
  { kind: 'para', text: 'Chapter 2’s calculus was where the model met logic, and it was strictly two-valued: a tuple either satisfied the predicate or did not, the set-builder collected exactly the satisfying ones, and the law of excluded middle — every statement is true or false — held by construction. SQL’s where clause lives in a three-valued logic that logicians had studied long before databases needed it — Kleene’s strong tables among them, built for partially defined functions — and the price is visible in this section’s arithmetic: a row can satisfy neither θ nor its negation. The model’s completeness instinct, that the two answers should cover the roster, is not a law in SQL; it is a property of two-valued data, and null breaks it on purpose, because the honest alternative is guessing. That is the standard’s real position: refuse to invent facts, and let the reader ask for the holes by name.' },
  { kind: 'para', text: 'The seat closes its census. Written and priced today: the query sentence itself — from naming the range, where keeping the rows, select keeping the columns; the bag honesty and the distinct keyword that buys the set back; the join with its comma, its as-renames and its SQL-92 spellings; the predicate extensions — like with its two wildcards, order by with its keys and directions; the set operations union, intersect and except with their all-forms; and the null honesty — three-valued logic and the is-null rescue. One admission makes the chapter’s next step inevitable: every query above ran against tables nobody has declared in SQL yet. The tables exist as the club’s pinned world — chapter 2’s mathematics and this chapter’s shared ground — but the create-table sentences, the type census, and the insert-update-delete lifecycle that moves real rows are seat 3.2’s work: the declaration the queries have been borrowing all along.' },
  { kind: 'terms', items: [
    { term: 'null', def: 'the marker for an absent, unknown value — not zero, not the empty string; the engine’s written confession that the cell’s true value does not exist in the store.' },
    { term: 'unknown', def: 'the third truth value — a comparison involving null reads unknown, and the where clause refuses it exactly as it refuses false.' },
    { term: 'three-valued logic', def: 'the logic of true, false and unknown that SQL’s predicates live in; its connective tables descend from Kleene’s strong tables for partially defined functions.' },
    { term: 'is null / is not null', def: 'the direct test of nullity — it asks whether the hole exists rather than comparing a value, so it always reads true or false, never unknown.' },
  ] },
  { kind: 'callout', tone: 'exam', title: 'The examination habit this seat leaves you with', text: 'When a question’s table or predicate shows a null, answer in three values before answering in rows: which tests read unknown, therefore which rows drop, therefore what the is-null form returns. Both lines this book serves set exactly that chain as a question, and the chain is four moves long — spot the null, price the comparison, apply the true-only rule, rescue with is null when the question asks.' },
  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'select city from member runs on the pinned roster. What exactly comes back, and under which discipline?', options: [
      'Three rows — Pune, Delhi, Nashik — because projecting a column is the algebra’s π, and π is a set operation.',
      'Five rows — but the engine deletes the duplicate values before handing the result to you.',
      'Four rows — one row per city value, plus a header row carrying the count.',
      'Five rows — SQL’s result is a bag: Pune twice, Delhi twice, Nashik once, duplicates kept until a written distinct collapses them.',
      'Zero rows — city is not member’s key, and only key columns may be projected.',
    ], answer: 0, explain: 'The bag law is the whole answer: the projection reads one city value per tuple in scan order — Pune, Delhi, Pune, Nashik, Delhi — and SQL keeps every read, multiplicities included, until distinct is written. Option 0 answers select distinct city, the 3-row set result the dedup buys — a different query. Option 1 invents a silent cleanup: nothing is deleted unless distinct says so, and the five-row bag IS the honest answer. Option 2 invents arithmetic — no count header exists in a select list that names no aggregate. Option 4 invents a key-only projection rule: any column may be projected, and the key law governs the uniqueness of rows, never the select list.' },
    { q: 'select name, film from member, loan where member.mid = loan.mid runs on the pinned world. Why does it return exactly 5 rows, and what happens to Esha?', options: [
      '25 rows — the comma builds the product, and the where clause cannot reduce a product.',
      '6 rows — Esha is kept, her film side filled with a blank.',
      '5 rows — the predicate keeps only the mid-matched pairings; Esha owns no loan row, so no pairing matches her and she drops; Cara matches twice and appears in two rows.',
      '4 rows — one row per borrowing member, since a member holds at most one film.',
      '5 rows — because natural join keeps every member row whether or not it matches.',
    ], answer: 0, explain: 'The θ-join reading: the comma builds 25 pairings, and the equality test keeps the 5 whose mids agree — Ana-Sahib, Bala-Ravan, Cara-Vastra, Cara-Ravan, Divya-Sahib. Option 0 forgets that the where clause runs after the product and filters it — that is the whole design of the comma spelling. Option 1 describes an outer join, the form that pads unmatched rows with nulls; the comma form has no such mercy, and Esha drops. Option 3 counts borrowing members (4) instead of matched rows (5) — and the roster itself contradicts the at-most-one-film claim, since Cara holds two. Option 4 reaches the right count by the wrong law: natural join also drops unmatched rows, so Esha would drop there too; the 5 comes from the matches, not from any keep-everyone rule.' },
    { q: 'The pattern walk: select name from member where name like ‘A%’. What comes back, and why exactly that?', options: [
      'Exactly Ana — the pattern demands a name whose first character is A, with anything (or nothing) after, and Ana is the only such name.',
      'Ana and Cara — every name containing the letter a anywhere passes a % pattern.',
      'All five names — % matches anything at all, so the pattern cannot refuse anyone.',
      'No rows — like matches only whole values, and no member is literally named A.',
      'Exactly Esha — the pattern reads from the end of the string, and sha is its tail.',
    ], answer: 1, explain: 'like tests the whole string against the pattern: % matches any suffix of any length, so ‘A%’ requires the first character to be A — and among Ana, Bala, Cara, Divya, Esha, only Ana begins with A. Option 1 confuses like with contains: % is anchored by what precedes it, and a contains-test would need ‘%a%’, a different pattern. Option 2 forgets the literal A before the % — every surviving value must begin with it, so four names fail at the first character. Option 3 mistakes the pattern for a bare equality: % makes it a shape test, not a constant test. Option 4 scrambles the reading direction: patterns read left to right, first character first, and ‘A%’ never looks at the tail.' },
    { q: '(select city from member where city = ‘Pune’) union (select city from member where city = ‘Delhi’) — how many rows result, and what are they?', options: [
      'Four rows — Pune, Pune, Delhi, Delhi: union stacks the two results the way union all would.',
      'Five rows — one per member, since both selections draw on the same roster.',
      'Three rows — Pune, Delhi and Nashik, because union also rescans the cities the where clauses refused.',
      'One row — the two arms query the same table, so union merges them into a single value.',
      'Two rows — Delhi and Pune: union is a set operation, and it removes duplicates even though each arm carries its city twice.',
    ], answer: 2, explain: 'Each arm returns a 2-row bag — Pune, Pune and Delhi, Delhi — and union merges them under the set discipline: duplicates fall away, leaving Delhi and Pune, 2 rows. Option 0 is the honest answer to the union all spelling, which keeps the bag; the bare union never does. Option 1 ignores the where clauses, which each arm applies before the merge — five members enter two tests, four rows exit the arms. Option 2 invents a rescan: set operations see only their inputs, and neither arm’s input contains Nashik, so Nashik cannot appear. Option 3 confuses union with a merge into one value — the arms hold distinct values, and both survive the dedup side by side.' },
    { q: 'A sixth member, Farid, sits in member with city = null — the clerk never recorded it. Which rows survive where city is not ‘Pune’ (the not-equal walk), and which test would keep Farid’s row?', options: [
      'All six rows — not-equal keeps everything that is not literally Pune, and null is not Pune.',
      'Three — Bala, Divya and Esha; Farid’s comparison reads unknown, and the where clause keeps only rows whose predicate is true.',
      'Four — Bala, Divya, Esha and Farid, because not-equal is the complement of equal, and Farid is not equal to Pune.',
      'Two — Bala and Esha; Divya’s Nashik also fails, since Nashik is not Pune either.',
      'No rows at all — one null cell poisons the whole result, so the where clause refuses everything.',
    ], answer: 3, explain: 'The three-valued walk: Bala’s Delhi, Divya’s Nashik and Esha’s Delhi all read true against the not-equal test and survive; Farid’s null against ‘Pune’ reads unknown — not true — and the where clause drops it exactly as it would drop a false. Option 0 treats null as the value ‘not Pune’; null is not a value at all, it is the absence of one, and the comparison has no value to work with. Option 2 applies two-valued complement logic — the complement of unknown is still unknown, which is the whole lesson. Option 3 miscomputes the old roster: Nashik is not Pune, so Divya’s test reads true and she survives alongside Bala and Esha. Option 4 overstates the poison: unknown refuses only the row whose own comparison went unknown, and the other three rows are untouched.' },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'The projection census. Run by hand: (a) select name from member; (b) select city from member; (c) select distinct city from member. Give each result and its row count, and name the law that separates (b) from (c).', solution: [
        'Take the roster first: five tuples — Ana of Pune, Bala of Delhi, Cara of Pune, Divya of Nashik, Esha of Delhi.',
        'So, (a) projects name: every tuple contributes its name and no two reads collide — Ana, Bala, Cara, Divya, Esha — 5 rows.',
        'Now, (b) projects city: the scan reads Pune, Delhi, Pune, Nashik, Delhi and the bag keeps all five reads — 5 rows, with Pune twice (Ana, Cara) and Delhi twice (Bala, Esha), Nashik once.',
        'Check (c): the distinct keyword collapses the bag to its set — Delhi, Nashik, Pune — 3 rows, the collapse the panel draws; the two lost rows were pure multiplicity.',
        'Hence the law: SQL’s default result is a bag (duplicates kept, multiplicities honest), and distinct is the word that buys chapter 2’s set — the difference between (b) and (c) is a choice, visible in the query text.',
      ], answer: '(a) 5 rows; (b) 5 rows — the bag Pune 2, Delhi 2, Nashik 1; (c) 3 rows — Delhi, Nashik, Pune; the law is the bag-versus-set discipline, priced by the word distinct.', figures: [
        { caption: 'The bag-versus-distinct panel: the five city chips the scan produced (left, each tagged with its owner) pass the distinct gate and collapse to the three-value set (right, owners listed beside each value) — 5 rows in, 3 rows out, the multiplicities dying at the gate.', svg: db31BagPanelSvg() },
      ] },
      { q: 'The Pune walk, arranged. Write and run: (a) the query listing the members whose city is Pune; (b) the same walk arranged alphabetically by name with order by. Give both results and say which clause did the keeping and which the arranging.', solution: [
        'Take the predicate first: city = ‘Pune’ — an equality test the engine reads once per row of the range.',
        'So, walk the roster under the test: Ana’s Pune passes; Bala’s Delhi fails; Cara’s Pune passes; Divya’s Nashik fails; Esha’s Delhi fails.',
        'Now, the survivors: Ana and Cara — 2 of 5 — with the where clause having done the keeping and the select clause having chosen the columns.',
        'Check the arranging: order by name sorts the survivors for display — Ana, then Cara; without it the engine’s row order would not be guaranteed at all.',
        'Hence (a) returns {Ana, Cara} in the scan’s order and (b) returns the same two names alphabetically — filter first, sort last, and the sort never changes which rows exist.',
      ], answer: '(a) Ana and Cara; (b) Ana, then Cara — where kept the rows, order by arranged them for display.' },
    ] },
    { level: 'L2', questions: [
      { q: 'The join audit. For select name, film from member, loan where member.mid = loan.mid: count the pairings the comma builds, count the pairings the predicate keeps, name the five matched pairs, and say which member drops and which doubles — with the reason for each.', solution: [
        'Take the comma first: from member, loan builds the Cartesian product — $5 \\times 5 = 25$ pairings before any test runs.',
        'So, the predicate member.mid = loan.mid reads each pairing and keeps exactly the mid-matched ones.',
        'Now, walk the mids: loan’s mid column reads m1, m2, m3, m3, m4 — so the matches are Ana-Sahib (m1), Bala-Ravan (m2), Cara-Vastra (m3), Cara-Ravan (m3), Divya-Sahib (m4): 5 rows.',
        'Check the two edges: Esha (m5) owns no loan row — no pairing of hers matches, so she drops from the result entirely; Cara’s m3 matches two ledger rows, so she appears twice. The join answers in rows of the product, not people.',
        'Hence the arithmetic: 25 pairings in, 5 matches out — chapter 2’s θ-join typed as comma plus where, or as join … on; the witnesses are the same witnesses chapter 2 pinned.',
      ], answer: '25 pairings → 5 matches: Ana-Sahib, Bala-Ravan, Cara-Vastra, Cara-Ravan, Divya-Sahib; Esha drops (no loan row), Cara doubles (two loan rows).' },
      { q: 'The pattern and sort walk. (a) Which loan rows does film like ‘%an’ keep, and why does the pattern catch both? (b) Which member names does name like ‘_a%’ keep? (c) Arrange the whole roster with order by name desc and list the result.', solution: [
        'Take the pattern shapes first: % matches any string of any length (including the empty one), _ matches exactly one character, and the pattern must fit the WHOLE value.',
        'So, (a): ‘%an’ demands the value end in an — Ravan ends in an; Sahib and Vastra do not; both Ravan rows (m2’s and m3’s) survive: 2 rows.',
        'Now, (b): ‘_a%’ demands the second character be a with anything after — Bala (B-a) and Cara (C-a) pass; Ana’s second character is n, Divya’s is i, Esha’s is s: 2 rows.',
        'Check (c): order by name desc sorts the whole roster by name, descending — Esha, Divya, Cara, Bala, Ana; the desc direction flips the default ascending walk.',
        'Hence (a) the two Ravan rows, (b) Bala and Cara, (c) Esha, Divya, Cara, Bala, Ana — pattern first, sort last, each priced in its own clause and each honest to its wildcard.',
      ], answer: '(a) the two Ravan rows; (b) Bala and Cara; (c) Esha, Divya, Cara, Bala, Ana.' },
    ] },
    { level: 'L3', questions: [
      { q: 'The set-operations census. Compute by hand: (a) (select city from member where city = ‘Pune’) union (select city from member where city = ‘Delhi’); (b) the same pair with union all; (c) (select film from loan where due = ‘2026-03-02’) intersect (select film from loan where genre = ‘classic’); (d) (select film from loan) except (select film from loan where genre = ‘classic’). Give each result and its row count.', solution: [
        'Take the arms first: (a)’s Pune arm returns the bag Pune, Pune (Ana, Cara) and the Delhi arm returns Delhi, Delhi (Bala, Esha) — four input rows in all.',
        'So, (a): union is a set operation — collapse each arm, then merge — and the result is {Delhi, Pune}: 2 rows from 4 inputs.',
        'Now, (b): union all is the bag form — every input row kept, duplicates and all — so the same walk answers 4 rows: Pune, Pune, Delhi, Delhi.',
        'Check (c): the due arm holds the bag Sahib, Vastra; the classic arm holds Sahib, Sahib (m1 and m4); intersect collapses each arm and keeps the shared value — {Sahib}: 1 row.',
        'Now, (d): except keeps the first arm’s values absent from the second — the ledger’s distinct films {Sahib, Ravan, Vastra} minus the classics {Sahib} — leaving {Ravan, Vastra}: 2 rows.',
        'Hence the census: (a) 2, (b) 4, (c) 1, (d) 2 — chapter 2’s ∪, ∩ and − typed as union, intersect and except, each with its dedup honesty and union all refusing it.',
      ], answer: '(a) {Delhi, Pune} — 2 rows; (b) 4 rows; (c) {Sahib} — 1 row; (d) {Ravan, Vastra} — 2 rows.' },
      { q: 'The null audit. A sixth member enrols: insert into member values (‘m6’, ‘Farid’, null) — the clerk never recorded Farid’s city. (a) Which rows survive where city = ‘Pune’? (b) Which survive where city is not ‘Pune’? (c) Which test brings Farid back, and what does each of the four city tests read for his row?', solution: [
        'Take the row first: Farid’s city cell holds null — not the string ‘Pune’, not empty text, but the marker that the value is unknown.',
        'So, (a): null = ‘Pune’ compares an unknown to a value and reads unknown — not true — and the where clause keeps only true: Farid’s row drops.',
        'Now, (b): the not-equal test is still a comparison with an unknown on one side, and it reads unknown too — Farid’s row drops from this walk as well.',
        'Check the ladder: the two verdicts are the amber lane — the row is neither in nor out by the value tests; only a test about the hole itself can read true.',
        'Now, (c): city is null reads true for Farid (the hole is real) and city is not null reads false; the four tests read unknown, unknown, true, false — and only is null keeps him.',
        'Hence the honesty: a null row drops from both value walks and survives only the is-null test — three-valued logic, priced at one row of one table.',
      ], answer: '(a) Farid drops — unknown; (b) Farid drops again — unknown; (c) city is null reads true and keeps him; the four tests read unknown, unknown, true, false.', figures: [
        { caption: 'The verdict panel for Farid’s null-city row: the four city tests with their verdicts and the where clause’s action — unknown and unknown drop the row, true keeps it, false drops it; only the hole-test, is null, reads true.', svg: db31NullVerdictSvg() },
      ] },
    ] },
  ] },
]

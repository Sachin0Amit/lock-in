import type { Block } from '../../../src/data/library/types'

// ---------------------------------------------------------------------------
// seat 31 part part-db31-b.ts
// ---------------------------------------------------------------------------

// part-db31-b.ts — CS RUN 55, seat 3.1 'The Basic Structure Walked', middle third:
// the join and the rename (the comma product, the θ predicate, Esha's drop and
// Cara's double, the as clause, the SQL-92 spellings) and the predicate
// extensions (like with % and _, order by, the set operations union /
// intersect / except with union all named). Registry: the builder
// db31JoinBoardSvg is defined here and used by this file's figure only.

function db31JoinBoardSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const W = 760
  const memberRows: [string, string, string][] = [
    ['m1', 'Ana', 'Pune'],
    ['m2', 'Bala', 'Delhi'],
    ['m3', 'Cara', 'Pune'],
    ['m4', 'Divya', 'Nashik'],
    ['m5', 'Esha', 'Delhi'],
  ]
  const loanRows: [string, string, string][] = [
    ['m1', 'Sahib', '2026-03-02'],
    ['m2', 'Ravan', '2026-03-05'],
    ['m3', 'Vastra', '2026-03-02'],
    ['m3', 'Ravan', '2026-03-12'],
    ['m4', 'Sahib', '2026-03-12'],
  ]
  const pairs: { t: string; cara: boolean }[] = [
    { t: 'Ana — Sahib · m1', cara: false },
    { t: 'Bala — Ravan · m2', cara: false },
    { t: 'Cara — Vastra · m3', cara: true },
    { t: 'Cara — Ravan · m3', cara: true },
    { t: 'Divya — Sahib · m4', cara: false },
  ]
  const rowY = (i: number) => 80 + i * 30
  const chipY = (i: number) => 76 + i * 30
  const sep = (x1: number, x2: number, y: number): string =>
    `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="#94a3b8" stroke-width="0.8" stroke-opacity="0.6"/>`
  const member = memberRows
    .map((r, i) => {
      const y = rowY(i)
      const isCara = r[0] === 'm3'
      const band = isCara ? `<rect x="16" y="${y - 13}" width="200" height="26" fill="#d97706" fill-opacity="0.08"/>` : ''
      return (
        (i > 0 ? sep(20, 212, y - 10) : '') +
        band +
        `<text x="36" y="${y}" font-family="${font}" font-size="12" font-weight="600" fill="#7c3aed">${r[0]}</text>` +
        `<text x="76" y="${y}" font-family="${font}" font-size="12" fill="#1e293b">${r[1]}</text>` +
        `<text x="132" y="${y}" font-family="${font}" font-size="12" fill="#334155">${r[2]}</text>`
      )
    })
    .join('')
  const loan = loanRows
    .map((r, i) => {
      const y = rowY(i)
      const isCara = r[0] === 'm3'
      const band = isCara ? `<rect x="544" y="${y - 13}" width="200" height="26" fill="#d97706" fill-opacity="0.08"/>` : ''
      return (
        (i > 0 ? sep(548, 740, y - 10) : '') +
        band +
        `<text x="558" y="${y}" font-family="${font}" font-size="12" font-weight="600" fill="#7c3aed">${r[0]}</text>` +
        `<text x="600" y="${y}" font-family="${font}" font-size="12" fill="#1e293b">${r[1]}</text>` +
        `<text x="740" y="${y}" text-anchor="end" font-family="${font}" font-size="11" fill="#334155">${r[2]}</text>`
      )
    })
    .join('')
  const chips = pairs
    .map((p, i) => {
      const y = chipY(i)
      const stroke = p.cara ? '#d97706' : '#059669'
      return (
        `<rect x="286" y="${y}" width="208" height="24" rx="5" fill="${stroke}" fill-opacity="0.10" stroke="${stroke}" stroke-width="${p.cara ? '1.3' : '1.2'}"/>` +
        `<text x="390" y="${y + 16}" text-anchor="middle" font-family="${font}" font-size="12" fill="#1e293b">${p.t}</text>`
      )
    })
    .join('')
  const connector = (x1: number, y1: number, x2: number, y2: number, kind: 'light' | 'amber' | 'dashed'): string => {
    const dash = kind === 'dashed' ? ' stroke-dasharray="4 3"' : ''
    const color = kind === 'light' ? '#94a3b8' : kind === 'amber' ? '#d97706' : '#dc2626'
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${kind === 'light' ? '1.0' : '1.3'}" stroke-opacity="${kind === 'light' ? '0.8' : '0.9'}"${dash}/>`
  }
  return (
    `<svg viewBox="0 0 ${W} 360" role="img" aria-label="The join board: member's five rows on the left, loan's five on the right, and the matches on mid in the middle. Five pair chips survive the predicate member dot mid equals loan dot mid — Ana-Sahib, Bala-Ravan, Cara-Vastra, Cara-Ravan, Divya-Sahib. Cara's mid m3 matches two ledger rows, both tinted amber; Esha's dashed connector finds no partner and her empty slot is crossed in warning red. The comma builds 25 pairings; the predicate keeps the 5 matches.">` +
    `<text x="116" y="36" text-anchor="middle" font-family="${font}" font-size="13" font-weight="600" fill="#2563eb">member</text>` +
    `<text x="36" y="56" font-family="${font}" font-size="11" fill="#64748b">mid</text>` +
    `<text x="76" y="56" font-family="${font}" font-size="11" fill="#64748b">name</text>` +
    `<text x="132" y="56" font-family="${font}" font-size="11" fill="#64748b">city</text>` +
    member +
    `<text x="644" y="36" text-anchor="middle" font-family="${font}" font-size="13" font-weight="600" fill="#2563eb">loan</text>` +
    `<text x="558" y="56" font-family="${font}" font-size="11" fill="#64748b">mid</text>` +
    `<text x="600" y="56" font-family="${font}" font-size="11" fill="#64748b">film</text>` +
    `<text x="740" y="56" text-anchor="end" font-family="${font}" font-size="11" fill="#64748b">due</text>` +
    loan +
    `<text x="390" y="36" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#059669">the matches on mid</text>` +
    connector(216, rowY(0), 286, 88, 'light') +
    connector(216, rowY(1), 286, 118, 'light') +
    connector(216, rowY(2), 286, 148, 'amber') +
    connector(216, rowY(2), 286, 178, 'amber') +
    connector(216, rowY(3), 286, 208, 'light') +
    connector(216, rowY(4), 286, 238, 'dashed') +
    connector(544, rowY(0), 494, 88, 'light') +
    connector(544, rowY(1), 494, 118, 'light') +
    connector(544, rowY(2), 494, 148, 'amber') +
    connector(544, rowY(3), 494, 178, 'amber') +
    connector(544, rowY(4), 494, 208, 'light') +
    chips +
    `<rect x="286" y="226" width="208" height="24" rx="5" fill="none" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="4 3"/>` +
    `<text x="398" y="242" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#dc2626">Esha — no loan</text>` +
    `<line x1="296" y1="232" x2="308" y2="244" stroke="#dc2626" stroke-width="1.6"/>` +
    `<line x1="296" y1="244" x2="308" y2="232" stroke="#dc2626" stroke-width="1.6"/>` +
    `<rect x="16" y="296" width="728" height="48" rx="6" fill="#e2e8f0" fill-opacity="0.55" stroke="#94a3b8" stroke-width="1.0"/>` +
    `<text x="380" y="314" text-anchor="middle" font-family="${font}" font-size="12" fill="#1e293b">the comma builds 25 pairings · the predicate member.mid = loan.mid keeps the 5 matches</text>` +
    `<text x="380" y="332" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">Esha finds no partner and drops · Cara matches twice and doubles — the ⋈ of chapter 2, typed as clauses</text>` +
    `</svg>`
  )
}

export const blocks31b: Block[] = [
  { kind: 'heading', text: 'The Join and the Rename: the from Clause Takes a List' },
  { kind: 'para', text: 'The questions that made chapter 2 invent the product and the join are the club’s everyday ones: who has which film out, which discs share a due date, which member holds a second title. No single relation answers them — the name lives in member, the film in loan — so the query must reach two tables at once, and SQL’s answer is the least surprising sentence in the language: the **from clause takes a list**. Write from member, loan and the engine builds the Cartesian product — chapter 2’s × — one tuple of member paired with every tuple of loan. The price is printed in the arithmetic chapter 2 proved: $5 \\times 5 = 25$ pairings, five members each paired with all five ledger rows, matched or not — Ana beside Ravan, Divya beside Vastra, and every nonsense pairing besides, all of them real rows of the product until a predicate says otherwise.' },
  { kind: 'formula', name: 'The product’s price', latex: '|\\,r_1 \\times r_2\\,| \\;=\\; |r_1| \\cdot |r_2|', note: 'on the club: $5 \\times 5 = 25$ pairings from the comma in from member, loan — the join’s raw material, almost all of it refuse.' },
  { kind: 'para', text: 'The where clause exists to burn the refuse. The pairs worth keeping are those whose mid agrees — the member who borrowed is the member the ledger names — and the predicate that says so is member.mid = loan.mid. The dot is the **qualified name**: mid lives in BOTH relations, every borrower and every ledger row carrying one, so the unqualified name mid would be ambiguous and the engine refuses the query rather than guess. Qualified, the test reads each of the 25 pairings and keeps the 5 whose two mid values are equal — chapter 2’s θ-join, the selection over the product, typed at last as an SQL sentence. The engine’s freedom from chapter 2 still holds underneath: it may evaluate the sentence however it likes, product first or smarter, provided the answer is the 5 matched pairs.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — the θ-join in SQL', text: 'A join is a selection over a product: from r, s where θ builds every pairing and keeps exactly the pairs the predicate θ admits. The **comma spelling** writes the two steps in two clauses — from member, loan, then where member.mid = loan.mid. The **SQL-92 spellings** — join … on, join … using, natural join — fold both steps into the from clause itself. On the club: 25 pairings built, 5 kept, Esha dropped, Cara doubled.' },
  { kind: 'algorithm', title: 'The join, comma spelling', lines: [
    { code: 'select name, film', note: 'the result keeps the member’s name and the film’s title — one column from each side' },
    { code: 'from member, loan', note: 'the comma builds the product: 25 pairings before any test runs' },
    { code: 'where member.mid = loan.mid;', note: 'the θ — keep a pairing only when its two mids are equal; 5 of 25 pass' },
  ], note: 'The result’s columns come one from each side: name from member, film from loan. The 25-to-5 collapse is the join’s whole job, and it is why the algebra called the join the product selected.' },
  { kind: 'figure', caption: 'The join board: member’s five rows on the left, loan’s five on the right, the matches on mid in the middle. Five pair chips survive the predicate — Ana-Sahib, Bala-Ravan, Cara-Vastra, Cara-Ravan, Divya-Sahib; Cara’s mid m3 matches two ledger rows (amber bands on both sides), and Esha’s dashed connector finds no partner and lands on a crossed empty slot.', svg: db31JoinBoardSvg() },
  { kind: 'table', caption: 'The join result, in the engine’s scan order: 5 rows from 25 pairings. Esha appears nowhere — the drop-out witness; Cara appears twice — the doubling witness. Both were chapter 2’s ⋈ witnesses first; the SQL spelling inherits them honestly.', head: ['name', 'film'], rows: [
    ['Ana', 'Sahib'],
    ['Bala', 'Ravan'],
    ['Cara', 'Vastra'],
    ['Cara', 'Ravan'],
    ['Divya', 'Sahib'],
  ] },
  { kind: 'para', text: 'Read the board’s two edges, because they are the join’s whole character. Esha’s connector is dashed and lands on nothing: she owns no loan row, so no pairing of hers survives the equality test, and she appears nowhere in the result — chapter 2 pinned her as the loanless member, the algebra difference’s survivor, and seat 3.4 will write the SQL spelling (not exists) that names her again. Cara’s connector forks: her m3 matches Vastra’s row and Ravan’s row, so she appears twice — the join answers in rows of the product, not people, and a census of members must not forget it. Both behaviors belong to the θ-join by definition: it keeps matches only. SQL also ships the forms that keep the unmatched rows, padding the missing side with nulls — the **outer joins**, left, right and full. They are named here and walked no further, because their null-filled padding is exactly the null honesty this seat closes with: the reader now knows what a null side would cost before ever meeting one.' },
  { kind: 'para', text: 'Twenty-five pairings later the query works, and the working query already shows its one annoyance: member.mid = loan.mid is long, and longer queries repeat such tests many times. SQL’s answer is the rename — chapter 2’s ρ typed as the **as clause**. In the from clause, member as m declares m as a second name for member for the duration of the query; from member as m, loan as l lets the predicate shrink to m.mid = l.mid and the select list to m.name, l.film. The rename changes nothing about the result — the same 25 pairings are built, the same 5 survive — it changes only what the relations are called while the query runs. The as keyword itself may be dropped in the from clause in most dialects (from member m means the same), but writing it keeps the intent visible, and visible intent is the whole craft this chapter teaches.' },
  { kind: 'algorithm', title: 'The join, renamed spelling — the same five rows, shorter names', lines: [
    { code: 'select m.name, l.film', note: 'qualified by the aliases: m is member for this query, l is loan' },
    { code: 'from member as m, loan as l', note: 'the rename clause — ρ typed; nothing about the data moves' },
    { code: 'where m.mid = l.mid;', note: 'the same θ, abbreviated — the same 5 of 25 pairings survive' },
  ], note: 'The result is identical to the comma spelling’s: 5 rows, the same pairs. The rename buys readability and nothing else — which, in a language meant to be read by humans, is not nothing.' },
  { kind: 'para', text: 'The as clause also renames COLUMNS, and there its job is presentation. Write select name as member_name, city from member and the result’s column header reads member_name where it would have read name — the data identical, the label changed. The power matters the moment a result has two same-named columns (a join of member with itself would offer two name columns and one of them must be relabeled) or when the selected thing is a computed value with no name of its own — later seats compute datediff gaps and rounded fines that need the as clause to be nameable at all. Chapter 2 priced the same two powers as ρ’s two forms; SQL splits them by clause: from-renames name the ranges during the run, select-renames label the result’s columns for the reader.' },
  { kind: 'para', text: 'The comma spelling is the oldest form and still everywhere, but the standard’s 1992 revision gave the join its own grammar, and reading other people’s queries demands it. The explicit spelling from member join loan on member.mid = loan.mid says in the from clause what the comma says across two clauses: the join is announced where it happens, and the on clause carries the θ. The **using** form, join … using (mid), names the shared column and lets the engine write the equality itself. And **natural join** — from member natural join loan — is the automatic form: it pairs on ALL the attributes the two schemas share (here, mid alone) and merges the paired column into one in the result. The comma form, written explicitly, has a name too: cross join — from member cross join loan is the same 25 pairings with no predicate attached, the product advertised as the product.' },
  { kind: 'callout', tone: 'insight', title: 'Natural join reads best and bites hardest', text: 'The natural join’s pairing list is read from the SCHEMAS, not from the query. The day a designer adds a second same-named column — a name column in loan for a shelf-mark, say — the natural join’s meaning changes without the query changing at all: it now pairs on mid AND name, silently. The explicit spellings are immune: join … on pins the θ in the query text where any reader can see it. On a frozen world like the club’s, natural join is honest shorthand; on a living schema, write the on clause and let the reader see the pairing.' },
  { kind: 'example', title: 'Illustration 2. Walk the join with the rename.', steps: [
    'Take the two relations: member, five tuples over mid, name, city; loan, five tuples over mid, film, genre, due.',
    'So, the from clause member, loan first builds the product: $5 \\times 5 = 25$ pairings, matched or not.',
    'Now, the predicate member.mid = loan.mid tests every pairing and keeps the matched ones — five survive: Ana-Sahib, Bala-Ravan, Cara-Vastra, Cara-Ravan, Divya-Sahib.',
    'Check the two witnesses: Esha (m5) owns no loan row, so no pairing matches her and she drops; Cara’s m3 matches twice, so she doubles — the join answers in rows of the product, not people.',
    'Now, rename for readability: from member as m, loan as l where m.mid = l.mid, with select m.name, l.film — the same five pairs under shorter names.',
    'Hence the join is chapter 2’s ⋈ typed: 25 pairings in, 5 matches out, one member dropped for want of a match and one doubled for having two.',
  ], answer: 'The 5-row join over the 25-row product; Esha dropped, Cara doubled; the renamed spelling returns the identical five pairs.' },
  { kind: 'heading', text: 'Predicates, Patterns, and Order' },
  { kind: 'para', text: 'Equality tests carry a walk only so far — real questions are ragged: which titles end in ‘an’, which names begin with A, which identifiers fit a shape. SQL’s answer is the **like** predicate: a pattern test in which two wildcards stand for unknown text. The percent sign % matches any string of any length, including the empty one; the underscore _ matches exactly one character, no more; and — the part every beginner must be told — the pattern must match the WHOLE value, start to finish, not a piece of it. like is written where every other predicate is written, in the where clause, and it composes with the connectives: where name like ‘A%’ and city = ‘Pune’ is legal grammar the moment the club needs both tests at once. The pattern walks below are the seat’s pinned like witnesses — one per wildcard position, priced on the club.' },
  { kind: 'algorithm', title: 'The pattern walks', lines: [
    { code: "select name from member where name like 'A%';", note: 'the prefix test: first character A, then anything (or nothing) — 1 of 5 names passes' },
    { code: "select mid, film from loan where film like '%an';", note: 'the suffix test: the title must end in an, no anchor on the front — 2 of 5 ledger rows pass' },
  ], note: 'Both patterns use only %; the underscore waits one paragraph. The tests read the whole value — a pattern is a shape the entire string must fit, which is why %an is a suffix test and not a contains test.' },
  { kind: 'table', caption: 'The pattern results, priced. The prefix test keeps exactly Ana — Bala, Cara, Divya and Esha fail the first character. The suffix test keeps the two Ravan rows — Sahib ends in ib and Vastra in a, so both fail; Ravan ends in an, and there are two of it.', head: ['query', 'rows kept', 'the values'], rows: [
    ['name like ‘A%’ over member', '1', 'Ana'],
    ['film like ‘%an’ over loan', '2', 'Ravan (m2), Ravan (m3)'],
  ] },
  { kind: 'para', text: 'Two honest footnotes complete the pattern craft. First, the wildcards are literal-minded: to search for a value containing a real % or _, the pattern says so with an escape — the escape clause names a character that demotes the next one to literal text, so a title with a genuine underscore can still be found. Second, case: the standard reads patterns case-sensitively, so ‘A%’ and ‘a%’ are different tests; real engines vary with their collation settings — MySQL’s default is case-insensitive, PostgreSQL’s is not — and the club sidesteps the whole question by keeping its data lowercase. The GATE lens notices like early: pattern-to-result identification is a standing examination trick, and the trick is always the same three questions — what does the pattern demand of the first character, of the last character, and of the length in between?' },
  { kind: 'para', text: 'The bag honesty cuts one more way: a result with no order by clause has NO guaranteed row order — the engine may hand the rows back in whatever order its scan produced, and two runs of the same query may legally differ. When the reader needs an arrangement, the query says so: **order by** names one or more keys and sorts the result for presentation. The default direction is ascending (asc); desc flips it. Multiple keys sort lexicographically — sort by the first key, and within equal first keys by the second, exactly as a phone book sorts by surname and then given name. Chapter 2’s set law said the relation has no order; order by is SQL’s honest confession that sometimes the reader wants one anyway — a display choice, priced at the query, never stored in the data.' },
  { kind: 'algorithm', title: 'The two-key sort', lines: [
    { code: 'select name, city', note: 'both columns, so the reader can see the sort keys at work' },
    { code: 'from member', note: 'no where clause — every row is sorted, none refused' },
    { code: 'order by city, name;', note: 'two keys: city first, then name within equal cities; asc is the default direction' },
  ], note: 'The sort is the last station of the pipe — after the rows are chosen, they are arranged. Sorting never changes which rows exist, only the order they are printed in.' },
  { kind: 'table', caption: 'The sorted walk, in result order: the city column reads Delhi, Delhi, Nashik, Pune, Pune — the engine’s computed sort of the pinned roster. Within Delhi the names break the tie alphabetically (Bala, Esha); within Pune the same (Ana, Cara). The multiset is unchanged — 5 rows, Delhi twice, Nashik once, Pune twice — only the presentation moved.', head: ['name', 'city'], rows: [
    ['Bala', 'Delhi'],
    ['Esha', 'Delhi'],
    ['Divya', 'Nashik'],
    ['Ana', 'Pune'],
    ['Cara', 'Pune'],
  ] },
  { kind: 'para', text: 'The last extension is a family, not a clause: the **set operations**, chapter 2’s ∪, ∩ and − typed as keywords between two queries. union merges two results; intersect keeps what both share; except keeps what the first has and the second lacks. The inputs must be compatible — two select lists of the same shape, column for column — which is chapter 2’s arity gate typed. And the discipline is the algebra’s: these are SET operations, so each operand’s duplicates fall away and the result holds each value once. That is the quiet surprise every learner meets: a union of two 2-row bags can answer 2, because the bags were collapsed to sets before the merge — the dedup the select clause refused to do for free is done here as a matter of definition.' },
  { kind: 'algorithm', title: 'The union walk — two selections merged', lines: [
    { code: "select city from member where city = 'Pune'", note: 'arm one: the bag Pune, Pune — Ana and Cara' },
    { code: 'union', note: 'the set merge: collapse each arm, then keep each value once' },
    { code: "select city from member where city = 'Delhi';", note: 'arm two: the bag Delhi, Delhi — Bala and Esha' },
  ], note: 'The two arms are full queries — each with its own from and where — and the union stands between them like an operator between operands, which is exactly what it is.' },
  { kind: 'table', caption: 'The union result: 2 rows from 4 input rows — {Delhi, Pune}. The merged set holds each city once; the multiplicities (Pune twice, Delhi twice) died at the set discipline, not at the where clauses.', head: ['city'], rows: [
    ['Delhi'],
    ['Pune'],
  ] },
  { kind: 'para', text: 'Price the collapse once, arithmetic first: four rows entered the merge — Pune, Pune from the Pune arm and Delhi, Delhi from the Delhi arm — and 2 left, because union is set arithmetic (∪) and ∪ holds each element once. When the multiplicities are the point, SQL sells the bag form: **union all** keeps every input row, duplicates and all — the same walk spelled union all answers 4. The same split runs through the family: intersect and except deduplicate by definition, and their bag forms (intersect all, except all) exist in the standard too. The chapter’s craft habit is one sentence: read the keyword, then read the discipline — all present, bags; all absent, sets.' },
  { kind: 'algorithm', title: 'The intersect walk — what the two tests share', lines: [
    { code: "select film from loan where due = '2026-03-02'", note: 'arm one: the films due on the second — Sahib, Vastra' },
    { code: 'intersect', note: 'keep what both arms hold, each value once' },
    { code: "select film from loan where genre = 'classic';", note: 'arm two: the classic titles — Sahib, twice over (m1 and m4)' },
  ], note: 'Two arms, two bag results, one shared value. The intersection is the club’s classic-due-on-the-second census, and its answer is a single title.' },
  { kind: 'table', caption: 'The intersect result: {Sahib} — one row. The due-on-the-second arm holds {Sahib, Vastra}; the classic arm holds {Sahib}; the shared value is Sahib alone, because Vastra is a thriller, not a classic.', head: ['film'], rows: [
    ['Sahib'],
  ] },
  { kind: 'para', text: 'except completes the trio and needs no new reading: it is the algebra’s difference, the first arm minus the second. On the club, the non-classic titles fall out in one step: the loan ledger’s films are Sahib, Ravan and Vastra — three distinct values over its five rows — the classic arm holds {Sahib}, and the except keeps {Ravan, Vastra}, 2 rows. With the three operations, the clause census of this seat is complete: select and from built the pipe, where and like grew the predicate grammar, order by arranged the display, and union, intersect and except composed whole queries out of smaller ones. What the walks have quietly assumed so far is that every cell holds a value. The next section asks what happens when a cell holds nothing — and the answer costs SQL its two-valued logic.' },
  { kind: 'callout', tone: 'exam', title: 'The GATE lens — where this seat’s sets live', text: 'Section 9’s database sets are, at their core, exactly this seat’s walks: write the select-from-where sentence for a stated question, identify the result of a given query, read a like pattern, trace a join and a set operation, and know precisely what distinct and order by change. UGC NET’s Unit 4 asks the same craft in different words. Every exercise below is written to that register — a question, a query, an honest result — and the walk from question to result is the skill the marks are for.' },
]

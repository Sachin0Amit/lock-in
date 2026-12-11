import type { Block } from '../../../src/data/library/types'

// ---------------------------------------------------------------------------
// seat 37 part part-db37-c.ts
// ---------------------------------------------------------------------------

// part-db37-c.ts — CS RUN 55, seat 3.7 'The Craft Census: Queries Written',
// last third: the close (the whole register re-printed earned — the chapter's
// seven engines recapped, the ch.4 E-R doorstep named, the injection echo
// cross-referenced to the Cybersecurity shelf, the S9 lens drawn over the
// whole rung), then the quiz (pinned key V-DB37: [4, 3, 0, 1, 2]) and the
// exercises. Builders: db37PipelineSvg (the five-step discipline walked on
// the max-fine query) and db37VerifyBoardSvg (the per-city roll-up
// cross-checked row by row) — both used only by this file's exercise
// solution figures. Ground: cs-db-sks7e-ch3 + cs-db-gate-s9.
// Study-never-reproduce absolute: our own census, our own walks.

function db37PipelineSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const stations: { color: string; title: string; out: string }[] = [
    { color: '#2563eb', title: 'step 1 — read the English, name the tables', out: 'the fine lives in fee · the name lives in member — two tables named' },
    { color: '#7c3aed', title: 'step 2 — name the shape', out: 'a scalar nest for the maximum + a join back for the name — not a plain row filter' },
    { color: '#334155', title: 'step 3 — write the skeleton', out: 'select name, film, amount from fee join member … where amount = (select max(amount) from fee)' },
    { color: '#d97706', title: 'step 4 — fill the predicates', out: 'the nest freezes 260 first · the join runs on member.mid = fee.mid · literals quoted' },
    { color: '#059669', title: 'step 5 — run it mentally, row by row', out: 'five amounts read — 120, 260, 40, 90, 0 — one row survives: Bala · Ravan · 260' },
  ]
  const y0 = 88
  const stH = 56
  return (
    `<svg viewBox="0 0 780 470" role="img" aria-label="The craft pipeline: the five-step discipline walked on the max-fine query. The English banner reads: name the member who owes the most, and say how much. Station one, read the English and name the tables: the fine lives in fee, the name lives in member — two tables named. Station two, name the shape: a scalar nest for the maximum plus a join back for the name, not a plain row filter. Station three, write the skeleton: select name, film, amount from fee join member, where amount equals the nested maximum of amount. Station four, fill the predicates: the nest freezes 260 first, the join runs on member mid equals fee mid, literals quoted. Station five, run it mentally row by row: five amounts read — 120, 260, 40, 90, 0 — and one row survives: Bala, Ravan, 260. A footer reminds that the club is small enough to run in your head, and the audit is step five, never an afterthought.">` +
    `<rect x="16" y="14" width="748" height="32" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<text x="390" y="35" text-anchor="middle" font-family="${font}" font-size="13" font-weight="600" fill="#1e293b">THE CRAFT PIPELINE — the five-step discipline walked on the max-fine query</text>` +
    `<rect x="16" y="54" width="748" height="24" rx="6" fill="#e2e8f0" fill-opacity="0.5" stroke="#d97706" stroke-width="1.1"/>` +
    `<text x="390" y="70" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#d97706">the English: name the member who owes the most — and say how much</text>` +
    `<defs><marker id="db37pl-arr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#94a3b8"/></marker></defs>` +
    stations
      .map((s, i) => {
        const y = y0 + i * (stH + 10)
        return (
          `<rect x="16" y="${y}" width="748" height="${stH}" rx="8" fill="#e2e8f0" fill-opacity="0.4" stroke="#94a3b8" stroke-width="1.2"/>` +
          `<circle cx="46" cy="${y + 28}" r="14" fill="${s.color}"/>` +
          `<text x="46" y="${y + 32.5}" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#ffffff">${i + 1}</text>` +
          `<text x="72" y="${y + 24}" font-family="${font}" font-size="12.5" font-weight="600" fill="#1e293b">${s.title}</text>` +
          `<text x="72" y="${y + 44}" font-family="${font}" font-size="12" fill="${s.color}">${s.out}</text>` +
          (i < 4 ? `<line x1="390" y1="${y + stH + 1}" x2="390" y2="${y + stH + 8}" stroke="#94a3b8" stroke-width="1.4" marker-end="url(#db37pl-arr)"/>` : '')
        )
      })
      .join('') +
    `<rect x="16" y="416" width="748" height="28" rx="6" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.0"/>` +
    `<text x="390" y="434" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">the club is small enough to run in your head — always verify: the audit is step five, never an afterthought</text>` +
    `</svg>`
  )
}

function db37VerifyBoardSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const pairs: { p: string; city: string; color: string; cy: number }[] = [
    { p: 'Ana · m1 · 120', city: 'Pune', color: '#2563eb', cy: 82 },
    { p: 'Bala · m2 · 260', city: 'Delhi', color: '#d97706', cy: 112 },
    { p: 'Cara · m3 · 40', city: 'Pune', color: '#2563eb', cy: 142 },
    { p: 'Cara · m3 · 90', city: 'Pune', color: '#2563eb', cy: 172 },
    { p: 'Divya · m4 · 0', city: 'Nashik', color: '#7c3aed', cy: 202 },
  ]
  const targets: Record<string, number> = { Pune: 96, Delhi: 158, Nashik: 214 }
  const pile = (y: number, h: number, color: string, name: string, value: string, y1: number, y2: number): string =>
    `<rect x="560" y="${y}" width="204" height="${h}" rx="8" fill="${color}" fill-opacity="0.1" stroke="${color}" stroke-width="1.3"/>` +
    `<text x="662" y="${y1}" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="${color}">${name}</text>` +
    `<text x="662" y="${y2}" text-anchor="middle" font-family="${font}" font-size="12" fill="#1e293b">${value}</text>`
  return (
    `<svg viewBox="0 0 780 330" role="img" aria-label="The verification board: the per-city fee roll-up cross-checked row by row. On the left, the five join pairs with their cities — Ana m1 120 to Pune, Bala m2 260 to Delhi, Cara m3 40 to Pune, Cara m3 90 to Pune, Divya m4 0 to Nashik. On the right, the three city piles — Pune at 250 from 120 plus 40 plus 90, Delhi at 260 alone, Nashik at 0, the honest zero. Curved arrows carry each pair to its pile in the pile's color. An amber note records that Esha builds no pair, so no pile gains or loses anything of hers. The footer holds the two checks: conservation — 250 plus 260 plus 0 equals 510, the ledger's whole sum — and the denominator — three cities give 510 divided by 3 equals 170 per city, not 102 per row.">` +
    `<rect x="16" y="14" width="748" height="30" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<text x="390" y="34" text-anchor="middle" font-family="${font}" font-size="13" font-weight="600" fill="#1e293b">THE VERIFICATION BOARD — the per-city ledger cross-checked row by row</text>` +
    `<text x="158" y="60" text-anchor="middle" font-family="${font}" font-size="11.5" fill="#64748b">the five join pairs</text>` +
    `<text x="662" y="60" text-anchor="middle" font-family="${font}" font-size="11.5" fill="#64748b">the three city piles</text>` +
    `<defs>` +
    `<marker id="db37vb-p" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker>` +
    `<marker id="db37vb-d" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#d97706"/></marker>` +
    `<marker id="db37vb-n" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#7c3aed"/></marker>` +
    `</defs>` +
    pairs
      .map((r, i) => {
        const y = 70 + i * 30
        const marker = r.city === 'Pune' ? 'db37vb-p' : r.city === 'Delhi' ? 'db37vb-d' : 'db37vb-n'
        return (
          `<rect x="16" y="${y}" width="284" height="24" rx="6" fill="#e2e8f0" fill-opacity="0.35" stroke="#94a3b8" stroke-width="1.0"/>` +
          `<text x="28" y="${y + 16.5}" font-family="${font}" font-size="12" fill="#1e293b">${r.p}</text>` +
          `<text x="290" y="${y + 16.5}" text-anchor="end" font-family="${font}" font-size="12" font-weight="600" fill="${r.color}">${r.city}</text>` +
          `<path d="M 302 ${r.cy} C 430 ${r.cy}, 430 ${targets[r.city]}, 556 ${targets[r.city]}" fill="none" stroke="${r.color}" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#${marker})"/>`
        )
      })
      .join('') +
    pile(68, 56, '#2563eb', 'PUNE', '120 + 40 + 90 = 250', 88, 108) +
    pile(136, 44, '#d97706', 'DELHI', '260', 154, 172) +
    pile(192, 44, '#7c3aed', 'NASHIK', '0 — the honest zero', 210, 228) +
    `<rect x="16" y="240" width="528" height="24" rx="6" fill="#d97706" fill-opacity="0.1" stroke="#d97706" stroke-width="1.1" stroke-dasharray="4 3"/>` +
    `<text x="280" y="256" text-anchor="middle" font-family="${font}" font-size="11.5" fill="#d97706">Esha builds no pair — no pile gains her, none loses her</text>` +
    `<rect x="16" y="274" width="748" height="44" rx="6" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.0"/>` +
    `<text x="390" y="291" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#059669">check 1 — conservation holds: 250 + 260 + 0 = 510, the ledger’s whole sum</text>` +
    `<text x="390" y="309" text-anchor="middle" font-family="${font}" font-size="12" fill="#1e293b">check 2 — the denominator names the unit: three cities → 510 ÷ 3 = 170 per city, not 102 per row</text>` +
    `</svg>`
  )
}

export const blocks37c: Block[] = [
  { kind: 'heading', text: 'The Whole Register on One Page: The Close' },
  { kind: 'para', text: 'The plate that opened the seat promised eight lines, and the promise is now kept earned. Every question has been read into tables, named into a shape, written as a skeleton, filled with predicates and run row by row on a world small enough to hold in your head; every result has been checked twice — once against the rows that built it and once against the question that named it. The register below re-prints the whole census in one table, the way a treasurer files a finished ledger: the English question, the SQL shape, the engine-checked result, and the shape each line taught. It is the seat’s one-page summary and the chapter’s craft inventory — worth returning to the night before any paper that mentions SQL.' },
  { kind: 'table', caption: 'The whole register, earned: eight questions, eight shapes, eight engine-checked results — the craft census this seat walked, from the warm-up join to the average of the group sums. Every row was verified on the pinned club world before it was printed.', head: ['the English question', 'the SQL shape', 'the result (engine-checked)', 'the shape it taught'], rows: [
    ['which members have a classic out?', 'member join loan · where genre = ‘classic’', 'Ana, Divya — 2 rows', 'join with a row gate'],
    ['which cities hold two or more members?', 'group by city · having count(*) > 1', 'Delhi, Pune — 2 rows', 'group with a group gate'],
    ['which fine is the most expensive?', 'amount = (select max(amount) from fee)', 'Ravan · 260 — Bala (m2)', 'nest plus the join back'],
    ['which films are out at two copies or more?', 'group by film · having count(*) > 1', 'Ravan, Sahib — 2 each', 'the shape re-keyed'],
    ['which members have exactly two discs out?', 'mid in (group by mid · having count(*) = 2)', 'Cara', 'nest over groups, joined back'],
    ['which halls screen the thriller?', 'screening · where film = ‘Vastra’', 'Beta', 'the plain filter hiding in the English'],
    ['what does each city owe, in all?', 'join fee · group by city · sum(amount)', 'Delhi 260 · Nashik 0 · Pune 250', 'the roll-up, conservation-checked'],
    ['what is the average city debt?', 'avg over the derived table’s three rows', '170 — 510 ÷ 3', 'the denominator named'],
  ] },
  { kind: 'para', text: 'Look back along the chapter and the seven seats line up as one machine with seven rooms. Seat 3.1 gave the language its voice — the select-from-where sentence and its bag honesty. Seat 3.2 gave the data its frames — the declarations and the movements that create and change the tables. Seat 3.3 gave the values their toolbox — the math, text and date calls and the aggregate five. Seat 3.4 gave the questions their engine — grouping, gating and nesting. Seat 3.5 gave the schema its promises — views, the five constraint families, the grant ladder. Seat 3.6 gave the database its stored logic and named its risk. And this seat ran everything at once, because craft is what the rooms produce together. Underneath all seven runs the algebra’s old mirror: every query in the register is a σ keeping rows, a π keeping columns and a ⋈ threading values, wearing keywords where chapter 2 wore symbols — the same mathematics, now employed.' },
  { kind: 'callout', tone: 'definition', title: 'The named doorstep — chapter 4, E-R design', text: 'Everything this chapter built ran against a schema that already existed: member, loan, fee and screening were declared before any query could run, and the queries were only as honest as that declaration. Who decides the tables, the columns, the keys, the relationships a whole query arsenal stands on? That is design, and it is the named doorstep: chapter 4’s entity-relationship craft — the schema designed before the queries, the entities and relationships drawn before the create-tables are written. The doorstep stays shut until the book reaches it; what this chapter certifies is the need for it: a world worth querying is a world worth designing first.' },
  { kind: 'para', text: 'One echo belongs here because craft owns its craft-side. Seat 3.6 named the injection risk and its defense — the quote-break that turns a row gate into a tautology, and the parameterized query that keeps data out of the parser. The Cybersecurity shelf owns that arc, and this seat adds only the writer’s half of it: filling predicates is discipline step four, and the filling is where the risk lives. A predicate filled by pasting strings lets a value change the query’s shape; a predicate filled by parameters keeps the shape fixed and the data inert. The find-the-bug eye this seat trained is the same eye — a tautology in a where clause is a bug with security consequences, and recognizing it is one skill priced once and spent twice.' },
  { kind: 'para', text: 'The examination lens closes the seat, because it opened it. GATE CSE’s Section 9 names SQL query writing and nested subqueries as standing subjects, and this seat served the whole rung in one lesson: the eight register lines are query writing walked honestly, the nest on line 3 and the derived table on line 8 are the subquery half, and the four-trap ladder is the find-the-bug key the five-option forms draw their distractors from. UGC NET’s Unit 4 carries the same ground in its own wording. The rehearsal habit that transfers is the one this seat modeled and the exercises now demand: write, run, check — never answer from a query’s appearance, always walk the rows.' },
  { kind: 'callout', tone: 'insight', title: 'A query is written three times', text: 'Once in English, once in SQL, once in the walking — and only the third writing is the one that can be trusted. The census plate showed the first two writings side by side; the discipline added the third, row by row, until every result on the plate was counted rather than believed. Carry the three writings to every query you ever meet: read the English into tables and shape, write the clauses in engine order, then walk the result against the world — because the engine answers whatever was asked, and only the walker knows what that was.' },
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'select name from member join loan on member.mid = loan.mid where genre = ‘classic’ runs on the pinned world. What does the engine return?',
      options: [
        'All five members — the join keeps every member, and the classic gate filters nothing.',
        'Ana only — a classic must be due back soon, and Divya’s Sahib is due 2026-03-12.',
        'Ana twice and Divya once — the join doubles Ana because she appears in both ledgers.',
        'Cara twice — her two loan rows both pass the genre gate.',
        'Ana once and Divya once — exactly the ledger’s two classic rows, one name each.',
      ],
      answer: 3,
      explain: 'The join builds the five matched pairs and the genre gate keeps the two whose genre is classic — m1’s Sahib and m4’s Sahib — so the projection returns Ana and Divya, one row each. Option 0 forgets both the gate and the join’s drop: Esha builds no pair at all, and the two dramas never pass. Option 1 invents a date test — the predicate reads genre, not due, and the due date appears nowhere in the query. Option 2 doubles Ana: she holds one loan row, and doubling would need two classic rows for the same member — rung one’s trap avoided here, not fallen into. Option 3 confuses Cara’s two rows — thriller and drama — with classics; both fail the gate.',
    },
    {
      q: 'The treasurer wants the cities whose members owe more than 100 in all and writes: select city from member join fee on member.mid = fee.mid where sum(amount) > 100 group by city. What does the engine say?',
      options: [
        'It runs and returns Delhi alone — Bala’s 260 is the only city total over 100.',
        'It runs and returns Delhi and Pune — the totals 260 and 250 both clear 100.',
        'It runs but returns all three cities — the where clause cannot see the groups, so the test is silently ignored.',
        'It refuses: sum(amount) is an aggregate, and aggregates may not appear in where — the honest form moves the test to having, which runs after the groups form.',
        'It refuses because the join is missing a distinct keyword.',
      ],
      answer: 2,
      explain: 'Timing is the whole bug: where reads rows one at a time before any group exists, and sum(amount) prices a whole column — the engine refuses the mix rather than guess. The honest form is having sum(amount) > 100, which gates the piles after they form and returns Pune 250 and Delhi 260. Option 0 and option 1 assume the query runs — and option 0 is doubly wrong, since Pune’s 250 clears 100 too. Option 2 invents silent ignoring: the engine never pretends a test passed. Option 4 reaches for distinct, rung one’s escape, when the failure is rung two’s — the ladder exists precisely to keep the rungs distinct.',
    },
    {
      q: 'The club asks: what is the average city debt? The roll-up’s three piles are Pune 250, Delhi 260 and Nashik 0, over five fee rows summing to 510. Which answer and which form are correct?',
      options: [
        '170 — 510 ÷ 3, the average of the three group sums, computed by averaging the derived table’s three rows.',
        '102 — 510 ÷ 5, because the average of the group sums is the average of the rows.',
        '170 — and avg(amount) over the joined rows computes it directly, since the join pairs the cities with the amounts.',
        '86 — 510 ÷ 6, because Cara’s doubled row makes six groups.',
        '102 — because Esha’s drop-out leaves only four rows to average.',
      ],
      answer: 3,
      explain: 'The question’s noun is city, so the denominator is the three groups: 510 ÷ 3 = 170, and the derived table — the roll-up named in the from clause, averaged in the outer query — is the honest form. Option 1 equates the two averages: 102 is 510 ÷ 5, the average fine per row, a different question. Option 2 claims the direct form computes 170 — it computes 102, because the join still holds five rows, one per fee row, not one per city. Option 3 invents six groups: the join forms five pairs over three cities, and Cara’s doubling adds a pile amount, not a pile. Option 4 scrambles both counts — Esha’s drop costs the join nothing on the fee side, the row count stays five, and the city count stays three.',
    },
    {
      q: 'select name from member where not exists (select * from loan where loan.mid = member.mid) runs on the pinned world. What comes back, and why?',
      options: [
        'All five members — not exists passes whenever the inner query finds rows.',
        'Esha alone — she is the one member for whom the correlated inner query finds no loan row, so not exists reads true only for her.',
        'Ana, Bala, Cara and Divya — the four members the inner query finds loan rows for.',
        'Cara twice — her two loan rows make the inner query fire twice for her.',
        'No rows at all — not exists is the empty test, and the loan ledger is not empty.',
      ],
      answer: 0,
      explain: 'The inner probe runs once per outer row, testing loan.mid = member.mid: Ana, Bala, Cara and Divya each light a corridor, so exists reads true and not exists reads false for them; Esha lights none, so not exists reads true exactly for her — {Esha}. Option 0 flips the verdict. Option 2 answers the exists form, not the not exists form — the mirror mistake. Option 3 misreads the probe: one verdict per outer row, however many inner rows match — Cara’s two rows still only make exists true once. Option 4 confuses a question about the whole ledger with the per-row test: the ledger being non-empty says nothing about any single member’s corridors.',
    },
    {
      q: 'select film from loan group by film having count(*) > 1 runs on the pinned ledger. What does the engine return?',
      options: [
        'Sahib only — it is the only film two different members hold.',
        'Ravan only — Cara’s second row doubles it past the gate.',
        'Ravan and Sahib, two rows — each film’s group counts 2, and Vastra’s group of 1 fails the gate.',
        'All three films — every group has at least one row, so the gate passes them all.',
        'One row reading 2 — count(*) collapses the whole ledger to one value before the films are named.',
      ],
      answer: 4,
      explain: 'group by film forms three groups — Sahib with m1’s and m4’s rows, Ravan with m2’s and m3’s, Vastra with her single thriller — and having count(*) > 1 keeps exactly the two 2-groups: Ravan and Sahib. Option 0 adds a condition the query never states: the count is over rows, and Ravan’s two rows qualify exactly as Sahib’s do. Option 1 forgets Sahib’s two rows. Option 3 ignores the gate — Vastra’s group of 1 fails it. Option 4 describes the un-grouped scalar aggregate: with a group by present, count(*) prices each group separately, not the whole ledger.',
    },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    {
      level: 'L1',
      questions: [
        {
          q: 'The predict-the-output warm-up census. Run cold, on the pinned world: (a) select name from member join loan on member.mid = loan.mid where genre = ‘classic’; (b) select city from member group by city having count(*) > 1; (c) select hall from screening where film = ‘Vastra’. Give each result with its row count, and name the shape each query wears.',
          solution: [
            'Take the world as pinned: five members over three cities, five loans over four films, four screenings over two halls — and three queries to run before anything is trusted.',
            'So, (a): the join builds the five matched pairs, the genre gate keeps the two classic rows (m1’s and m4’s Sahib), and the projection returns Ana and Divya — 2 rows, a join with a row gate.',
            'Now, (b): group by city forms Pune 2, Delhi 2, Nashik 1, and having count(*) > 1 refuses Nashik’s group of 1 — Delhi and Pune, 2 rows, a group with a group gate.',
            'Check (c): screening’s four rows read one at a time against film = ‘Vastra’ — Aurora’s two rows and Beta’s late row fail, Beta’s 18:00 row passes — Beta, 1 row, a plain filter that only looked relational.',
            'Hence the census: (a) 2 rows, (b) 2 rows, (c) 1 row — three shapes named before typing, three results counted after walking, the discipline run end to end on the pinned world.',
          ],
          answer: '(a) Ana, Divya — 2 rows; (b) Delhi, Pune — 2 rows; (c) Beta — 1 row; the shapes: join with a row gate, group with a group gate, plain filter.',
        },
        {
          q: 'The find-the-bug warm-up. Two queries, two refusals: (a) select name from member where genre = ‘classic’ — why is it refused, and what is the fix? (b) select city, count(*) from member where count(*) > 1 group by city — why is it refused, and what is the fix? Give each fixed query’s result.',
          solution: [
            'Take (a) and read the schema before the engine does: member holds mid, name and city — no genre column exists in it.',
            'So, (a)’s refusal: the engine rejects an unknown column before any row is read — the bug is the wrong table for a fact, discipline step one skipped.',
            'Now, (a)’s fix: the genre lives in loan — join member to loan on the mid thread, gate genre = ‘classic’, project the name: Ana and Divya, the honest 2 rows.',
            'Check (b): count(*) prices a whole group, but where reads rows one at a time before groups exist — the engine refuses the aggregate-in-where mix, and timing is the whole bug, not the spelling.',
            'Hence (b)’s fix: move the test to having — group by city, then having count(*) > 1 — which returns Pune and Delhi, 2 and 2; both bugs are discipline steps, not typos: the wrong range in (a), the wrong clause in (b).',
          ],
          answer: '(a) unknown column — join loan first; the fix returns Ana and Divya. (b) aggregate in where — move it to having; the fix returns Pune and Delhi.',
        },
      ],
    },
    {
      level: 'L2',
      questions: [
        {
          q: 'The craft walk. Write and verify the query for: *name the member who owes the most, and say how much.* Walk the five-step discipline aloud on the club — tables, shape, skeleton, predicates, mental run — and say why the equality against the frozen maximum is not the same test as the greater-than against the average.',
          solution: [
            'Take step one: the amounts live in fee, the names in member — two tables named before anything is written, and a join forced the moment the name is wanted.',
            'So, step two: the question needs the maximum computed first, then the row or rows carrying it — a scalar nest plus a join back; no single row filter can know the maximum before the ledger is read.',
            'Now, step three, the skeleton: select name, film, amount from fee join member on member.mid = fee.mid where amount = (select max(amount) from fee) — clauses in engine order, the nest inside the row gate.',
            'Check step four and five: the inner query freezes 260 from the five amounts — 120, 260, 40, 90, 0 — the equality keeps exactly the rows at 260, the join hands m2’s fine its name, and the mental run lands on one row: Bala, Ravan, 260.',
            'Hence the distinction priced: the equality answers the maximum — exactly and only — while where amount > (select avg(amount) from fee) answers the above-average set, {Ravan 260, Sahib 120} on this ledger; two tests, two questions, and the English said maximum.',
          ],
          answer: 'Bala, Ravan, 260 — via the equality nest where amount = (select max(amount) from fee) joined back to member; the greater-than-avg form answers the above-average set instead.',
          figures: [
            {
              caption: 'The craft pipeline: the five-step discipline walked on the max-fine query — tables named (fee and member), shape named (the scalar nest plus the join back), skeleton written in engine order, predicates filled (the nest freezing 260, the join on the mid thread), and the mental run landing on one row: Bala, Ravan, 260.',
              svg: db37PipelineSvg(),
            },
          ],
        },
        {
          q: 'The roll-up and the average trap. Build the per-city fee ledger by hand — join, group, sum — then compute the average city debt, and state precisely what avg(amount) over the joined rows would answer instead, with the arithmetic of both.',
          solution: [
            'Take the join: fee’s mid list reads m1, m2, m3, m3, m4 — five pairs form (Ana with 120, Bala with 260, Cara with 40 and with 90, Divya with 0) and Esha builds none.',
            'So, the groups: Pune holds 120, 40 and 90; Delhi holds 260; Nashik holds 0 — three piles, five amounts, nothing lost and nothing doubled.',
            'Now, the sums: $120 + 40 + 90 = 250$; 260; 0 — the pinned per-city ledger — and the conservation check rebuilds the whole: $250 + 260 + 0 = 510$.',
            'Check the average: the English says city, so the denominator is three — the derived table averages its three rows: $510 / 3 = 170$, the average city debt.',
            'Hence the decoy named: avg(amount) over the five joined rows divides the same 510 by 5 and answers 102 — the average fine per row; the noun decides the denominator, and the examination offers the other number on purpose.',
          ],
          answer: 'Delhi 260 · Nashik 0 · Pune 250; the average city debt 170 = 510 ÷ 3; avg(amount) answers 102 = 510 ÷ 5 — average per row, a different question.',
        },
        {
          q: 'The two-loan walk with the join back. Write the query for: *which members have exactly two discs out, by name?* Walk the inner group, the gate and the membership join back — and explain why the gate must say count(*) = 2 rather than count(*) >= 2, even though both give the same answer on today’s ledger.',
          solution: [
            'Take the English: exactly two discs out names a count per member — a group question over loan — and the word exactly pins the gate at equality.',
            'So, the inner walk: group by mid over loan forms m1 1, m2 1, m3 2, m4 1 — and having count(*) = 2 keeps m3 alone; m5 forms no group and is correctly absent, since zero discs is not two.',
            'Now, the join back: the inner result is a mid and the English asked for a name — mid in (select …) against member converts m3 to Cara, one row.',
            'Check the exactness: had the gate been count(*) >= 2, today’s answer would not change — but the predicate would promise more than the English said, and a future world with a three-loan member would silently change what the query means.',
            'Hence the craft: the shape (a nest over groups), the gate (equality on the count), the join back (mid to name) — three moves, each auditable alone, and the result is Cara, the pinned witness.',
          ],
          answer: 'Cara — select name from member where mid in (select mid from loan group by mid having count(*) = 2); the equality states the question the English asked.',
        },
      ],
    },
    {
      level: 'L3',
      questions: [
        {
          q: 'The at-most-one bug. The club wants *members holding at most one disc*. A clerk writes select mid from loan group by mid having count(*) <= 1 and reports Ana, Bala and Divya. Which member does the answer miss, why does the form miss her, and what are the two honest fixes — each returning the complete answer?',
          solution: [
            'Take the clerk’s walk: group by mid over loan forms groups only for mids that appear — m1, m2, m3, m4 — and having count(*) <= 1 keeps m1, m2 and m4: Ana, Bala, Divya. The arithmetic inside the query is flawless.',
            'So, find the miss: Esha holds zero discs — she has no loan rows, so no group forms for her, and a query ranging over loan cannot see a member the ledger never mentions. The honest answer holds four names; the clerk’s holds three.',
            'Now, fix one — the correlated count: where (select count(*) from loan where loan.mid = member.mid) <= 1 counts each member’s loans in place — 1, 1, 2, 1, 0 over the roster — so the roster is the range and Esha’s count of 0 passes: Ana, Bala, Divya, Esha.',
            'Check fix two — the left join: member left join loan keeps all five members and fills Esha’s loan columns with nulls; count(loan.mid) counts non-null values, so her row counts 0 and passes the same gate — the two fixes agree at 4 rows.',
            'Hence the trap named: a group-by answers over the groups that exist, but the question’s universe was the roster — match the range to the question’s noun, and the drop-out witness can never be silently lost again.',
          ],
          answer: 'Esha is missed — no loan rows, no group; the correlated count form or the left-join count(loan.mid) form both return Ana, Bala, Divya and Esha.',
        },
        {
          q: 'The verification board. Verify the per-city ledger row by row: list the five join pairs with their cities, pile them, sum them, run the conservation check — then verify BOTH averages with their arithmetic and state which one answers *what does the average city owe?*',
          solution: [
            'Take the pairs: member join fee on the mid thread builds five — Ana 120, Bala 260, Cara 40, Cara 90, Divya 0 — each carrying its city: Pune, Delhi, Pune, Pune, Nashik.',
            'So, the piles: Pune collects Ana’s 120 and Cara’s two rows; Delhi collects Bala’s 260; Nashik collects Divya’s 0 — and Esha built no pair, so no pile gains or loses anything of hers.',
            'Now, sum and conserve: $120 + 40 + 90 = 250$; 260; 0 — and $250 + 260 + 0 = 510$, the ledger’s pinned whole sum: nothing entered a pile twice, nothing went missing.',
            'Check the two averages: three piles average $510 / 3 = 170$ — the average city debt; five rows average $510 / 5 = 102$ — the average fine per row; the English names the cities, so 170 answers the question and 102 is the decoy.',
            'Hence the board’s law: a result is verified twice — once against the rows that built it (conservation) and once against the question that named it (the denominator) — and on a world this small, each check is one line.',
          ],
          answer: 'The piles: Pune 250, Delhi 260, Nashik 0 — conservation holds at 510; the city average is 170 (510 ÷ 3) and the row average 102 (510 ÷ 5) is the decoy; 170 answers the question.',
          figures: [
            {
              caption: 'The verification board: the five join pairs (left, each tagged with its city) carried by colored arrows into the three city piles (right) — Pune 120 + 40 + 90 = 250, Delhi 260, Nashik 0 — with Esha’s amber note and the two footer checks: conservation at 510 and the denominator’s 170 per city.',
              svg: db37VerifyBoardSvg(),
            },
          ],
        },
      ],
    },
  ] },
]

import type { Block } from '../../../src/data/library/types'

function db32InsertSelectSvg(): string {
  const W = 880
  const H = 300
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The insert-select board: the loan table on the left with two rows due 2026-03-12 highlighted, the select pipeline carrying mid, film and the literal 0 across, and the fee table on the right receiving exactly two new zero rows">`
  s += `<rect x="8" y="8" width="${W - 16}" height="${H - 16}" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
  s += `<text x="${W / 2}" y="34" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="bold" fill="#1e293b" text-anchor="middle">insert into fee (select mid, film, 0 from loan where due = '2026-03-12') — two rows cross</text>`
  // loan table (left)
  s += `<rect x="40" y="70" width="300" height="150" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/>`
  s += `<rect x="40" y="70" width="300" height="24" fill="#2563eb"/>`
  s += `<text x="190" y="87" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="bold" fill="#ffffff" text-anchor="middle">loan — where due = '2026-03-12'</text>`
  const loanRows: Array<[string, string, string, boolean]> = [
    ['m1', 'Sahib', '2026-03-02', false],
    ['m2', 'Ravan', '2026-03-05', false],
    ['m3', 'Vastra', '2026-03-12', true],
    ['m3', 'Ravan', '2026-03-12', true],
    ['m4', 'Sahib', '2026-03-02', false],
  ]
  loanRows.forEach((r, i) => {
    const y = 94 + i * 25
    if (r[3]) s += `<rect x="42" y="${y - 1}" width="296" height="23" fill="#d97706" opacity="0.25"/>`
    s += `<text x="60" y="${y + 14}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${r[0]}   ${r[1]}   ${r[2]}</text>`
  })
  // pipeline arrow
  s += `<line x1="348" y1="145" x2="530" y2="145" stroke="#059669" stroke-width="2.5"/>`
  s += `<polygon points="530,145 518,139 518,151" fill="#059669"/>`
  s += `<text x="440" y="132" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="bold" fill="#059669" text-anchor="middle">select mid, film, 0</text>`
  s += `<text x="440" y="165" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#64748b" text-anchor="middle">2 rows survive the where gate</text>`
  // fee table (right)
  s += `<rect x="540" y="70" width="300" height="150" fill="#ffffff" stroke="#059669" stroke-width="1.8"/>`
  s += `<rect x="540" y="70" width="300" height="24" fill="#059669"/>`
  s += `<text x="690" y="87" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="bold" fill="#ffffff" text-anchor="middle">fee — after the insert-select</text>`
  const feeRows: Array<[string, string, string, boolean]> = [
    ['m1', 'Sahib', '60.00', false],
    ['m2', 'Ravan', '260.00', false],
    ['m3', 'Vastra', '70.00', false],
    ['m3', 'Ravan', '120.00', false],
    ['m4', 'Sahib', '0.00', false],
    ['m3', 'Vastra', '0.00', true],
    ['m3', 'Ravan', '0.00', true],
  ]
  feeRows.slice(0, 6).forEach((r, i) => {
    const y = 94 + i * 20
    if (r[3]) s += `<rect x="542" y="${y - 1}" width="296" height="19" fill="#059669" opacity="0.22"/>`
    s += `<text x="560" y="${y + 11}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#1e293b">${r[0]}   ${r[1]}   ${r[2]}${r[3] ? '  ← new' : ''}</text>`
  })
  s += `<text x="690" y="212" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#d97706" text-anchor="middle" font-weight="bold">+2 zero rows: (m3, Vastra, 0) and (m3, Ravan, 0)</text>`
  s += `<text x="${W / 2}" y="${H - 22}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" fill="#334155" text-anchor="middle">the select runs first, its result feeds the insert — one statement, two tables touched, no values typed by hand</text>`
  s += '</svg>'
  return s
}

function db32DuplicateWallSvg(): string {
  const W = 640
  const H = 260
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The refused-duplicate panel: an insert of a second m1 row meets the primary key wall and is refused, while the original five member rows stand unchanged">`
  s += `<rect x="8" y="8" width="${W - 16}" height="${H - 16}" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
  s += `<text x="${W / 2}" y="34" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="bold" fill="#1e293b" text-anchor="middle">the primary key is a wall, not advice</text>`
  // incoming insert
  s += `<rect x="40" y="70" width="240" height="64" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>`
  s += `<text x="160" y="94" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="bold" fill="#dc2626" text-anchor="middle">insert into member</text>`
  s += `<text x="160" y="116" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b" text-anchor="middle">values ('m1', 'Fake Ana', 'Surat')</text>`
  // wall
  s += `<rect x="300" y="60" width="26" height="90" fill="#dc2626"/>`
  s += `<text x="313" y="170" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="bold" fill="#dc2626" text-anchor="middle">primary key (mid)</text>`
  // refused marker
  s += `<line x1="286" y1="88" x2="294" y2="112" stroke="#dc2626" stroke-width="3"/>`
  s += `<line x1="294" y1="88" x2="286" y2="112" stroke="#dc2626" stroke-width="3"/>`
  // member table standing
  s += `<rect x="360" y="70" width="240" height="150" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/>`
  s += `<rect x="360" y="70" width="240" height="24" fill="#2563eb"/>`
  s += `<text x="480" y="87" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="bold" fill="#ffffff" text-anchor="middle">member — untouched, 5 rows</text>`
  const members: Array<[string, string]> = [['m1', 'Ana'], ['m2', 'Bala'], ['m3', 'Cara'], ['m4', 'Divya'], ['m5', 'Esha']]
  members.forEach((r, i) => {
    const y = 100 + i * 23
    s += `<text x="380" y="${y + 12}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#1e293b">${r[0]}   ${r[1]}${r[0] === 'm1' ? '   ← m1 already here' : ''}</text>`
  })
  s += `<text x="${W / 2}" y="${H - 20}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" fill="#334155" text-anchor="middle">the engine refuses the whole insert: mid = 'm1' already identifies a tuple, and no update, warning or partial row ever lands</text>`
  s += '</svg>'
  return s
}

export const blocks32c: Block[] = [
  { kind: 'heading', text: 'The DML trio: insert, update, delete' },
  {
    kind: 'para',
    text: 'With the club declared, the instance can finally move. The DML’s three verbs are small enough to state in a breath and precise enough to run a ledger on, and each gets its club walk with the exact row arithmetic the pins demand.',
  },
  {
    kind: 'para',
    text: '`insert into member values ("m6", "Farid", "Pune")` places one tuple: the member census walks five rows to six, and the city census that seat 3.1 pinned at Pune 2 / Delhi 2 / Nashik 1 becomes Pune 3, Delhi 2, Nashik 1. The values arrive IN COLUMN ORDER — mid, name, city — because without an explicit column list, the engine maps by position, not by name. The second insert never lands at all: `insert into member values ("m1", "Fake Ana", "Surat")` names the primary key mid = "m1", and m1 already identifies Ana’s tuple. The engine refuses the WHOLE statement — no partial row, no warning-and-continue — because the primary key is not advice; it is the identification promise, and ch.2’s identification craft ends exactly here: two tuples with the same key are not two facts, they are one fact written twice, and the DDL was built to make saying it twice impossible.',
  },
  {
    kind: 'para',
    text: 'The third insert shows the DML’s compositional power: the VALUES clause is optional, and a full `select` may feed the insert instead. `insert into fee (select mid, film, 0 from loan where due = "2026-03-12")` runs the select first — two loan rows carry the 12 March due date, the m3 Vastra and the m3 Ravan — and inserts one zero-amount fee row for each. The fee ledger walks five rows to seven, the two new rows carrying the literal 0 in the amount column: not fines yet, but the club’s own accrual convention — a fine record opens at zero the day the due date passes unpaid. One statement, two tables touched, zero values typed by hand: the query engine and the manipulation engine are one engine.',
  },
  {
    kind: 'figure',
    caption:
      'The insert-select board: on the left, the loan table with its where gate — only the two rows due 2026-03-12 survive (the m3 Vastra and the m3 Ravan, highlighted); the select carries mid, film and the literal 0 across; on the right, the fee ledger receives exactly those two rows as zero fines, walking five rows to seven.',
    svg: db32InsertSelectSvg(),
  },
  {
    kind: 'para',
    text: '`update` revises in place. `update fee set amount = amount + 30 where mid = "m3"` is the pin’s exact arithmetic: the where gate selects Cara’s two rows — Vastra at 40 and Ravan at 90 — and each walks up by 30, to 70 and 120. The row COUNT does not change (two rows before, two after); the VALUES do, and the ledger sum walks 510 to 570, because 30 was added twice — once per matched row. That "once per row" honesty is the update trap: forget the where gate and `update fee set amount = amount + 30` walks ALL five rows, the sum to 660, the club’s books quietly wrong. And `delete from fee where amount = 0` closes the trio: exactly one row matches — Divya’s zero fine on Sahib — and the ledger walks seven to six in this seat’s post-insert world, or five to four in the pre-insert world the pins pin. The predicate discipline of seat 3.1 is not a query luxury; it is the safety catch on every write.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk the update arithmetic on the m3 pair.',
    steps: [
      'Take the fee ledger before the update: Ana’s Sahib fine at 60, Bala’s Ravan at 260, Cara’s Vastra at 40, Cara’s Ravan at 120, Divya’s Sahib at 0 — five rows summing 510.',
      'So the statement is `update fee set amount = amount + 30 where mid = "m3"`: the where gate passes only mid = m3 — Cara’s two rows.',
      'Now the arithmetic walks row by row: 40 + 30 = 70 for the Vastra row, and 90 + 30 = 120 for the Ravan row — two rows revised, none added, none removed.',
      'And the ledger sum follows: 70 + 120 + 60 + 260 + 0 = 570 — exactly 30 added per matched row, twice, so 510 + 60 = 570.',
      'Hence the update walk lands at [70, 120] for the m3 pair and 570 for the sum — and without the where gate the same statement would have walked all five rows to 510 + 150 = 660.',
    ],
    answer: 'the m3 pair walks 40→70 and 90→120; the sum walks 510→570 (and 660 without the where gate)',
  },
  { kind: 'heading', text: 'ALTER and DROP: rewriting the schema' },
  {
    kind: 'para',
    text: 'The DML moves rows; the DDL moves structure. `alter table member add join_year int` extends the member relation with a fourth column: every existing tuple — Ana, Bala, Cara, Divya, Esha, and Farid if he has joined by now — instantly carries a join_year of null, because the club never recorded it. No data moves, no row is rewritten by hand: the SCHEMA changed and the instance stretched to fit, null filling every cell the new column finds. The symmetric removals exist too — `alter table ... drop column` retires a column (and its data with it), and other alter forms rename columns and retune types — each one a renovation to the building while the furniture stays.',
  },
  {
    kind: 'para',
    text: '`drop table fee` is the DDL’s exit: the relation leaves the catalog entirely — structure, contents, declaration, every index and privilege attached to it. After the drop, `select * from fee` is not an empty answer but an ERROR, because there is no fee table for the engine to read. The census table below fixes the whole seat’s vocabulary in one plate, and the GATE lens rides it: identifying which statement belongs to which language — and which statement destroys data against which destroys structure — is a standing Section 9 set. The transaction echo closes the seat honestly: updates, inserts and deletes can be undone inside a transaction (ch.8’s all-or-nothing contract), and even a drop can be rolled back before its commit — but a committed drop is total, which is why the club’s DBA, not its clerk, holds the DDL privilege at all. Seat 3.5 writes that privilege down.',
  },
  {
    kind: 'table',
    caption: 'The DDL/DML census: what each statement moves, and what it leaves behind.',
    head: ['statement', 'language', 'moves', 'leaves behind'],
    rows: [
      ['create table', 'DDL', 'the schema: a new relation, declared', 'the catalog grows; zero rows exist'],
      ['alter table … add', 'DDL', 'the schema: a new column, null-filled', 'every existing tuple, stretched'],
      ['drop table', 'DDL', 'the schema: the relation, entirely', 'nothing — even selects now error'],
      ['insert', 'DML', 'the instance: new tuples arrive', 'the structure untouched'],
      ['update … set', 'DML', 'the instance: matched tuples revised', 'the row count unchanged'],
      ['delete from … where', 'DML', 'the instance: matched tuples removed', 'the structure, ready for inserts'],
    ],
  },
  {
    kind: 'para',
    text: 'The alter family completes its census with the forms beyond add. `alter table member rename to patrons` renames the RELATION (every query against member now errors until it is rewritten — the catalog entry changed, the data untouched); `alter table member rename column city to home_city` renames an attribute (same tuples, new label — the exam asks which queries break, and the answer is exactly those naming the old column); `alter table fee modify amount numeric(8,2)` widens a domain (the geometry grows from 6.2 to 8.2 — every existing value still fits, since the budget only grew; narrowing is the dangerous direction, and the engine refuses it when rows would fall outside the smaller cage). Each form is a renovation the DDL prices precisely, and each costs nothing at the row level unless the data must move.',
  },
  {
    kind: 'exercises',
    title: 'Extra drills',
    sets: [
      {
        level: 'L2',
        questions: [
          {
            q: 'The club runs, in order on the FIVE-row fee ledger (sum 510): (i) `insert into fee (mid, film, amount) values ("m5", "Navrang", 35)`; (ii) `update fee set amount = amount - 10 where film = "Sahib"`; (iii) `delete from fee where mid = "m5"`. State the row count and the sum after each step.',
            solution: [
              'Take step (i): the column-list insert names mid, film, amount — paid_on rides null. The ledger walks to 6 rows, and the sum walks 510 + 35 = 545.',
              'So step (ii): the gate passes film = Sahib — Ana’s 60 and Divya’s 0 (both Sahib fines) — each walks -10: 60→50 and 0→-10… wait: the check constraint amount >= 0 (seat 3.5’s promise) refuses an update that drives a fine negative — the whole statement fails, the ledger stays 6 rows at 545.',
              'Now step (iii) runs on the untouched ledger: the gate passes mid = m5 — the one Navrang row — and the ledger walks back to 5 rows, sum 545 - 35 = 510.',
              'And the honest note: had the club not declared the check, the negative -10 would have landed and the sums would read 535 then 500 — the constraint changes the story, which is exactly why seat 3.5 declares it.',
              'Hence (i) 6 rows / 545; (ii) refused by the check (6 rows / 545 standing); (iii) 5 rows / 510 — the ledger returns home.',
            ],
            answer: '(i) 6 rows, sum 545; (ii) refused (the check guards the negative); (iii) 5 rows, sum 510',
          },
          {
            q: 'Reconstruct the member declaration from the census evidence alone: the club’s roster holds ids "m1"…"m6", names of 3-5 letters, exactly three cities (Pune, Delhi, Nashik), and the primary-key wall refused a duplicate m1. Write the create-table statement, and justify every choice from the evidence.',
            solution: [
              'Take the ids first: "m1" through "m6" are 2 characters, but the census pins the ATTRIBUTE domain — ids may grow with the membership — so varchar(4) declares headroom, not the current max: char(2) would be the current max dressed as a law.',
              'So the names: 3-5 letters today, human names tomorrow — varchar(20) declares the ceiling the club will never plausibly cross, and the variable-length form costs only the characters carried.',
              'Now the cities: exactly three values today, but cities are an open-ended domain (a patron from Surat rode through this seat’s exercises) — varchar(15) over any enum-like fix, because the check-constraint alternative (city in a list) hard-codes the roster and defeats Farid of Surat.',
              'And the key: the duplicate-m1 refusal is the primary-key wall’s witness — primary key (mid) is the identification promise ch.2’s craft chose, one attribute, no nulls, no duplicates.',
              'Hence create table member (mid varchar(4), name varchar(20), city varchar(15), primary key (mid)) — every token of the declaration justified by a pinned witness, which is the DDL craft: declarations are arguments, not conventions.',
            ],
            answer: 'create table member (mid varchar(4), name varchar(20), city varchar(15), primary key (mid)) — every choice priced from the census evidence',
          },
        ],
      },
    ],
  },
  {
    kind: 'para',
    text: 'One arithmetic habit finishes the write side honestly: after ANY multi-row write, re-read the ledger — `select count(*), sum(amount) from fee` is the accountant’s breath, and the pins give the resting values (5 rows, 510 — or 6 and 570 once the insert-select has run). The habit catches what the row-count report cannot: an update that matched the WRONG rows reports its count cheerfully, and only the sum tells the truth. The exam’s arithmetic questions are this habit formalized — every write walk this seat priced ended in a count AND a sum, and neither alone is the ledger.',
  },
  { kind: 'heading', text: 'What the engine reports, and what the gate drills' },
  {
    kind: 'para',
    text: 'Every DML statement RETURNS an answer the application reads, and the census prices each: an insert reports how many rows it placed (one for the plain form, two for the bulk pair, two for the club’s insert-select); an update reports how many rows CHANGED — the m3 walk reports two, and an update whose where gate matches nothing reports ZERO rows changed, successfully (an update that matches nothing is not an error, it is an empty edit); a delete reports how many rows it removed (one for the club’s zero-row walk). The exam turns the report into the question: "how many rows does the statement affect?" — and the answer is the where gate’s census, nothing more. The same discipline extends to the gate’s favorite dialect note: MySQL’s multi-table update can revise TWO tables in one statement (`update member join fee on member.mid = fee.mid set fee.amount = fee.amount + 30`), a shape standard SQL reaches with subqueries instead — the dialect census named, never drilled, because the GATE’s standing sets live in the single-table shapes this seat walked.',
  },
  {
    kind: 'para',
    text: 'The GATE lens closes the seat the way the opening promised. Section 9’s DDL identification set — which statement is DDL, which DML, which destroys data against which destroys structure — is the census table read backward, and the type census set (char versus varchar, the numeric geometry, the empty string versus null) is the ledger plate. Both are standing sets, and both are answerable from this seat’s two plates without any new vocabulary: the split lives in what each statement MOVES, the types live in what each column HOLDS. The transaction echo is the honest forward pointer one more time: every DML statement this seat walked is atomic alone, and ch.8 will make many statements atomic together — the all-or-nothing contract scaled from the row to the business act.',
  },
  { kind: 'heading', text: 'Check yourself' },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The column `name char(10)` stores the value "Avi". What the engine actually holds is —',
        options: ['"Avi" with no padding', '"Avi" followed by 10 spaces', 'the insert is refused', '"Avi" followed by 7 spaces', '"Avi" stored as null'],
        answer: 0,
        explain: 'char(n) is the fixed-length law: the cell is 10 characters wide, "Avi" costs 3, so 7 spaces pad the tail. "No padding" describes varchar; the 10-space option miscounts the pad (10 would make 13 characters); and refusal is what an over-long value earns, not a short one.',
      },
      {
        q: 'A column declared `numeric(3,1)` — which value is stored EXACTLY?',
        options: ['444.5 (four digits)', '4.45 (two decimals)', '4445 (no point)', 'cannot be said', '44.5 (three digits, one after the point)'],
        answer: 3,
        explain: 'numeric(p,d): p total digits, d after the point. numeric(3,1) takes 44.5 — two digits before the point, one after, three total. 444.5 needs four digits before the point; 4.45 needs two after; 4445 has a digit in the wrong place and no point at all.',
      },
      {
        q: 'The club runs `delete from fee where amount = 0`. What disappears?',
        options: ['only rows whose amount is 0', 'the fee table entirely', 'all five fee rows', 'the amount column', 'nothing — delete only hides rows'],
        answer: 3,
        explain: 'delete is DML over the INSTANCE: only the matched rows go — m4’s zero row — and the table lives on, ready for inserts. The table itself leaves only under `drop table` (DDL), and the amount column only under `alter table … drop column`.',
      },
      {
        q: 'The fee ledger holds Ana 60, Bala 260, Cara 40, Cara 90, Divya 0 — five rows summing 510. After `update fee set amount = amount + 30 where mid = "m3"`, the ledger sums to —',
        options: ['540', '570', '660', 'still 510', 'the statement is refused'],
        answer: 4,
        explain: 'the where gate matches Cara’s two rows only: 40→70 and 90→120, so 30 is added twice and 510 + 60 = 570. 540 adds once, 660 is the no-gate walk over all five rows, and "still 510" forgets that update revises values.',
      },
      {
        q: 'After `insert into fee (select mid, film, 0 from loan where due = "2026-03-12")` on the five-row fee ledger, the ledger holds —',
        options: ['5 rows', '6 rows', '7 rows', 'the insert is refused', '6 rows and one null'],
        answer: 2,
        explain: 'the select returns exactly two loan rows due 2026-03-12 (the m3 Vastra and the m3 Ravan), so two zero-amount rows join the ledger: five walk to seven. The insert succeeds — no key collision, since fee’s pair key (mid, film) has no zero-fine rows yet.',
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
            q: 'Classify each statement by language and by what it moves: `create table screening (hall varchar(8), hour int)`; `insert into screening values ("Alpha", 6)`; `drop table screening`.',
            solution: [
              'Take the three statements one at a time, against the DDL/DML contract.',
              'So `create table screening (hall varchar(8), hour int)` is DDL: it declares a new relation — two columns from the seven-type census — and the catalog grows while zero rows exist.',
              'Now `insert into screening values ("Alpha", 6)` is DML: it places one tuple into the instance — hall "Alpha", hour 6 — leaving the structure untouched.',
              'And `drop table screening` is DDL again: the relation leaves the catalog entirely — structure, the one row, everything — and any later select on it errors.',
              'Hence DDL, DML, DDL; schema, instance, schema — the contract holds at every station.',
            ],
            answer: 'DDL (schema grows) / DML (instance gains a row) / DDL (relation removed)',
          },
          {
            q: 'The club declares `city varchar(15)` and inserts "Mumbai Suburban District". What does the engine do, and why does the answer not depend on the char/varchar split?',
            solution: [
              'Take the value’s length first: "Mumbai Suburban District" carries 24 characters.',
              'So the declaration varchar(15) sets 15 as the CEILING, not the bill — and 24 exceeds the ceiling.',
              'Now the engine refuses the insert outright: value too long for the column — in strict SQL the statement errors; some engines truncate with a warning, and the exam expects the strict answer named.',
              'And the char/varchar split never enters: char(15) would pad a short value with spaces, but neither form accepts a value past its declared n.',
              'Hence the insert is refused (or warned-truncated only in lenient dialects) — the ceiling binds both string forms.',
            ],
            answer: 'refused — 24 characters exceed the declared ceiling of 15 (ceiling binds char and varchar alike)',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Write the declaration for the screening table the club actually needs — hall, hour, film, and the day — with film referencing the loan ledger’s film values, and state which column(s) form the primary key.',
            solution: [
              'Take the columns first: hall varchar(8), hour int, film varchar(20), day date — four columns, three types from the census.',
              'So the identification question: can one hall at one hour show two films on one day? No — a hall shows one film per slot — so the pair (hall, hour) with the day pins it: primary key (hall, hour, day).',
              'Now the reference: film names a film the club owns — declared in loan’s film column — so `foreign key (film) references loan(film)` would be the clause if loan.film were a declared key; in the club’s world the reference is declared conceptually, the engine clause reserved for the real key columns.',
              'And the census check: 4 columns, 1 composite key of 3 attributes, the date type carrying the club year 2026.',
              'Hence `create table screening (hall varchar(8), hour int, film varchar(20), day date, primary key (hall, hour, day))` — the DDL answers "what identifies a screening" before any row exists.',
            ],
            answer: 'create table screening (hall varchar(8), hour int, film varchar(20), day date, primary key (hall, hour, day))',
          },
          {
            q: 'The fee ledger holds 60, 260, 40, 90, 0 (sum 510). Walk BOTH statements: `update fee set amount = amount + 30` (no where) and `update fee set amount = amount * 2 where amount >= 100`. What does the ledger sum to after each, run independently from the original ledger?',
            solution: [
              'Take statement one: no where gate — every row matches.',
              'So each of the five amounts walks +30: 60→90, 260→290, 40→70, 90→120, 0→30 — and the sum walks 510 + 5×30 = 510 + 150 = 660.',
              'Now statement two, from the original ledger again: the gate passes amounts ≥ 100 — Bala’s 260 and Cara’s 120-row at 90 is BELOW 100, so only 260 matches.',
              'And 260 × 2 = 520: the ledger reads 60, 520, 40, 90, 0 — summing 60 + 520 + 40 + 90 + 0 = 710.',
              'Hence 660 after the blind update, 710 after the gated doubling — the where gate is the difference between bookkeeping and accident.',
            ],
            answer: '660 (all five rows +30); 710 (only the 260 row doubles)',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The club runs, in order: `insert into member values ("m6", "Farid", "Pune")`; then `insert into member values ("m1", "Fake Ana", "Surat")`; then `update member set city = "Surat" where mid = "m1"`. State the final member census and the fate of each statement.',
            solution: [
              'Take the world before: five members — m1 Ana Pune, m2 Bala Delhi, m3 Cara Pune, m4 Divya Nashik, m5 Esha Delhi — with primary key (mid).',
              'So statement one inserts m6 Farid Pune: no collision — m6 is new — and the census walks to six members, Pune 3 / Delhi 2 / Nashik 1.',
              'Now statement two inserts m1 Fake Ana Surat: the primary key wall stands — m1 already identifies Ana — the WHOLE insert is refused, and no partial row lands.',
              'And statement three updates m1’s city to Surat: m1 exists (it is Ana), the gate passes one row, and the census reads Pune 2 / Delhi 2 / Nashik 1 / Surat 1 over six members — Ana has moved cities, not been forged.',
              'Hence the final census: six members, cities Pune 2 / Delhi 2 / Nashik 1 / Surat 1 — one insert landed, one refused by the wall, one update moved a real tuple.',
            ],
            answer: '6 members; Pune 2, Delhi 2, Nashik 1, Surat 1; insert 1 lands, insert 2 refused (duplicate key), update moves Ana',
            figures: [
              {
                caption:
                  'The refused-duplicate wall: the forged insert carrying mid = "m1" meets the primary key and is refused whole — the member table’s five (later six) rows stand untouched, because two tuples with one key are one fact written twice.',
                svg: db32DuplicateWallSvg(),
              },
            ],
          },
          {
            q: 'Explain, with the club’s own rows, why the foreign key clause `foreign key (mid) references member(mid)` on the loan table would refuse `insert into loan values ("m9", "Kantara", "action", "2026-03-20")` — and what ch.2 witness this prices.',
            solution: [
              'Take the reference first: the clause promises that every value in loan.mid exists in member.mid — the engine polices the promise on EVERY insert.',
              'So the incoming row carries mid = "m9"; the member table holds m1 through m6 — m9 identifies nobody.',
              'Now the engine refuses the insert: the row would reference a member tuple that does not exist — a loan by a member who never joined.',
              'And the ch.2 witness prices exactly: the m9 refusal was the relational model’s referential-integrity walk, proved by hand from the heading set; here the SAME refusal costs one DDL line and runs forever.',
              'Hence the refusal is the constraint made mechanical — ch.2’s craft became the engine’s own police, and no query-side check can ever be forgotten again.',
            ],
            answer: 'refused — m9 exists in no member tuple; ch.2’s m9 referential refusal now engine-enforced',
          },
          {
            q: 'The census table in this lesson lists six station rows. Which stations move the SCHEMA and which move the INSTANCE, and which single station erases data AND structure together?',
            solution: [
              'Take the split first: the DDL moves the schema — create table, alter table, drop table.',
              'So the lifecycle’s schema stations are the first (create: the structure is declared) and the last (drop: the structure retires).',
              'Now the instance stations: the five inserts, the +30 update, the zero-row delete, and the insert-select — all DML, all moving tuples while the structure holds.',
              'And the eraser: drop table removes the relation ENTIRELY — rows, structure, catalog entry — the single station that erases both at once (delete takes rows only).',
              'Hence schema: create and drop; instance: every insert, update and delete; and drop is the only station whose undo is the catalog itself.',
            ],
            answer: 'schema: create and drop; instance: the inserts, the update, the delete; drop erases both together',
          },
        ],
      },
    ],
  },
]

import type { Block } from '../../../src/data/library/types'

function db36TautologyPanelSvg(): string {
  const W = 880
  const H = 360
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The tautology panel: the quote-break input slides into the built predicate turning name equals blank OR one equals one into a predicate true for every row, and all five member rows pour out of the where gate instead of one">`
  s += `<rect x="8" y="8" width="${W - 16}" height="${H - 16}" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
  s += `<text x="${W / 2}" y="34" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="bold" fill="#1e293b" text-anchor="middle">the quote-break: data masquerading as code rewrites the predicate</text>`
  // intended query
  s += `<rect x="40" y="60" width="380" height="66" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/>`
  s += `<text x="230" y="82" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="bold" fill="#2563eb" text-anchor="middle">what the application meant</text>`
  s += `<text x="230" y="102" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#1e293b" text-anchor="middle">select * from member</text>`
  s += `<text x="230" y="118" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#1e293b" text-anchor="middle">where name = 'input' and pin = 'pin-input'</text>`
  // the injected input
  s += `<rect x="40" y="140" width="380" height="56" fill="#ffffff" stroke="#dc2626" stroke-width="1.8"/>`
  s += `<text x="230" y="162" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="bold" fill="#dc2626" text-anchor="middle">what the input box received</text>`
  s += `<text x="230" y="184" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#dc2626" text-anchor="middle">' OR '1'='1</text>`
  // built predicate
  s += `<rect x="40" y="212" width="380" height="92" fill="#ffffff" stroke="#dc2626" stroke-width="2.5"/>`
  s += `<text x="230" y="236" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="bold" fill="#dc2626" text-anchor="middle">what the engine actually runs</text>`
  s += `<text x="230" y="258" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#1e293b" text-anchor="middle">where name = '' OR '1'='1' and pin = '...'</text>`
  s += `<text x="230" y="282" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#dc2626" text-anchor="middle" font-weight="bold">'1'='1' is TRUE for every row — the tautology</text>`
  s += `<text x="230" y="298" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#64748b" text-anchor="middle">the quote closed the string early; the rest is new code</text>`
  // result side
  s += `<line x1="428" y1="200" x2="500" y2="200" stroke="#dc2626" stroke-width="2.5"/>`
  s += `<polygon points="500,200 490,195 490,205" fill="#dc2626"/>`
  s += `<rect x="508" y="66" width="330" height="110" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>`
  s += `<rect x="508" y="66" width="330" height="24" fill="#dc2626"/>`
  s += `<text x="673" y="83" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">the gate now passes EVERY row</text>`
  const rows: Array<[string, string, string]> = [
    ['m1', 'Ana', 'Pune'],
    ['m2', 'Bala', 'Delhi'],
    ['m3', 'Cara', 'Pune'],
    ['m4', 'Divya', 'Nashik'],
    ['m5', 'Esha', 'Delhi'],
  ]
  rows.forEach((r, i) => {
    const y = 96 + i * 15
    s += `<text x="530" y="${y + 8}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#1e293b">${r[0]}   ${r[1]}   ${r[2]}</text>`
  })
  s += `<text x="673" y="168" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="bold" fill="#dc2626" text-anchor="middle">5 rows return — not 1</text>`
  s += `<rect x="508" y="184" width="330" height="120" fill="#ffffff" stroke="#059669" stroke-width="2"/>`
  s += `<rect x="508" y="184" width="330" height="24" fill="#059669"/>`
  s += `<text x="673" y="201" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">the honest gate (for contrast)</text>`
  s += `<text x="673" y="228" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#1e293b" text-anchor="middle">one intended member row matches name and pin</text>`
  s += `<text x="673" y="250" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#334155" text-anchor="middle">the other four drop: their name or pin differs</text>`
  s += `<text x="673" y="276" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#059669" text-anchor="middle" font-weight="bold">1 row returns — the gate selects, not floods</text>`
  s += `<text x="673" y="296" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#64748b" text-anchor="middle">same table, same where shape, honest data</text>`
  s += `<text x="${W / 2}" y="${H - 14}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" fill="#334155" text-anchor="middle">the injection arithmetic, pinned: the naive login with the quote-break returns ALL 5 rows, not 1 — the predicate stopped selecting</text>`
  s += '</svg>'
  return s
}

export const blocks36b: Block[] = [
  { kind: 'heading', text: 'Triggers: logic that fires itself' },
  {
    kind: 'para',
    text: 'The procedure waits for its call; the trigger does not. A trigger is a stored block bound to a TABLE and an EVENT — insert, update or delete — that the engine fires AUTOMATICALLY whenever that event touches the table. The census words are event-condition-action, and each clause is a decision the declaration records. The event: which statement kind, and before or after — `after insert on loan` fires once the loan row is safely stored; a `before` variant fires first and may veto the write outright. The condition: optional — the body may run for every insert or gate itself to the rows that matter. The action: the body, one statement or a bracketed block, whose writes ride INSIDE the triggering statement’s own transaction — if the insert fails later, the trigger’s writes roll back with it.',
  },
  {
    kind: 'para',
    text: 'The club’s own trigger prices the census on its finest everyday automation: when a loan arrives, a zero-fee record should open for it — the fine starts at nothing and grows only if the return goes unpaid. One declaration: `create trigger loan_arrival after insert on loan for each row begin atomic insert into fee values (new.mid, new.film, 0, curdate()); end`. The body reads the NEW row — `new.mid` and `new.film` are the just-inserted values, the trigger’s only memory of what caused it — and writes the zero-fee row at today’s date. `begin atomic` is the guarantee clause: the body’s write is atomic with the triggering insert — both land, or neither does; the fee ledger can never show a fine for a loan that failed to insert.',
  },
  {
    kind: 'para',
    text: 'The firing walk pins the arithmetic exactly once. `insert into loan values ("m5", "Gulaab", "drama", "2026-03-15")` — Esha borrows the drama — lands as loan’s newest row. The AFTER INSERT lamp lights, and the trigger body runs EXACTLY ONCE (for each row — and one row was inserted): the fee ledger gains (m5, Gulaab, 0, today). No application code fired it; no scheduler ran it; the EVENT was the schedule. The exam’s standing questions are the count (once per inserted row — a bulk insert of three loans fires three times) and the timing (after the row is safely stored, so new is real) — and both are answered by the declaration line itself.',
  },
  {
    kind: 'figure',
    caption:
      'The trigger flow: the insert of loan (m5, Gulaab, drama, 2026-03-15) lands; the AFTER INSERT lamp lights exactly once; the body — begin atomic insert into fee values (new.mid, new.film, 0, curdate()) end — writes the zero-fee row (m5, Gulaab, 0.00). The event is the schedule; the guarantee is the atomicity.',
    svg: db36TriggerFlowSvg(),
  },
  {
    kind: 'para',
    text: 'The trigger census completes with its before/after discipline, because the two timings answer different questions. AFTER triggers REACT — they record, propagate, accrue: the club’s zero-fee opener is pure after-logic (the loan exists; the fine may begin). BEFORE triggers GUARD — they run first, can rewrite the incoming row (new.amount = 0 is their power) and can raise an error that vetoes the write entirely: a before-insert guard on fee refusing negative amounts would be seat 3.5’s check constraint rebuilt as code. The exam’s trap is assigning the wrong timing to the wrong job — guards fire before, reactions fire after — and the club’s rule follows the same line: a promise seat 3.5 can express as a constraint belongs in the constraint; only logic the constraint language cannot say belongs in a trigger.',
  },
  { kind: 'heading', text: 'The SQL-injection risk: data masquerading as code' },
  {
    kind: 'para',
    text: 'Now the hazard. Every query this chapter has shown kept a clean boundary: the SQL was written by a person, the values rode inside it as quoted literals, and the engine parsed the whole statement as ONE language. The injection breaks the boundary by hand. A login form builds its query by string concatenation — gluing the user’s typed input into the SQL text — and the engine, seeing one string, parses ALL of it as code. The club’s login intends: `select * from member where name = "<typed>" and pin = "<typed>"`. The attacker types a value engineered to escape its quotes and bring new code with it: the classic quote-break, "OR 1=1" wearing its own quotes.',
  },
  {
    kind: 'para',
    text: 'The built predicate tells the whole story. The engine receives `where name = "" OR "1"="1" and pin = "…"`. The typed value closed its quote early — the string was done after the empty name — and everything after rode in as NEW SQL. The predicate now reads: name is empty, OR the string one equals the string one. That second clause is a TAUTOLOGY — true for every row in the table, no membership required, no pin ever checked. The where gate stops selecting and starts flooding: the pinned arithmetic says the naive login with the quote-break returns ALL FIVE member rows, not the one legitimate user. And the gate is only the harmless beginning — the same hole ships `; drop table fee` after a closed quote on engines that allow stacked statements, which is why the risk is never a curiosity but the wall between the application and every table the connection can touch.',
  },
  {
    kind: 'figure',
    caption:
      'The tautology panel: the input box receives a quote-break ("OR 1=1"); the built predicate closes its string early and gains a clause true for every row; the where gate floods and all five member rows pour out — not the one intended. Beside it, the honest gate for contrast: same table, same shape, one row.',
    svg: db36TautologyPanelSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 2. Fire the trigger exactly once — then read the tautology.',
    steps: [
      'Take the loan insert first: insert into loan values ("m5", "Gulaab", "drama", "2026-03-15") — one row, one event.',
      'So the AFTER INSERT lamp lights exactly once for the one row, and the atomic body writes (m5, Gulaab, 0, today) into fee — no caller, no scheduler.',
      'Now the login form concatenates the typed value into the predicate: the quote-break closes the string early and adds OR "1"="1".',
      'And "1"="1" is true for every row of member — the where gate passes all five, the pin never checked: the pinned arithmetic of the flood.',
      'Hence one insert fired one trigger and one login flooded five rows — stored logic fired itself; data masquerading as code rewrote the query. The defense census is next.',
    ],
    answer: 'the trigger fired once (m5, Gulaab, 0); the tautology returned all 5 rows',
  },

  { kind: 'heading', text: 'The trigger census completed: order, mutation, discipline' },
  {
    kind: 'para',
    text: 'Three standing qualifiers finish the trigger census. FIRST, multiple triggers on one event: the loan table could carry a second `after insert` trigger — an audit writer, say — and standard SQL fires them in declaration order; the exam’s count question (“how many rows did the two triggers write?”) is answered by reading both declarations, one firing each per row. SECOND, the mutation-table honesty: standard SQL FORBIDS a trigger from writing to the table that fired it — a trigger on loan cannot insert into loan, because the reaction would re-trigger itself into an endless fall; the club’s loan-arrival design respects it by writing to fee, a DIFFERENT table, which is the whole architecture of the reaction. THIRD, the discipline line the seat’s title carries: a trigger is logic NO caller can forget to run — which makes it the right home for invariants every write must keep, and the wrong home for anything the business should choose to do (the fee convention is a law; a marketing email would be a choice, and choices belong in applications).',
  },
  {
    kind: 'para',
    text: 'The exam’s trigger recognition set prices all three: count the firings (per-row semantics × the rows the event touched), name the timing (before guards and may veto; after reacts to the stored row), and spot the mutation violation (a loan-trigger writing loan — refused by the standard, and by every honest declaration). The club’s second honest trigger would ride BEFORE, not after: `create trigger fee_guard before insert on fee for each row begin atomic set new.amount = greatest(new.amount, 0); end` — a clamp that rewrites any negative fine to zero before it lands, the before-timing’s veto-and-rewrite power priced on the ledger. Seat 3.5’s check constraint refuses the negative; the before-trigger REPAIRS it — the difference between the two timings, in one club-sized example.',
  },
  {
    kind: 'para',
    text: 'The tautology’s truth-table honesty deserves its own walk, because the exam asks for the PREDICATE’S verdict per row, not just the flood count. The broken predicate reads: name = "" OR "1"="1" AND pin = "<typed>". SQL’s operator precedence binds AND tighter than OR, so the engine parses (name = "") OR ("1"="1" AND pin = …) — the first disjunct is false for every member (no name is the empty string), and the second disjunct’s "1"="1" is true for EVERY row while the pin check rides INSIDE it. The whole predicate is therefore true for all five rows regardless of any pin — the flood is not bad luck, it is the truth table: false OR true is true, five times.',
  },
  {
    kind: 'para',
    text: 'And the parameterized wall’s verdict per row completes the contrast. The honest predicate (name = ? AND pin = ?) with the attacker’s strings riding the lanes compares every member’s actual name against the 12-character break string — a match for nobody — and every pin against the second lane string: false AND anything is false per row. Five verdicts, five false, an empty result — the gate selects nothing, which is the correct answer for a login attempt carrying code where a name should be. Same input, same table, two truth tables: the wall did not block the input, it changed the LANGUAGE the input is read in.',
  },  {
    kind: 'para',
    text: 'The pair division also prices the FAILURE modes, because the exam’s trigger questions are mostly mis-assignment questions. A trigger doing choice-work (the marketing example) fires on writes its designer never foresaw — a bulk import fires it per row, a repair script fires it mid-maintenance — and the choice executes at moments nobody chose. A procedure doing reaction-work (a zero-fee opener called manually) depends on every caller remembering to call it — one forgotten insert opens an unaccounted loan, and the ledger’s invariant is broken by an omission no constraint can see. The census’s assignment rule is therefore an invariant test: if the work must happen on EVERY write or the world lies, it is a trigger; if the work is a business act someone decides, it is a procedure. The club’s two stored objects pass the test in their assigned homes, and the exam’s recognition set is the same test applied to stranger objects.',
  },  {
    kind: 'para',
    text: 'One more membership note the count question needs: the trigger fires for the AUTHORIZED rows only — a bulk insert refused by a constraint fires nothing for the refused rows, because the AFTER event fires after the row is safely stored, and a refused row is never stored. The club’s three-row bulk insert with one duplicate-pair failure (seat 3.2’s atomic refusal) fires the trigger ZERO times — the whole statement died before any row existed. Fire-after-store, never fire-after-attempt: the count question and the atomicity question answer each other.',
  },
]
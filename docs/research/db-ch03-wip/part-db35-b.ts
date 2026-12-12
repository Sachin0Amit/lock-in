import type { Block } from '../../../src/data/library/types'

function db35PromiseRingSvg(): string {
  const W = 640
  const H = 400
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The promise triangle as three narrowing rings around one table: the outer privilege ring narrows what you may touch, the middle constraint ring narrows what you may write, the inner view ring narrows what you see, and the declared table sits at the center">`
  s += `<rect x="8" y="8" width="${W - 16}" height="${H - 16}" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
  s += `<text x="${W / 2}" y="34" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="bold" fill="#1e293b" text-anchor="middle">three promises, one table — each ring narrows in its own direction</text>`
  s += `<circle cx="${W / 2}" cy="218" r="150" fill="none" stroke="#7c3aed" stroke-width="2.5"/>`
  s += `<text x="${W / 2}" y="88" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="bold" fill="#7c3aed" text-anchor="middle">privilege — narrows what you may TOUCH</text>`
  s += `<circle cx="${W / 2}" cy="218" r="106" fill="none" stroke="#d97706" stroke-width="2.5"/>`
  s += `<text x="${W / 2}" y="132" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="bold" fill="#d97706" text-anchor="middle">constraint — narrows what you may WRITE</text>`
  s += `<circle cx="${W / 2}" cy="218" r="62" fill="none" stroke="#059669" stroke-width="2.5"/>`
  s += `<text x="${W / 2}" y="176" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="bold" fill="#059669" text-anchor="middle">view — narrows what you SEE</text>`
  s += `<rect x="${W / 2 - 52}" y="196" width="104" height="44" rx="6" fill="#2563eb"/>`
  s += `<text x="${W / 2}" y="215" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">the declared</text>`
  s += `<text x="${W / 2}" y="230" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">table</text>`
  s += `<text x="${W / 2}" y="${H - 30}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" fill="#334155" text-anchor="middle">grant, constraint, definition — the engine keeps all three at once, on every session and every write</text>`
  s += '</svg>'
  return s
}

function db35CascadeChainSvg(): string {
  const W = 760
  const H = 330
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The cascade chain: deleting member m4 pulls loan row m4-Sahib and fee row m4-Sahib-0 down with it — three linked rows fall together; the set-null alternative leaves the loan row standing with a null mid">`
  s += `<rect x="8" y="8" width="${W - 16}" height="${H - 16}" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
  s += `<text x="${W / 2}" y="34" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="bold" fill="#1e293b" text-anchor="middle">delete from member where mid = 'm4' — under on delete cascade, three rows die together</text>`
  const cols: Array<[number, string, string, string, string]> = [
    [50, 'member', 'm4  Divya  Nashik', '#dc2626'],
    [300, 'loan', 'm4  Sahib  classic  2026-03-02', '#dc2626'],
    [550, 'fee', 'm4  Sahib  0.00', '#dc2626'],
  ]
  for (const [x, label, row, color] of cols) {
    s += `<rect x="${x}" y="60" width="180" height="30" fill="${color}"/>`
    s += `<text x="${x + 90}" y="80" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="bold" fill="#ffffff" text-anchor="middle">${label}</text>`
    s += `<rect x="${x}" y="90" width="180" height="34" fill="#ffffff" stroke="${color}" stroke-width="2"/>`
    s += `<text x="${x + 90}" y="112" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#1e293b" text-anchor="middle">${row}</text>`
    s += `<line x1="${x + 90}" y1="124" x2="${x + 90}" y2="168" stroke="${color}" stroke-width="2" stroke-dasharray="5,4"/>`
    s += `<polygon points="${x + 90},168 ${x + 85},158 ${x + 95},158" fill="${color}"/>`
  }
  s += `<line x1="230" y1="98" x2="300" y2="98" stroke="#dc2626" stroke-width="2"/>`
  s += `<line x1="480" y1="98" x2="550" y2="98" stroke="#dc2626" stroke-width="2"/>`
  s += `<rect x="130" y="172" width="510" height="54" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>`
  s += `<text x="385" y="194" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="bold" fill="#dc2626" text-anchor="middle">the delete falls down the reference chain — member → loan → fee</text>`
  s += `<text x="385" y="215" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#334155" text-anchor="middle">one delete statement, three rows gone: the orphan-loan and orphan-fee worlds never get a chance to exist</text>`
  s += `<rect x="130" y="238" width="510" height="50" fill="#ffffff" stroke="#d97706" stroke-width="2"/>`
  s += `<text x="385" y="258" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="bold" fill="#d97706" text-anchor="middle">the alternative — on delete set null</text>`
  s += `<text x="385" y="278" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#334155" text-anchor="middle">the loan row SURVIVES with a null mid: the film record stays, the borrower reference becomes the absent value</text>`
  s += `<text x="${W / 2}" y="${H - 16}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" fill="#334155" text-anchor="middle">cascade prices forgetting (three rows die); set null prices remembering (the row stays, the link is cut)</text>`
  s += '</svg>'
  return s
}

export const blocks35b: Block[] = [
  { kind: 'heading', text: 'The constraint census: five families' },
  {
    kind: 'para',
    text: 'Constraints are the schema’s promises made enforceable, and SQL’s census counts five families — not null, primary key, foreign key, unique, and check. Seat 3.2 already declared two of them (the primary keys and the foreign keys inside the create-table walks); this census names all five, prices each on the club, and adds the syntax that NAMES a constraint — because a named promise can be dropped or altered later, and the GATE asks for the violation mechanics, not the vocabulary.',
  },
  {
    kind: 'para',
    text: 'NOT NULL is the narrowest promise: this column carries no absent value — every tuple must supply one. The club’s home is `mid varchar(4) not null`: a member without an id is not a member the ledger can track. PRIMARY KEY is the identification promise from ch.2, made mechanical: the key columns carry no nulls (you cannot identify what is absent) and no duplicates (two tuples, one key, refused) — and the engine builds the lookup structure under it for free. FOREIGN KEY is the reference promise: `foreign key (mid) references member(mid)` on the loan table means every borrower exists — the ch.2 m9 refusal, now priced in SQL: the engine checks every insert’s mid against the member catalog and refuses orphans on sight.',
  },
  {
    kind: 'para',
    text: 'UNIQUE is the softer twin of the primary key: it promises no duplicate VALUES in a column or pair, without the identification burden. The club’s honest use is `unique (name, city)` — every (name, city) pair distinct across member: two Anas may both exist (different mids), but two "Ana, Pune" tuples cannot, because at one club in one city the same person is one membership, not two. UNIQUE columns MAY hold a null (in standard SQL), while primary-key columns may not — the exam’s favorite distinction between the twins. And CHECK is the range promise: `check (amount >= 0)` on the fee table says a fine is never negative — the club may owe you a waiver (seat 3.3’s abs walk) but the ledger never owes itself. All five hold on the declared club: every one of the five fee rows satisfies the check, every (name, city) pair is distinct, every borrower exists.',
  },
  {
    kind: 'table',
    caption: 'The five-family census, each with its club declaration and its pinned witness.',
    head: ['family', 'the promise', 'club declaration', 'the witness it prices'],
    rows: [
      ['not null', 'no absent values here', 'mid varchar(4) not null', 'a member without an id is untrackable'],
      ['primary key', 'identifies every tuple', 'primary key (mid, film) on loan', 'Cara’s two loans need the pair'],
      ['foreign key', 'every reference exists', 'foreign key (mid) references member(mid)', 'the m9 insert refused'],
      ['unique', 'no duplicate values', 'unique (name, city) on member', 'one "Ana, Pune" tuple only'],
      ['check', 'the value stays in range', 'check (amount >= 0) on fee', 'all 5 fee rows hold it'],
    ],
  },
  { kind: 'heading', text: 'The cascade arithmetic: what happens when the referenced row dies' },
  {
    kind: 'para',
    text: 'The foreign key’s hardest question is not the insert — it is the DELETE. Divya (m4) leaves the club, and her member row must go. But the loan ledger holds (m4, Sahib, classic, 2026-03-02), and the fee ledger holds (m4, Sahib, 0.00): delete the member row and those two rows reference a member who no longer exists — orphaned, exactly the broken-reference world the foreign key was built to make impossible. SQL’s answer is a choice the DECLARATION makes in advance, on the foreign-key clause itself: `on delete cascade` (the deletion falls down the reference chain — the loan row and the fee row die with their member, three rows gone together) or `on delete set null` (the loan row SURVIVES, its mid set to the absent value — the film record stays, the borrower link is cut) or the default `restrict` (the delete is REFUSED while any referencing row exists — Divya cannot leave until her loans are settled by hand).',
  },
  {
    kind: 'para',
    text: 'The club’s pinned arithmetic prices the cascade: deleting m4 under `on delete cascade` kills exactly THREE rows — the member row itself, the loan row (m4, Sahib), and the fee row (m4, Sahib, 0). One statement, three funerals, no orphans ever. The set-null alternative prices the opposite philosophy: the loan row survives with a null mid — the club keeps the film’s circulation history but loses the borrower’s name, and the null mid then trips every join that tries to recover it (seat 3.1’s three-valued walk: a null in the join key matches nothing). Which to declare is a business decision the DDL records: cascade prices forgetting, set null prices remembering, restrict prices the human in the loop. The exam asks for the ROW COUNT under each — three, one-surviving, zero-deleted — and the count is the whole answer.',
  },
  {
    kind: 'figure',
    caption:
      'The cascade chain: one `delete from member where mid = "m4"` falls down the reference chain — the member row, the loan row (m4, Sahib) and the fee row (m4, Sahib, 0) die together, three funerals from one statement. Below, the set-null alternative: the loan row survives with a null mid, the film record kept and the borrower link cut.',
    svg: db35CascadeChainSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 2. Price the cascade against set null on the m4 walk.',
    steps: [
      'Take the reference chain first: member (m4, Divya, Nashik) is referenced by loan (m4, Sahib, classic, 2026-03-02), which is referenced by fee (m4, Sahib, 0.00) — three rows, two references.',
      'So under on delete cascade, the delete of the member row falls the chain: the loan row cannot outlive its member, the fee row cannot outlive its loan — three rows die together.',
      'Now under on delete set null: the delete removes only the member row; the loan row survives with mid null — the film history kept, the borrower link cut, and the fee row survives under it untouched.',
      'And under the default restrict: the delete is refused outright while the two referencing rows exist — Divya leaves only after her loan and fee rows are settled by hand.',
      'Hence the three philosophies price three row counts: cascade 3 deleted, set null 1 deleted and 2 kept (one with a null key), restrict 0 deleted and 1 refused — the declaration decides before the data does.',
    ],
    answer: 'cascade: 3 rows die; set null: the loan row survives with a null mid; restrict: the delete is refused',
  },

  {
    kind: 'example',
    title: 'Illustration 2b. Price the m9 refusal step by step at the engine.',
    steps: [
      'Take the incoming insert: insert into loan values ("m9", "Kantara", "action", "2026-03-20") — a loan for a member the club has never declared.',
      'So the engine consults the foreign key: loan.mid references member(mid) — the promise says every value shipped into loan.mid must exist in member.mid.',
      'Now the lookup: member holds m1 through m6 — "m9" matches no tuple — the promise is broken by this row.',
      'And the verdict is the WHOLE statement: no partial row, no warning — the insert is refused, and the loan ledger stays exactly as it was.',
      'Hence ch.2’s dangling-reference refusal (the m9 walk) costs one DDL line and runs forever — the constraint is the proof made mechanical.',
    ],
    answer: 'the m9 insert is refused at the foreign-key gate — every borrower must exist',
  },
  { kind: 'heading', text: 'Naming promises, and the genre-domain check' },
  {
    kind: 'para',
    text: 'Anonymous promises are hard to retire. The constraint syntax the exam expects names them: `constraint fee_amount_positive check (amount >= 0)` — the club’s range promise now carries the name fee_amount_positive, and `alter table fee drop constraint fee_amount_positive` retires exactly that promise while every other stands. The club’s genre domain shows the named check’s best use: `constraint loan_genre_known check (genre in ("classic", "drama", "action", "thriller"))` — the four-genre census ch.2’s screening table carried, now engine-enforced, so a loan row for a genre the club does not stock is refused at the gate. Named or not, the enforcement is identical; the name buys the DROP and the paper trail, which the DBA values far more than the parser does.',
  },
  {
    kind: 'para',
    text: 'The census closes with two honesty notes the exam asks as qualifiers. First, constraint checks can be DEFERRED in standard SQL — a transaction may promise `deferrable initially deferred` so the check runs at COMMIT instead of per statement, letting a two-step swap (move every loan from member A to member B) pass through a state that violates the promise mid-flight. The club declares nothing deferred — its writes are one-statement honest — but the exam’s identification set names the option. Second, the five families are checked in ORDER per write: not null and check on the row itself, then unique and primary key against the table, then the foreign key against the referenced tables — which is why a single bad insert can earn several violation names, and the exam’s "which constraint refused it" is answered by the FIRST family whose promise the row breaks.',
  },
  {
    kind: 'para',
    text: 'The cascade arithmetic earns one worked exam shape in full, because the count question is the set’s standing form. The club declares loan’s foreign key WITH the cascade option and fee’s with set null: Divya (m4) resigns, and `delete from member where mid = "m4"` runs. The engine walks the two branches independently: loan’s branch takes the cascade — the loan row (m4, Sahib) cannot outlive its member, so it dies; fee’s branch takes the other philosophy — set null does not follow loan’s funeral, because fee.mid references MEMBER directly, so the fee row survives as (null, Sahib, 0.00), the fine kept and the borrower link cut. The pinned count: member −1, loan −1, fee −0 with a null key gained — one delete, three tables, two philosophies priced per branch.',
  },
  {
    kind: 'para',
    text: 'And the null-key aftermath is seat 3.1’s ladder at work: the surviving fee row’s null mid matches NO join — `select member.name, fee.amount from member join fee on member.mid = fee.mid` passes unknown at the gate and drops the row entirely. The club keeps the fine in the ledger and loses the trace to its owner through this path; recovering it wants the is-null walk (select the orphaned fines explicitly) or the receipt trail. This is the set-null philosophy’s price stated honestly: the row survives, but every join that assumes a borrower silently loses it — a row present to the count and absent to the algebra.',
  },  {
    kind: 'para',
    text: 'The five families also answer to a declaration ORDER the club follows on principle: keys first (identification before anything — the primary keys of seat 3.2), references second (the foreign keys that bind the tables together), then the row-level promises (not null, check), then the softer uniqueness (unique where the pair matters but the key does not). The order is not syntax — the engine checks per write, not per declaration — but it is the READING order a reviewer uses, and the exam’s “list the constraints this declaration carries” is answered in exactly that walk: loan reads primary key (mid, film), foreign key (mid) references member(mid), the genre-domain check; fee reads its pair key, its member reference, and the amount check. A declaration read in order is a declaration understood.',
  },
]
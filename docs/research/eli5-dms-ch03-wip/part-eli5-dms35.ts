function db35ViewPlateSvg(): string {
  const W = 880
  const H = 320
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The view plate: the member table with its five rows sits behind, the pune_members view is a two-row window cut in front showing only Ana and Cara, and the stored query select mid, name from member where city equals Pune is written on the window frame">`
  s += `<rect x="8" y="8" width="${W - 16}" height="${H - 16}" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
  s += `<text x="${W / 2}" y="34" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="bold" fill="#1e293b" text-anchor="middle">the view is a window, not a copy — member behind, pune_members in front</text>`
  // member table (behind)
  s += `<rect x="60" y="60" width="330" height="210" fill="#94a3b8" opacity="0.18"/>`
  s += `<rect x="60" y="60" width="330" height="206" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/>`
  s += `<rect x="60" y="60" width="330" height="24" fill="#2563eb"/>`
  s += `<text x="225" y="77" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="bold" fill="#ffffff" text-anchor="middle">member — the base table, 5 rows</text>`
  const members: Array<[string, string, string, boolean]> = [
    ['m1', 'Ana', 'Pune', true],
    ['m2', 'Bala', 'Delhi', false],
    ['m3', 'Cara', 'Pune', true],
    ['m4', 'Divya', 'Nashik', false],
    ['m5', 'Esha', 'Delhi', false],
  ]
  members.forEach((r, i) => {
    const y = 88 + i * 34
    if (r[3]) s += `<rect x="62" y="${y - 1}" width="326" height="33" fill="#2563eb" opacity="0.14"/>`
    s += `<text x="80" y="${y + 18}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" fill="#1e293b">${r[0]}   ${r[1]}   ${r[2]}</text>`
  })
  // the window (view, in front)
  s += `<rect x="470" y="96" width="360" height="120" fill="#ffffff" stroke="#059669" stroke-width="2.5"/>`
  s += `<rect x="470" y="96" width="360" height="24" fill="#059669"/>`
  s += `<text x="650" y="113" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="bold" fill="#ffffff" text-anchor="middle">pune_members — the window, 2 rows</text>`
  s += `<text x="590" y="146" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" fill="#1e293b">m1   Ana   Pune</text>`
  s += `<text x="590" y="176" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" fill="#1e293b">m3   Cara   Pune</text>`
  s += `<text x="650" y="204" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#059669" text-anchor="middle" font-weight="bold">materializes on demand — stored once as the query</text>`
  // frame annotation
  s += `<rect x="470" y="230" width="360" height="40" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`
  s += `<text x="650" y="246" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#1e293b" text-anchor="middle">on the frame, the whole definition:</text>`
  s += `<text x="650" y="262" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#7c3aed" text-anchor="middle" font-weight="bold">create view pune_members as select mid, name from member where city = 'Pune'</text>`
  s += `<text x="${W / 2}" y="${H - 18}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" fill="#334155" text-anchor="middle">the highlighted two member rows are exactly the window's contents — nothing is copied, the query is the storage</text>`
  s += '</svg>'
  return s
}

export const blocks35a: Block[] = [
  { kind: 'heading', text: 'Three promises over one table' },
  {
    kind: 'para',
    text: 'Seat 3.2 ended the club’s paperwork with a declaration: every column typed, every key named, every reference enforced. But a declared table is not the whole story. Real databases layer three more promises over it, and this seat walks all three on the same film club. Meet the three at home first, before any jargon. A window shows you only part of the room — the sofa side, never the kitchen. House rules hang on the fridge, and nobody in the house may break them. Your diary carries a little lock, so only you may read or write it. Now give each scene its database name. The **view** is the window: a stored query worn as a table — a window cut into an existing relation, showing a narrowed world to whoever looks through it. The **constraint** is the house rule: a promise the engine keeps — about nulls, keys, references, uniqueness, ranges — that no write may break. The **authorization** is the diary lock: a promise about people. Who may select, insert, update or delete? It is written as grants the engine enforces on every session.',
  },
  {
    kind: 'para',
    text: 'The three share one architecture. They differ only in direction. All of them sit BETWEEN you and the base table, narrowing what passes through. The view narrows what you SEE: a club clerk looking through pune_members cannot even name the Delhi members, because the window shows none of them. The constraint narrows what you may WRITE: no loan row may borrow for a member who does not exist, whatever the application intended. The privilege narrows what you may TOUCH: a grant of select-only means every insert, however innocent, is refused before it reaches any table. Chapter 1’s three-level architecture priced this layering already. The external level is exactly this seat’s view. The schema level is the declared table beneath. And the engine sits between the two, keeping every promise at once.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'View, constraint, privilege',
    text: 'A **view** is a relation defined by a query — create view v as select … — stored as the DEFINITION, materialized on demand. A **constraint** is a rule the engine enforces on every write: the five families are not null, primary key, foreign key, unique and check. A **privilege** is a permission carried by a user or role: select, insert, update, delete — granted with grant, withdrawn with revoke. In five-year-old words: a view is a window that shows only part of the room, and the glass itself is a saved question. A constraint is a house rule on the fridge — even you must keep it. A privilege is the little lock on your diary — it says who may read, and who may write. The view narrows what you see; the constraint narrows what you may write; the privilege narrows what you may touch.',
  },
  { kind: 'heading', text: 'The view: a stored query worn as a table' },
  {
    kind: 'para',
    text: 'The club’s clerk works at the front desk. They should see the Pune crowd — their own counter’s members — without the national roster. One line of DDL builds the window: create view pune_members as select mid, name from member where city = "Pune". Nothing moves at create time. No rows are computed. No copy is taken. Nothing but the DEFINITION — the query text itself — enters the catalog. The moment someone queries the view, the engine runs the stored query against the live base table and hands back the result: two rows, (m1, Ana) and (m3, Cara), the club’s Pune pair. Tomorrow, when Farid of Pune joins under m6, the same view hands back three. The window always shows what the base table currently holds, because the window IS the query.',
  },
  {
    kind: 'para',
    text: 'This is the virtual-relation honesty. It reprices ch.1’s architecture in one sentence: the view is the external level made concrete — a relation shaped for one audience, stored once as its defining query, materialized fresh on every use. The exam turns the honesty into a standing trap by asking where the view’s rows live. The pinned answer is: NOWHERE. Two rows materialize on demand and evaporate after. The only stored thing is the definition. Views cost one catalog entry and buy three distinct goods. Simplicity: the clerk queries pune_members, never re-typing the where clause. Stability: the base table may grow, and the window’s shape holds. And security — the classic use: a salary-free view of an employee table shows org charts without compensation, and a pune_members view shows the front desk its own members and nothing else. The full roster stays behind the frame.',
  },
  {
    kind: 'figure',
    caption:
      'The view plate: the member base table sits behind with its five rows, the Pune pair highlighted. In front, the pune_members window shows exactly those two rows — (m1, Ana) and (m3, Cara). The stored query is written on the frame. Nothing is copied: the window’s contents materialize on demand from the live base table.',
    svg: db35ViewPlateSvg(),
  },
  {
    kind: 'para',
    text: 'One honesty the exam drills, and the club can price immediately: updating THROUGH a view is restricted. Try insert into pune_members values ("m6", "Farid"). It names a view that shows only mid and name — where would city come from? The engine either refuses the insert outright, or — in updatable views — it inserts a row whose unseen column goes null. That is a member of no city, invisible through the very window it arrived through. SQL restricts view updates to the cases where the mapping is one-to-one. The club’s rule of thumb follows: read through windows freely, write through the base table. The transactions echo waits at the seat’s end; the constraint census comes first.',
  },

  { kind: 'heading', text: 'The catalog itself: the meta-view' },
  {
    kind: 'para',
    text: 'There is a view behind every view. The CATALOG — the database’s own dictionary of what exists — is exposed to queries as a family of system views, and the SQL standard names the family information_schema. The club can ask the database what the database knows. select table_name from information_schema.tables walks the declared tables: member, loan, fee, screening — and the catalog’s own entries. select column_name, data_type from information_schema.columns where table_name = "member" returns the type census seat 3.2 declared — mid varchar, name varchar, city varchar. The meta-view is a view in exactly this seat’s sense — a stored query over the catalog’s base data. Its existence closes a loop the DDL opened: every create, alter and drop this book has walked is a catalog edit, and the catalog edits are themselves queryable. The privilege system prices it too. information_schema shows each session only what that session is entitled to see — the meta-view narrows like every other window.',
  },
  {
    kind: 'para',
    text: 'One contrast completes the view’s story, and the exam names it without drilling it: the MATERIALIZED view. Standard SQL’s view is virtual — stored as the definition, recomputed on demand — and the club’s pune_members is exactly that. Some engines offer the materialized cousin. There, the query RESULT is stored as real rows, refreshed when the base tables change or on a schedule. The trade is read speed against freshness. A materialized view answers instantly from storage and lies until refreshed. A virtual view recomputes and never lies, but pays the query cost on every read. The GATE’s sets live on the virtual side — the definition-only storage is the pinned honesty — with the materialized cousin named as the escape hatch for aggregates too heavy to recompute. You pay for speed with truth, or for truth with speed — you choose per window. The club stays virtual: two rows recompute for free.',
  },
  {
    kind: 'example',
    title: 'Illustration 1b. Walk the materialization, query by query.',
    steps: [
      'Take the morning query: the clerk runs select name from pune_members. The engine finds the view in the catalog and reads its stored definition. Then it rewrites the query as select name from (select mid, name from member where city = "Pune").',
      'So the base table answers. The where gate passes city = Pune — Ana (m1) and Cara (m3). Two rows materialize, and the clerk sees them.',
      'Now Farid joins: insert into member values ("m6", "Farid", "Pune") — the BASE table grows to six rows.',
      'And the afternoon query re-runs the same stored definition against the grown base. Three rows now (Ana, Cara, Farid). The window showed two at breakfast and three at lunch, because the window is the query and the query runs fresh.',
      'Hence the pinned honesty in one walk: the view stored its definition once and materialized 2, then 3. Nothing was copied at create time, and nothing went stale.',
    ],
    answer: 'the definition runs fresh per query: 2 rows before Farid, 3 after — the view never stored rows',
  },
  {
    kind: 'para',
    text: 'The mechanics generalize to every window this seat and the exercises build. A view on a JOIN materializes by running the whole join per query — a wide window pays the join cost every time it is opened. That is the honest price of the virtual relation, and the reason engines offer the materialized cousin for heavy aggregates. A view with an order by sorts on demand. A view with an aggregation computes the groups on demand. None of it is cached unless the engine says so. And the GATE’s sets never leave this honesty: the view is the query, and the query is the definition, and the definition is all that storage holds.',
  },  {
    kind: 'para',
    text: 'The club’s view roster rounds out with the other windows the shelf will meet again: a fees_window (select mid, film, amount from fee where paid_on is null — the unpaid fines, seat 3.4’s aggregates over it), a loanings view joining member and loan for the front desk’s circulation list, and the catalog views of information_schema behind them all. Each one is the same animal. A definition in the catalog. A materialization on demand. A grant tree of its own. The GATE’s view questions never leave this shape: what does the window show? Who may look? And what happens to a write aimed through it? The club now carries four honest examples of every answer.',
  },
]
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
    text: 'Constraints are the schema’s promises made enforceable, and SQL’s census counts five families — not null, primary key, foreign key, unique, and check. Picture the house rules on the fridge again. The fridge door is the table, and each rule is a promise the whole house must keep. Seat 3.2 already declared two of them: the primary keys and the foreign keys inside the create-table walks. This census names all five and prices each on the club. It also adds the syntax that NAMES a constraint, because a named promise can be dropped or altered later. The GATE asks for the violation mechanics, not the vocabulary.',
  },
  {
    kind: 'para',
    text: 'NOT NULL is the narrowest promise: this column carries no absent value — every tuple must supply one. The club’s home is mid varchar(4) not null: a member without an id is not a member the ledger can track. PRIMARY KEY is the identification promise from ch.2, made mechanical. The key columns carry no nulls — you cannot identify what is absent — and no duplicates: two tuples, one key, refused. The engine builds the lookup structure under it for free. FOREIGN KEY is the reference promise: foreign key (mid) references member(mid) on the loan table means every borrower exists. The ch.2 m9 refusal is now priced in SQL. The engine checks every insert’s mid against the member catalog and refuses orphans on sight.',
  },
  {
    kind: 'para',
    text: 'UNIQUE is the softer twin of the primary key: it promises no duplicate VALUES in a column or pair, without the identification burden. The club’s honest use is unique (name, city) — every (name, city) pair distinct across member. Two Anas may both exist, because they carry different mids. But two "Ana, Pune" tuples cannot, because at one club in one city the same person is one membership, not two. UNIQUE columns MAY hold a null (in standard SQL), while primary-key columns may not — the exam’s favorite distinction between the twins. And CHECK is the range promise: check (amount >= 0) on the fee table says a fine is never negative. The club may owe you a waiver (seat 3.3’s abs walk), but the ledger never owes itself. All five hold on the declared club: every one of the five fee rows satisfies the check, every (name, city) pair is distinct, every borrower exists.',
  },
  {
    kind: 'table',
    caption: 'The five-family census: each family with its club declaration and its pinned witness.',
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
    text: 'The foreign key’s hardest question is not the insert. It is the DELETE. You already walked the insert side many times; now walk the delete side with care. Divya (m4) leaves the club, and her member row must go. But the loan ledger holds (m4, Sahib, classic, 2026-03-02), and the fee ledger holds (m4, Sahib, 0.00). Delete the member row, and those two rows reference a member who no longer exists — orphaned. That is exactly the broken-reference world the foreign key was built to make impossible. SQL’s answer is a choice the DECLARATION makes in advance, on the foreign-key clause itself. Pick on delete cascade: the deletion falls down the reference chain, and the loan row and the fee row die with their member — three rows gone together. Pick on delete set null: the loan row SURVIVES, its mid set to the absent value — the film record stays, the borrower link is cut. Or take the default restrict: the delete is REFUSED while any referencing row exists. Divya cannot leave until her loans are settled by hand.',
  },
  {
    kind: 'para',
    text: 'The club’s pinned arithmetic prices the cascade. Deleting m4 under on delete cascade kills exactly THREE rows: the member row itself, the loan row (m4, Sahib), and the fee row (m4, Sahib, 0). One statement, three funerals, no orphans ever. The set-null alternative prices the opposite philosophy. The loan row survives with a null mid — the club keeps the film’s circulation history but loses the borrower’s name. And the null mid then trips every join that tries to recover it (seat 3.1’s three-valued walk: a null in the join key matches nothing). Which to declare is a business decision the DDL records. Cascade prices forgetting. Set null prices remembering. Restrict prices the human in the loop. The exam asks for the ROW COUNT under each — three, one-surviving, zero-deleted — and the count is the whole answer. Say it plainly: the declaration is a policy, and the row count is its receipt.',
  },
  {
    kind: 'figure',
    caption:
      'The cascade chain: one delete from member where mid = "m4" falls down the reference chain. The member row, the loan row (m4, Sahib) and the fee row (m4, Sahib, 0) die together — three funerals from one statement. Below, the set-null alternative: the loan row survives with a null mid, the film record kept and the borrower link cut.',
    svg: db35CascadeChainSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 2. Price the cascade against set null on the m4 walk.',
    steps: [
      'Take the reference chain first: member (m4, Divya, Nashik) is referenced by loan (m4, Sahib, classic, 2026-03-02), which is referenced by fee (m4, Sahib, 0.00) — three rows, two references.',
      'So under on delete cascade, the delete of the member row falls the chain. The loan row cannot outlive its member. The fee row cannot outlive its loan. Three rows die together.',
      'Now under on delete set null: the delete removes only the member row. The loan row survives with mid null — the film history kept, the borrower link cut. And the fee row survives under it untouched.',
      'And under the default restrict: the delete is refused outright while the two referencing rows exist. Divya leaves only after her loan and fee rows are settled by hand.',
      'Hence the three philosophies price three row counts: cascade 3 deleted, set null 1 deleted and 2 kept (one with a null key), restrict 0 deleted and 1 refused. The declaration decides before the data does.',
    ],
    answer: 'cascade: 3 rows die; set null: the loan row survives with a null mid; restrict: the delete is refused',
  },

  {
    kind: 'example',
    title: 'Illustration 2b. Price the m9 refusal step by step at the engine.',
    steps: [
      'Take the incoming insert: insert into loan values ("m9", "Kantara", "action", "2026-03-20") — a loan for a member the club has never declared.',
      'So the engine consults the foreign key: loan.mid references member(mid). The promise says every value shipped into loan.mid must exist in member.mid.',
      'Now the lookup: member holds m1 through m6 — "m9" matches no tuple. The promise is broken by this row.',
      'And the verdict is the WHOLE statement: no partial row, no warning. The insert is refused, and the loan ledger stays exactly as it was.',
      'Hence ch.2’s dangling-reference refusal (the m9 walk) costs one DDL line and runs forever. The constraint is the proof made mechanical.',
    ],
    answer: 'the m9 insert is refused at the foreign-key gate — every borrower must exist',
  },
  { kind: 'heading', text: 'Naming promises, and the genre-domain check' },
  {
    kind: 'para',
    text: 'Anonymous promises are hard to retire. The constraint syntax the exam expects names them: constraint fee_amount_positive check (amount >= 0). The club’s range promise now carries the name fee_amount_positive, and alter table fee drop constraint fee_amount_positive retires exactly that promise while every other stands. The club’s genre domain shows the named check’s best use: constraint loan_genre_known check (genre in ("classic", "drama", "action", "thriller")). That is the four-genre census ch.2’s screening table carried, now engine-enforced — so a loan row for a genre the club does not stock is refused at the gate. Named or not, the enforcement is identical. The name buys the DROP and the paper trail, which the DBA values far more than the parser does.',
  },
  {
    kind: 'para',
    text: 'The census closes with two honesty notes the exam asks as qualifiers. First, constraint checks can be DEFERRED in standard SQL. A transaction may promise deferrable initially deferred, so the check runs at COMMIT instead of per statement. That lets a two-step swap (move every loan from member A to member B) pass through a state that violates the promise mid-flight. The club declares nothing deferred — its writes are one-statement honest — but the exam’s identification set names the option. Second, the five families are checked in ORDER per write: not null and check on the row itself, then unique and primary key against the table, then the foreign key against the referenced tables. That is why a single bad insert can earn several violation names. The exam’s "which constraint refused it" is answered by the FIRST family whose promise the row breaks.',
  },
  {
    kind: 'para',
    text: 'The cascade arithmetic earns one worked exam shape in full, because the count question is the set’s standing form. The club declares loan’s foreign key WITH the cascade option and fee’s with set null. Divya (m4) resigns, and delete from member where mid = "m4" runs. The engine walks the two branches independently. Loan’s branch takes the cascade: the loan row (m4, Sahib) cannot outlive its member, so it dies. Fee’s branch takes the other philosophy: set null does not follow loan’s funeral, because fee.mid references MEMBER directly. So the fee row survives as (null, Sahib, 0.00) — the fine kept and the borrower link cut. The pinned count: member −1, loan −1, fee −0 with a null key gained. One delete, three tables, two philosophies priced per branch.',
  },
  {
    kind: 'para',
    text: 'And the null-key aftermath is seat 3.1’s ladder at work. The surviving fee row’s null mid matches NO join: select member.name, fee.amount from member join fee on member.mid = fee.mid passes unknown at the gate and drops the row entirely. The club keeps the fine in the ledger and loses the trace to its owner through this path. Recovering it wants the is-null walk (select the orphaned fines explicitly) or the receipt trail. This is the set-null philosophy’s price stated honestly: the row survives, but every join that assumes a borrower silently loses it — a row present to the count and absent to the algebra.',
  },  {
    kind: 'para',
    text: 'The five families also answer to a declaration ORDER the club follows on principle. Keys first: identification before anything — the primary keys of seat 3.2. References second: the foreign keys that bind the tables together. Then the row-level promises: not null, check. Then the softer uniqueness: unique, where the pair matters but the key does not. The order is not syntax — the engine checks per write, not per declaration — but it is the READING order a reviewer uses. The exam’s “list the constraints this declaration carries” is answered in exactly that walk: loan reads primary key (mid, film), foreign key (mid) references member(mid), the genre-domain check; fee reads its pair key, its member reference, and the amount check. A declaration read in order is a declaration understood.',
  },
]
function db35GrantTreeSvg(): string {
  const W = 720
  const H = 380
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The grant tree: member's four privileges select, insert, update and delete flow down to the clerk role, which flows to its users; the revoke edge cuts the select branch, leaving the clerk with insert, update and delete refused-select">`
  s += `<rect x="8" y="8" width="${W - 16}" height="${H - 16}" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
  s += `<text x="${W / 2}" y="34" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="bold" fill="#1e293b" text-anchor="middle">grant select, insert, update, delete on member to clerk — then revoke the select</text>`
  // root: member
  s += `<rect x="${W / 2 - 70}" y="56" width="140" height="40" rx="6" fill="#2563eb"/>`
  s += `<text x="${W / 2}" y="74" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">member — the</text>`
  s += `<text x="${W / 2}" y="88" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">declared table</text>`
  // privilege row
  const privs = ['select', 'insert', 'update', 'delete']
  privs.forEach((p, i) => {
    const x = 120 + i * 130
    s += `<line x1="${W / 2}" y1="96" x2="${x + 50}" y2="150" stroke="#64748b" stroke-width="1.6"/>`
    s += `<rect x="${x}" y="150" width="100" height="34" rx="6" fill="#ffffff" stroke="${p === 'select' ? '#dc2626' : '#059669'}" stroke-width="2"/>`
    s += `<text x="${x + 50}" y="172" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="bold" fill="${p === 'select' ? '#dc2626' : '#1e293b'}" text-anchor="middle">${p}</text>`
    if (p === 'select') {
      s += `<line x1="${x + 100}" y1="167" x2="${x + 128}" y2="167" stroke="#dc2626" stroke-width="2.5"/>`
      s += `<line x1="${x + 121}" y1="160" x2="${x + 135}" y2="174" stroke="#dc2626" stroke-width="2.5"/>`
    }
  })
  s += `<text x="250" y="205" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#dc2626" text-anchor="middle">revoke select — the branch is cut</text>`
  s += `<text x="570" y="205" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#059669" text-anchor="middle">three branches still flow</text>`
  // clerk role
  s += `<line x1="${W / 2}" y1="216" x2="${W / 2}" y2="240" stroke="#64748b" stroke-width="1.6"/>`
  s += `<rect x="${W / 2 - 110}" y="240" width="220" height="40" rx="6" fill="#7c3aed"/>`
  s += `<text x="${W / 2}" y="258" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">the clerk role — insert,</text>`
  s += `<text x="${W / 2}" y="272" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">update, delete (select withdrawn)</text>`
  // users
  s += `<line x1="${W / 2}" y1="280" x2="${W / 2 - 160}" y2="316" stroke="#64748b" stroke-width="1.6"/>`
  s += `<line x1="${W / 2}" y1="280" x2="${W / 2 + 160}" y2="316" stroke="#64748b" stroke-width="1.6"/>`
  s += `<rect x="${W / 2 - 230}" y="316" width="140" height="30" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.5"/>`
  s += `<text x="${W / 2 - 160}" y="336" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b" text-anchor="middle">user: desk1</text>`
  s += `<rect x="${W / 2 + 90}" y="316" width="140" height="30" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.5"/>`
  s += `<text x="${W / 2 + 160}" y="336" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b" text-anchor="middle">user: desk2</text>`
  s += `<text x="${W / 2}" y="${H - 12}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" fill="#334155" text-anchor="middle">grant to the role, the role to the users — and every clerk session is checked against the surviving branches</text>`
  s += '</svg>'
  return s
}

export const blocks35c: Block[] = [
  { kind: 'heading', text: 'Authorization: the privilege census' },
  {
    kind: 'para',
    text: 'The constraint narrows writes. The view narrows reads. The privilege narrows PEOPLE. Picture your diary with its little lock once more: that lock is authorization made small — it decides who may open the diary at all. SQL’s authorization census names the actions a user may carry on a table: select, insert, update, delete — the four data verbs of seats 3.1 and 3.2. Two structural neighbors complete the census. References is the right to declare a foreign key pointing at this table — seat 3.2’s loan clause needed it. All privileges is the whole set in one word. Privileges belong to users, and users may be organized into ROLES — a named bundle of privileges granted once and worn by many. Picture the bundle as a lanyard: the role is the badge, and every wearer simply clips it on. The club’s front desk is not a person; it is a role.',
  },
  {
    kind: 'para',
    text: 'The grant is the promise made: grant select on member to clerk hands the clerk role exactly one privilege on exactly one table — the right to read the member ledger, nothing else. The clerk session that runs select name from member gets seat 3.1’s five-row walk. The session that runs insert into member values ("m6", "Farid", "Pune") is refused BEFORE the engine touches any table. No privilege, no query — the authorization check runs first. The revoke is the promise withdrawn: revoke select on member from clerk cuts the read branch. From that moment the clerk’s selects fail. Whatever the clerk role’s users were mid-flight doing, the next statement finds the door shut. The exam’s standing set is the identification: which privilege does each statement need, and which user holds it? Answer it by walking the grant tree from the table to the role to the user.',
  },
  {
    kind: 'figure',
    caption:
      'The grant tree: member’s four data privileges flow down to the clerk role and through it to the desk users. The revoke cuts the select branch — the role keeps insert, update and delete but loses the read. Grant to the role, the role to the users: one revocation, every session checked.',
    svg: db35GrantTreeSvg(),
  },
  {
    kind: 'para',
    text: 'Authorization on views is the two ideas compounding, and it is where the security architecture earns its keep. The club’s DBA holds all privileges on member. The clerk holds select only. And a THIRD audience — the stat desk — should see Pune members and nothing else. The DDL builds create view pune_members as select mid, name from member where city = "Pune" and grants select on pune_members to statdesk — without any grant on the base table. The stat desk can read the window. It cannot read the roster. It cannot even NAME the Delhi members, because no path to them exists. This is the view-for-security pattern priced in the seat’s first half, now with teeth: the window is not politeness, it is the only door, and the privilege system is the lock on the door frame. The Cybersecurity shelf’s access-control arc — least privilege, the principle that every identity carries the narrowest grant that still does its job — is cross-referenced here, never duplicated. This seat prices the SQL machinery; that shelf prices the doctrine.',
  },
  {
    kind: 'para',
    text: 'The grant tree grows two finer branches the census completes. COLUMN-LEVEL grants narrow the privilege to named attributes: grant select (name) on member to desk1 lets desk1 read the NAME column alone — the roster of names without the cities. It is a window built not from a view but from the privilege itself. The exam prices it as a scope question: which table AND which columns does the privilege cover? And WITH GRANT OPTION is the re-grant right: grant select on member to clerk with grant option lets the clerk hand the same privilege onward. It is a power the DBA spends carefully, because every re-grant grows the tree the revokes must then prune (and revoke … cascade prunes the branches the grantee granted on). The club grants no options: the DBA holds the whole tree, the roles carry the working privileges, and nobody re-grants.',
  },
  {
    kind: 'para',
    text: 'Roles complete the people-side census. create role clerk names the bundle. grant select, insert on loan to clerk fills it. grant clerk to desk1, desk2 wears it on two users at once — and revoking from the ROLE strips every wearer in one statement. Roles may nest: a role granted to a role, the senior_clerk role inheriting clerk’s privileges plus its own. And the session chooses which granted roles are ACTIVE. The exam’s standing question is the arithmetic: what can desk1 do RIGHT NOW? Answer it by walking every role the user holds and unioning their privileges. The club’s answer for desk1: select and insert on loan, nothing else anywhere — the narrowest bundle that still checks films out.',
  },
  {
    kind: 'para',
    text: 'The view-and-grant compound has one more corner the exam drills: the window on a window. The club declares create view pune_classics as select mid, name from pune_members where name like "A%" — a view defined on ANOTHER view — and grants it to a trainee. Nothing in the machinery changes. The stored definition composes the two queries. Materialization runs both against the base table. And the trainee’s window shows the Pune members whose names open with A — Ana alone, today. Chained windows inherit every rule this seat priced. Updates grow more restricted the deeper the chain, and the base table’s privileges are never implied by grants on the windows. The GATE reads the chain as an algebra composition (seat 3.1’s σ on π) wearing DDL — which is exactly what a view is: a query, stored, with a name.',
  },
  {
    kind: 'para',
    text: 'The grant tree also earns one recap, because the exam loves its two finer branches together. COLUMN-LEVEL grants narrow the privilege to named attributes: grant select (name) on member to desk1 lets desk1 read the NAME column alone — names without cities. And WITH GRANT OPTION is the re-grant right: grant select on member to clerk with grant option lets the clerk hand the same privilege onward — a power spent carefully, because every re-grant grows the tree the revokes must prune (revoke with cascade prunes the subtree the grantee granted on). The club grants no options: the DBA holds the whole tree, the roles carry the working privileges, and nobody re-grants. Roles complete the people census: create role clerk, grant select, insert on loan to clerk, grant clerk to desk1, desk2 — the bundle worn by two users, and one revocation from the role strips every wearer at once.',
  },
  {
    kind: 'para',
    text: 'The privilege census ends with the smallest grant in the room and the biggest principle behind it. revoke all privileges on fee from desk1 strips every data privilege in one statement — the nuclear revocation the census names for completeness. Its existence teaches the shape of the system: privileges are per-object, per-action, per-grantee entries in a catalog the engine consults before every statement. The club never needs the nuclear form, because it grants narrowly from the start. Roles carry bundles. Users wear roles. Windows carry reads. Procedures carry executes. So the blast radius of any compromise is the bundle that was compromised, nothing more. The GATE’s authorization set is this shape recognition: read the grants, name the reachable statements, refuse the rest — the whole system in one walking of the tree.',
  },
  { kind: 'heading', text: 'The three promises as one picture' },
  {
    kind: 'para',
    text: 'Draw the seat’s three ideas as rings around the declared table, and the architecture reads in one glance. The outer ring is the privilege: it narrows what you may TOUCH — the stat desk cannot even attempt a base-table select. The middle ring is the constraint: it narrows what you may WRITE — a clerk holding insert still cannot insert a loan for m9, because the foreign key refuses orphans regardless of privilege. The inner ring is the view: it narrows what you SEE — a full-privilege session querying pune_members still sees two rows, not five. The rings are independent, and they compose. The engine checks all three on every statement, in order. May you touch this object at all? That is the grant. Does this write keep every promise? That is the constraints. And through which lens do you read? That is the view.',
  },
  {
    kind: 'para',
    text: 'The close sets two doorsteps. First, the transactions echo. Seats 3.2 and 3.5 both promised engine enforcement, but enforcement is per-STATEMENT. The all-or-nothing guarantee that binds a whole multi-statement business act into one unit is the transaction — ch.8’s doorstep, named here and not opened. Second, the ch.4 doorstep. Every promise this chapter layered — the view, the five constraints, the grant tree — is written against a schema the club DECLARED in seat 3.2. Who decides what the schema should BE? Which relations exist, which keys identify, which references bind? That is E-R design, the next chapter’s subject and the named doorstep of the whole SQL arc. The GATE lens closes the census: the constraint-violation identification (which statement fails, and which promise it breaks) is the standing Section 9 set, and this lesson’s five families are its entire answer key.',
  },
  { kind: 'heading', text: 'Check yourself' },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The view pune_members stores —',
        options: ['the defining query only', 'copies of the 2 Pune rows', 'the whole member table', '2 rows and a null row', 'a hash of the query text'],
        answer: 2,
        explain: 'the view is a virtual relation: the catalog holds the DEFINITION — create view pune_members as select … — and the two rows (m1 Ana, m3 Cara) materialize on demand from the live base table, evaporating after. Copying rows would be a table, not a view. Storing the whole roster would defeat the narrowing. And the null row is seat 3.1’s absent-value story, not view storage.',
      },
      {
        q: 'The loan table declares foreign key (mid) references member(mid). The insert insert into loan values ("m9", "Kantara", "action", "2026-03-20") is —',
        options: ['accepted with a warning', 'accepted, and member grows a null row', 'accepted because m9 > m6', 'refused — m9 exists in no member tuple', 'accepted as Ana’s second loan'],
        answer: 4,
        explain: 'the foreign key promise says every borrower exists. m9 identifies nobody in member, so the engine refuses the whole insert — the ch.2 m9 orphan refusal, now engine-enforced. No warning-and-continue. No null member row is conjured. And the id ordering is irrelevant — the reference, not the arithmetic, decides.',
      },
      {
        q: 'Divya (m4) resigns. Under on delete cascade on loan.mid and fee.mid, delete from member where mid = "m4" removes exactly —',
        options: ['1 row (the member only)', '2 rows (member and loan)', 'nothing — the delete is refused', 'all five member rows', '3 rows (member, loan, fee)'],
        answer: 1,
        explain: 'the cascade falls the reference chain. The member row goes. The loan row (m4, Sahib) cannot outlive its member. And the fee row (m4, Sahib, 0) cannot outlive its loan — three funerals from one statement. Refusal is the default restrict. Set null would remove one row and leave the loan standing with a null mid.',
      },
      {
        q: 'The fee table declares check (amount >= 0). The statement update fee set amount = -30 where film = "Sahib" is —',
        options: ['accepted, the check is insert-time only', 'accepted for Ana’s row only', 'refused — the new value breaks the promise', 'accepted, and the row becomes null', 'accepted with a warning'],
        answer: 4,
        explain: 'the check holds on every write, not just inserts. An update setting a fine negative breaks the promise, so the engine refuses the whole statement. Checks apply to all five rows of the ledger equally. And acceptance-with-nulls is not a thing checks do — null is the absent value, not a fine.',
      },
      {
        q: 'The DBA runs grant select on member to clerk, then revoke select on member from clerk. A clerk session now runs select name from member. The result is —',
        options: ['the 5-row walk', 'refused — the privilege is withdrawn', 'the empty result', 'only the Pune rows', 'all but the Delhi rows'],
        answer: 0,
        explain: 'the grant gave the read, and the revoke took it back. The clerk session has no path to the base table, and the authorization check refuses the statement before any row is touched — not an empty answer, a refusal. The Pune rows would require the pune_members window AND a grant on it. Neither exists here.',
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
            q: 'Name the five constraint families, and give the club declaration that carries each.',
            solution: [
              'Take the census in enforcement order: the engine checks a write against all five at once.',
              'So not null — the no-absent promise — rides mid varchar(4) not null: a member without an id is untrackable.',
              'Now primary key — the identification promise — rides primary key (mid, film) on loan: the pair that distinguishes Cara’s two simultaneous borrowings.',
              'And foreign key — the reference promise — rides foreign key (mid) references member(mid): every borrower exists; the m9 insert is refused.',
              'Hence unique — no duplicate values — rides unique (name, city) on member: one "Ana, Pune" tuple only. And check — the range promise — rides check (amount >= 0) on fee: every fine stays settleable, all 5 rows holding it.',
            ],
            answer: 'not null; primary key; foreign key; unique; check — with mid not null, the loan pair key, the member reference, the name-city uniqueness and the non-negative amount',
          },
          {
            q: 'The clerk holds select on member. Which of these run, and which are refused: select name from member; insert into member values ("m6", "Farid", "Pune"); select city from loan?',
            solution: [
              'Take the privilege census first: the clerk holds exactly one privilege — select on member — and nothing else anywhere.',
              'So select name from member runs: the granted read on the granted table — seat 3.1’s five-row walk.',
              'Now insert into member values ("m6", "Farid", "Pune") is refused before any table is touched. The clerk holds no insert privilege on member — no privilege, no query, whatever the statement’s merit.',
              'And select city from loan is refused too. The SELECT privilege itself is fine, but the TABLE is loan — and the clerk holds nothing on loan.',
              'Hence one runs, two refuse. The grant tree is per-table and per-privilege, and the authorization check runs first on every statement.',
            ],
            answer: 'the member select runs; the member insert and the loan select are both refused',
          },
          {
            q: 'The stat desk holds select on pune_members. Which of these run: select name from pune_members; select name from member where city = "Pune"; update pune_members set name = "Aana" where mid = "m1"?',
            solution: [
              'Take the grant first: one privilege — select on the WINDOW — and nothing on the base table.',
              'So the first statement runs. The window is granted, and the read materializes Ana and Cara.',
              'Now the second is refused. The table is member — the base behind the frame — and no grant on it exists for the stat desk. The where clause is irrelevant; the object is not theirs.',
              'And the third is refused twice over. No update privilege exists anywhere in the stat desk’s tree, and view updates are restricted anyway — the window is for reading.',
              'Hence one runs, two refuse — the grant tree answers per object and per privilege, every time.',
            ],
            answer: 'the window select runs; the base-table select and the view update are both refused',
          },
          {
            q: 'Two Anas join the club: Ana Kulkarni of Pune (m7) and Ana Joshi of Nashik (m8). Does unique (name, city) refuse either insert — and which pair WOULD it refuse?',
            solution: [
              'Take the constraint’s scope first: unique (name, city) binds the PAIR, not either column alone.',
              'So Ana Kulkarni of Pune forms ("Ana", "Pune")?? — no: the club’s names carry surnames, and ("Ana Kulkarni", "Pune") is a pair the table has never seen. The insert lands.',
              'Now Ana Joshi of Nashik forms ("Ana Joshi", "Nashik") — also unseen. It lands, and the roster walks to eight with two Anas in peace.',
              'And the refused pair is the one seen before: a second ("Ana Kulkarni", "Pune") — the same person declared twice. That is the wall’s verdict.',
              'Hence uniqueness is a property of the COMBINATION. Two Anas coexist. The same Ana twice does not.',
            ],
            answer: 'neither insert is refused — distinct pairs; a second ("Ana Kulkarni", "Pune") would be refused',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The club wants the stat desk to read Pune members and nothing else. Write the DDL — view and grant — and state precisely what the stat desk can and cannot do.',
            solution: [
              'Take the window first: create view pune_members as select mid, name from member where city = "Pune" — the definition enters the catalog, and no rows are computed yet.',
              'So the grant: grant select on pune_members to statdesk — the stat desk may read the window.',
              'Now what the stat desk CAN do: query the view. select * from pune_members returns (m1, Ana) and (m3, Cara), materialized fresh from the live base table at every read.',
              'And what it CANNOT do: read the base table (no grant on member — the roster, and the Delhi and Nashik members, are unreachable through any named path). Nor insert, update or delete anything (no such privilege anywhere in its tree).',
              'Hence the two-statement DDL is the whole security story. The view narrows what is SEEN, the grant narrows who may TOUCH it, and the base table behind the frame is invisible by construction.',
            ],
            answer: 'create view pune_members as select mid, name from member where city = "Pune"; grant select on pune_members to statdesk',
          },
          {
            q: 'Explain why revoke select on member from clerk does NOT revoke the clerk’s select on pune_members, and what that means for the security story.',
            solution: [
              'Take the two grants first: they are separate catalog entries — one privilege on the base table, one on the window — each granted, held and revoked independently.',
              'So revoking the base-table select leaves the window grant standing: the clerk still reads pune_members.',
              'Now the security meaning: the window is the clerk’s remaining door — the two Pune rows, and nothing else.',
              'And the composition is the defense. The clerk cannot reach the roster (the base grant is gone), the window narrows what remains, and the constraint layer still guards every write the window allowed.',
              'Hence revoke is per-object and per-privilege. The layered promises survive each other on purpose: no single revocation tears down every wall at once. That is the architecture’s whole point.',
            ],
            answer: 'the grants are independent catalog entries — the window grant survives, and the layered defense stands',
          },
          {
            q: 'The club declares fee’s foreign keys with on delete cascade. Divya (m4) resigns and delete from member where mid = "m4" runs. Recount every ledger: how many rows die in member, loan and fee — and what would the counts be under on delete set null and under the default restrict?',
            solution: [
              'Take the chain first: member (m4, Divya, Nashik) ← loan (m4, Sahib, classic, 2026-03-02) ← fee (m4, Sahib, 0.00) — three rows linked by two references.',
              'So under cascade the delete falls the chain: member loses its m4 row, loan loses (m4, Sahib), fee loses (m4, Sahib, 0) — 1 + 1 + 1 = 3 rows die.',
              'Now under set null: the member row dies (1). The loan row survives with mid null — the film history kept. And the fee row survives beneath it. Counts: 1 dead, 2 kept, one carrying the absent key.',
              'And under restrict (the default): the delete is REFUSED while any referencing row exists — 0 rows die, 1 statement refused. Divya leaves only after her loan and fee rows are settled by hand.',
              'Hence 3, 1-kept-2, 0-refused — the declaration decides the philosophy before the data decides the funeral.',
            ],
            answer: 'cascade 3 rows die; set null 1 dies and 2 survive (the loan with a null mid); restrict refuses the delete',
          },
          {
            q: 'The DBA grants, in order: grant select on member to clerk; grant select on member to clerk with grant option; revoke select on member from clerk cascade. State what the clerk could do after each, and why the cascade matters.',
            solution: [
              'Take grant one: the clerk may read member — select only, and no re-grant right.',
              'So grant two adds the OPTION. The clerk may now hand select on member onward — to a trainee account, say. The tree grows a branch the DBA did not plant.',
              'Now the revoke with cascade: it strips the clerk’s select AND every select the clerk granted onward. The trainee’s copy falls with the branch that bore it, because cascade prunes the subtree.',
              'And without cascade (the default restrict in some engines), the revoke would REFUSE while re-grants exist. The DBA would have to revoke the trainee’s copy first, by hand.',
              'Hence read, read-plus-re-grant, then everything falls together. WITH GRANT OPTION is the right to grow the tree, and cascade is the right to prune it whole.',
            ],
            answer: 'select; then select plus the re-grant right; then the revoke with cascade strips the clerk and every branch the clerk granted',
          },

        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Explain why unique (name, city) on member can hold while TWO members named Ana exist — and why the same constraint would refuse Ana-of-Pune twice. Then state which family the primary key belongs to and one property it has that unique does not.',
            solution: [
              'Take the constraint’s scope: unique (name, city) promises no duplicate PAIRS — the combination, not either column alone.',
              'So Ana of Pune and Ana of Nashik are two different pairs — ("Ana", "Pune") and ("Ana", "Nashik") — and both may exist. The constraint is silent about them.',
              'Now a second Ana of Pune forms the pair ("Ana", "Pune") a second time. The pair already identifies Ana m1’s tuple, and the engine refuses the duplicate.',
              'And the family question: the primary key is the identification family (its not-null and no-duplicate forces combined). Unique is the no-duplicate promise alone. And in standard SQL a unique column MAY hold a null, while a primary-key column may not.',
              'Hence two Anas can coexist, and Ana-of-Pune cannot. The key additionally forbids the absent value: identification is uniqueness plus not-null.',
            ],
            answer: 'unique binds the PAIR — Ana-Pune + Ana-Nashik coexist, Ana-Pune twice refused; the primary key is identification: uniqueness plus no nulls',
          },
          {
            q: 'The DBA runs: create view punefee as select mid, amount from fee where amount > 0; grant select on punefee to clerk. The clerk runs select * from punefee and then update punefee set amount = 50 where mid = "m1". Price both statements.',
            solution: [
              'Take the view first: punefee shows the fee rows with a positive amount. Of the five-row ledger (60, 260, 40, 90, 0), Divya’s zero row stays behind the frame — the window holds 4 rows.',
              'So the clerk’s select runs — the clerk holds select on punefee — and returns 4 rows: Ana 60, Bala 260, Cara 40, Cara 90 (materialized on demand).',
              'Now the update: the clerk holds ONLY select — no update privilege on punefee (and none on fee beneath it).',
              'And the engine refuses the update at the authorization gate, before any row is touched. Even WITH the privilege, SQL restricts view updates whose mapping is not one-to-one.',
              'Hence read 4 rows, write refused — the window narrows the SEE, the grant tree narrows the TOUCH, and the two compose exactly as the rings promise.',
            ],
            answer: 'the select runs (4 rows, Divya’s zero row behind the frame); the update is refused — no update privilege',
          },
        ],
      },
    ],
  },
]


const lesson35: Lesson = {
  id: 'db-views-constraints-authorization',
  number: '3.5',
  title: 'Views, Constraints and Authorization',
  concepts: [
          'The view: a stored query worn as a table',
          'The view-update honesty and views for security',
          'The five-family constraint census',
          'The cascade arithmetic: cascade, set null, restrict',
          'The privilege census: grant, revoke, roles',
  ],
  objectives: [
          'Build and query the pune_members view and price the virtual-relation honesty',
          'Census the five constraint families with the club declarations',
          'Price the cascade arithmetic: deleting m4 kills 3 rows; set null keeps 2',
          'Walk the grant tree: grant, revoke, roles, and the authorization-on-views compound',
          'Recite the three promises: the view narrows seeing, the constraint writing, the privilege touching',
  ],
  prerequisites: ['db-aggregation-grouping-subqueries'],
  sources: ['cs-db-sks7e-ch3', 'cs-db-sks7e-ch4-5', 'cs-db-gate-s9'],
  blocks: [
    ...blocks35a,
    ...blocks35b,
    ...blocks35c,
  ],
}

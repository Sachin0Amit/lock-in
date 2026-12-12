import type { Block } from '../../../src/data/library/types'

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
    text: 'Seat 3.2 ended the club’s paperwork with a declaration: every column typed, every key named, every reference enforced. But a declared table is not the whole story — real databases layer three more promises over it, and this seat walks all three on the same film club. The VIEW is a stored query worn as a table: a window cut into an existing relation, showing a narrowed world to whoever looks through it. The CONSTRAINT is a promise the engine keeps: a rule — about nulls, keys, references, uniqueness, ranges — that no write may break. The AUTHORIZATION is a promise about people: who may select, insert, update or delete, written as grants the engine enforces on every session.',
  },
  {
    kind: 'para',
    text: 'The three share one architecture and differ in direction. All of them sit BETWEEN the user and the base table, narrowing what passes through. The view narrows what you SEE — a club clerk looking through pune_members cannot even name the Delhi members, because the window shows none of them. The constraint narrows what you may WRITE — no loan row may borrow for a member who does not exist, whatever the application intended. The privilege narrows what you may TOUCH — a grant of select-only means every insert, however innocent, is refused before it reaches any table. Chapter 1’s three-level architecture priced this layering already: the external level is exactly this seat’s view, the schema level is the declared table beneath, and the engine sits between the two, keeping every promise at once.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'View, constraint, privilege',
    text: 'A **view** is a relation defined by a query — `create view v as select …` — stored as the DEFINITION, materialized on demand. A **constraint** is a rule the engine enforces on every write: the five families are not null, primary key, foreign key, unique and check. A **privilege** is a permission carried by a user or role: select, insert, update, delete — granted with `grant`, withdrawn with `revoke`. The view narrows what you see; the constraint narrows what you may write; the privilege narrows what you may touch.',
  },
  { kind: 'heading', text: 'The view: a stored query worn as a table' },
  {
    kind: 'para',
    text: 'The club’s clerk works at the front desk and should see the Pune crowd — their own counter’s members — without the national roster. One line of DDL builds the window: `create view pune_members as select mid, name from member where city = "Pune"`. Nothing moves at create time: no rows are computed, no copy taken, nothing but the DEFINITION — the query text itself — enters the catalog. The moment someone queries the view, the engine runs the stored query against the live base table and hands back the result: two rows, (m1, Ana) and (m3, Cara), the club’s Pune pair. Tomorrow, when Farid of Pune joins under m6, the same view hands back three — the window always shows what the base table currently holds, because the window IS the query.',
  },
  {
    kind: 'para',
    text: 'This is the virtual-relation honesty, and it reprices ch.1’s architecture in one sentence: the view is the external level made concrete — a relation shaped for one audience, stored once as its defining query, materialized fresh on every use. The exam turns the honesty into a standing trap by asking where the view’s rows live, and the pinned answer is: NOWHERE — two rows materialize on demand and evaporate after; the only stored thing is the definition. Views cost one catalog entry and buy three distinct goods: simplicity (the clerk queries pune_members, never re-typing the where clause), stability (the base table may grow, the window’s shape holds), and — the classic use — security: a salary-free view of an employee table shows org charts without compensation; a pune_members view shows the front desk its own members and nothing else. The full roster stays behind the frame.',
  },
  {
    kind: 'figure',
    caption:
      'The view plate: the member base table sits behind with its five rows, the Pune pair highlighted; in front, the pune_members window shows exactly those two rows — (m1, Ana) and (m3, Cara) — and the stored query is written on the frame. Nothing is copied: the window’s contents materialize on demand from the live base table.',
    svg: db35ViewPlateSvg(),
  },
  {
    kind: 'para',
    text: 'One honesty the exam drills and the club can price immediately: updating THROUGH a view is restricted. `insert into pune_members values ("m6", "Farid")` names a view that shows only mid and name — where would city come from? The engine either refuses the insert outright or, in updatable views, inserts a row whose unseen column goes null — a member of no city, invisible through the very window it arrived through. SQL restricts view updates to the cases where the mapping is one-to-one, and the club’s rule of thumb follows: read through windows freely, write through the base table. The transactions echo waits at seat’s end; the constraint census comes first.',
  },

  { kind: 'heading', text: 'The catalog itself: the meta-view' },
  {
    kind: 'para',
    text: 'There is a view behind every view: the CATALOG — the database’s own dictionary of what exists — is exposed to queries as a family of system views, and the SQL standard names the family `information_schema`. The club can ask the database what the database knows: `select table_name from information_schema.tables` walks the declared tables (member, loan, fee, screening — and the catalog’s own entries); `select column_name, data_type from information_schema.columns where table_name = "member"` returns the type census seat 3.2 declared — mid varchar, name varchar, city varchar. The meta-view is a view in exactly this seat’s sense — a stored query over the catalog’s base data — and its existence closes a loop the DDL opened: every create, alter and drop this book has walked is a catalog edit, and the catalog edits are themselves queryable. The privilege system prices it too: information_schema shows each session only what that session is entitled to see — the meta-view narrows like every other window.',
  },
  {
    kind: 'para',
    text: 'One contrast completes the view’s story, and the exam names it without drilling it: the MATERIALIZED view. Standard SQL’s view is virtual — stored as the definition, recomputed on demand — and the club’s pune_members is exactly that. Some engines offer the materialized cousin: the query RESULT is stored as real rows, refreshed when the base tables change or on a schedule. The trade is read speed against freshness: a materialized view answers instantly from storage and lies until refreshed; a virtual view recomputes and never lies, but pays the query cost on every read. The GATE’s sets live on the virtual side — the definition-only storage is the pinned honesty — with the materialized cousin named as the escape hatch for aggregates too heavy to recompute. The club stays virtual: two rows recompute for free.',
  },
  {
    kind: 'example',
    title: 'Illustration 1b. Walk the materialization, query by query.',
    steps: [
      'Take the morning query: the clerk runs select name from pune_members — the engine finds the view in the catalog, reads its stored definition, and rewrites the query as select name from (select mid, name from member where city = "Pune").',
      'So the base table answers: the where gate passes city = Pune — Ana (m1) and Cara (m3) — two rows materialize, and the clerk sees them.',
      'Now Farid joins: insert into member values ("m6", "Farid", "Pune") — the BASE table grows to six rows.',
      'And the afternoon query re-runs the same stored definition against the grown base: three rows now (Ana, Cara, Farid) — the window showed two at breakfast and three at lunch, because the window is the query and the query runs fresh.',
      'Hence the pinned honesty in one walk: the view stored its definition once and materialized 2, then 3 — nothing was copied at create time, and nothing went stale.',
    ],
    answer: 'the definition runs fresh per query: 2 rows before Farid, 3 after — the view never stored rows',
  },
  {
    kind: 'para',
    text: 'The mechanics generalize to every window this seat and the exercises build. A view on a JOIN materializes by running the whole join per query — a wide window pays the join cost every time it is opened, which is the honest price of the virtual relation and the reason engines offer the materialized cousin for heavy aggregates. A view with an order by sorts on demand; a view with an aggregation computes the groups on demand. None of it is cached unless the engine says so — and the GATE’s sets never leave this honesty: the view is the query, and the query is the definition, and the definition is all that storage holds.',
  },  {
    kind: 'para',
    text: 'The club’s view roster rounds out with the other windows the shelf will meet again: a fees_window (select mid, film, amount from fee where paid_on is null — the unpaid fines, seat 3.4’s aggregates over it), a loanings view joining member and loan for the front desk’s circulation list, and the catalog views of information_schema behind them all. Each one is the same animal: a definition in the catalog, a materialization on demand, a grant tree of its own. The GATE’s view questions never leave this shape — what does the window show, who may look, and what happens to a write aimed through it — and the club now carries four honest examples of every answer.',
  },
]
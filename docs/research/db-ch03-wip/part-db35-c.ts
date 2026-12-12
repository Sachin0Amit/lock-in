import type { Block } from '../../../src/data/library/types'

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
    text: 'The constraint narrows writes; the view narrows reads; the privilege narrows PEOPLE. SQL’s authorization census names the actions a user may carry on a table: select, insert, update, delete — the four data verbs of seats 3.1 and 3.2 — plus two structural neighbors the census completes: references (the right to declare a foreign key pointing at this table — seat 3.2’s loan clause needed it) and all privileges (the whole set in one word). Privileges belong to users, and users may be organized into ROLES — a named bundle of privileges granted once and worn by many. The club’s front desk is not a person; it is a role.',
  },
  {
    kind: 'para',
    text: 'The grant is the promise made: `grant select on member to clerk` hands the clerk role exactly one privilege on exactly one table — the right to read the member ledger, nothing else. The clerk session that runs `select name from member` gets seat 3.1’s five-row walk; the session that runs `insert into member values ("m6", "Farid", "Pune")` is refused BEFORE the engine touches any table — no privilege, no query, the authorization check runs first. The revoke is the promise withdrawn: `revoke select on member from clerk` cuts the read branch — from that moment the clerk’s selects fail, and whatever the clerk role’s users were mid-flight doing, the next statement finds the door shut. The exam’s standing set is the identification: which privilege does each statement need, and which user holds it — answered by walking the grant tree from the table to the role to the user.',
  },
  {
    kind: 'figure',
    caption:
      'The grant tree: member’s four data privileges flow down to the clerk role and through it to the desk users; the revoke cuts the select branch — the role keeps insert, update and delete but loses the read. Grant to the role, the role to the users: one revocation, every session checked.',
    svg: db35GrantTreeSvg(),
  },
  {
    kind: 'para',
    text: 'Authorization on views is the two ideas compounding, and it is where the security architecture earns its keep. The club’s DBA holds all privileges on member; the clerk holds select only; and a THIRD audience — the stat desk — should see Pune members and nothing else. The DDL builds `create view pune_members as select mid, name from member where city = "Pune"` and grants `select on pune_members to statdesk` — without any grant on the base table. The stat desk can read the window; it cannot read the roster; it cannot even NAME the Delhi members, because no path to them exists. This is the view-for-security pattern priced in seat’s first half, now with teeth: the window is not politeness, it is the only door, and the privilege system is the lock on the door frame. The Cybersecurity shelf’s access-control arc — least privilege, the principle that every identity carries the narrowest grant that still does its job — is cross-referenced here, never duplicated: this seat prices the SQL machinery; that shelf prices the doctrine.',
  },
  {
    kind: 'para',
    text: 'The grant tree grows two finer branches the census completes. COLUMN-LEVEL grants narrow the privilege to named attributes: `grant select (name) on member to desk1` lets desk1 read the NAME column alone — the roster of names without the cities, a window built not from a view but from the privilege itself. The exam prices it as a scope question: which table AND which columns does the privilege cover. And WITH GRANT OPTION is the re-grant right: `grant select on member to clerk with grant option` lets the clerk hand the same privilege onward — a power the DBA spends carefully, because every re-grant grows the tree the revokes must then prune (and `revoke … cascade` prunes the branches the grantee granted on). The club grants no options: the DBA holds the whole tree, the roles carry the working privileges, and nobody re-grants.',
  },
  {
    kind: 'para',
    text: 'Roles complete the people-side census. `create role clerk` names the bundle; `grant select, insert on loan to clerk` fills it; `grant clerk to desk1, desk2` wears it on two users at once — and revoking from the ROLE strips every wearer in one statement. Roles may nest (a role granted to a role — the senior_clerk role inheriting clerk’s privileges plus its own), and the session chooses which granted roles are ACTIVE. The exam’s standing question is the arithmetic: what can desk1 do RIGHT NOW — answered by walking every role the user holds and unioning their privileges. The club’s answer for desk1: select and insert on loan, nothing else anywhere — the narrowest bundle that still checks films out.',
  },
  {
    kind: 'para',
    text: 'The view-and-grant compound has one more corner the exam drills: the window on a window. The club declares `create view pune_classics as select mid, name from pune_members where name like "A%"` — a view defined on ANOTHER view — and grants it to a trainee. Nothing in the machinery changes: the stored definition composes the two queries, materialization runs both against the base table, and the trainee’s window shows the Pune members whose names open with A (Ana alone, today). Chained windows inherit every rule this seat priced — updates grow more restricted the deeper the chain, and the base table’s privileges are never implied by grants on the windows. The GATE reads the chain as an algebra composition (seat 3.1’s σ on π) wearing DDL — which is exactly what a view is: a query, stored, with a name.',
  },
  {
    kind: 'para',
    text: 'The grant tree grows two finer branches the census completes. COLUMN-LEVEL grants narrow the privilege to named attributes: `grant select (name) on member to desk1` lets desk1 read the NAME column alone — the roster of names without the cities, a window built not from a view but from the privilege itself. And WITH GRANT OPTION is the re-grant right: `grant select on member to clerk with grant option` lets the clerk hand the same privilege onward — a power spent carefully, because every re-grant grows the tree the revokes must prune (revoke with cascade prunes the subtree the grantee granted on). The club grants no options: the DBA holds the whole tree, the roles carry the working privileges, and nobody re-grants. Roles complete the people census: `create role clerk`, `grant select, insert on loan to clerk`, `grant clerk to desk1, desk2` — the bundle worn by two users, and one revocation from the role strips every wearer at once.',
  },
  {
    kind: 'para',
    text: 'The privilege census ends with the smallest grant in the room and the biggest principle behind it. `revoke all privileges on fee from desk1` strips every data privilege in one statement — the nuclear revocation the census names for completeness — and its existence teaches the shape of the system: privileges are per-object, per-action, per-grantee entries in a catalog the engine consults before every statement. The club never needs the nuclear form because it grants narrowly from the start: roles carry bundles, users wear roles, windows carry reads, procedures carry executes — and the blast radius of any compromise is the bundle that was compromised, nothing more. The GATE’s authorization set is this shape recognition: read the grants, name the reachable statements, refuse the rest — the whole system in one walking of the tree.',
  },
  { kind: 'heading', text: 'The three promises as one picture' },
  {
    kind: 'para',
    text: 'Draw the seat’s three ideas as rings around the declared table and the architecture reads in one glance. The outer ring is the privilege: it narrows what you may TOUCH — the stat desk cannot even attempt a base-table select. The middle ring is the constraint: it narrows what you may WRITE — a clerk holding insert still cannot insert a loan for m9, because the foreign key refuses orphans regardless of privilege. The inner ring is the view: it narrows what you SEE — a full-privilege session querying pune_members still sees two rows, not five. The rings are independent and compose: the engine checks all three on every statement, in order — may you touch this object at all (the grant), does this write keep every promise (the constraints), and through which lens do you read (the view).',
  },
  {
    kind: 'para',
    text: 'The close sets two doorsteps. First, the transactions echo: seats 3.2 and 3.5 both promised engine enforcement, but enforcement is per-STATEMENT — the all-or-nothing guarantee that binds a whole multi-statement business act into one unit is the transaction, ch.8’s doorstep, named here and not opened. Second, the ch.4 doorstep: every promise this chapter layered — the view, the five constraints, the grant tree — is written against a schema the club DECLARED in seat 3.2; who decides what the schema should BE, which relations exist, which keys identify, which references bind — that is E-R design, the next chapter’s subject and the named doorstep of the whole SQL arc. The GATE lens closes the census: the constraint-violation identification (which statement fails, and which promise it breaks) is the standing Section 9 set, and this lesson’s five families are its entire answer key.',
  },
  { kind: 'heading', text: 'Check yourself' },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The view `pune_members` stores —',
        options: ['the defining query only', 'copies of the 2 Pune rows', 'the whole member table', '2 rows and a null row', 'a hash of the query text'],
        answer: 2,
        explain: 'the view is a virtual relation: the catalog holds the DEFINITION — `create view pune_members as select …` — and the two rows (m1 Ana, m3 Cara) materialize on demand from the live base table, evaporating after. Copying rows would be a table, not a view; storing the whole roster defeats the narrowing; the null row is seat 3.1’s absent-value story, not view storage.',
      },
      {
        q: 'The loan table declares `foreign key (mid) references member(mid)`. The insert `insert into loan values ("m9", "Kantara", "action", "2026-03-20")` is —',
        options: ['accepted with a warning', 'accepted, and member grows a null row', 'accepted because m9 > m6', 'refused — m9 exists in no member tuple', 'accepted as Ana’s second loan'],
        answer: 4,
        explain: 'the foreign key promise says every borrower exists: m9 identifies nobody in member, so the engine refuses the whole insert — the ch.2 m9 orphan refusal, now engine-enforced. No warning-and-continue, no null member row is conjured, and the id ordering is irrelevant — the reference, not the arithmetic, decides.',
      },
      {
        q: 'Divya (m4) resigns. Under `on delete cascade` on loan.mid and fee.mid, `delete from member where mid = "m4"` removes exactly —',
        options: ['1 row (the member only)', '2 rows (member and loan)', 'nothing — the delete is refused', 'all five member rows', '3 rows (member, loan, fee)'],
        answer: 1,
        explain: 'the cascade falls the reference chain: the member row goes, the loan row (m4, Sahib) cannot outlive its member, and the fee row (m4, Sahib, 0) cannot outlive its loan — three funerals from one statement. Refusal is the default restrict; set null would remove one row and leave the loan standing with a null mid.',
      },
      {
        q: 'The fee table declares `check (amount >= 0)`. The statement `update fee set amount = -30 where film = "Sahib"` is —',
        options: ['accepted, the check is insert-time only', 'accepted for Ana’s row only', 'refused — the new value breaks the promise', 'accepted, and the row becomes null', 'accepted with a warning'],
        answer: 4,
        explain: 'the check holds on every write, not just inserts: an update setting a fine negative breaks the promise, so the engine refuses the whole statement. Checks apply to all five rows of the ledger equally; acceptance-with-nulls is not a thing checks do — null is the absent value, not a fine.',
      },
      {
        q: 'The DBA runs `grant select on member to clerk`, then `revoke select on member from clerk`. A clerk session now runs `select name from member`. The result is —',
        options: ['the 5-row walk', 'refused — the privilege is withdrawn', 'the empty result', 'only the Pune rows', 'all but the Delhi rows'],
        answer: 0,
        explain: 'the grant gave the read, the revoke took it back: the clerk session has no path to the base table, and the authorization check refuses the statement before any row is touched — not an empty answer, a refusal. The Pune rows would require the pune_members window AND a grant on it; neither exists here.',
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
              'So not null — the no-absent promise — rides `mid varchar(4) not null`: a member without an id is untrackable.',
              'Now primary key — the identification promise — rides `primary key (mid, film)` on loan: the pair that distinguishes Cara’s two simultaneous borrowings.',
              'And foreign key — the reference promise — rides `foreign key (mid) references member(mid)`: every borrower exists, the m9 insert refused.',
              'Hence unique — no duplicate values — rides `unique (name, city)` on member: one "Ana, Pune" tuple only; and check — the range promise — rides `check (amount >= 0)` on fee: every fine stays settleable, all 5 rows holding it.',
            ],
            answer: 'not null; primary key; foreign key; unique; check — with mid not null, the loan pair key, the member reference, the name-city uniqueness and the non-negative amount',
          },
          {
            q: 'The clerk holds `select on member`. Which of these run, and which are refused: `select name from member`; `insert into member values ("m6", "Farid", "Pune")`; `select city from loan`?',
            solution: [
              'Take the privilege census first: the clerk holds exactly one privilege — select on member — and nothing else anywhere.',
              'So `select name from member` runs: the granted read on the granted table — seat 3.1’s five-row walk.',
              'Now `insert into member values ("m6", "Farid", "Pune")` is refused before any table is touched: the clerk holds no insert privilege on member — no privilege, no query, whatever the statement’s merit.',
              'And `select city from loan` is refused too: the SELECT privilege itself is fine, but the TABLE is loan — and the clerk holds nothing on loan.',
              'Hence one runs, two refuse — the grant tree is per-table and per-privilege, and the authorization check runs first on every statement.',
            ],
            answer: 'the member select runs; the member insert and the loan select are both refused',
          },
          {
            q: 'The stat desk holds `select on pune_members`. Which of these run: `select name from pune_members`; `select name from member where city = "Pune"`; `update pune_members set name = "Aana" where mid = "m1"`?',
            solution: [
              'Take the grant first: one privilege — select on the WINDOW — and nothing on the base table.',
              'So the first statement runs: the window is granted, the read materializes Ana and Cara.',
              'Now the second is refused: the table is member — the base behind the frame — and no grant on it exists for the stat desk; the where clause is irrelevant, the object is not theirs.',
              'And the third is refused twice over: no update privilege anywhere in the stat desk’s tree, and view updates are restricted anyway — the window is for reading.',
              'Hence one runs, two refuse — the grant tree answers per object and per privilege, every time.',
            ],
            answer: 'the window select runs; the base-table select and the view update are both refused',
          },
          {
            q: 'Two Anas join the club: Ana Kulkarni of Pune (m7) and Ana Joshi of Nashik (m8). Does `unique (name, city)` refuse either insert — and which pair WOULD it refuse?',
            solution: [
              'Take the constraint’s scope first: unique (name, city) binds the PAIR, not either column alone.',
              'So Ana Kulkarni of Pune forms ("Ana", "Pune")?? — no: the club’s names carry surnames, and ("Ana Kulkarni", "Pune") is a pair the table has never seen — the insert lands.',
              'Now Ana Joshi of Nashik forms ("Ana Joshi", "Nashik") — also unseen: lands, and the roster walks to eight with two Anas in peace.',
              'And the refused pair is the one seen before: a second ("Ana Kulkarni", "Pune") — the same person declared twice — the wall’s verdict.',
              'Hence uniqueness is a property of the COMBINATION: two Anas coexist; the same Ana twice does not.',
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
              'Take the window first: `create view pune_members as select mid, name from member where city = "Pune"` — the definition enters the catalog, no rows are computed yet.',
              'So the grant: `grant select on pune_members to statdesk` — the stat desk may read the window.',
              'Now what the stat desk CAN do: query the view — `select * from pune_members` returns (m1, Ana) and (m3, Cara), materialized fresh from the live base table at every read.',
              'And what it CANNOT do: read the base table (no grant on member — the roster, and the Delhi and Nashik members, are unreachable through any named path); insert, update or delete anything (no such privilege anywhere in its tree).',
              'Hence the two-statement DDL is the whole security story — the view narrows what is SEEN, the grant narrows who may TOUCH it, and the base table behind the frame is invisible by construction.',
            ],
            answer: 'create view pune_members as select mid, name from member where city = "Pune"; grant select on pune_members to statdesk',
          },
          {
            q: 'Explain why `revoke select on member from clerk` does NOT revoke the clerk’s `select on pune_members`, and what that means for the security story.',
            solution: [
              'Take the two grants first: they are separate catalog entries — one privilege on the base table, one on the window — each granted, held and revoked independently.',
              'So revoking the base-table select leaves the window grant standing: the clerk still reads pune_members.',
              'Now the security meaning: the window is the clerk’s remaining door — the two Pune rows, and nothing else.',
              'And the composition is the defense: the clerk cannot reach the roster (the base grant is gone), the window narrows what remains, and the constraint layer still guards every write the window allowed.',
              'Hence revoke is per-object and per-privilege — and the layered promises survive each other on purpose: the architecture’s whole point is that no single revocation tears down every wall at once.',
            ],
            answer: 'the grants are independent catalog entries — the window grant survives, and the layered defense stands',
          },
          {
            q: 'The club declares fee’s foreign keys with `on delete cascade`. Divya (m4) resigns and `delete from member where mid = "m4"` runs. Recount every ledger: how many rows die in member, loan and fee — and what would the counts be under `on delete set null` and under the default restrict?',
            solution: [
              'Take the chain first: member (m4, Divya, Nashik) ← loan (m4, Sahib, classic, 2026-03-02) ← fee (m4, Sahib, 0.00) — three rows linked by two references.',
              'So under cascade the delete falls the chain: member loses its m4 row, loan loses (m4, Sahib), fee loses (m4, Sahib, 0) — 1 + 1 + 1 = 3 rows die.',
              'Now under set null: the member row dies (1); the loan row survives with mid null — the film history kept; the fee row survives beneath it — counts: 1 dead, 2 kept, one carrying the absent key.',
              'And under restrict (the default): the delete is REFUSED while any referencing row exists — 0 rows die, 1 statement refused, and Divya leaves only after her loan and fee rows are settled by hand.',
              'Hence 3, 1-kept-2, 0-refused — the declaration decides the philosophy before the data decides the funeral.',
            ],
            answer: 'cascade 3 rows die; set null 1 dies and 2 survive (the loan with a null mid); restrict refuses the delete',
          },
          {
            q: 'The DBA grants, in order: `grant select on member to clerk`; `grant select on member to clerk with grant option`; `revoke select on member from clerk cascade`. State what the clerk could do after each, and why the cascade matters.',
            solution: [
              'Take grant one: the clerk may read member — select only, no re-grant right.',
              'So grant two adds the OPTION: the clerk may now hand select on member onward — to a trainee account, say — and the tree grows a branch the DBA did not plant.',
              'Now the revoke with cascade: it strips the clerk’s select AND every select the clerk granted onward — the trainee’s copy falls with the branch that bore it, because cascade prunes the subtree.',
              'And without cascade (the default restrict in some engines), the revoke would REFUSE while re-grants exist — the DBA would have to revoke the trainee’s copy first, by hand.',
              'Hence read, read-plus-re-grant, then everything falls together — WITH GRANT OPTION is the right to grow the tree, and cascade is the right to prune it whole.',
            ],
            answer: 'select; then select plus the re-grant right; then the revoke with cascade strips the clerk and every branch the clerk granted',
          },

        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Explain why `unique (name, city)` on member can hold while TWO members named Ana exist — and why the same constraint would refuse Ana-of-Pune twice. Then state which family the primary key belongs to and one property it has that unique does not.',
            solution: [
              'Take the constraint’s scope: unique (name, city) promises no duplicate PAIRS — the combination, not either column alone.',
              'So Ana of Pune and Ana of Nashik are two different pairs — ("Ana", "Pune") and ("Ana", "Nashik") — and both may exist: the constraint is silent about them.',
              'Now a second Ana of Pune forms the pair ("Ana", "Pune") a second time — the pair already identifies Ana m1’s tuple, and the engine refuses the duplicate.',
              'And the family question: the primary key is the identification family (with its not-null and no-duplicate forces combined); unique is the no-duplicate promise alone — and in standard SQL a unique column MAY hold a null while a primary-key column may not.',
              'Hence two Anas can coexist, Ana-of-Pune cannot — and the key additionally forbids the absent value: identification is uniqueness plus not-null.',
            ],
            answer: 'unique binds the PAIR — Ana-Pune + Ana-Nashik coexist, Ana-Pune twice refused; the primary key is identification: uniqueness plus no nulls',
          },
          {
            q: 'The DBA runs: `create view punefee as select mid, amount from fee where amount > 0`; `grant select on punefee to clerk`. The clerk runs `select * from punefee` and then `update punefee set amount = 50 where mid = "m1"`. Price both statements.',
            solution: [
              'Take the view first: punefee shows the fee rows with a positive amount — of the five-row ledger (60, 260, 40, 90, 0), Divya’s zero row stays behind the frame: the window holds 4 rows.',
              'So the clerk’s select runs — the clerk holds select on punefee — and returns 4 rows: Ana 60, Bala 260, Cara 40, Cara 90 (materialized on demand).',
              'Now the update: the clerk holds ONLY select — no update privilege on punefee (and none on fee beneath it).',
              'And the engine refuses the update at the authorization gate — before any row is touched; even WITH the privilege, SQL restricts view updates whose mapping is not one-to-one.',
              'Hence read 4 rows, write refused — the window narrows the SEE, the grant tree narrows the TOUCH, and the two compose exactly as the rings promise.',
            ],
            answer: 'the select runs (4 rows, Divya’s zero row behind the frame); the update is refused — no update privilege',
          },
        ],
      },
    ],
  },
]

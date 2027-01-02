function db36TriggerFlowSvg(): string {
  const W = 880
  const H = 330
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The trigger flow: the insert of loan m5 Gulaab lands on the loan table, the AFTER INSERT lamp lights, the trigger body runs begin atomic insert into fee values new.mid, new.film, 0, curdate end, and exactly one zero-fee row appears in the fee ledger">`
  s += `<rect x="8" y="8" width="${W - 16}" height="${H - 16}" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
  s += `<text x="${W / 2}" y="34" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="bold" fill="#1e293b" text-anchor="middle">the loan-arrival trigger — one insert, one lamp, one zero-fee row</text>`
  // incoming insert
  s += `<rect x="40" y="70" width="230" height="76" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>`
  s += `<text x="155" y="94" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="bold" fill="#2563eb" text-anchor="middle">insert into loan</text>`
  s += `<text x="155" y="114" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#1e293b" text-anchor="middle">values ('m5', 'Gulaab',</text>`
  s += `<text x="155" y="130" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#1e293b" text-anchor="middle">'drama', '2026-03-15')</text>`
  s += `<line x1="270" y1="108" x2="330" y2="108" stroke="#2563eb" stroke-width="2.5"/>`
  s += `<polygon points="330,108 320,103 320,113" fill="#2563eb"/>`
  // loan table
  s += `<rect x="330" y="70" width="220" height="76" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/>`
  s += `<rect x="330" y="70" width="220" height="24" fill="#2563eb"/>`
  s += `<text x="440" y="87" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">loan — row lands</text>`
  s += `<text x="440" y="112" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#1e293b" text-anchor="middle">m5  Gulaab  drama</text>`
  s += `<text x="440" y="130" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#1e293b" text-anchor="middle">2026-03-15  ← new.mid, new.film</text>`
  // AFTER INSERT lamp
  s += `<circle cx="620" cy="108" r="26" fill="#d97706"/>`
  s += `<text x="620" y="104" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" font-weight="bold" fill="#ffffff" text-anchor="middle">AFTER</text>`
  s += `<text x="620" y="116" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" font-weight="bold" fill="#ffffff" text-anchor="middle">INSERT</text>`
  s += `<line x1="550" y1="108" x2="592" y2="108" stroke="#d97706" stroke-width="2.5"/>`
  s += `<polygon points="592,108 582,103 582,113" fill="#d97706"/>`
  s += `<text x="620" y="152" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#d97706" text-anchor="middle" font-weight="bold">the event lights the lamp —</text>`
  s += `<text x="620" y="168" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#d97706" text-anchor="middle" font-weight="bold">exactly once, on its own</text>`
  // trigger body
  s += `<line x1="646" y1="108" x2="700" y2="108" stroke="#7c3aed" stroke-width="2.5"/>`
  s += `<polygon points="700,108 690,103 690,113" fill="#7c3aed"/>`
  s += `<rect x="700" y="62" width="164" height="92" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/>`
  s += `<text x="782" y="82" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="bold" fill="#7c3aed" text-anchor="middle">the trigger body</text>`
  s += `<text x="782" y="102" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#1e293b" text-anchor="middle">begin atomic</text>`
  s += `<text x="782" y="118" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#1e293b" text-anchor="middle">insert into fee values</text>`
  s += `<text x="782" y="132" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#1e293b" text-anchor="middle">(new.mid, new.film,</text>`
  s += `<text x="782" y="146" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#1e293b" text-anchor="middle">0, curdate()) end</text>`
  // fee result
  s += `<line x1="440" y1="146" x2="440" y2="220" stroke="#059669" stroke-width="2.5"/>`
  s += `<polygon points="440,220 435,210 445,210" fill="#059669"/>`
  s += `<rect x="330" y="220" width="220" height="56" fill="#ffffff" stroke="#059669" stroke-width="1.8"/>`
  s += `<rect x="330" y="220" width="220" height="22" fill="#059669"/>`
  s += `<text x="440" y="236" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">fee — one row appears</text>`
  s += `<text x="440" y="262" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b" text-anchor="middle">m5   Gulaab   0.00   today</text>`
  s += `<text x="${W / 2}" y="${H - 16}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" fill="#334155" text-anchor="middle">the event-condition-action census: the event is the insert, the condition is its success, the action writes the zero fine — atomic, once, unattended</text>`
  s += '</svg>'
  return s
}

function db36CallBoardSvg(): string {
  const W = 760
  const H = 260
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The procedure call board: call add_fine with three parameters m3, Vastra and 70 flows into the stored procedure body whose insert writes the sixth fee row; the ledger sum walks 510 to 580">`
  s += `<rect x="8" y="8" width="${W - 16}" height="${H - 16}" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
  s += `<text x="${W / 2}" y="34" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="bold" fill="#1e293b" text-anchor="middle">call add_fine('m3', 'Vastra', 70) — the parameters flow into the body</text>`
  s += `<rect x="40" y="70" width="280" height="76" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>`
  s += `<text x="180" y="94" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="bold" fill="#2563eb" text-anchor="middle">the call</text>`
  s += `<text x="180" y="116" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b" text-anchor="middle">p_mid = 'm3'   p_film = 'Vastra'</text>`
  s += `<text x="180" y="134" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b" text-anchor="middle">p_amount = 70</text>`
  s += `<line x1="320" y1="108" x2="400" y2="108" stroke="#2563eb" stroke-width="2.5"/>`
  s += `<polygon points="400,108 390,103 390,113" fill="#2563eb"/>`
  s += `<rect x="400" y="62" width="320" height="92" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/>`
  s += `<text x="560" y="82" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="bold" fill="#7c3aed" text-anchor="middle">add_fine — the stored body</text>`
  s += `<text x="560" y="102" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#1e293b" text-anchor="middle">begin insert into fee values</text>`
  s += `<text x="560" y="118" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#1e293b" text-anchor="middle">(p_mid, p_film, p_amount,</text>`
  s += `<text x="560" y="132" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#1e293b" text-anchor="middle">curdate()) end — the DBA owns it</text>`
  s += `<line x1="560" y1="154" x2="560" y2="196" stroke="#059669" stroke-width="2.5"/>`
  s += `<polygon points="560,196 555,186 565,186" fill="#059669"/>`
  s += `<rect x="400" y="196" width="320" height="36" fill="#ffffff" stroke="#059669" stroke-width="1.8"/>`
  s += `<text x="560" y="219" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b" text-anchor="middle">fee row 6: m3   Vastra   70.00   today</text>`
  s += `<text x="${W / 2}" y="${H - 14}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" fill="#d97706" text-anchor="middle" font-weight="bold">the ledger sum walks 510 → 580 — the procedure performs the work, the caller ships only three values</text>`
  s += '</svg>'
  return s
}

export const blocks36a: Block[] = [
  { kind: 'heading', text: 'Logic that lives in the database' },
  {
    kind: 'para',
    text: 'Six seats of SQL ran one statement at a time. A query here. An insert there. Each statement was shipped by some application and executed alone. This seat moves the logic itself INTO the database — two storage homes and one hazard. Meet the homes before we name them. Home one is a recipe card the whole kitchen shares. One cook writes it. Every cook uses it. Nobody rewrites it at the table. SQL stored under a name works like that — that is a **stored procedure**: a named block of SQL an application calls by name, instead of shipping its own statements. The DBA owns the logic; the app owns the call. Home two is a doorbell that rings by itself. You never press it — the visitor does. The event is the press. A **trigger** is that bell in code: a stored reaction that fires on its own the moment a chosen event touches a table. No caller. No schedule. The event IS the schedule. And the hazard is a stranger at the door asking tricky questions. Answer one carelessly, and the stranger walks in wearing your own words. That is the **injection**: an input value allowed to masquerade as SQL, rewriting the statement that reads it.',
  },
  {
    kind: 'para',
    text: 'The three share one ground and one discipline. The ground is the club you know. The member, loan, fee and screening tables stand as seats 3.1-3.5 declared them. The fee ledger holds its five rows, summing 510. The club year is 2026 on every date. The discipline is the boundary this seat’s title names. Code lives in procedures. Reactions live in triggers. And data NEVER lives as code — the injection section is the price of forgetting that last clause. It is told on the club’s own login form, with the OWASP census as the defense register. The Cybersecurity shelf owns the full doctrine — cross-referenced, never duplicated. This seat prices the SQL-side mechanics.',
  },
  { kind: 'heading', text: 'Functions and procedures: the stored logic' },
  {
    kind: 'para',
    text: 'A **stored procedure** is a named block of SQL kept in the catalog and executed by a call. In five-year-old words: the database keeps the recipe card, and you ask for the dish by name. The club’s finest procedure prices the concept exactly: create procedure add_fine(in p_mid varchar(4), in p_film varchar(20), in p_amount numeric(6,2)) begin insert into fee values (p_mid, p_film, p_amount, curdate()); end. Read it as a contract with three clauses. The parameter list — three IN parameters, typed from seat 3.2’s census — is what you must ship. The body — one insert here, with begin … end wrapping whatever the DBA writes — is what runs. And the effect lands on the DATA. You ship three values, and the procedure writes the row, because the body carries the column knowledge you no longer need.',
  },
  {
    kind: 'para',
    text: 'Now make the call and price the arithmetic: call add_fine("m3", "Vastra", 70). That is Cara’s Vastra fine, 70 rupees. It makes the fee ledger’s sixth row: (m3, Vastra, 70.00, today). The ledger sum walks 510 to 580. Every witness of seat 3.4’s aggregation reads the new ledger differently — count 6, avg 96.67 — though this seat’s pins walk only the sum. The census words matter for the GATE, so say them slowly. IN parameters flow inward. declare names local variables the body computes with. begin and end bracket the block. And the **function** is the procedure’s twin, split from it by one word. A function RETURNS a value — usable inside a select, like seat 3.3’s abs and round, built-ins of exactly this shape. A procedure PERFORMS work — a write, a side effect — called standalone, never inside a query. In five-year-old words: a function answers a question; a procedure does a chore. The exam asks for the distinction, and the club’s answer is one line: sum_fees would be a function; add_fine is a procedure.',
  },
  {
    kind: 'para',
    text: 'Why store the logic at all, when the application could ship the insert itself? Three goods, each earned on the club. Ownership: the DBA writes add_fine ONCE, and every caller fines through the same code path — the web app, the desk tool, the audit script. The amount convention changes in one place, not five. Capability: the procedure can hold a whole business act — insert the fine, check the total, flag the third unpaid fine. No single shipped statement expresses all that. And the boundary: you ship VALUES — never SQL. That is exactly the wall the injection section shows the price of breaking. The blast-radius language comes from the OWASP register and is priced in the defense census below.',
  },
  {
    kind: 'figure',
    caption:
      'The procedure call board: you call, and three parameter values ride into the stored body — p_mid m3, p_film Vastra, p_amount 70. The body’s insert writes fee row six — (m3, Vastra, 70.00, today) — and the ledger sum walks 510 to 580. The DBA owns the body. You ship only values.',
    svg: db36CallBoardSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. Author and call the procedure.',
    steps: [
      'Take the contract first: three IN parameters — p_mid varchar(4), p_film varchar(20), p_amount numeric(6,2) — typed from seat 3.2’s census. The fee table’s columns demand exactly those domains.',
      'So the body is one write: insert into fee values (p_mid, p_film, p_amount, curdate()). The fine is recorded today, wrapped in begin and end.',
      'Now the call ships the club’s real values: call add_fine("m3", "Vastra", 70). Cara’s Vastra fine, 70 rupees.',
      'And the ledger answers. Row six lands as (m3, Vastra, 70.00, today). The sum walks 510 + 70 = 580.',
      'Hence you shipped three values and the engine performed the work. The logic lives in the database — owned once, called everywhere.',
    ],
    answer: 'the call adds fee row six (m3, Vastra, 70.00); the sum walks 510 → 580',
  },

  { kind: 'heading', text: 'Inside the body: the variable and control census' },
  {
    kind: 'para',
    text: 'The add_fine body was one statement. Real procedure bodies hold VARIABLES and control flow, and the SQL/PSM census names the pieces the exam wants recognized. Read the little toolkit. declare total numeric(6,2) names a local variable, typed from seat 3.2’s census. set total = total + p_amount revises it. if … then … else … end if branches. while … do … end while loops. That is the stored language’s small vocabulary of state and control. The club’s richer procedure shows the shape: add_fine_checked declares a local, sums the member’s open fines into it, and refuses the write when the sum already crosses the club’s ceiling. Logic no single statement expresses — which is precisely WHY it lives in the procedure. The GATE’s sets stay at the recognition level: read a procedure body, then say what it computes and writes.',
  },
  {
    kind: 'para',
    text: 'Two parameter words complete the signature census, and the club prices them against the IN trio add_fine already used. IN parameters flow INWARD. You ship the value, the body reads it, and assignments to it die with the call. OUT parameters flow OUTWARD. The body computes, and you receive: a count_fines(out p_n int) procedure hands back how many open fines a member carries. INOUT does both — a value arrives, is revised, and returns revised. And the permission echo ties the seat to seat 3.5: procedures are GRANTED like tables. grant execute on add_fine to clerk — so the app team may CALL the fine-writing logic without holding insert on fee directly. The privilege narrows the door to the logic, and the logic alone touches the ledger. Least privilege, priced on the procedure.',
  },
  {
    kind: 'example',
    title: 'Illustration 1b. Author add_fine_checked: the ceiling walk.',
    steps: [
      'Take the signature first: add_fine_checked(in p_mid varchar(4), in p_film varchar(20), in p_amount numeric(6,2)). Same three lanes as add_fine — plus a body that thinks before it writes.',
      'So the body declares its local: declare open_sum numeric(6,2); then fills it — select sum(amount) into open_sum from fee where mid = p_mid.',
      'Now the guard: if open_sum + p_amount > 500 then signal the refusal. Cara’s ledger holds 70 + 120 = 190. A new fine of 70 would walk the sum to 260 — well under the ceiling, so the write proceeds.',
      'And the honest call prices both routes. call add_fine_checked("m3", "Vastra", 70) lands the sixth row — sum 580, ceiling 500 untouched for THIS member. A 320-rupee attempt would be refused before the row exists.',
      'Hence the procedure is where the business rule lives. You cannot forget to run the check. The DBA cannot forget to update it. The caller cannot bypass it.',
    ],
    answer: 'add_fine_checked sums the member’s open fines (190), prices the new fine (260), and writes only under the 500 ceiling',
  },
  {
    kind: 'para',
    text: 'The ceiling walk is also the seat’s honest bridge to the GATE’s recognition set. Read the body and name four pieces: the local (open_sum), the lookup (the sum-select), the guard (the if), and the write (the insert). Four census pieces in six lines. The exam’s procedure questions are exactly this: not “write a procedure from scratch” but “what does this stored body compute, guard and write?” Answer it the way Illustration 1b answered it — clause by clause, with the arithmetic priced from the pins.',
  },  {
    kind: 'para',
    text: 'And the execute grant’s echo answers the chapter’s oldest question — who may do what — at the logic layer. The app team holds execute on add_fine and nothing on fee. The desk role holds read-only windows. The DBA holds the catalog. Now walk the surfaces. The surface an attacker meets at the login is the procedure signature. The surface the procedure meets is the body. The surface the body meets is the tables the definer’s privileges cover. Three concentric scopes, each narrower than the last. So the stored logic is not just reusable — it is the BLAST WALL between the application and the schema, and seat 3.5’s grant tree grew a new kind of branch to carry it.',
  },
]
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
    text: 'The procedure waits for its call. The trigger does not. A **trigger** is a stored block bound to a TABLE and an EVENT — insert, update or delete — that the engine fires AUTOMATICALLY whenever that event touches the table. In five-year-old words: you hang a bell on the door, and the door rings it by itself. The census words are event-condition-action, and each clause is a decision the declaration records. The event: which statement kind, and before or after. after insert on loan fires once the loan row is safely stored; a before variant fires first and may veto the write outright. The condition: optional — the body may run for every insert, or gate itself to the rows that matter. The action: the body, one statement or a bracketed block. Its writes ride INSIDE the triggering statement’s own transaction. If the insert fails later, the trigger’s writes roll back with it.',
  },
  {
    kind: 'para',
    text: 'The club’s own trigger prices the census on its finest everyday automation. A loan arrives, and a zero-fee record should open for it — the fine starts at nothing and grows only if the return goes unpaid. One declaration does it: create trigger loan_arrival after insert on loan for each row begin atomic insert into fee values (new.mid, new.film, 0, curdate()); end. The body reads the NEW row. new.mid and new.film are the just-inserted values — the trigger’s only memory of what caused it. The body writes the zero-fee row at today’s date. And begin atomic is the guarantee clause. The body’s write is atomic with the triggering insert: both land, or neither does. The fee ledger can never show a fine for a loan that failed to insert.',
  },
  {
    kind: 'para',
    text: 'The firing walk pins the arithmetic exactly once. insert into loan values ("m5", "Gulaab", "drama", "2026-03-15") — Esha borrows the drama. It lands as loan’s newest row. The AFTER INSERT lamp lights, and the trigger body runs EXACTLY ONCE — for each row, and one row was inserted. The fee ledger gains (m5, Gulaab, 0, today). No application code fired it. No scheduler ran it. The EVENT was the schedule. The exam’s standing questions are the count and the timing. Count: once per inserted row — a bulk insert of three loans fires three times. Timing: after the row is safely stored, so new is real. The declaration line answers both by itself.',
  },
  {
    kind: 'figure',
    caption:
      'The trigger flow: the insert of loan (m5, Gulaab, drama, 2026-03-15) lands. The AFTER INSERT lamp lights exactly once. The body — begin atomic insert into fee values (new.mid, new.film, 0, curdate()) end — writes the zero-fee row (m5, Gulaab, 0.00). The event is the schedule. The guarantee is the atomicity.',
    svg: db36TriggerFlowSvg(),
  },
  {
    kind: 'para',
    text: 'The trigger census completes with its before/after discipline, because the two timings answer different questions. AFTER triggers REACT — they record, propagate, accrue. The club’s zero-fee opener is pure after-logic: the loan exists, so the fine may begin. BEFORE triggers GUARD. They run first. They can rewrite the incoming row — new.amount = 0 is their power — and they can raise an error that vetoes the write entirely. A before-insert guard on fee refusing negative amounts would be seat 3.5’s check constraint rebuilt as code. The exam’s trap is assigning the wrong timing to the wrong job: guards fire before, reactions fire after. The club’s rule follows the same line. A promise seat 3.5 can express as a constraint belongs in the constraint. Only logic the constraint language cannot say belongs in a trigger.',
  },
  { kind: 'heading', text: 'The SQL-injection risk: data masquerading as code' },
  {
    kind: 'para',
    text: 'Now the hazard. Every query this chapter has shown kept a clean boundary. A person wrote the SQL. The values rode inside it as quoted literals. The engine parsed the whole statement as ONE language. **SQL injection** breaks that boundary by hand. In five-year-old words: a stranger at the door slips his own words into your sentence — and your sentence obeys him. A login form builds its query by string concatenation: it glues your typed input into the SQL text. The engine sees one string, so it parses ALL of it as code. The club’s login intends: select * from member where name = "<typed>" and pin = "<typed>". The attacker types a value engineered to escape its quotes and bring new code with it: the classic quote-break, "OR 1=1" wearing its own quotes.',
  },
  {
    kind: 'para',
    text: 'The built predicate tells the whole story. The engine receives where name = "" OR "1"="1" and pin = "…". The typed value closed its quote early — the string was done after the empty name. Everything after rode in as NEW SQL. The predicate now reads: name is empty, OR the string one equals the string one. That second clause is a **tautology** — true for every row in the table. No membership required. No pin ever checked. The where gate stops selecting and starts flooding. The pinned arithmetic says the naive login with the quote-break returns ALL FIVE member rows — not the one legitimate user. And the gate is only the harmless beginning. The same hole ships ; drop table fee after a closed quote, on engines that allow stacked statements. So the risk is never a curiosity. It is the wall between the application and every table the connection can touch.',
  },
  {
    kind: 'figure',
    caption:
      'The tautology panel: the input box receives a quote-break ("OR 1=1"). The built predicate closes its string early and gains a clause true for every row. The where gate floods, and all five member rows pour out — not the one intended. Beside it, the honest gate for contrast: same table, same shape, one row.',
    svg: db36TautologyPanelSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 2. Fire the trigger exactly once — then read the tautology.',
    steps: [
      'Take the loan insert first: insert into loan values ("m5", "Gulaab", "drama", "2026-03-15"). One row, one event.',
      'So the AFTER INSERT lamp lights exactly once for the one row. The atomic body writes (m5, Gulaab, 0, today) into fee. No caller. No scheduler.',
      'Now the login form concatenates the typed value into the predicate. The quote-break closes the string early and adds OR "1"="1".',
      'And "1"="1" is true for every row of member. The where gate passes all five, the pin never checked — the pinned arithmetic of the flood.',
      'Hence one insert fired one trigger, and one login flooded five rows. Stored logic fired itself; data masquerading as code rewrote the query. The defense census is next.',
    ],
    answer: 'the trigger fired once (m5, Gulaab, 0); the tautology returned all 5 rows',
  },

  { kind: 'heading', text: 'The trigger census completed: order, mutation, discipline' },
  {
    kind: 'para',
    text: 'Three standing qualifiers finish the trigger census. FIRST, multiple triggers on one event. The loan table could carry a second after insert trigger — an audit writer, say — and standard SQL fires them in declaration order. The exam’s count question (“how many rows did the two triggers write?”) is answered by reading both declarations, one firing each per row. SECOND, the mutation-table honesty. Standard SQL FORBIDS a trigger from writing to the table that fired it. A trigger on loan cannot insert into loan — the reaction would re-trigger itself into an endless fall. The club’s loan-arrival design respects it by writing to fee, a DIFFERENT table. That is the whole architecture of the reaction. THIRD, the discipline line the seat’s title carries. A trigger is logic NO caller can forget to run. That makes it the right home for invariants every write must keep, and the wrong home for anything the business should choose to do. The fee convention is a law. A marketing email would be a choice — and choices belong in applications.',
  },
  {
    kind: 'para',
    text: 'The exam’s trigger recognition set prices all three. Count the firings — per-row semantics × the rows the event touched. Name the timing — before guards and may veto; after reacts to the stored row. Spot the mutation violation — a loan-trigger writing loan, refused by the standard and by every honest declaration. The club’s second honest trigger would ride BEFORE, not after: create trigger fee_guard before insert on fee for each row begin atomic set new.amount = greatest(new.amount, 0); end. It is a clamp: it rewrites any negative fine to zero before the row lands — the before-timing’s veto-and-rewrite power, priced on the ledger. Seat 3.5’s check constraint refuses the negative. The before-trigger REPAIRS it. That is the difference between the two timings, in one club-sized example.',
  },
  {
    kind: 'para',
    text: 'The tautology’s truth-table honesty deserves its own walk, because the exam asks for the PREDICATE’S verdict per row, not just the flood count. The broken predicate reads: name = "" OR "1"="1" AND pin = "<typed>". SQL’s operator precedence binds AND tighter than OR. So the engine parses (name = "") OR ("1"="1" AND pin = …). The first disjunct is false for every member — no name is the empty string. The second disjunct’s "1"="1" is true for EVERY row, and the pin check rides INSIDE it. So the whole predicate is true for all five rows, whatever any pin holds. The flood is not bad luck — it is the truth table: false OR true is true, five times.',
  },
  {
    kind: 'para',
    text: 'And the parameterized wall’s verdict per row completes the contrast. The honest predicate (name = ? AND pin = ?) lets the attacker’s strings ride the lanes. The engine compares every member’s actual name against the 12-character break string — a match for nobody. It compares every pin against the second lane string: false AND anything is false, per row. Five verdicts, five false, an empty result. The gate selects nothing — the correct answer for a login attempt carrying code where a name should be. Same input, same table, two truth tables. The wall did not block the input. It changed the LANGUAGE the input is read in.',
  },  {
    kind: 'para',
    text: 'The pair division also prices the FAILURE modes, because the exam’s trigger questions are mostly mis-assignment questions. A trigger doing choice-work — the marketing example — fires on writes its designer never foresaw. A bulk import fires it per row. A repair script fires it mid-maintenance. So the choice executes at moments nobody chose. A procedure doing reaction-work — a zero-fee opener called by hand — depends on every caller remembering to call it. One forgotten insert opens an unaccounted loan, and the ledger’s invariant is broken by an omission no constraint can see. So the census’s assignment rule is an invariant test. If the work must happen on EVERY write or the world lies, it is a trigger. If the work is a business act someone decides, it is a procedure. The club’s two stored objects pass the test in their assigned homes, and the exam’s recognition set is the same test applied to stranger objects.',
  },  {
    kind: 'para',
    text: 'One more membership note the count question needs. The trigger fires for the AUTHORIZED rows only. A bulk insert refused by a constraint fires nothing for the refused rows. Why? The AFTER event fires after the row is safely stored, and a refused row is never stored. The club’s three-row bulk insert with one duplicate-pair failure — seat 3.2’s atomic refusal — fires the trigger ZERO times. The whole statement died before any row existed. Fire-after-store, never fire-after-attempt. The count question and the atomicity question answer each other.',
  },
]
function db36ParameterizedWallSvg(): string {
  const W = 820
  const H = 340
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The parameterized wall: on the left the string-built query lets the quote-break input through the wall into the SQL text; on the right the prepared statement keeps the structure and the data in separate lanes — the same input arrives as a typed value, never parsed as code, and one honest row returns">`
  s += `<rect x="8" y="8" width="${W - 16}" height="${H - 16}" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
  s += `<text x="${W / 2}" y="34" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="bold" fill="#1e293b" text-anchor="middle">same input, two architectures — the wall is the boundary between data and code</text>`
  // left: string building
  s += `<rect x="40" y="70" width="330" height="120" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>`
  s += `<rect x="40" y="70" width="330" height="24" fill="#dc2626"/>`
  s += `<text x="205" y="87" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">string building — the sin</text>`
  s += `<text x="205" y="112" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#1e293b" text-anchor="middle">sql = "...where name = '" + typed + "'..."</text>`
  s += `<text x="205" y="132" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#dc2626" text-anchor="middle" font-weight="bold">the input lands INSIDE the SQL text</text>`
  s += `<text x="205" y="152" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#334155" text-anchor="middle">the engine parses it all as code</text>`
  s += `<text x="205" y="172" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#dc2626" text-anchor="middle">5 rows flood out</text>`
  s += `<line x1="205" y1="190" x2="205" y2="232" stroke="#dc2626" stroke-width="2"/>`
  s += `<polygon points="205,232 200,222 210,222" fill="#dc2626"/>`
  s += `<rect x="105" y="232" width="200" height="26" fill="#dc2626"/>`
  s += `<text x="205" y="250" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="bold" fill="#ffffff" text-anchor="middle">no wall — data became code</text>`
  // right: parameterized
  s += `<rect x="450" y="70" width="330" height="120" fill="#ffffff" stroke="#059669" stroke-width="2"/>`
  s += `<rect x="450" y="70" width="330" height="24" fill="#059669"/>`
  s += `<text x="615" y="87" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">prepared statement — the wall</text>`
  s += `<text x="615" y="112" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#1e293b" text-anchor="middle">prepare: ...where name = ? and pin = ?</text>`
  s += `<text x="615" y="132" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#059669" text-anchor="middle" font-weight="bold">the structure is compiled first — ? is a lane</text>`
  s += `<text x="615" y="152" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#334155" text-anchor="middle">the input arrives as a TYPED VALUE</text>`
  s += `<text x="615" y="172" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#059669" text-anchor="middle">1 honest row returns</text>`
  s += `<line x1="615" y1="190" x2="615" y2="232" stroke="#059669" stroke-width="2"/>`
  s += `<polygon points="615,232 610,222 620,222" fill="#059669"/>`
  s += `<rect x="515" y="232" width="200" height="26" fill="#059669"/>`
  s += `<text x="615" y="250" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="bold" fill="#ffffff" text-anchor="middle">the wall holds — data stays data</text>`
  // bottom census
  s += `<rect x="40" y="278" width="740" height="40" fill="#ffffff" stroke="#7c3aed" stroke-width="1.8"/>`
  s += `<text x="410" y="296" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="bold" fill="#7c3aed" text-anchor="middle">the defense census: parameterized queries first — stored procedures shrink the surface — least privilege limits the blast radius — validate the input</text>`
  s += `<text x="410" y="312" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#64748b" text-anchor="middle">the same quote-break input, delivered through the lane, is stored as a name that matches nobody — a strange name, not new code</text>`
  s += '</svg>'
  return s
}

export const blocks36c: Block[] = [
  { kind: 'heading', text: 'The defense census: the wall between data and code' },
  {
    kind: 'para',
    text: 'The injection is not defeated by clever filters. It is defeated by ARCHITECTURE — by moving the boundary so the engine never has to guess which part of the string was meant as code. The census has one primary defense and three standing supports, and the primary is pinned: PARAMETERIZED QUERIES, the prepared statements. A **parameterized query** is a lane, not a filter. In five-year-old words: you hand the engine the sentence first, and the words travel in a locked box after. The application first ships the query STRUCTURE — select * from member where name = ? and pin = ? — with the ? marking each value lane. The engine compiles the structure before any value exists. Then the inputs arrive through the lanes as TYPED VALUES. The quote-break string, delivered through the lane, is stored as a name that matches nobody — a strange name, not new code. The tautology cannot form, because the value is never parsed: the structure was compiled first, and the data rides behind the wall.',
  },
  {
    kind: 'para',
    text: 'The supports carry the rest of the census, each priced on the club. STORED PROCEDURES shrink the surface. You call add_fine with three values, and the SQL lives inside the procedure the DBA owns. The shipped text never contains SQL at all, so the concatenation hole cannot even open — the seat’s first half, now revealed as a defense. LEAST PRIVILEGE limits the blast radius. The login path runs under an account that can read member and nothing else. A flooded login reads five rows it was going to read anyway. And a drop table through that connection is refused at the grant tree — seat 3.5’s privileges are the blast wall. In five-year-old words: give the doorman one key, not the whole key ring. INPUT VALIDATION is the outer fence. A login field that accepts twenty characters and letters only has already narrowed what can even reach the lane. The OWASP register orders them as a hierarchy — parameterization first, because it makes the vulnerability structurally impossible rather than merely unlikely. The Cybersecurity shelf prices the doctrine; this seat prices the SQL machinery.',
  },
  {
    kind: 'figure',
    caption:
      'The parameterized wall: the string-built architecture lets the quote-break land INSIDE the SQL text — the engine parses data as code and five rows flood. The prepared statement compiles the structure first. The ? lanes carry the same input as a typed value, one honest row returns, and the census below names the supports.',
    svg: db36ParameterizedWallSvg(),
  },
  {
    kind: 'table',
    caption: 'The defense census, each with its club pricing.',
    head: ['defense', 'the mechanism', 'the club pricing'],
    rows: [
      ['parameterized queries', 'the structure compiles first; values ride typed lanes', 'the quote-break arrives as a name matching nobody'],
      ['stored procedures', 'the SQL lives in the catalog; the app ships values only', 'add_fine: the caller never writes SQL at all'],
      ['least privilege', 'each path runs under the narrowest grant', 'the login account reads member — a drop is refused'],
      ['input validation', 'the fence before the lane', 'a 20-character name field narrows what can arrive'],
    ],
  },
  {
    kind: 'para',
    text: 'The injection census grows two honest extensions beyond the login walk. THE LIKE-LANE variant: the same concatenation sin inside a LIKE pattern lets the wildcard characters through. An input of "%" matches EVERY name — a smaller flood with the same root. The value’s metacharacters were parsed as pattern code. The defense is the same parameterized lane, plus escaping the wildcards the lane still carries — a typed value is inert as SQL, but still legal as a pattern. THE SECOND-ORDER variant: the value that attacks need not arrive this session. A name stored through one honest form can be CONCATENATED later by a report that reads it and glues it into its own SQL. The store was clean. The reuse was the sin. So the census’s answer is the same wall applied at EVERY read site, not just the write. The Cybersecurity shelf prices both cousins fully. And the SQL-side rule is one line: no value ever enters a statement by concatenation, at any site, ever.',
  },
  {
    kind: 'para',
    text: 'The deny-list honesty belongs in the census, because the exam offers it as a distractor. Rejecting inputs containing quote characters, or rewriting "drop" to "dropdrop", is a LIST of known sins. The register is explicit: deny-listing is never the primary defense. The next clever input is not on the list, while the wall stops every input of ANY content. The club’s login ships the quote-break through the lane and returns a clean empty result. The deny-list version returns errors on legitimate names — O’Brien again — while still trusting the next unlisted trick. So: parameterize first. Validate the shape. Deny-list, if at all, as a fence inside the wall — never as the wall.',
  },
  {
    kind: 'example',
    title: 'Illustration 2b. Price the LIKE-lane variant on the search box.',
    steps: [
      'Take the club’s search form. The clerk builds select name, city from member where name like "<typed>" by concatenation.',
      'So the honest input "An" finds the names containing An. Today that is Ana — one row.',
      'Now the wildcard input "%" is legal LIKE syntax for “any string”. Typed into the concatenated pattern, it matches EVERY name. All five rows flood the search box — no quotes broken, no code injected.',
      'And the parameterized lane ships the "%" as a typed value too. But a value inside a LIKE pattern is still a PATTERN. The flood persists until the code escapes the metacharacters (the driver’s like-escape) or bounds the input.',
      'Hence the wall stops code injection at every site. The pattern lane needs its own escape on top — the census’s rule, priced twice.',
    ],
    answer: '"%" floods the concatenated LIKE to 5 rows; the lane plus the like-escape restores the honest search',
  },
  {
    kind: 'para',
    text: 'The truth-table walk earns its place as a derivation of its own. The exam’s hardest injection question is not “what floods” but “why does THAT predicate flood”. The answer is operator precedence plus three-valued logic — both priced seats ago. Now walk it.',
  },
  {
    kind: 'derivation',
    title: 'Why the quote-break floods: precedence and the tautology',
    statement:
      'The built predicate is: name = "" OR "1"="1" AND pin = "<typed>". Claim: it is TRUE for every member row, whatever any pin holds.',
    steps: [
      {
        label: 'Bind the AND first',
        formula: '(name = "") OR ("1"="1" AND pin = "<typed>")',
        explanation:
          'SQL’s operator precedence binds AND tighter than OR. So the engine parses the two disjuncts — not the left-to-right reading the attacker’s text suggests. The pin check rides INSIDE the second disjunct, guarded by the tautology.',
      },
      {
        label: 'Price the first disjunct',
        formula: 'name = "" is FALSE for all five rows',
        explanation:
          'No member carries the empty name. The empty-string row does not exist in the club — seat 3.2’s empty-string-versus-null honesty. So the first disjunct contributes nothing.',
      },
      {
        label: 'Price the second disjunct',
        formula: '"1"="1" is TRUE — and TRUE AND anything is the anything',
        explanation:
          'The string one equals the string one: true, always. So the second disjunct reduces to the pin comparison itself — TRUE AND (pin matches) = (pin matches); TRUE AND (pin differs) = (pin differs). The disjunct is true exactly when the pin matches… which sounds safe, until the attacker ships the pin lane the same break.',
      },
      {
        label: 'Price the attacker’s full input',
        formula: "' OR '1'='1' -- on BOTH lanes collapses the AND",
        explanation:
          'The comment trick swallows the pin clause entirely. So the predicate reduces to (name = "") OR (true) — true for every row. The flood is the truth table: five false first-disjuncts, five true second-disjuncts, five rows returned.',
      },
    ],
    result:
      'The flood is not luck. Precedence groups the tautology with the pin. The tautology is true per row. The OR lets it through — the pinned arithmetic of five rows from a gate meant to pass one.',
  },
  {
    kind: 'para',
    text: 'And the honest gate’s truth table closes the contrast with the same rigor: (name = ? AND pin = ?) with both attacker strings riding lanes. name = "x" OR "1"="1" is FALSE for all five members — no name holds that 12-character string. And FALSE AND anything is FALSE, per row. Five verdicts, five false, an empty result. The wall did not block the input — it changed the grammar the input is read in. In the honest grammar, the attacker’s text is simply a name nobody has.',
  },
  { kind: 'heading', text: 'The discipline picture, and the doorstep' },
  {
    kind: 'para',
    text: 'The seat closes by assembling its three homes into one discipline. Code lives in PROCEDURES: the logic the whole club shares — the fine convention, the accrual rules — stored once, owned by the DBA, called by value. Reactions live in TRIGGERS: the automation no caller should have to remember — the zero-fee opener — bound to its table and event, firing itself exactly once, atomically with its cause. And data NEVER lives as code. Every value rides a lane. Every lane is typed. Every typed value is inert. That is the wall that makes the quote-break a harmless string instead of a second SQL statement. The GATE lens reads the same picture: the injection recognition — which input breaks the predicate, and what floods out — is the standing security-adjacent set, and the defense census is its answer key.',
  },
  {
    kind: 'para',
    text: 'Two named doorsteps close the chapter’s working arc. The transactions echo stands where it has stood since seat 3.2. The trigger’s atomicity is a taste of the transaction contract — many writes, one unit, all-or-nothing — and ch.8 owns the full price. And the ch.4 doorstep is the chapter’s true exit. Seven seats of SQL have written, moved, guarded and stored the club’s data. Every letter of that SQL answers to a schema somebody DESIGNED — which tables exist, which keys identify, which references bind. That design act — the entity-relationship craft that turns a club’s world into a schema worth declaring — is the next chapter’s subject. The standing GATE sets all ride on it: the SQL writing, the nested subqueries, the constraint violations, the injection recognition. The standard voice has been learned. The next chapter teaches what it should say.',
  },
  { kind: 'heading', text: 'Check yourself' },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The club runs call add_fine("m3", "Vastra", 70) on the five-row fee ledger, which sums 510. After the call, the ledger —',
        options: ['still holds 5 rows; procedures only read', 'holds 6 rows, summing 580', 'holds 6 rows, summing 540', 'is refused — procedures cannot write', 'holds 7 rows, summing 580'],
        answer: 4,
        explain: 'the procedure PERFORMS work: its body inserts (m3, Vastra, 70.00, today), so the ledger walks to six rows and the sum walks 510 + 70 = 580. Procedures are write-capable by definition — the function, not the procedure, is the returning twin. Pick 540 and you priced a 30-rupee call.',
      },
      {
        q: 'The loan-arrival trigger is declared after insert on loan … begin atomic insert into fee values (new.mid, new.film, 0, curdate()) end. A bulk insert of THREE loan rows fires the trigger —',
        options: ['never — triggers skip bulk inserts', 'once for the whole statement', 'three times, once per row', 'six times — two tables touched', 'five times — once plus the bulk bonus'],
        answer: 2,
        explain: 'for-each-row semantics: the event fires once PER ROW. Three inserted loans light the lamp three times, and three zero-fee rows appear — each atomic with its own insert. Skipping bulk inserts and once-per-statement firing are the two misreadings. Six counts the tables, not the firings.',
      },
      {
        q: 'A login builds its query by string concatenation, and the typed input is " OR "1"="1. The predicate the engine runs —',
        options: ['selects the one intended member', 'selects no row — the quote is a syntax error', 'is true for EVERY row — all 5 return', 'selects only the Pune members', 'selects every row twice'],
        answer: 3,
        explain: 'the typed quote closes the string early, and the OR "1"="1" clause rides in as new code — a tautology, true for every row, the pin never checked. The pinned flood returns all five member rows, not one. The one-row answer is the honest gate. The syntax-error answer forgets that the break forms a LEGAL statement. The Pune filter is seat 3.5’s view story.',
      },
      {
        q: 'The primary defense — the one that makes the tautology structurally impossible — is —',
        options: ['input validation on the login field', 'the parameterized query (prepared statement)', 'least privilege on the login account', 'a stored procedure for every read', 'a deny-list of quote characters'],
        answer: 1,
        explain: 'the prepared statement compiles the structure BEFORE any value exists. The input rides a typed lane and is never parsed as SQL, so the tautology cannot form — the OWASP register’s first line. Validation narrows the fence. Least privilege limits the blast radius. Procedures shrink the surface — supports all, but none makes the break structurally impossible.',
      },
      {
        q: 'Under least privilege, the login path runs under an account that can read member and nothing else. The attacker floods the login with the tautology. The blast radius is —',
        options: ['every table the connection can touch', 'read-only access to member — nothing more', 'the whole club schema — grants do not bind attacks', 'nothing — least privilege prevents the flood', 'member plus fee — the write path it needs'],
        answer: 0,
        explain: 'least privilege does not prevent the flood — the parameterized wall does that. It limits the DAMAGE: the flooded read touches member only, and any stacked drop is refused at the grant tree. The all-tables answer prices an over-privileged account. Grants-bind-nothing forgets seat 3.5 entirely.',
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
            q: 'Distinguish the function from the procedure. Give one club witness of each, and state where each may be used.',
            solution: [
              'Take the one-word distinction first. A function RETURNS a value. A procedure PERFORMS work.',
              'So the club’s function witness is a fees_total — returning the ledger sum 510, or 580 after the fine — usable INSIDE a select, exactly where seat 3.3’s built-ins lived: select name, fees_total() from member.',
              'Now the procedure witness is add_fine — it inserts the sixth fee row and is called standalone: call add_fine("m3", "Vastra", 70).',
              'And the usage law follows: a function may ride inside a query, because it produces a value. A procedure may not — it produces a side effect. The exam asks for both halves.',
              'Hence function = returns, usable in queries; procedure = performs, called standalone. Two storage homes for logic, both in the census.',
            ],
            answer: 'function returns a value (fees_total → 510, usable in select); procedure performs work (add_fine, called standalone)',
          },
          {
            q: 'State the event-condition-action census for the club’s loan-arrival trigger. Name the event, the condition and the action.',
            solution: [
              'Take the declaration: create trigger loan_arrival after insert on loan for each row begin atomic insert into fee values (new.mid, new.film, 0, curdate()) end.',
              'So the EVENT is the insert on loan — the statement kind, and the table the trigger is bound to.',
              'Now the CONDITION is the implicit success of the event — no where-style gate here. Every inserted loan row qualifies. A conditional trigger would gate the body to chosen rows.',
              'And the ACTION is the atomic body — insert the zero-fee row (new.mid, new.film, 0, curdate()) — riding inside the triggering statement’s transaction.',
              'Hence event = insert on loan, condition = every inserted row, action = the atomic zero-fee write. The census, in one declaration.',
            ],
            answer: 'event: insert on loan; condition: every inserted row; action: the atomic zero-fee insert',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The club bulk-inserts three loan rows (m6 Gulaab, m6 Beta, m2 Navrang). Count the trigger firings and the fee rows that appear. Then state what begin atomic guarantees if the THIRD insert fails its foreign-key check.',
            solution: [
              'Take the firing law first: for-each-row semantics — one firing per inserted row.',
              'So three rows inserted means three firings, and three zero-fee rows appear: (m6, Gulaab, 0), (m6, Beta, 0), (m2, Navrang, 0).',
              'Now the atomicity question: each firing’s write is atomic with ITS OWN insert. The trigger’s write rides inside that row’s transaction.',
              'And if the third insert fails its foreign-key check — say m2 Navrang references a film the loan table refuses — the third firing never happens. The first two firings’ writes STAND, because each insert was its own unit.',
              'Hence three firings and three fee rows. A failed third insert costs only the third — atomicity binds firing to insert, one unit each.',
            ],
            answer: '3 firings, 3 zero-fee rows; a failed third insert costs only its own firing — the first two stand',
          },
          {
            q: 'State what grant execute on add_fine to clerk allows and refuses, and why the arrangement is least privilege worn as architecture.',
            solution: [
              'Take the grant first: execute on ONE procedure — the clerk may call add_fine with three values.',
              'So the allowed surface: fine a member, through the body the DBA wrote. The insert inside it runs with the procedure’s own rights.',
              'Now the refusals: no select on fee — the clerk cannot browse the ledger. No direct insert — the fee table is unreachable by hand. No DDL anywhere.',
              'And the architecture point: the attacker-facing surface is the procedure’s signature — three typed parameters. The touched surface is the body. The injection has no concatenation hole to enter, because the caller never writes SQL.',
              'Hence one door, one body, values only. Least privilege narrows you to the exact work the club intended — and nothing beside it.',
            ],
            answer: 'allows the call with values; refuses ledger reads and direct writes — the signature is the whole surface',
          },
          {
            q: 'The login form builds select * from member where name = "<typed>". The typed value is x"; drop table fee; --. Explain what the engine would run, and why the parameterized wall makes the same input harmless.',
            solution: [
              'Take the string-built form first: the typed quote closes the name string early. The engine receives THREE statement pieces — the select with name = "x", then drop table fee, then a comment swallowing the rest.',
              'So on engines that allow stacked statements, the drop RUNS. The fee relation leaves the catalog — the injection has become a DDL attack.',
              'Now the parameterized wall: the structure ... where name = ? is compiled FIRST, and the typed value rides the lane as one string.',
              'And the same input through the lane is a 24-character NAME that matches nobody. The quote, the semicolon and the dash are inert characters inside a value — never parsed as code.',
              'Hence string building turns data into a second statement. The wall turns the same text into a strange name — the structural difference the census pins.',
            ],
            answer: 'string-built: the drop executes; parameterized: the input is an inert name value matching nobody',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The DBA argues the check constraint check (amount >= 0) makes a before-insert trigger on fee redundant. The app team argues the trigger adds value. Price BOTH sides and state where the boundary sits.',
            solution: [
              'Take the constraint side first: the check runs on EVERY write, insert and update alike. It is declarative, it cannot be forgotten, and the engine enforces it before the row lands.',
              'So for the promise "a fine is never negative", the check is strictly stronger. A before-insert trigger guards inserts only, unless also written for update — two declarations to maintain where one suffices.',
              'Now the trigger side’s honest value: a trigger can DO what the check cannot. It can rewrite the row — clamp a negative amount to 0. It can log the attempt. It can veto with a custom error message the check cannot phrase.',
              'And the boundary sits on seat 3.5’s own line. What the constraint language can SAY, declare as a constraint — the engine’s police, zero code. Only what it cannot say — clamping, logging, side effects — belongs in the trigger.',
              'Hence for the negative-amount promise the DBA wins — declare the check. The team’s trigger earns its keep only when the club wants the clamp or the audit: logic, not the promise itself.',
            ],
            answer: 'the check is the right home for the promise; the trigger earns its place only for clamp/log/veto behavior the constraint cannot express',
          },
          {
            q: 'Walk the full defense for the club’s login: the naive form floods all five member rows. Write the two-part fix — the prepared structure and the lane shipment. Then state what the attacker’s exact input becomes at the engine.',
            solution: [
              'Take the broken form first: sql = "...where name = \'" + typed + "\' and pin = \'" + typed2 + "\'" — the concatenation invites the quote-break.',
              'So the fix’s first part compiles the structure before any value exists: prepare select * from member where name = ? and pin = ?. Two lanes; the predicate fixed at compile time.',
              'Now the second part ships the values through the lanes: execute with ("x\" OR \"1\"=\"1", whatever-was-typed). The strings arrive as typed values.',
              'And at the engine the attacker’s exact input becomes a NAME VALUE — the 12-character string whose quote is an ordinary character. It is compared against every row’s name and matches nobody: one row returned, the empty set, no flood.',
              'Hence the tautology is structurally impossible: the predicate was compiled before the data existed. The wall holds, and least privilege plus validation stand behind it.',
            ],
            answer: 'prepare the two-lane structure, ship the values through the lanes; the quote-break becomes an inert name matching nobody',
          },
          {
            q: 'The club ships a bulk insert of two loan rows under the loan-arrival trigger. State the fee rows that appear. Then price the deny-list counter-proposal (“reject any input containing a quote character”) against the parameterized wall.',
            solution: [
              'Take the bulk event first: two loan rows inserted means two AFTER INSERT lamp-lightings — for-each-row semantics.',
              'So two zero-fee rows appear, each atomic with its own insert: (row1.mid, row1.film, 0, today) and (row2.mid, row2.film, 0, today).',
              'Now the deny-list proposal: rejecting inputs containing quote characters blocks the classic break. It also blocks the honest patron named O’Brien, whose apostrophe is simply a name.',
              'And the parameterized wall ships O’Brien safely — a typed value, inert — AND the quote-break safely, a typed value matching nobody. The wall stops every input of any content; the list stops two.',
              'Hence the deny-list is a fence inside the wall, never the wall. It denies known sins. It denies honest data. And it trusts the next unlisted trick — the census keeps parameterization primary.',
            ],
            answer: 'two firings, two zero-fee rows; the deny-list breaks honest names and misses unlisted tricks — the wall is structural',
          },
          {
            q: 'The attacker ships the tautology through the login lanes AFTER the club parameterizes. Walk the honest gate’s five verdicts. Then state the exact result the app receives.',
            solution: [
              'Take the compiled structure first: name = ? AND pin = ? — the predicate fixed before the values existed.',
              'So the lanes carry the attacker’s two strings as typed values. The name lane holds the 12-character break text; the pin lane, whatever followed.',
              'Now the engine compares per row: no member’s name equals that 12-character string. So the first conjunct is FALSE for all five rows.',
              'And FALSE AND anything is FALSE — the pin never even decides a verdict. Five rows, five false, the where gate passes nothing.',
              'Hence the app receives the empty result — a login that named nobody. That is the correct answer for an input that was code in one grammar and is merely a strange name in the other.',
            ],
            answer: 'five false verdicts, an empty result — the tautology cannot form in the lane grammar',
          },

        ],
      },
    ],
  },  {
    kind: 'para',
    text: 'The discipline picture’s last plate is the review habit. Every stored object in the catalog — procedure or trigger — is audited the way the seats audited the queries. Read the signature: what comes in, what goes out. Read the body: what it computes, what it writes, which tables it touches. Then price the failure: what happens when the body’s assumptions break. The club’s three objects audit clean. add_fine writes one row. add_fine_checked writes one row under a guard. loan_arrival writes one row per insert, atomically. Three small, legible, single-purpose bodies — the stored-logic style the chapter teaches. Procedures and triggers are infrastructure, and infrastructure earns your trust by being small enough to audit at a glance.',
  },
]

const lesson36: Lesson = {
  id: 'db-procedures-triggers-injection',
  number: '3.6',
  title: 'Stored Procedures, Triggers and the SQL-Injection Risk',
  concepts: [
          'Functions and procedures: the stored logic',
          'The add_fine walk and the function-versus-procedure split',
          'Triggers: event, condition, action, begin atomic',
          'The quote-break: the injection tautology priced at 5 rows',
          'The defense census: parameterize, procedure, least privilege, validate',
  ],
  objectives: [
          'Author and call add_fine: the ledger walks 510 to 580',
          'Distinguish function from procedure by return versus work',
          'Fire the loan-arrival trigger exactly once and price the atomicity guarantee',
          'Reconstruct the quote-break tautology: the where gate floods to all 5 rows',
          'Apply the defense census: parameterize first, then procedure, privilege, validation',
  ],
  prerequisites: ['db-views-constraints-authorization'],
  sources: ['cs-db-sks7e-ch3', 'cs-db-sks7e-ch4-5', 'cs-db-owasp', 'cs-db-gate-s9'],
  blocks: [
    ...blocks36a,
    ...blocks36b,
    ...blocks36c,
  ],
}

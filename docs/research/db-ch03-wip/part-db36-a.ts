import type { Block } from '../../../src/data/library/types'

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
    text: 'Six seats of SQL have run one statement at a time: a query here, an insert there, each statement shipped by some application and executed alone. This seat moves the logic itself INTO the database — two storage homes and one hazard. Functions and PROCEDURES store a named block of SQL that an application calls by name instead of shipping its own statements (the DBA owns the logic; the app owns the call). TRIGGERS store a reaction: a block that fires on its own the moment a chosen event touches a table — no caller, no schedule, the event IS the schedule. And the INJECTION is the hazard born when the wall between data and code is torn down by hand: an input value allowed to masquerade as SQL rewrites the statement that reads it.',
  },
  {
    kind: 'para',
    text: 'The three share one ground and one discipline. The ground is the club: the member, loan, fee and screening tables as seats 3.1-3.5 declared them, the fee ledger’s five rows summing 510, the club year 2026 on every date. The discipline is the boundary this seat’s title names: code lives in procedures, reactions live in triggers, and data NEVER lives as code — the injection section is the price of forgetting that last clause, told on the club’s own login form with the OWASP census as the defense register. The Cybersecurity shelf owns the full doctrine (cross-referenced, never duplicated); this seat prices the SQL-side mechanics.',
  },
  { kind: 'heading', text: 'Functions and procedures: the stored logic' },
  {
    kind: 'para',
    text: 'A stored procedure is a named block of SQL kept in the catalog and executed by a call. The club’s finest procedure prices the concept exactly: `create procedure add_fine(in p_mid varchar(4), in p_film varchar(20), in p_amount numeric(6,2)) begin insert into fee values (p_mid, p_film, p_amount, curdate()); end`. Read it as a contract with three clauses. The parameter list — three IN parameters, typed from seat 3.2’s census — is what the caller must ship. The body — one insert here, `begin … end` wrapping whatever the DBA writes — is what runs. And the effect is on the DATA: the caller ships three values and the procedure writes the row, because the body carries the column knowledge the caller no longer needs.',
  },
  {
    kind: 'para',
    text: 'The call prices the arithmetic: `call add_fine("m3", "Vastra", 70)` — Cara’s Vastra fine, 70 rupees — makes the fee ledger’s sixth row: (m3, Vastra, 70.00, today). The ledger sum walks 510 to 580, and every witness of seat 3.4’s aggregation reads the new ledger differently (count 6, avg 96.67 — though this seat’s pins walk only the sum). The census words matter for the GATE: IN parameters flow inward; declare names local variables the body computes with; begin/end brackets the block; and the FUNCTION is the procedure’s twin distinguished by one word — a function RETURNS a value (usable inside a select, seat 3.3’s abs and round were built-ins of exactly this shape), while a procedure PERFORMS work (a write, a side effect — called standalone, never inside a query). The exam asks for the distinction and the club’s answer is one line: sum_fees would be a function; add_fine is a procedure.',
  },
  {
    kind: 'para',
    text: 'Why store the logic at all, when the application could ship the insert itself? Three goods, each earned on the club. Ownership: the DBA writes add_fine ONCE, and every caller — the web app, the desk tool, the audit script — fines through the same code path; the amount convention changes in one place, not five. Capability: the procedure can hold a whole business act (insert the fine, check the total, flag the third unpaid fine) that no single shipped statement expresses. And the boundary: the caller ships VALUES — never SQL — which is exactly the wall the injection section shows the price of breaking. The blast-radius language comes from the OWASP register and is priced in the defense census below.',
  },
  {
    kind: 'figure',
    caption:
      'The procedure call board: the call ships three parameter values (p_mid m3, p_film Vastra, p_amount 70) into the stored body; the body’s insert writes fee row six — (m3, Vastra, 70.00, today) — and the ledger sum walks 510 to 580. The DBA owns the body; the caller ships only values.',
    svg: db36CallBoardSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. Author and call the procedure.',
    steps: [
      'Take the contract first: three IN parameters — p_mid varchar(4), p_film varchar(20), p_amount numeric(6,2) — typed from seat 3.2’s census, because the fee table’s columns demand exactly those domains.',
      'So the body is one write: insert into fee values (p_mid, p_film, p_amount, curdate()) — the fine recorded today, wrapped in begin and end.',
      'Now the call ships the club’s real values: call add_fine("m3", "Vastra", 70) — Cara’s Vastra fine.',
      'And the ledger answers: row six lands as (m3, Vastra, 70.00, today), and the sum walks 510 + 70 = 580.',
      'Hence the app shipped three values and the engine performed the work — the logic lives in the database, owned once, called everywhere.',
    ],
    answer: 'the call adds fee row six (m3, Vastra, 70.00); the sum walks 510 → 580',
  },

  { kind: 'heading', text: 'Inside the body: the variable and control census' },
  {
    kind: 'para',
    text: 'The add_fine body was one statement; real procedure bodies hold VARIABLES and control flow, and the SQL/PSM census names the pieces the exam expects recognized. `declare total numeric(6,2)` names a local variable typed from seat 3.2’s census; `set total = total + p_amount` revises it; `if … then … else … end if` branches; `while … do … end while` loops — the stored language’s small vocabulary of state and control. The club’s richer procedure shows the shape: add_fine_checked declares a local, sums the member’s open fines into it, and refuses the write when the sum already crosses the club’s ceiling — logic no single statement expresses, which is precisely WHY it lives in the procedure. The GATE’s sets stay at the recognition level: read a procedure body, say what it computes and writes.',
  },
  {
    kind: 'para',
    text: 'Two parameter words complete the signature census, and the club prices them against the IN trio add_fine already used. IN parameters flow INWARD — the caller ships the value, the body reads it, and assignments to it die with the call. OUT parameters flow OUTWARD — the body computes and the caller receives: a count_fines(out p_n int) procedure hands back how many open fines a member carries. INOUT does both — a value arrives, is revised, and returns revised. And the permission echo ties the seat to seat 3.5: procedures are GRANTED like tables — `grant execute on add_fine to clerk` — so the app team may CALL the fine-writing logic without holding insert on fee directly; the privilege narrows the door to the logic, and the logic alone touches the ledger. Least privilege, priced on the procedure.',
  },
  {
    kind: 'example',
    title: 'Illustration 1b. Author add_fine_checked: the ceiling walk.',
    steps: [
      'Take the signature first: add_fine_checked(in p_mid varchar(4), in p_film varchar(20), in p_amount numeric(6,2)) — the same three lanes as add_fine, plus a body that thinks before it writes.',
      'So the body declares its local: declare open_sum numeric(6,2); and fills it — select sum(amount) into open_sum from fee where mid = p_mid.',
      'Now the guard: if open_sum + p_amount > 500 then signal the refusal — Cara’s ledger holds 70 + 120 = 190, and a new fine of 70 would walk the sum to 260, well under the ceiling: the write proceeds.',
      'And the honest call prices both routes: call add_fine_checked("m3", "Vastra", 70) lands the sixth row (sum 580, ceiling 500 untouched for THIS member), while a 320-rupee attempt would be refused before the row exists.',
      'Hence the procedure is where the business rule lives — the check the application cannot forget to run, the DBA cannot forget to update, and the caller cannot bypass.',
    ],
    answer: 'add_fine_checked sums the member’s open fines (190), prices the new fine (260), and writes only under the 500 ceiling',
  },
  {
    kind: 'para',
    text: 'The ceiling walk is also the seat’s honest bridge to the GATE’s recognition set: read the body, name the local (open_sum), the lookup (the sum-select), the guard (the if), and the write (the insert) — four census pieces in six lines. The exam’s procedure questions are exactly this: not “write a procedure from scratch” but “what does this stored body compute, guard and write?” — answered the way Illustration 1b answered it, clause by clause, with the arithmetic priced from the pins.',
  },  {
    kind: 'para',
    text: 'And the execute grant’s echo answers the chapter’s oldest question — who may do what — at the logic layer: the app team holds execute on add_fine and nothing on fee, the desk role holds read-only windows, the DBA holds the catalog. The surface an attacker meets at the login is the procedure signature; the surface the procedure meets is the body; the surface the body meets is the tables the definer’s privileges cover. Three concentric scopes, each narrower than the last — the stored logic is not just reusable, it is the BLAST WALL between the application and the schema, and seat 3.5’s grant tree grew a new kind of branch to carry it.',
  },
]
import type { Block } from '../../../src/data/library/types'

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
    text: 'The injection is not defeated by clever filters; it is defeated by ARCHITECTURE — by moving the boundary so the engine never has to guess which part of the string was meant as code. The census has one primary defense and three standing supports, and the primary is pinned: PARAMETERIZED QUERIES, the prepared statements. The mechanism is a lane, not a filter: the application first ships the query STRUCTURE — `select * from member where name = ? and pin = ?` — with the `?` marking each value lane, and the engine compiles the structure before any value exists. The inputs then arrive through the lanes as TYPED VALUES: the quote-break string, delivered through the lane, is stored as a name that matches nobody — a strange name, not new code. The tautology cannot form because the value is never parsed: the structure was compiled first, and the data rides behind the wall.',
  },
  {
    kind: 'para',
    text: 'The supports carry the rest of the census, each priced on the club. STORED PROCEDURES shrink the surface: the application calls add_fine with three values and the SQL lives inside the procedure the DBA owns — the shipped text never contains SQL at all, so the concatenation hole cannot even open (seat’s first half, now revealed as a defense). LEAST PRIVILEGE limits the blast radius: the login path runs under an account that can read member and nothing else — a flooded login reads five rows it was going to read anyway, and a `drop table` through that connection is refused at the grant tree (seat 3.5’s privileges are the blast wall). INPUT VALIDATION is the outer fence: the login field that accepts twenty characters and letters only has already narrowed what can even reach the lane. The OWASP register orders them as a hierarchy — parameterization first, because it makes the vulnerability structurally impossible rather than merely unlikely — and the Cybersecurity shelf prices the doctrine; this seat prices the SQL machinery.',
  },
  {
    kind: 'figure',
    caption:
      'The parameterized wall: the string-built architecture lets the quote-break land INSIDE the SQL text — the engine parses data as code and five rows flood. The prepared statement compiles the structure first, the `?` lanes carry the same input as a typed value, one honest row returns, and the census below names the supports.',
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
    text: 'The injection census grows two honest extensions beyond the login walk. THE LIKE-LANE variant: the same concatenation sin inside a LIKE pattern lets the wildcard characters through — an input of "%" matches EVERY name, a smaller flood with the same root (the value’s metacharacters were parsed as pattern code); the defense is the same parameterized lane plus escaping the wildcards the lane still carries, because a typed value is inert as SQL but still legal as a pattern. THE SECOND-ORDER variant: the value that attacks need not arrive this session — a name stored through one honest form can be CONCATENATED later by a report that reads it and glues it into its own SQL; the store was clean, the reuse was the sin, and the census’s answer is the same wall applied at EVERY read site, not just the write. The Cybersecurity shelf prices both cousins fully; the SQL-side rule is one line: no value ever enters a statement by concatenation, at any site, ever.',
  },
  {
    kind: 'para',
    text: 'The deny-list honesty belongs in the census because the exam offers it as a distractor: rejecting inputs containing quote characters, or rewriting "drop" to "dropdrop", is a LIST of known sins — and the register is explicit that deny-listing is never the primary defense, because the next clever input is not on the list while the wall stops every input of ANY content. The club’s login ships the quote-break through the lane and returns a clean empty result; the deny-list version returns errors on legitimate names (O’Brien again) while still trusting the next unlisted trick. Parameterize first; validate the shape; deny-list, if at all, as a fence inside the wall — never as the wall.',
  },
  {
    kind: 'example',
    title: 'Illustration 2b. Price the LIKE-lane variant on the search box.',
    steps: [
      'Take the club’s search form: the clerk builds select name, city from member where name like "<typed>" by concatenation.',
      'So the honest input "An" finds the names containing An — Ana today, one row.',
      'Now the wildcard input "%" is legal LIKE syntax for “any string” — typed into the concatenated pattern, it matches EVERY name: all five rows flood the search box, no quotes broken, no code injected.',
      'And the parameterized lane ships the "%" as a typed value too — but a value inside a LIKE pattern is still a PATTERN: the flood persists until the code escapes the metacharacters (the driver’s like-escape) or bounds the input.',
      'Hence the wall stops code injection at every site, and the pattern lane needs its own escape on top — the census’s rule priced twice.',
    ],
    answer: '"%" floods the concatenated LIKE to 5 rows; the lane plus the like-escape restores the honest search',
  },
  {
    kind: 'para',
    text: 'The truth-table walk earns its place as a derivation, because the exam’s hardest injection question is not “what floods” but “why does THAT predicate flood” — and the answer is operator precedence plus three-valued logic, both priced seats ago.',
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
          'SQL’s operator precedence binds AND tighter than OR — the engine parses the two disjuncts, not the left-to-right reading the attacker’s text suggests. The pin check rides INSIDE the second disjunct, guarded by the tautology.',
      },
      {
        label: 'Price the first disjunct',
        formula: 'name = "" is FALSE for all five rows',
        explanation:
          'No member carries the empty name — the empty-string row does not exist in the club (seat 3.2’s empty-string-versus-null honesty). The first disjunct contributes nothing.',
      },
      {
        label: 'Price the second disjunct',
        formula: '"1"="1" is TRUE — and TRUE AND anything is the anything',
        explanation:
          'The string one equals the string one: true, always. The second disjunct therefore reduces to the pin comparison itself — TRUE AND (pin matches) = (pin matches); TRUE AND (pin differs) = (pin differs). The disjunct is true exactly when the pin matches… which sounds safe, until the attacker ships the pin lane the same break.',
      },
      {
        label: 'Price the attacker’s full input',
        formula: "' OR '1'='1' -- on BOTH lanes collapses the AND",
        explanation:
          'With the comment trick swallowing the pin clause entirely, the predicate reduces to (name = "") OR (true) — true for every row. The flood is the truth table: five false first-disjuncts, five true second-disjuncts, five rows returned.',
      },
    ],
    result:
      'The flood is not luck: precedence groups the tautology with the pin, the tautology is true per row, and the OR lets it through — the pinned arithmetic of five rows from a gate meant to pass one.',
  },
  {
    kind: 'para',
    text: 'And the honest gate’s truth table closes the contrast with the same rigor: (name = ? AND pin = ?) with both attacker strings riding lanes — name = "x" OR "1"="1" is FALSE for all five members (no name holds that 12-character string), and FALSE AND anything is FALSE per row. Five verdicts, five false, an empty result: the wall did not block the input — it changed the grammar the input is read in, and in the honest grammar the attacker’s text is simply a name nobody has.',
  },
  { kind: 'heading', text: 'The discipline picture, and the doorstep' },
  {
    kind: 'para',
    text: 'The seat closes by assembling its three homes into one discipline. Code lives in PROCEDURES: the logic the whole club shares — the fine convention, the accrual rules — stored once, owned by the DBA, called by value. Reactions live in TRIGGERS: the automation no caller should have to remember — the zero-fee opener — bound to its table and event, firing itself exactly once, atomically with its cause. And data NEVER lives as code: every value rides a lane, every lane is typed, every typed value is inert — the wall that makes the quote-break a harmless string instead of a second SQL statement. The GATE lens reads the same picture: the injection recognition (which input breaks the predicate, and what floods out) is the standing security-adjacent set, and the defense census is its answer key.',
  },
  {
    kind: 'para',
    text: 'Two named doorsteps close the chapter’s working arc. The transactions echo stands where it has stood since seat 3.2: the trigger’s atomicity is a taste of the transaction contract — many writes, one unit, all-or-nothing — and ch.8 owns the full price. And the ch.4 doorstep is the chapter’s true exit: seven seats of SQL have written, moved, guarded and stored the club’s data, and every letter of that SQL answers to a schema somebody DESIGNED — which tables exist, which keys identify, which references bind. That design act — the entity-relationship craft that turns a club’s world into a schema worth declaring — is the next chapter’s subject, and the standing GATE sets (the SQL writing, the nested subqueries, the constraint violations, the injection recognition) all ride on it. The standard voice has been learned; the next chapter teaches what it should say.',
  },
  { kind: 'heading', text: 'Check yourself' },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The club runs `call add_fine("m3", "Vastra", 70)` on the five-row fee ledger summing 510. After the call, the ledger —',
        options: ['still holds 5 rows; procedures only read', 'holds 6 rows, summing 580', 'holds 6 rows, summing 540', 'is refused — procedures cannot write', 'holds 7 rows, summing 580'],
        answer: 4,
        explain: 'the procedure PERFORMS work: its body inserts (m3, Vastra, 70.00, today), the ledger walks to six rows, and the sum walks 510 + 70 = 580. Procedures are write-capable by definition — the function, not the procedure, is the returning twin; 540 would be a 30-rupee call.',
      },
      {
        q: 'The loan-arrival trigger is declared `after insert on loan … begin atomic insert into fee values (new.mid, new.film, 0, curdate()) end`. A bulk insert of THREE loan rows fires the trigger —',
        options: ['never — triggers skip bulk inserts', 'once for the whole statement', 'three times, once per row', 'six times — two tables touched', 'five times — once plus the bulk bonus'],
        answer: 2,
        explain: 'for-each-row semantics: the event fires once PER ROW, so three inserted loans light the lamp three times and three zero-fee rows appear — each atomic with its own insert. Skipping bulk inserts and once-per-statement firing are the two misreadings; six counts the tables, not the firings.',
      },
      {
        q: 'A login builds its query by string concatenation and the typed input is `" OR "1"="1`. The predicate the engine runs —',
        options: ['selects the one intended member', 'selects no row — the quote is a syntax error', 'is true for EVERY row — all 5 return', 'selects only the Pune members', 'selects every row twice'],
        answer: 3,
        explain: 'the typed quote closes the string early and the OR "1"="1" clause rides in as new code — a tautology, true for every row, pin never checked: the pinned flood returns all five member rows, not one. The one-row answer is the honest gate; the syntax-error answer forgets that the break forms a LEGAL statement; the Pune filter is seat 3.5’s view story.',
      },
      {
        q: 'The primary defense — the one that makes the tautology structurally impossible — is —',
        options: ['input validation on the login field', 'the parameterized query (prepared statement)', 'least privilege on the login account', 'a stored procedure for every read', 'a deny-list of quote characters'],
        answer: 1,
        explain: 'the prepared statement compiles the structure BEFORE any value exists: the input rides a typed lane, is never parsed as SQL, and the tautology cannot form — the OWASP register’s first line. Validation narrows the fence, least privilege limits the blast radius, procedures shrink the surface — supports all, but none makes the break structurally impossible.',
      },
      {
        q: 'Under least privilege, the login path runs under an account that can read member and nothing else. The attacker floods the login with the tautology. The blast radius is —',
        options: ['every table the connection can touch', 'read-only access to member — nothing more', 'the whole club schema — grants do not bind attacks', 'nothing — least privilege prevents the flood', 'member plus fee — the write path it needs'],
        answer: 0,
        explain: 'least privilege does not prevent the flood — the parameterized wall does that; it limits the DAMAGE: the flooded read touches member only, and any stacked drop is refused at the grant tree. The all-tables answer prices an over-privileged account; grants-bind-nothing forgets seat 3.5 entirely.',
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
            q: 'Distinguish the function from the procedure with one club witness of each, and state where each may be used.',
            solution: [
              'Take the one-word distinction first: a function RETURNS a value; a procedure PERFORMS work.',
              'So the club’s function witness is a fees_total — returning the ledger sum 510 (or 580 after the fine) — usable INSIDE a select, exactly where seat 3.3’s built-ins lived: select name, fees_total() from member.',
              'Now the procedure witness is add_fine — inserting the sixth fee row — called standalone: call add_fine("m3", "Vastra", 70).',
              'And the usage law follows: a function may ride inside a query (it produces a value), a procedure may not (it produces a side effect) — the exam asks for both halves.',
              'Hence function = returns, usable in queries; procedure = performs, called standalone — the census’s two storage homes for logic.',
            ],
            answer: 'function returns a value (fees_total → 510, usable in select); procedure performs work (add_fine, called standalone)',
          },
          {
            q: 'State the event-condition-action census for the club’s loan-arrival trigger, naming the event, the condition and the action.',
            solution: [
              'Take the declaration: create trigger loan_arrival after insert on loan for each row begin atomic insert into fee values (new.mid, new.film, 0, curdate()) end.',
              'So the EVENT is the insert on loan — the statement kind and the table the trigger is bound to.',
              'Now the CONDITION is the implicit success of the event — no where-style gate here: every inserted loan row qualifies (a conditional trigger would gate the body to chosen rows).',
              'And the ACTION is the atomic body — insert the zero-fee row (new.mid, new.film, 0, curdate()) — riding inside the triggering statement’s transaction.',
              'Hence event = insert on loan, condition = every inserted row, action = the atomic zero-fee write — the census in one declaration.',
            ],
            answer: 'event: insert on loan; condition: every inserted row; action: the atomic zero-fee insert',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The club bulk-inserts three loan rows (m6 Gulaab, m6 Beta, m2 Navrang). Count the trigger firings and the fee rows that appear, and state what `begin atomic` guarantees if the THIRD insert fails its foreign-key check.',
            solution: [
              'Take the firing law first: for-each-row semantics — one firing per inserted row.',
              'So three rows inserted means three firings, and three zero-fee rows appear: (m6, Gulaab, 0), (m6, Beta, 0), (m2, Navrang, 0).',
              'Now the atomicity question: each firing’s write is atomic with ITS OWN insert — the trigger’s write rides inside that row’s transaction.',
              'And if the third insert fails its foreign-key check (say m2 Navrang references a film the loan table refuses), the third firing never happens — and the first two firings’ writes STAND, because each insert was its own unit.',
              'Hence three firings, three fee rows, and a failed third insert costs only the third — atomicity binds firing to insert, one unit each.',
            ],
            answer: '3 firings, 3 zero-fee rows; a failed third insert costs only its own firing — the first two stand',
          },
          {
            q: 'State what `grant execute on add_fine to clerk` allows and refuses, and why the arrangement is least privilege worn as architecture.',
            solution: [
              'Take the grant first: execute on ONE procedure — the clerk may call add_fine with three values.',
              'So the allowed surface: fine a member, through the body the DBA wrote — the insert inside it runs with the procedure’s own rights.',
              'Now the refusals: no select on fee (the clerk cannot browse the ledger), no direct insert (the fee table is unreachable by hand), no DDL anywhere.',
              'And the architecture point: the attacker-facing surface is the procedure’s signature — three typed parameters — and the touched surface is the body; the injection has no concatenation hole to enter because the caller never writes SQL.',
              'Hence one door, one body, values only — least privilege narrows the caller to the exact work the club intended, and nothing beside it.',
            ],
            answer: 'allows the call with values; refuses ledger reads and direct writes — the signature is the whole surface',
          },
          {
            q: 'The login form builds `select * from member where name = "<typed>"`. The typed value is `x"; drop table fee; --`. Explain what the engine would run, and why the parameterized wall makes the same input harmless.',
            solution: [
              'Take the string-built form first: the typed quote closes the name string early, and the engine receives THREE statement pieces — the select with name = "x", then `drop table fee`, then a comment swallowing the rest.',
              'So on engines that allow stacked statements, the drop RUNS: the fee relation leaves the catalog — the injection has become a DDL attack.',
              'Now the parameterized wall: the structure `... where name = ?` is compiled FIRST, and the typed value rides the lane as one string.',
              'And the same input through the lane is a 24-character NAME that matches nobody — the quote, the semicolon and the dash are inert characters inside a value, never parsed as code.',
              'Hence string building turns data into a second statement; the wall turns the same text into a strange name — the structural difference the census pins.',
            ],
            answer: 'string-built: the drop executes; parameterized: the input is an inert name value matching nobody',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The DBA argues the check constraint `check (amount >= 0)` makes a before-insert trigger on fee redundant; the app team argues the trigger adds value. Price BOTH sides and state where the boundary sits.',
            solution: [
              'Take the constraint side first: the check runs on EVERY write — insert and update alike — is declarative, cannot be forgotten, and the engine enforces it before the row lands.',
              'So for the promise "a fine is never negative", the check is strictly stronger: a before-insert trigger guards inserts only unless also written for update — two declarations to maintain where one suffices.',
              'Now the trigger side’s honest value: a trigger can DO what the check cannot — rewrite the row (clamp a negative amount to 0), log the attempt, or veto with a custom error message the check cannot phrase.',
              'And the boundary sits on seat 3.5’s own line: what the constraint language can SAY, declare as a constraint (the engine’s police, zero code); only what it cannot say — clamping, logging, side effects — belongs in the trigger.',
              'Hence for the negative-amount promise the DBA wins (declare the check); the team’s trigger earns its keep only when the club wants the clamp or the audit — logic, not the promise itself.',
            ],
            answer: 'the check is the right home for the promise; the trigger earns its place only for clamp/log/veto behavior the constraint cannot express',
          },
          {
            q: 'Walk the full defense for the club’s login: the naive form floods all five member rows. Write the two-part fix (the prepared structure and the lane shipment) and state what the attacker’s exact input becomes at the engine.',
            solution: [
              'Take the broken form first: sql = "...where name = \'" + typed + "\' and pin = \'" + typed2 + "\'" — the concatenation invites the quote-break.',
              'So the fix’s first part compiles the structure before any value exists: prepare select * from member where name = ? and pin = ? — two lanes, the predicate fixed at compile time.',
              'Now the second part ships the values through the lanes: execute with ("x\" OR \"1\"=\"1", whatever-was-typed) — the strings arrive as typed values.',
              'And at the engine the attacker’s exact input becomes a NAME VALUE — the 12-character string whose quote is an ordinary character — compared against every row’s name and matching nobody: one row returned, the empty set, no flood.',
              'Hence the tautology is structurally impossible: the predicate was compiled before the data existed — the wall holds, and least privilege plus validation stand behind it.',
            ],
            answer: 'prepare the two-lane structure, ship the values through the lanes; the quote-break becomes an inert name matching nobody',
          },
          {
            q: 'The club ships a bulk insert of two loan rows under the loan-arrival trigger. State the fee rows that appear, and then price the deny-list counter-proposal (“reject any input containing a quote character”) against the parameterized wall.',
            solution: [
              'Take the bulk event first: two loan rows inserted means two AFTER INSERT lamp-lightings — for-each-row semantics.',
              'So two zero-fee rows appear, each atomic with its own insert: (row1.mid, row1.film, 0, today) and (row2.mid, row2.film, 0, today).',
              'Now the deny-list proposal: rejecting inputs containing quote characters blocks the classic break — and also blocks the honest patron named O’Brien, whose apostrophe is simply a name.',
              'And the parameterized wall ships O’Brien safely (a typed value, inert) AND the quote-break safely (a typed value matching nobody) — the wall stops every input of any content; the list stops two.',
              'Hence the deny-list is a fence inside the wall, never the wall: it denies known sins, denies honest data, and trusts the next unlisted trick — the census keeps parameterization primary.',
            ],
            answer: 'two firings, two zero-fee rows; the deny-list breaks honest names and misses unlisted tricks — the wall is structural',
          },
          {
            q: 'The attacker ships the tautology through the login lanes AFTER the club parameterizes. Walk the honest gate’s five verdicts and state the exact result the app receives.',
            solution: [
              'Take the compiled structure first: name = ? AND pin = ? — the predicate fixed before the values existed.',
              'So the lanes carry the attacker’s two strings as typed values: the name lane holds the 12-character break text, the pin lane whatever followed.',
              'Now the engine compares per row: no member’s name equals that 12-character string — the first conjunct is FALSE for all five rows.',
              'And FALSE AND anything is FALSE — the pin never even decides a verdict: five rows, five false, the where gate passes nothing.',
              'Hence the app receives the empty result — a login that named nobody, which is the correct answer for an input that was code in one grammar and is merely a strange name in the other.',
            ],
            answer: 'five false verdicts, an empty result — the tautology cannot form in the lane grammar',
          },

        ],
      },
    ],
  },  {
    kind: 'para',
    text: 'The discipline picture’s last plate is the review habit: every stored object in the catalog — procedure or trigger — is audited the way the seats audited the queries. Read the signature (what comes in, what goes out), read the body (what it computes, what it writes, which tables it touches), and price the failure (what happens when the body’s assumptions break). The club’s three objects audit clean: add_fine writes one row, add_fine_checked writes one row under a guard, loan_arrival writes one row per insert atomically — three small, legible, single-purpose bodies, which is the stored-logic style the chapter teaches: procedures and triggers are infrastructure, and infrastructure earns trust by being small enough to audit at a glance.',
  },
]
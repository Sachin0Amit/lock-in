import type { Block } from '../../../src/data/library/types'

// part-db23-a.ts — CS RUN 44, seat 2.3 'Relational Calculus: the Tuple and Domain
// Flavors'. First third: the opening (the procedural against the declarative, the
// query-language census), the pinned film-club world, and THE TUPLE FLAVOR — the
// membership predicate, the attribute access, Illustration 1 (the walk: 2 loans
// due 03-02). Builder registry: db23TupleSvg (the tuple query walked) lives here.

function db23TupleSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const loans: [string, string, string, string][] = [
    ['m1', 'Sahib', 'classic', '03-02'],
    ['m2', 'Ravan', 'drama', '05-02'],
    ['m3', 'Vastra', 'thriller', '03-02'],
    ['m3', 'Ravan', 'drama', '12-02'],
    ['m4', 'Sahib', 'classic', '12-02'],
  ]
  const colX = [68, 150, 251, 345]
  const vlines = [96, 204, 298]
    .map(x => `<line x1="${x}" y1="106" x2="${x}" y2="282" stroke="#94a3b8" stroke-width="1"/>`)
    .join('')
  const head = ['mid', 'film', 'genre', 'due']
    .map(
      (h, i) =>
        `<text x="${colX[i]}" y="124" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">${h}</text>`
    )
    .join('')
  const rows = loans
    .map((r, i) => {
      const top = 132 + i * 30
      const cy = top + 19
      const keep = r[3] === '03-02'
      const mark = keep
        ? `<text x="26" y="${cy}" text-anchor="middle" font-family="${font}" font-size="13" fill="#059669">✓</text>`
        : `<text x="26" y="${cy}" text-anchor="middle" font-family="${font}" font-size="12" fill="#94a3b8">✗</text>`
      const shade = keep
        ? `<rect x="41" y="${top + 1}" width="350" height="28" fill="#7c3aed" fill-opacity="0.12"/>`
        : ''
      const cells = r
        .map(
          (c, j) =>
            `<text x="${colX[j]}" y="${cy}" text-anchor="middle" font-family="${font}" font-size="12" fill="${keep ? '#1e293b' : '#334155'}"${keep ? ' paint-order="stroke" stroke="#ffffff" stroke-width="3"' : ''}>${c}</text>`
        )
        .join('')
      const sep =
        i === 0
          ? ''
          : `<line x1="41" y1="${top}" x2="391" y2="${top}" stroke="#94a3b8" stroke-width="0.8" stroke-opacity="0.6"/>`
      return mark + shade + cells + sep
    })
    .join('')
  const card = (y: number, title: string, l1: string, l2: string): string =>
    `<rect x="440" y="${y}" width="292" height="74" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="#2563eb" stroke-width="1.2"/>` +
    `<text x="456" y="${y + 24}" font-family="${font}" font-size="12.5" fill="#2563eb">${title}</text>` +
    `<text x="456" y="${y + 44}" font-family="${font}" font-size="12" fill="#334155">${l1}</text>` +
    `<text x="456" y="${y + 62}" font-family="${font}" font-size="12" fill="#334155">${l2}</text>`
  const connector = (y: number): string =>
    `<line x1="436" y1="${y}" x2="396" y2="${y}" stroke="#d97706" stroke-width="1.2" stroke-dasharray="4 3"/>` +
    `<circle cx="436" cy="${y}" r="2.4" fill="#d97706"/>` +
    `<circle cx="396" cy="${y}" r="2.4" fill="#d97706"/>`
  return (
    `<svg viewBox="0 0 760 404" role="img" aria-label="The tuple relational calculus query walked on the loan relation: the query asks for tuples t with t a row of loan and t due equals 03-02. The loan table of 5 rows is framed in blue with the due column outlined in violet as the attribute access; the two rows reading 03-02 — m1 Sahib classic and m3 Vastra thriller — are shaded and ticked, the three other rows are greyed with crosses. Two cards name the clauses: the membership predicate ranging t over whole tuples, and the attribute access reading one field. The emerald band reports the walk: 5 candidates tested, 2 survive.">` +
    `<rect x="40" y="16" width="680" height="58" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="#2563eb" stroke-width="1.2"/>` +
    `<text x="380" y="37" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#64748b">the tuple flavor — one variable, whole rows · the query names WHAT, never HOW</text>` +
    `<text x="380" y="60" text-anchor="middle" font-family="${font}" font-size="14" font-weight="600" fill="#1e293b">{ t | t ∈ loan ∧ t[due] = ‘03-02’ }</text>` +
    `<text x="40" y="98" font-family="${font}" font-size="13" fill="#1e293b">loan — 5 tuples · degree 4</text>` +
    `<rect x="40" y="106" width="352" height="26" fill="#e2e8f0"/>` +
    `<rect x="40" y="106" width="352" height="176" fill="none" stroke="#2563eb" stroke-width="1.5"/>` +
    `<line x1="40" y1="132" x2="392" y2="132" stroke="#2563eb" stroke-width="1.2"/>` +
    vlines +
    `<rect x="299" y="107" width="91" height="174" fill="#7c3aed" fill-opacity="0.06"/>` +
    `<rect x="298" y="106" width="94" height="176" fill="none" stroke="#7c3aed" stroke-width="1.2" stroke-dasharray="4 3"/>` +
    head +
    rows +
    connector(143) +
    connector(229) +
    card(106, 't ∈ loan — the membership predicate', 'the tuple variable t ranges over whole', 'tuples of loan — all 4 attributes at once.') +
    card(192, 't[due] — the attribute access', 'reads the due field of each candidate;', '∧ demands BOTH clauses hold at once.') +
    `<rect x="40" y="300" width="692" height="88" rx="8" fill="#059669" fill-opacity="0.10" stroke="#059669" stroke-width="1.4"/>` +
    `<text x="380" y="322" text-anchor="middle" font-family="${font}" font-size="13" font-weight="600" fill="#059669">the walk: 5 candidates tested → 2 survive</text>` +
    `<text x="380" y="344" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">(m1, Sahib, classic, 03-02) — Ana’s loan · (m3, Vastra, thriller, 03-02) — Cara’s loan</text>` +
    `<text x="380" y="366" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">the engine chose the plan; the predicate pinned the answer — the declarative contract</text>` +
    `</svg>`
  )
}

export const blocks23a: Block[] = [
  { kind: 'heading', text: 'Two Ways to Ask: the Procedural and the Declarative' },
  { kind: 'para', text: 'Lesson 2.2 built answers the way a joiner builds a chair: one operation at a time, each feeding the next. The relational algebra names its steps — select the Pune rows, project the genre column, join on the shared attribute — and an algebra expression is a chain of those steps, guaranteed composable by the closure law. That style of asking is procedural in spirit, and the reference census calls it *functional*: computation as the evaluation of functions over the database, side-effect free, one output feeding the next input. This lesson opens the other door. The **relational calculus** is a *declarative* language: a calculus query names no operation, gives no order, builds no chain. It is a single mathematical statement about what the answer must satisfy, and the engine’s job begins exactly where your sentence ends. Same model, same film club, same answers — a different way of asking.' },
  { kind: 'para', text: 'The census behind that door is worth stating precisely, because the examination lines quote it. Query languages fall into three broad families. An *imperative* query language instructs the system to perform a specific sequence of operations on the database, usually keeping state variables that the computation updates along the way. A *functional* query language expresses the computation as the evaluation of functions — functions that may operate on the stored data or on the results of other functions — free of side effects. A *declarative* query language describes the desired information without giving a specific sequence of steps or function calls, typically in some form of mathematical logic, and it is the system’s job to figure out how to obtain the information. The relational algebra sits in the functional family; the relational calculus — in both of its flavors — is declarative to the bone. SQL, which you meet in chapter 3, mixes elements of all three, which is exactly why its ground must be laid by the two pure languages first.' },
  { kind: 'para', text: 'You have met the declarative promise before, in lesson 1.2’s history: Codd’s 1970 paper defined the relational model *together with* nonprocedural ways of querying it — ask for what you want, not for the path to it. The calculus is that promise made mathematical. When you write a calculus query you hand the engine a specification and a blank planner: any execution path that returns exactly the specified set is a correct path. The freedom is not decorative. A query written as steps locks in one plan; a query written as a predicate leaves the engine free to scan, to use an index, to reorder tests, to pick the cheapest route the internal level offers — the query-optimization arc of the field exists because the declarative door was opened. Chapter 1’s engine census already showed you where that work lives; this lesson shows you the language that licenses it.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — the relational calculus', text: 'A **relational calculus** query is a mathematical predicate applied to the relations of a schema: the answer is the set of all values that satisfy the predicate. No operations are named and no order is given — the query states *what* the answer must satisfy, never *how* to compute it. The calculus comes in two flavors of equal power: the **tuple relational calculus**, whose variables range over whole tuples, and the **domain relational calculus**, whose variables range over attribute domains. Both are declarative; together with the relational algebra they are the model’s two pure query languages — terse and formal, no commercial syntax anywhere, but exactly the techniques every industrial query language runs on.' },
  { kind: 'para', text: 'The running example is the chapter’s own, and it stays pinned for the whole seat. A small film club keeps two relations. The relation **member** lists the club’s 5 members — a degree-3 relation with attributes mid, name and city. The relation **loan** lists the club’s 5 outstanding film loans — a degree-4 relation with attributes mid, film, genre and due, the return date. Every lesson of this chapter walks this same club, so the numbers below are the same numbers lesson 2.1 typed and lesson 2.2 computed; the engine verified them all before a word of this lesson was written.' },
  { kind: 'table', caption: 'The member relation — 5 tuples, degree 3. The mid column carries the key lesson 2.1 declared; the city column feeds this lesson’s mirror walks.', head: ['mid', 'name', 'city'], rows: [
    ['m1', 'Ana', 'Pune'],
    ['m2', 'Bala', 'Delhi'],
    ['m3', 'Cara', 'Pune'],
    ['m4', 'Divya', 'Nashik'],
    ['m5', 'Esha', 'Delhi'],
  ] },
  { kind: 'table', caption: 'The loan relation — 5 tuples, degree 4, attributes mid, film, genre and due. Two of the five rows read 03-02 in the due column, and those two — m1’s Sahib and m3’s Vastra — are this lesson’s walking pair.', head: ['mid', 'film', 'genre', 'due'], rows: [
    ['m1', 'Sahib', 'classic', '03-02'],
    ['m2', 'Ravan', 'drama', '05-02'],
    ['m3', 'Vastra', 'thriller', '03-02'],
    ['m3', 'Ravan', 'drama', '12-02'],
    ['m4', 'Sahib', 'classic', '12-02'],
  ] },
  { kind: 'para', text: 'Here is the question both flavors of this lesson will answer, asked on this roster: *which loans fall due on 03-02?* The algebra answers in one step — $\\sigma_{\\text{due} = \\text{`03-02\'}}(loan)$ selects the matching rows — and lesson 2.2 walked exactly that selection. The tuple calculus answers with a predicate: $\\{\\,t \\mid t \\in loan \\wedge t[\\text{due}] = \\text{`03-02\'}\\,\\}$ — the set of all tuples $t$ such that $t$ is a row of loan *and* $t$’s due field reads 03-02. The domain calculus answers with a predicate built from attribute variables instead: $\\{\\,\\langle f\\rangle \\mid \\exists m,g,d\\ (\\,\\langle m,f,g,d\\rangle \\in loan \\wedge d = \\text{`03-02\'}\\,)\\,\\}$ — the films for which a due-03-02 loan row exists. Three writings, one answer: exactly 2 loans — Ana’s Sahib loan (m1) and Cara’s Vastra loan (m3) — with the domain form returning the films alone, Sahib and Vastra.' },
  { kind: 'para', text: 'The route, so the map is in hand before the walk. Section 2 teaches the tuple flavor from first principles — the tuple variable, the membership predicate, the attribute access — and walks the query above row by row on the pinned roster: 5 candidates, 2 survivors. Section 3 teaches the domain flavor — attribute variables, the existential binder $\\exists$, the free-variable discipline — and rewrites the same query in it as Illustration 2. Section 4 is the payoff: the equivalence census, the mirror map that pairs every algebra expression with a calculus mirror and back, the completed quantifier census, and the safety boundary that separates honest queries from meaningless ones. Section 5 closes the ledger — the Mathematics shelf that owns the formal ground, the GATE lens, and the SQL doorstep. Along the way the lesson serves the examination lines this book carries: GATE CSE Section 9 and UGC NET Unit 4 keep relational query languages in their ledgers, and calculus identification is a standing trap in both.' },
  { kind: 'heading', text: 'The Tuple Flavor: One Variable, Whole Rows' },
  { kind: 'para', text: 'A tuple-calculus query has the shape of a set-builder expression: a target variable, a vertical bar, and a formula. Read $\\{\\,t \\mid \\varphi(t)\\,\\}$ as *the set of all tuples t for which the formula φ(t) holds* — the entire query is that one sentence. The variable $t$ is a **tuple variable**: it does not stand for a number or a name, but for a whole tuple — every attribute of one row, at once. What may appear inside $\\varphi$ is a small, strict census. **Atoms** are the basic claims: a membership atom $t \\in loan$ says the tuple named by $t$ is a row of loan; an attribute access $t[\\text{due}]$ names one field of that tuple; a comparison such as $t[\\text{due}] = \\text{`03-02\'}$ claims the field equals a value. **Connectives** — $\\wedge$ for and, $\\vee$ for or, $\\neg$ for not — combine atoms into larger claims, exactly as propositional logic combines its own. **Quantifiers** $\\exists$ and $\\forall$, which bind further tuple variables, complete the language; they arrive in full in Section 4, because our query needs none of them yet.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — the tuple relational calculus', text: 'The **tuple relational calculus** is the query language whose queries are sets $\\{\\,t \\mid \\varphi(t)\\,\\}$, where $t$ is a tuple variable and $\\varphi$ is a formula built from membership atoms ($t \\in R$), attribute accesses ($t[A]$) and comparisons, combined with the connectives $\\wedge$, $\\vee$, $\\neg$ and the quantifiers $\\exists$, $\\forall$ over further tuple variables. The answer is every tuple that satisfies $\\varphi$; the free variable of the target — here $t$ itself — is the answer, and nothing else may escape the formula.' },
  { kind: 'equation', latex: '\\{\\,t \\mid t \\in loan \\ \\wedge\\ t[\\text{due}] = \\text{`03-02\'}\\,\\}', note: 'Read the query clause by clause: $t \\in loan$ — the candidate must be a row of the loan relation; $\\wedge$ — and simultaneously; $t[\\text{due}] = \\text{`03-02\'}$ — its due field must read 03-02. The answer is the set of every candidate satisfying both claims.' },
  { kind: 'formula', name: 'The tuple-calculus query shape', latex: '\\{\\,t \\mid \\varphi(t)\\,\\}', note: 'One tuple variable, one formula, one set: everything the tuple flavor asks with. The algebra composes operators into chains; the calculus never composes anything — it declares a predicate and lets the set-builder do the collecting.' },
  { kind: 'list', marker: 'disc', items: [
    '**The target $t$** — the answer’s shape: whole loan tuples, degree 4, nothing projected away.',
    '**The membership $t \\in loan$** — the ranging clause: $t$ takes each of the 5 loan rows as its candidate values.',
    '**The access $t[\\text{due}]$** — the reading clause: one field of the candidate is inspected.',
    '**The test $= \\text{`03-02\'}$** — the filter: only candidates whose due field reads 03-02 survive.',
    '**The connective $\\wedge$** — the demand: both clauses must hold of the same candidate at once.',
    '**No quantifier** — nothing is being searched for behind the scenes; the query is a direct test of each candidate.',
  ] },
  { kind: 'para', text: 'Hold the ranging discipline exact, because everything later depends on it. The membership predicate $t \\in loan$ is what gives $t$ its values: $t$ ranges over the tuples of loan — all 5 of them on the pinned roster, each a full 4-attribute row, from (m1, Sahib, classic, 03-02) through (m4, Sahib, classic, 12-02). The variable never visits any other relation, any other arity, any value outside the table: membership is the leash. This is why the flavor is called *tuple*-relational — the calculus does not know that loan has attributes until an attribute access names one; it thinks in whole rows first and fields second. It is also why the answer of a bare tuple query is always whole rows of the ranged relation: the free variable $t$ is a row, so what escapes the formula is a row.' },
  { kind: 'para', text: 'Notice what the expression never says. It never says *test membership first*; it never says *scan in row order*; it never says *stop at the first hit*. The predicate is a claim about each candidate, and the calculus is indifferent to how the engine checks it — this is the WHAT/HOW contract of the opening, now with syntax attached. The engine may walk the 5 rows top to bottom; it may keep an internal-level index on due — the Operating Systems book’s chapter 7 owns the files that hold it — and jump straight to the 03-02 rows; it may even test the cheap field comparison before the membership, since $\\wedge$ is commutative in the mathematics. Every plan returns the same 2 survivors, because the predicate, not the plan, pins the answer.' },
  { kind: 'example', title: 'Illustration 1. Walk the tuple query on the pinned roster.', steps: [
    'Take the loan roster as pinned — 5 tuples: (m1, Sahib, classic, 03-02), (m2, Ravan, drama, 05-02), (m3, Vastra, thriller, 03-02), (m3, Ravan, drama, 12-02) and (m4, Sahib, classic, 12-02).',
    'So, the membership clause $t \\in loan$ admits all 5 candidates — each is genuinely a row of loan, so the ranging clause filters nothing on this roster.',
    'Now, the test clause reads the due field of each candidate: 03-02 passes for the first row, 05-02 fails for the second, 03-02 passes for the third, and 12-02 fails for the fourth and the fifth.',
    'Check the count: 5 candidates tested against $t[\\text{due}] = \\text{`03-02\'}$, exactly 2 survivors — the two rows whose due field reads 03-02.',
    'Hence the answer is the 2-tuple set { (m1, Sahib, classic, 03-02), (m3, Vastra, thriller, 03-02) } — Ana’s Sahib loan and Cara’s Vastra loan, the pinned walk.',
  ], answer: '2 tuples survive — (m1, Sahib, classic, 03-02) and (m3, Vastra, thriller, 03-02).' },
  { kind: 'figure', caption: 'The tuple query walked on the loan roster: the relation framed in blue with its 5 rows, the due column outlined in violet as the attribute access t[due], the two rows reading 03-02 shaded and ticked emerald while the three failures grey out. The cards on the right name the two clauses — the membership predicate that ranges t over whole tuples, and the attribute access that reads one field — and the emerald band reports the walk: 5 candidates tested, 2 survive.', svg: db23TupleSvg() },
  { kind: 'para', text: 'Read the figure once more for the discipline it encodes. The tuple variable never floats free: every arrow of meaning runs through the membership clause, which is why the figure draws the whole table inside the expression’s world. The attribute access is the only place a *field* is named — the calculus’s version of the algebra’s selection condition, wearing different syntax. And the survivors are whole rows: the answer has loan’s degree, 4, because $t$ is a loan tuple and nothing in the formula shapes the answer smaller. If you want the films without the rest of the row, the tuple flavor has no native way to say so — that omission is not a weakness but a design, and the domain flavor of Section 3 exists precisely to fill it.' },
  { kind: 'algorithm', title: 'How an engine may evaluate a declarative query (the plan is the engine’s, never the query’s)', lines: [
    { code: 'parse the predicate: t ∈ loan ∧ t[due] = 03-02', note: 'the WHAT, read once — no plan yet' },
    { code: 'plan A — full scan: test all 5 loan rows against both clauses', note: 'one honest HOW: 5 membership checks, 5 due tests, 2 survivors' },
    { code: 'plan B — index on due: jump to the 03-02 rows directly', note: 'another HOW: 2 rows found, the other 3 never touched' },
    { code: 'plan C — reorder: run the cheap field test first', note: '∧ is commutative in the mathematics, so the order is free' },
    { code: 'return the survivors: (m1, Sahib, classic, 03-02), (m3, Vastra, thriller, 03-02)', note: 'every plan returns the same 2 tuples — the predicate pins the answer' },
  ], note: 'The calculus names no plan; the engine picks one and pays for its choice. This division of labor — you state the predicate, the engine finds the HOW — is the declarative contract, and finding good HOWs efficiently is the query-optimization problem the field has studied since the first relational engines.' },
  { kind: 'para', text: 'The algebra mirror of this query is now a one-liner: $\\sigma_{\\text{due} = \\text{`03-02\'}}(loan)$, the selection lesson 2.2 proved on this very roster, returning the same 2 tuples. Set the two writings side by side and the difference in speech acts stands out. The algebra *names the operation* — σ, the select — and its expression is the program. The calculus *names the criterion* — membership plus a field test — and its expression is the specification. Same answer, different grammar: one is a recipe, the other a promise. Section 4 generalizes this from a one-liner to a census — every operator of the algebra, without exception, has a predicate mirror, and every honest predicate has an operator mirror — the equivalence that makes the two languages equal in power.' },
  { kind: 'callout', tone: 'warn', title: 'Drop the membership clause and watch the query break', text: 'Try the formula without its leash: $\\{\\,t \\mid t[\\text{due}] = \\text{`03-02\'}\\,\\}$, with no $t \\in loan$. What does $t$ range over now? Nothing in the expression says — so, read literally, the answer would be *every 4-attribute tuple in the universe whose fourth field reads 03-02*: calendar rows, strangers’ records, anything at all — unbounded and uncomputable. A formula without a ranging clause is not a wrong query; it is not a query at all. Section 4 makes this precise with the range-restriction test and the safety boundary, and the examination lines love exactly this honesty — memorize the symptom now: **a variable with no positive membership behind it is a query with no floor under it**.' },
  { kind: 'terms', items: [
    { term: 'relational calculus', def: 'The declarative query language of the relational model: a query is a predicate, and the answer is everything that satisfies it. Two flavors — tuple and domain — of equal expressive power.' },
    { term: 'tuple relational calculus', def: 'The flavor whose variables range over whole tuples of a relation: $\\{\\,t \\mid t \\in loan \\wedge t[\\text{due}] = \\text{`03-02\'}\\,\\}$ ranges $t$ over loan’s 5 rows.' },
    { term: 'tuple variable', def: 'A variable, such as $t$, standing for one whole tuple — every attribute of one row at once; its values come from the membership clause that binds it.' },
    { term: 'membership atom', def: 'The claim $t \\in R$: the tuple named by $t$ is a row of the relation $R$. It is the tuple flavor’s only ranging discipline — the leash that keeps queries finite.' },
    { term: 'attribute access', def: 'The expression $t[A]$: the field of tuple $t$ under attribute $A$, as in $t[\\text{due}]$ — the calculus’s way of naming the value a selection condition will test.' },
  ] },
  { kind: 'para', text: 'One shape question is left, and it opens the next section. The tuple flavor answered *which loans* with whole loan rows — degree 4, mid, film, genre and due all riding out together. Suppose the club’s desk actually wants only the film names — a one-column answer, the degree-1 shape. The algebra would select and then project, two steps; the tuple calculus has no projection at all. The domain flavor’s move is radical: put the variables *inside* the tuple, one per attribute, and let the query name exactly which of them the answer keeps. The mathematics changes dialect; the answers keep agreeing.' },
]

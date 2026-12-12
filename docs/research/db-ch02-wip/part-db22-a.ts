import type { Block } from '../../../src/data/library/types'

// part-db22-a.ts — seat 22, lesson 2.2 'The Relational Algebra, Proved', first third:
// the opening (a query language as mathematics — the closure law, the pinned film-club
// roster, the exam ledger) and the unary-pair engine (σ the row keeper, π the column
// keeper, the 5-to-3 city collapse). Registry: db22SigmaPiSvg, used by the figure below.

function db22SigmaPiSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const members: [string, string, string][] = [
    ['m1', 'Ana', 'Pune'],
    ['m2', 'Bala', 'Delhi'],
    ['m3', 'Cara', 'Pune'],
    ['m4', 'Divya', 'Nashik'],
    ['m5', 'Esha', 'Delhi'],
  ]
  const cityInk = (c: string): string => (c === 'Pune' ? '#7c3aed' : c === 'Delhi' ? '#2563eb' : '#059669')

  // — the member table, left —
  const tx = 16
  const tw = 190
  const tTop = 48
  const tBar = 22
  const tHead = 18
  const tRow = 26
  const tBody = tTop + tBar + tHead
  const midW = 40
  const nameW = 78
  const cityX = tx + midW + nameW
  const tH = tBar + tHead + members.length * tRow + 8

  const memberRows = members
    .map((m, i) => {
      const y = tBody + i * tRow
      const cy = y + tRow / 2 + 4
      const sep = i === 0 ? '' : `<line x1="${tx + 6}" y1="${y}" x2="${tx + tw - 6}" y2="${y}" stroke="#94a3b8" stroke-width="0.8" stroke-opacity="0.6"/>`
      const tick = `<rect x="${tx}" y="${y + 2}" width="3.5" height="${tRow - 4}" fill="${cityInk(m[2])}"/>`
      return (
        sep +
        tick +
        `<text x="${tx + 12}" y="${cy}" font-family="${font}" font-size="12" fill="#64748b">${m[0]}</text>` +
        `<text x="${tx + midW + 6}" y="${cy}" font-family="${font}" font-size="12" fill="#1e293b">${m[1]}</text>` +
        `<text x="${cityX + 10}" y="${cy}" font-family="${font}" font-size="12" fill="${cityInk(m[2])}">${m[2]}</text>`
      )
    })
    .join('')

  const memberPanel =
    `<rect x="${tx}" y="${tTop}" width="${tw}" height="${tH}" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<path d="M ${tx} ${tTop + tBar} L ${tx} ${tTop + 8} Q ${tx} ${tTop} ${tx + 8} ${tTop} L ${tx + tw - 8} ${tTop} Q ${tx + tw} ${tTop} ${tx + tw} ${tTop + 8} L ${tx + tw} ${tTop + tBar} Z" fill="#2563eb"/>` +
    `<text x="${tx + tw / 2}" y="${tTop + 15}" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#ffffff">member — as stored</text>` +
    `<text x="${tx + 12}" y="${tBody - 6}" font-family="${font}" font-size="12" fill="#64748b">mid</text>` +
    `<text x="${tx + midW + 6}" y="${tBody - 6}" font-family="${font}" font-size="12" fill="#64748b">name</text>` +
    `<text x="${cityX + 10}" y="${tBody - 6}" font-family="${font}" font-size="12" fill="#64748b">city</text>` +
    `<rect x="${cityX + 2}" y="${tBody}" width="${tw - midW - nameW - 4}" height="${members.length * tRow}" rx="3" fill="none" stroke="#d97706" stroke-width="1.2" stroke-dasharray="4 3"/>` +
    memberRows +
    `<text x="${tx + tw / 2}" y="${tTop + tH + 20}" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">the city column — π’s target</text>`

  // — the two σ panels, top right —
  const sigma = (x: number, w: number, pred: string, ink: string, picks: string[][]): string => {
    const y = 48
    const bar = 22
    const rH = 24
    const h = bar + picks.length * rH + 22
    const body = picks
      .map((p, i) => {
        const ry = y + bar + i * rH
        const cy = ry + rH / 2 + 4
        return (
          `<rect x="${x + 8}" y="${ry + 2}" width="${w - 16}" height="${rH - 4}" rx="4" fill="${ink}" fill-opacity="0.12"/>` +
          `<text x="${x + 16}" y="${cy}" font-family="${font}" font-size="12" fill="#1e293b">${p[0]} · ${p[1]} · ${p[2]}</text>`
        )
      })
      .join('')
    return (
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="${ink}" stroke-width="1.4"/>` +
      `<path d="M ${x} ${y + bar} L ${x} ${y + 8} Q ${x} ${y} ${x + 8} ${y} L ${x + w - 8} ${y} Q ${x + w} ${y} ${x + w} ${y + 8} L ${x + w} ${y + bar} Z" fill="${ink}"/>` +
      `<text x="${x + w / 2}" y="${y + 15}" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#ffffff">${pred}</text>` +
      body +
      `<text x="${x + w / 2}" y="${y + h - 8}" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">${picks.length} tuples — rows kept whole</text>`
    )
  }

  const sigmaPanels =
    sigma(246, 244, "σ city = 'Pune' (member)", '#7c3aed', [['m1', 'Ana', 'Pune'], ['m3', 'Cara', 'Pune']]) +
    sigma(506, 246, "σ city = 'Delhi' (member)", '#2563eb', [['m2', 'Bala', 'Delhi'], ['m5', 'Esha', 'Delhi']]) +
    `<text x="520" y="156" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">σ keeps whole tuples — the heading stays; rows fall 5 → 2</text>`

  // — the π panel, bottom right —
  const px = 246
  const py = 184
  const pw = 506
  const chipX = 300
  const chipW = 150
  const chips: { name: string; ink: string; note: string; y: number }[] = [
    { name: 'Pune', ink: '#7c3aed', note: 'Ana · Cara — 2 stored, 1 kept', y: 214 },
    { name: 'Delhi', ink: '#2563eb', note: 'Bala · Esha — 2 stored, 1 kept', y: 252 },
    { name: 'Nashik', ink: '#059669', note: 'Divya — 1 stored, 1 kept', y: 290 },
  ]
  const chipRow = (c: { name: string; ink: string; note: string; y: number }): string =>
    `<rect x="${chipX}" y="${c.y}" width="${chipW}" height="26" rx="6" fill="#e2e8f0" stroke="${c.ink}" stroke-width="1.4"/>` +
    `<text x="${chipX + 14}" y="${c.y + 17}" font-family="${font}" font-size="12.5" fill="${c.ink}">${c.name}</text>` +
    `<text x="${chipX + chipW + 16}" y="${c.y + 17}" font-family="${font}" font-size="12" fill="#334155">${c.note}</text>`

  const piPanel =
    `<rect x="${px}" y="${py}" width="${pw}" height="170" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<text x="${px + 14}" y="${py + 20}" font-family="${font}" font-size="13" fill="#1e293b">π city (member) — the column kept, the set collapsed</text>` +
    chips.map(chipRow).join('') +
    `<text x="${px + 14}" y="${py + 156}" font-family="${font}" font-size="12" fill="#64748b">5 rows carry 5 stored city values — the set keeps 3: Pune, Delhi, Nashik</text>`

  // — convergence arrows: each stored city value to its chip —
  const arrow = (sy: number, ty: number, ink: string): string => {
    const sx = tx + tw
    return (
      `<path d="M ${sx} ${sy} C ${sx + 30} ${sy}, ${chipX - 30} ${ty}, ${chipX} ${ty}" fill="none" stroke="${ink}" stroke-width="1.4" stroke-dasharray="4 3"/>` +
      `<circle cx="${sx}" cy="${sy}" r="2.4" fill="${ink}"/>` +
      `<circle cx="${chipX}" cy="${ty}" r="2.4" fill="${ink}"/>`
    )
  }
  const arrows =
    arrow(101, 227, '#7c3aed') +
    arrow(127, 265, '#2563eb') +
    arrow(153, 227, '#7c3aed') +
    arrow(179, 303, '#059669') +
    arrow(205, 265, '#2563eb')

  return (
    `<svg viewBox="0 0 760 404" role="img" aria-label="The unary pair on the member roster: the member table of five tuples on the left with the city column outlined as the projection target; selection panels on the right for city equals Pune, keeping Ana and Cara as two whole tuples, and city equals Delhi, keeping Bala and Esha as two tuples; below, the projection of the city column collapses the five stored values Pune, Delhi, Pune, Nashik, Delhi into three distinct chips — Pune, Delhi and Nashik.">` +
    memberPanel +
    sigmaPanels +
    piPanel +
    arrows +
    `<text x="380" y="376" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#1e293b">σ keeps rows · π keeps columns — both return a relation, ready for the next operation</text>` +
    `<text x="380" y="394" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">the 5-to-3 collapse is the set discipline made visible — Pune twice and Delhi twice land once each</text>` +
    `</svg>`
  )
}

export const blocks22a: Block[] = [
  { kind: 'heading', text: 'A Query Language as Mathematics' },
  { kind: 'para', text: 'Lesson 2.1 delivered the relational model’s nouns — the relation, the tuple, the attribute, the key — and left us with an honest warehouse: two film-club tables, member and loan, each a set of tuples under a fixed heading. This lesson builds the verbs. A stored table is useless until something can ask questions of it, and the relational model’s first answer to *how do we ask* is not a product feature but a piece of mathematics: the **relational algebra**, a short list of operations that take relations in, return relations out, and compose the way addition and multiplication compose. By the end of the lesson you will have run every one of them on the film club’s own roster, with every count engine-checked — which is what the word *Proved* in the title is doing there.' },
  { kind: 'para', text: 'First, the family the algebra belongs to, because “query language” is a broader term than beginners expect. A **query language** is a language in which a user requests information from the database, and the field sorts such languages by temperament. An **imperative** query language instructs the system to perform a specific sequence of operations, updating state variables as the computation runs — the programmer owns the order. A **functional** query language expresses the computation as the evaluation of operations that may run on stored data or on the results of other operations, free of side effects: nothing is mutated. A **declarative** query language describes the desired information — typically in some form of mathematical logic — and leaves it to the system to work out how to obtain it. The relational algebra is the functional one: a query is an expression, the expression evaluates to a relation, and nothing anywhere gets updated.' },
  { kind: 'para', text: 'The algebra’s definition fits in one sentence, and it is worth memorising exactly because everything else in the lesson is that sentence unfolding. The **relational algebra** is a set of operations that take one or two relations as input and produce a new relation as their result. The operations that take one relation — selection, projection, rename — are called **unary**; the operations that take two — union, set difference, cartesian product, join — are called **binary**. Intersection arrives shortly, as a derived convenience. And the sentence’s last clause is the load-bearing one: *produce a new relation as their result*. Every output is legal input to the next operation, and that single fact — the closure law — is what turns a short list of operations into a language.' },
  { kind: 'list', marker: 'disc', items: [
    '**σ — selection (unary):** keep the tuples whose predicate holds; rows only, the heading untouched.',
    '**π — projection (unary):** keep the listed attributes; the set discipline collapses duplicate values.',
    '**ρ — rename (unary):** give an expression’s result — or a relation — a name; nothing inside changes.',
    '**∪ — union (binary):** the tuples in either input or both, under the arity gate.',
    '**− — set difference (binary):** the tuples in the first input and not in the second, under the same gate.',
    '**∩ — intersection (derived):** the tuples in both inputs; expressible as $r - (r - s)$.',
    '**× — cartesian product (binary):** every tuple of one relation beside every tuple of the other.',
    '**⋈ — join (binary):** the product, selected — the workhorse under SQL’s FROM.',
  ] },
  { kind: 'para', text: 'The laboratory is the one lesson 2.1 pinned, and we keep it for the whole lesson — a film club small enough to audit completely. The club stores its membership in one relation and its DVD loans in another. Here is the roster exactly as the engine holds it; every count in this lesson is computed on these very rows, and every figure in the lesson draws from them.' },
  { kind: 'table', caption: 'The member relation — 5 tuples over the heading (mid, name, city). mid is the key; the city column carries three distinct values — Pune, Delhi and Nashik — across five stored rows.', head: ['mid', 'name', 'city'], rows: [
    ['m1', 'Ana', 'Pune'],
    ['m2', 'Bala', 'Delhi'],
    ['m3', 'Cara', 'Pune'],
    ['m4', 'Divya', 'Nashik'],
    ['m5', 'Esha', 'Delhi'],
  ] },
  { kind: 'table', caption: 'The loan relation — 5 tuples over the heading (mid, film, genre, due). Five loans, four distinct borrowers: Cara (m3) carries two, and Esha (m5) carries none — both facts become this lesson’s witnesses.', head: ['mid', 'film', 'genre', 'due'], rows: [
    ['m1', 'Sahib', 'classic', '03-02'],
    ['m2', 'Ravan', 'drama', '05-02'],
    ['m3', 'Vastra', 'thriller', '03-02'],
    ['m3', 'Ravan', 'drama', '12-02'],
    ['m4', 'Sahib', 'classic', '12-02'],
  ] },
  { kind: 'para', text: 'Read the loan roster the way the algebra will. Four distinct members appear in the mid column — m1, m2, m3 and m4 — and m3 appears twice: Cara carries both *Vastra* (thriller, due 03-02) and *Ravan* (drama, due 12-02). Esha (m5) appears nowhere in it. The genres on loan read classic, drama, thriller, drama, classic — three distinct values out of five rows. Hold those three facts — four borrowers, one doubled borrower, three genres — because the operations ahead will rediscover each of them mechanically, and it is deeply satisfying to watch.' },
  { kind: 'callout', tone: 'insight', title: 'Closure — the law that makes it a language', text: '**The closure law:** every relational-algebra operation takes relation(s) as input and returns a relation as output, so the output of any operation is legal input to the next. The algebra composes — every output feeds the next operation — exactly as arithmetic expressions compose from $+$, $-$, $\\times$ and $\\div$. A query, in this language, is not a program that runs; it is an expression that evaluates.' },
  { kind: 'para', text: 'Two honest notes before the machinery starts. First, no commercial database system lets you type algebra at it — practice implementations exist for students, but the algebra’s day job is being the theory underneath: it forms the theoretical basis of the SQL query language you will meet in chapter 3, and every SQL SELECT you will ever write is this mathematics wearing industry clothes. Second, the algebra is deliberately terse — formal, sugar-free, with no conveniences — because its job is to expose the fundamental techniques for extracting data, not to be pleasant to type. This book treats it the way it treats every engine: run it on real rows, count the output, and trust the count.' },
  { kind: 'callout', tone: 'historical', title: 'Codd’s algebra', text: 'Edgar Codd’s 1970 paper defined the relational model and nonprocedural ways of querying it, and the querying mathematics split into two temperaments that are still with us: the **relational algebra** — procedural in spirit, one explicit operation after another — and the **relational calculus** — declarative, describing what is wanted with no operation order at all (lesson 2.3’s subject). SQL inherited from both. And because the algebra is mathematics rather than notation, it carries equivalences and laws — and those laws are exactly what a modern query optimizer shuffles when it decides how to execute your statement. Chapter 1’s engine census promised engines that plan; this lesson is the grammar those plans are written in.' },
  { kind: 'callout', tone: 'exam', title: 'How this seat serves the exam ledger', text: 'This book’s examination lines are live: GATE CSE Section 9 and UGC NET Unit 4, whose ledger reads ER model, relational algebra, SQL, normalization, transactions, concurrency control. The relational-algebra line is a standing question set — given two small relations, compute $\\sigma$, $\\pi$, $\\cup$, $-$, $\\times$ and $\\bowtie$ and count the tuples. Every walk in this lesson is exactly that question form, on a roster small enough to verify by hand. The Mathematics shelf’s Set Theory book owns the set operations formally — union, difference, intersection as laws — and this lesson cross-references that ground without repeating it.' },
  { kind: 'para', text: 'The route, so you can hold the map while walking it. The next section runs the unary pair — σ the row keeper and π the column keeper — this seat’s first engine. The section after runs the set operations, union and difference, under their arity gate. Then comes the second engine: the cartesian product that pairs everything, and the join that keeps the truth, with two named witnesses — the doubled member and the dropped one. The final section composes expressions through the closure law and names their parts honestly with ρ and ←. Every count along the way is engine-checked against the pin census; nothing in this lesson is hand-waved.' },
  { kind: 'heading', text: 'The Unary Pair: σ Keeps Rows, π Keeps Columns' },
  { kind: 'para', text: 'Begin with the unary pair — the two operations that do all their work inside a single relation. Selection answers questions of truth: *which rows satisfy a condition?* Projection answers questions of relevance: *which columns do we need?* Neither can do the other’s job, and between them the pair covers most single-table asking. Formally, **selection**, written with the lowercase Greek sigma σ, returns the tuples of one relation that satisfy a predicate — the predicate sits as a subscript on the σ, and the argument relation follows in parentheses. It is the operation a librarian performs by hand: run a finger down the rows and keep the ones that qualify.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — selection', text: 'For a relation $r$ and a predicate $\\theta$ over $r$’s attributes, the **selection** $\\sigma_{\\theta}(r)$ is the set of tuples $t$ of $r$ for which $\\theta(t)$ holds. The predicate may compare attributes with constants using $=$, $\\neq$, $<$, $\\leq$, $>$ and $\\geq$, may compare two attributes of the tuple with each other, and may be built up with the connectives $\\wedge$ (and), $\\vee$ (or) and $\\neg$ (not). Selection keeps whole tuples — the heading is untouched.' },
  { kind: 'formula', name: 'Selection', latex: '\\sigma_{\\theta}(r) \\;=\\; \\{\\, t \\in r \\mid \\theta(t) \\text{ holds} \\,\\}', note: 'the row keeper — the heading stays, the cardinality falls: on the roster, 5 tuples → 2.' },
  { kind: 'para', text: 'Run it. To ask for the members who live in Pune, write $\\sigma_{city=\\text{Pune}}(member)$ and evaluate: the predicate tests each of the 5 tuples in turn — Ana’s row holds, Bala’s fails (Delhi), Cara’s holds, Divya’s fails (Nashik), Esha’s fails — so the result keeps exactly 2 tuples, Ana’s and Cara’s, each whole, under the unchanged heading (mid, name, city). The same walk for Delhi keeps Bala (m2) and Esha (m5) — again 2 tuples. Two selections, two honest counts, and notice what did *not* happen: no column vanished, no row was invented, no order was promised. Selection is a subset operation — and a subset of a set is a set, so duplicates cannot appear even if we wanted them.' },
  { kind: 'table', caption: 'The result of σ city = Pune (member) — 2 tuples of degree 3: the heading is inherited unchanged, and the row count fell 5 → 2.', head: ['mid', 'name', 'city'], rows: [
    ['m1', 'Ana', 'Pune'],
    ['m3', 'Cara', 'Pune'],
  ] },
  { kind: 'table', caption: 'The result of σ city = Delhi (member) — 2 tuples: Bala and Esha. Selection is symmetric in effort — any predicate, the same finger-down-the-rows walk.', head: ['mid', 'name', 'city'], rows: [
    ['m2', 'Bala', 'Delhi'],
    ['m5', 'Esha', 'Delhi'],
  ] },
  { kind: 'para', text: 'Predicates compound — the algebra inherits the and, the or and the not from logic, with the Mathematics shelf’s logic books owning the formal ground. Ask for the members who live in Pune or Delhi: $\\sigma_{city=\\text{Pune} \\vee city=\\text{Delhi}}(member)$ keeps 4 tuples — everyone but Divya, who alone holds Nashik. Ask for the Pune members who are not Ana: $\\sigma_{city=\\text{Pune} \\wedge name \\neq \\text{Ana}}(member)$ keeps exactly 1 tuple, Cara’s. Negation works the same way: $\\sigma_{\\neg(city=\\text{Pune})}(member)$ keeps the 3 tuples whose city is anything but Pune. The predicate may also compare two attributes of the tuple with each other — our flat roster has no natural example, but a payroll relation could ask for the rows where one column exceeds another; the form is $\\sigma_{A=B}(r)$ and it is legal whenever the two attributes’ types are comparable.' },
  { kind: 'para', text: 'Selection is not confined to member. On the loan relation, $\\sigma_{due=\\text{03-02}}(loan)$ keeps the 2 loans due on the third of February — Sahib (m1’s classic) and Vastra (m3’s thriller). File that pair away carefully: lesson 2.3 will meet the same two loans again, written in the declarative mirror called the tuple calculus, and the counts will agree to the tuple — the algebra and the calculus are two notations for one mathematics.' },
  { kind: 'algorithm', title: 'The selection walk — σ city = Pune (member)', lines: [
    { code: 'r ← member', note: 'the input: 5 tuples under (mid, name, city)' },
    { code: 'r2 ← { t ∈ r : t.city = \'Pune\' }', note: 'test the predicate on every tuple; keep each whole tuple that qualifies' },
    { code: 'return r2', note: 'the output: 2 tuples — (m1, Ana, Pune) and (m3, Cara, Pune)' },
  ], note: 'selection is the row keeper — the degree stays 3, the cardinality falls 5 → 2, and no duplicate can appear, because a subset of a set is a set.' },
  { kind: 'callout', tone: 'warn', title: 'The select trap — read the name twice', text: 'The algebra’s **select** is not SQL’s SELECT. Selection σ keeps rows and corresponds to SQL’s WHERE clause; SQL’s SELECT keyword, which lists the columns you want, corresponds to the algebra’s projection π. Examiners know this muddle is the most reliable one-mark generator in the relational-algebra line: when a paper says *selection*, think rows; when it says *projection*, think columns; and when it shows you SQL, translate SELECT to π and WHERE to σ before answering anything.' },
  { kind: 'para', text: 'Now the column keeper. **Projection**, written with the Greek pi π, returns its argument relation restricted to the listed attributes — the attribute list sits as a subscript, the relation in parentheses. The moment the last unwanted column falls away, the set discipline bites: a relation is a set of tuples, so if the surviving columns now show the same value twice on what used to be different rows, those rows have become the *same* tuple, and the set keeps it once. Projection is where lesson 2.1’s set law stops being a definition and starts being a force.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — projection', text: 'For a relation $r$ with attributes $A_1, \\ldots, A_n$ and a sublist of them, the **projection** $\\pi_{L}(r)$ is the set of tuples of $r$ restricted to the attributes in $L$ — with duplicate results eliminated, because the result is a relation and a relation is a set. A generalized form allows expressions over attributes in the list; this lesson keeps to plain attribute names.' },
  { kind: 'formula', name: 'Projection', latex: '\\pi_{city}(member) \\;=\\; \\{\\, \\text{Pune}, \\; \\text{Delhi}, \\; \\text{Nashik} \\,\\}', note: 'the column keeper and the deduplicator — 5 rows carry 5 stored city values; the set keeps 3.' },
  { kind: 'para', text: 'Project the member names: $\\pi_{name}(member)$ reads the name column — Ana, Bala, Cara, Divya, Esha — and, since all five are distinct, the result holds 5 values. Nothing collapses, because there is nothing to collapse: projection only deduplicates, it never invents. The count is honest in both directions — five rows, five names, five values — and that coincidence is a property of this roster, not of the operation.' },
  { kind: 'table', caption: 'The result of π name (member) — 5 values, no collapse: the roster’s names are pairwise distinct, so the set discipline has no work to do.', head: ['name'], rows: [
    ['Ana'],
    ['Bala'],
    ['Cara'],
    ['Divya'],
    ['Esha'],
  ] },
  { kind: 'para', text: 'Project the cities instead, and the discipline finally has work to do. The city column stores 5 values — Pune, Delhi, Pune, Nashik, Delhi — and $\\pi_{city}(member)$ keeps 3: Pune, Delhi, Nashik. Two members live in Pune and two in Delhi, but a set cannot hold Pune twice; the projection collapses 5 stored values to 3 distinct ones. This is the **5-to-3 collapse**, the cleanest witness in the whole chapter to what “a relation is a set” actually costs an operation. The same collapse on the loan side: the genre column stores classic, drama, thriller, drama, classic — so $\\pi_{genre}(loan)$ keeps 3 values: classic, drama, thriller.' },
  { kind: 'table', caption: 'The result of π city (member) — 3 values. The 5-to-3 collapse: Pune (Ana, Cara) and Delhi (Bala, Esha) each land once — the set-dedup witness.', head: ['city'], rows: [
    ['Pune'],
    ['Delhi'],
    ['Nashik'],
  ] },
  { kind: 'table', caption: 'The result of π genre (loan) — 3 values from 5 rows: the classic column repeats (m1, m4) and the drama column repeats (m2, m3); the set collapses both.', head: ['genre'], rows: [
    ['classic'],
    ['drama'],
    ['thriller'],
  ] },
  { kind: 'figure', caption: 'The unary pair walked on the member roster. Left: the stored relation, with the city column outlined as π’s target. Top right: σ city = Pune keeps 2 whole tuples (Ana, Cara) and σ city = Delhi keeps 2 (Bala, Esha) — the heading untouched in both. Bottom right: π city keeps the column and collapses the 5 stored values to the 3 distinct chips — Pune (Ana, Cara), Delhi (Bala, Esha), Nashik (Divya).', svg: db22SigmaPiSvg() },
  { kind: 'para', text: 'The pair’s division of labor deserves one deliberate sentence: σ chooses by truth, π chooses by relevance, and every single-table question is some composition of the two — the rows that qualify, the columns that matter. One honesty note before moving on. The formal algebra insists on sets because mathematics does; commercial systems, in practice, permit tables to carry duplicate rows unless a constraint prohibits it, and SQL works on those multisets — with a chapter-3 story about when the dedup happens and when it is skipped. In this lesson the formal law rules: every result is a set, every count is a distinct count, and the 5-to-3 collapse is not a bug to work around but the model’s discipline showing its teeth.' },
  { kind: 'example', title: 'Illustration 1. Walk the unary pair on the film-club roster.', steps: [
    'Take the member relation as pinned: 5 tuples — (m1, Ana, Pune), (m2, Bala, Delhi), (m3, Cara, Pune), (m4, Divya, Nashik), (m5, Esha, Delhi).',
    'So, apply $\\sigma_{city=\\text{Pune}}(member)$: the predicate tests each tuple’s city, and only Ana’s and Cara’s hold — the result is 2 whole tuples under the unchanged heading (mid, name, city).',
    'Now, apply $\\pi_{city}(member)$ instead: the operation keeps the city column alone, and the 5 stored values read Pune, Delhi, Pune, Nashik, Delhi.',
    'Check the set discipline: duplicates collapse — Pune twice and Delhi twice land once each — so the result holds 3 values, not 5.',
    'Hence the pair’s census: σ keeps rows (5 tuples → 2 tuples) while π keeps columns and collapses values (5 rows → 3 distinct cities) — selection is truth, projection is relevance.',
  ], answer: 'σ city = Pune: 2 tuples (Ana m1, Cara m3) · π city: 3 values (Pune, Delhi, Nashik) — the 5-to-3 collapse is the set law made visible.' },
  { kind: 'para', text: 'The unary pair has a boundary, and the boundary is structural: σ and π look at one relation at a time, and the film club’s interesting questions cross tables — *who has a classic DVD out?* needs member and loan together. Even some one-table questions need help: “the mids of the Pune members together with the mids of the Delhi members” is two selections whose answers must then be merged, and merging is not something σ or π can do. The next section gives the algebra its merging operations — union, difference, and the derived intersection — and the gate all three must pass.' },
  { kind: 'terms', items: [
    { term: 'query language', def: 'a language in which a user requests information from the database; by temperament imperative, functional or declarative — the relational algebra is the functional one.' },
    { term: 'relational algebra', def: 'a set of operations that take one or two relations as input and produce a new relation as their result; the theoretical basis of SQL.' },
    { term: 'closure (of the algebra)', def: 'the law that every operation returns a relation, so every output is legal input to the next operation — the algebra composes, like arithmetic.' },
    { term: 'selection σ', def: 'σθ(r) — the whole tuples of r whose predicate θ holds; the heading untouched. On the roster: σ city = Pune (member) → 2 tuples (Ana, Cara).' },
    { term: 'projection π', def: 'πL(r) — the listed attributes of r, duplicates eliminated. On the roster: π city collapses 5 stored values to the 3 distinct cities Pune, Delhi, Nashik.' },
    { term: 'predicate', def: 'a condition built from comparisons (=, ≠, <, ≤, >, ≥) with the connectives ∧, ∨ and ¬, tested once per tuple.' },
  ] },
]

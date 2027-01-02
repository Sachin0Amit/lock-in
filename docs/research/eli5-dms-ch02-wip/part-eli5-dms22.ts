
// ---------------------------------------------------------------------------
// seat 22 part part-db22-a.ts
// ---------------------------------------------------------------------------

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
  { kind: 'heading', text: 'Asking Questions with Mathematics' },
  { kind: 'para', text: 'Lesson 2.1 handed you the relational model’s nouns — the relation, the tuple, the attribute, the key. You left with an honest warehouse: two film-club tables, member and loan, each a set of tuples under a fixed heading. This lesson builds the verbs. Picture your kitchen recipe box first. The cards just sit there — until you ask them things. *Which card feeds four? Which card has no nuts?* A stored table is the same. It is useless until something can ask questions of it. The relational model’s first answer to *how do we ask* is not a product feature. It is a piece of mathematics: the **relational algebra** — a short list of operations that take relations in, return relations out, and compose the way addition and multiplication compose. By the end of the lesson you will have run every one of them on the film club’s own roster, with every count engine-checked. That is what the word *Proved* in the title is doing there.' },
  { kind: 'para', text: 'First, the family the algebra belongs to — “query language” is a broader term than beginners expect. A **query language** is a language in which a user requests information from the database. Picture a very obedient helper who holds every card in the house. The field sorts query languages by how you boss that helper. An **imperative** query language instructs the system to perform a specific sequence of operations, updating state variables as the computation runs — a numbered to-do list; the programmer owns the order. A **functional** query language expresses the computation as the evaluation of operations that may run on stored data or on the results of other operations — free of side effects: nothing is mutated. You pass the helper one recipe card, then the next. A **declarative** query language describes the desired information — typically in some form of mathematical logic — and leaves it to the system to work out how to obtain it. You say what you want; the helper finds how. The relational algebra is the functional one: a query is an expression, the expression evaluates to a relation, and nothing anywhere gets updated.' },
  { kind: 'para', text: 'The algebra’s definition fits in one sentence, and it is worth memorising — everything else in the lesson is that sentence unfolding. Picture a recipe book with very few recipes. Each recipe takes one or two dishes and returns one brand-new dish. The **relational algebra** is a set of operations that take one or two relations as input and produce a new relation as their result. The operations that take one relation — selection, projection, rename — are called **unary** (one relation in). The operations that take two — union, set difference, cartesian product, join — are called **binary** (two relations in). Intersection arrives shortly, as a derived convenience. And the sentence’s last clause is the load-bearing one: *produce a new relation as their result*. Every output is legal input to the next operation. That single fact — the closure law — is what turns a short list of operations into a language.' },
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
  { kind: 'para', text: 'The laboratory is the one lesson 2.1 pinned, and we keep it for the whole lesson. Picture the class register on the teacher’s desk — that is how small this club is. It stores its membership in one relation and its DVD loans in another: the schemas are member(mid, name, city) and loan(mid, film, genre, due). Here is the roster exactly as the engine holds it. Every count in this lesson is computed on these very rows. Every figure draws from them.' },
  { kind: 'table', caption: 'The member relation — 5 tuples over the heading (mid, name, city): degree 3. mid is the key. The city column carries three distinct values — Pune, Delhi and Nashik — across five stored rows.', head: ['mid', 'name', 'city'], rows: [
    ['m1', 'Ana', 'Pune'],
    ['m2', 'Bala', 'Delhi'],
    ['m3', 'Cara', 'Pune'],
    ['m4', 'Divya', 'Nashik'],
    ['m5', 'Esha', 'Delhi'],
  ] },
  { kind: 'table', caption: 'The loan relation — 5 tuples over the heading (mid, film, genre, due): degree 4. Five loans, four distinct borrowers. Cara (m3) carries two, and Esha (m5) carries none — both facts become this lesson’s witnesses.', head: ['mid', 'film', 'genre', 'due'], rows: [
    ['m1', 'Sahib', 'classic', '03-02'],
    ['m2', 'Ravan', 'drama', '05-02'],
    ['m3', 'Vastra', 'thriller', '03-02'],
    ['m3', 'Ravan', 'drama', '12-02'],
    ['m4', 'Sahib', 'classic', '12-02'],
  ] },
  { kind: 'para', text: 'Read the loan roster the way the algebra will. Four distinct members appear in the mid column: m1, m2, m3 and m4. The m3 row appears twice — Cara carries both *Vastra* (thriller, due 03-02) and *Ravan* (drama, due 12-02). Esha (m5) appears nowhere in it. The genres on loan read classic, drama, thriller, drama, classic — three distinct values out of five rows. Hold those three facts: four borrowers, one doubled borrower, three genres. The operations ahead will rediscover each of them mechanically. Watching that is deeply satisfying.' },
  { kind: 'callout', tone: 'insight', title: 'Closure — the law that makes it a language', text: '**The closure law:** every relational-algebra operation takes relation(s) as input and returns a relation as output, so the output of any operation is legal input to the next. The kitchen gives the picture: stir one dish into the next, and the pot still holds food. The algebra composes the same way — every output feeds the next operation — exactly as arithmetic expressions compose from $+$, $-$, $\\times$ and $\\div$. A query, in this language, is not a program that runs. It is an expression that evaluates.' },
  { kind: 'para', text: 'Two honest notes before the machinery starts. First, no commercial database system lets you type algebra at it. Practice implementations exist for students. The algebra’s day job is being the theory underneath: it forms the theoretical basis of the SQL query language you will meet in chapter 3. Every SQL SELECT you will ever write is this mathematics wearing industry clothes. Second, the algebra is deliberately terse — formal, sugar-free, no conveniences. Its job is to expose the fundamental techniques for extracting data, not to be pleasant to type. This book treats it like every engine: run it on real rows, count the output, and trust the count.' },
  { kind: 'callout', tone: 'historical', title: 'Codd’s algebra', text: 'Edgar Codd’s 1970 paper defined the relational model and nonprocedural ways of querying it. The querying mathematics split into two temperaments, and both are still with us. The **relational algebra** is procedural in spirit — one explicit operation after another. The **relational calculus** is declarative — it describes what is wanted with no operation order at all (lesson 2.3’s subject). SQL inherited from both. And because the algebra is mathematics rather than notation, it carries equivalences and laws. Those laws are exactly what a modern query optimizer shuffles when it decides how to execute your statement. Chapter 1’s engine census promised engines that plan. This lesson is the grammar those plans are written in.' },
  { kind: 'callout', tone: 'exam', title: 'How this seat serves the exam ledger', text: 'This book’s examination lines are live: GATE CSE Section 9 and UGC NET Unit 4. Their ledger reads ER model, relational algebra, SQL, normalization, transactions, concurrency control. The relational-algebra line is a standing question set. You are given two small relations, asked to compute $\\sigma$, $\\pi$, $\\cup$, $-$, $\\times$ and $\\bowtie$, and to count the tuples. Every walk in this lesson is exactly that question form, on a roster small enough to verify by hand. The Mathematics shelf’s Set Theory book owns the set operations formally — union, difference, intersection as laws — and this lesson cross-references that ground without repeating it.' },
  { kind: 'para', text: 'Here is the route, so you can hold the map while you walk. The next section runs the unary pair — σ the row keeper and π the column keeper — this seat’s first engine. The section after runs the set operations, union and difference, under their arity gate. Then comes the second engine: the cartesian product that pairs everything, and the join that keeps the truth. Two named witnesses wait there — the doubled member and the dropped one. The final section composes expressions through the closure law and names their parts honestly with ρ and ←. Every count along the way is engine-checked against the pin census. Nothing in this lesson is hand-waved.' },
  { kind: 'heading', text: 'The Unary Pair: σ Keeps Rows, π Keeps Columns' },
  { kind: 'para', text: 'Begin with the unary pair — the two operations that do all their work inside a single relation. Selection answers questions of truth: *which rows satisfy a condition?* Projection answers questions of relevance: *which columns do we need?* Neither can do the other’s job. Between them, the pair covers most single-table asking. Think of the class register again. The teacher runs a finger down the rows and keeps the children who walk to school — that is **selection**: keeping rows. The test each row must pass is a **predicate** — one yes-or-no question, the same for every row. Formally, **selection**, written with the lowercase Greek sigma σ, returns the tuples of one relation that satisfy a predicate — the predicate sits as a subscript on the σ, and the argument relation follows in parentheses.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — selection', text: 'For a relation $r$ and a predicate $\\theta$ over $r$’s attributes, the **selection** $\\sigma_{\\theta}(r)$ is the set of tuples $t$ of $r$ for which $\\theta(t)$ holds. In five-year-old words: run your finger down the register, row by row, and keep every row that answers yes — whole rows, nothing trimmed off them. The predicate may compare attributes with constants using $=$, $\\neq$, $<$, $\\leq$, $>$ and $\\geq$, may compare two attributes of the tuple with each other, and may be built up with the connectives $\\wedge$ (and), $\\vee$ (or) and $\\neg$ (not). Selection keeps whole tuples — the heading is untouched.' },
  { kind: 'formula', name: 'Selection', latex: '\\sigma_{\\theta}(r) \\;=\\; \\{\\, t \\in r \\mid \\theta(t) \\text{ holds} \\,\\}', note: 'the row keeper — the heading stays, the row count falls: on the roster, 5 tuples → 2.' },
  { kind: 'para', text: 'Run it. To ask for the members who live in Pune, write $\\sigma_{city=\\text{Pune}}(member)$ and evaluate. The predicate tests each of the 5 tuples in turn: Ana’s row holds, Bala’s fails (Delhi), Cara’s holds, Divya’s fails (Nashik), Esha’s fails. So the result keeps exactly 2 tuples — Ana’s and Cara’s — each whole, under the unchanged heading (mid, name, city). Run the same walk for Delhi: it keeps Bala (m2) and Esha (m5), again 2 tuples. Two selections, two honest counts. Now notice what did *not* happen. No column vanished. No row was invented. No order was promised. Selection is a subset operation — and a subset of a set is a set, so duplicates cannot appear even if we wanted them.' },
  { kind: 'table', caption: 'The result of σ city = Pune (member) — 2 tuples, still degree 3: the heading is inherited unchanged, and the row count fell 5 → 2.', head: ['mid', 'name', 'city'], rows: [
    ['m1', 'Ana', 'Pune'],
    ['m3', 'Cara', 'Pune'],
  ] },
  { kind: 'table', caption: 'The result of σ city = Delhi (member) — 2 tuples: Bala and Esha. Selection is symmetric in effort — any predicate, the same finger-down-the-rows walk.', head: ['mid', 'name', 'city'], rows: [
    ['m2', 'Bala', 'Delhi'],
    ['m5', 'Esha', 'Delhi'],
  ] },
  { kind: 'para', text: 'Predicates compound — the algebra inherits the and, the or and the not from logic. The Mathematics shelf’s logic books own the formal ground. Ask for the members who live in Pune or Delhi: $\\sigma_{city=\\text{Pune} \\vee city=\\text{Delhi}}(member)$ keeps 4 tuples — everyone but Divya, who alone holds Nashik. Ask for the Pune members who are not Ana: $\\sigma_{city=\\text{Pune} \\wedge name \\neq \\text{Ana}}(member)$ keeps exactly 1 tuple, Cara’s. Negation works the same way: $\\sigma_{\\neg(city=\\text{Pune})}(member)$ keeps the 3 tuples whose city is anything but Pune. A predicate may also compare two attributes of the tuple with each other. Our flat roster has no natural example, but a payroll relation could ask for the rows where one column exceeds another. The form is $\\sigma_{A=B}(r)$, and it is legal whenever the two attributes’ types are comparable.' },
  { kind: 'para', text: 'Selection is not confined to member. On the loan relation, $\\sigma_{due=\\text{03-02}}(loan)$ keeps the 2 loans due on the third of February — Sahib (m1’s classic) and Vastra (m3’s thriller). File that pair away carefully. Lesson 2.3 will meet the same two loans again, written in the declarative mirror called the tuple calculus. The counts will agree to the tuple — the algebra and the calculus are two notations for one mathematics.' },
  { kind: 'algorithm', title: 'The selection walk — σ city = Pune (member)', lines: [
    { code: 'r ← member', note: 'the input: 5 tuples under (mid, name, city)' },
    { code: 'r2 ← { t ∈ r : t.city = \'Pune\' }', note: 'test the predicate on every tuple; keep each whole tuple that qualifies' },
    { code: 'return r2', note: 'the output: 2 tuples — (m1, Ana, Pune) and (m3, Cara, Pune)' },
  ], note: 'selection is the row keeper — the degree stays 3, the row count falls 5 → 2, and no duplicate can appear, because a subset of a set is a set.' },
  { kind: 'callout', tone: 'warn', title: 'The select trap — read the name twice', text: 'The algebra’s **select** is not SQL’s SELECT. Selection σ keeps rows — it corresponds to SQL’s WHERE clause. SQL’s SELECT keyword lists the columns you want — it corresponds to the algebra’s projection π. Examiners know this muddle: it is the most reliable one-mark generator in the relational-algebra line. So, when a paper says *selection*, think rows. When it says *projection*, think columns. When it shows you SQL, translate SELECT to π and WHERE to σ before answering anything.' },
  { kind: 'para', text: 'Now the column keeper. Sort your toy cards by their color stickers alone — that is **projection**: keeping columns, and each sticker is one **atomic** value you never cut in half. Formally, **projection**, written with the Greek pi π, returns its argument relation restricted to the listed attributes — the attribute list sits as a subscript, the relation in parentheses. The moment the last unwanted column falls away, the set discipline bites. A relation is a set of tuples, so if the surviving columns now show the same value twice on what used to be different rows, those rows have become the *same* tuple, and the set keeps it once. Projection is where lesson 2.1’s set law stops being a definition and starts being a force.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — projection', text: 'For a relation $r$ with attributes $A_1, \\ldots, A_n$ and a sublist of them, the **projection** $\\pi_{L}(r)$ is the set of tuples of $r$ restricted to the attributes in $L$ — with duplicate results eliminated, because the result is a relation and a relation is a set. In five-year-old words: look only at the one sticker on each card, pour them all into one bowl, and identical stickers land just once. A generalized form allows expressions over attributes in the list; this lesson keeps to plain attribute names.' },
  { kind: 'formula', name: 'Projection', latex: '\\pi_{city}(member) \\;=\\; \\{\\, \\text{Pune}, \\; \\text{Delhi}, \\; \\text{Nashik} \\,\\}', note: 'the column keeper and the deduplicator — 5 rows carry 5 stored city values; the set keeps 3.' },
  { kind: 'para', text: 'Project the member names: $\\pi_{name}(member)$ reads the name column — Ana, Bala, Cara, Divya, Esha. All five are distinct, so the result holds 5 values. Nothing collapses, because there is nothing to collapse: projection only deduplicates, it never invents. The count is honest in both directions — five rows, five names, five values. That coincidence is a property of this roster, not of the operation.' },
  { kind: 'table', caption: 'The result of π name (member) — 5 values, no collapse: the roster’s names are pairwise distinct, so the set discipline has no work to do.', head: ['name'], rows: [
    ['Ana'],
    ['Bala'],
    ['Cara'],
    ['Divya'],
    ['Esha'],
  ] },
  { kind: 'para', text: 'Project the cities instead, and the discipline finally has work to do. The city column stores 5 values: Pune, Delhi, Pune, Nashik, Delhi. And $\\pi_{city}(member)$ keeps 3 — Pune, Delhi, Nashik. Two members live in Pune and two in Delhi, but a set cannot hold Pune twice. The projection collapses 5 stored values to 3 distinct ones. This is the **5-to-3 collapse** — the cleanest witness in the whole chapter to what “a relation is a set” actually costs an operation. The same collapse on the loan side: the genre column stores classic, drama, thriller, drama, classic, so $\\pi_{genre}(loan)$ keeps 3 values — classic, drama, thriller.' },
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
  { kind: 'para', text: 'One sentence for the pair’s division of labor: σ chooses by truth, π chooses by relevance, and every single-table question is some composition of the two — the rows that qualify, the columns that matter. One honesty note before moving on. The formal algebra insists on sets, because mathematics does. Commercial systems, in practice, permit tables to carry duplicate rows unless a constraint prohibits it, and SQL works on those multisets — chapter 3 tells that story: when the dedup happens, and when it is skipped. In this lesson the formal law rules. Every result is a set. Every count is a distinct count. The 5-to-3 collapse is not a bug to work around — it is the model’s discipline showing its teeth.' },
  { kind: 'example', title: 'Illustration 1. Walk the unary pair on the film-club roster.', steps: [
    'Take the member relation as pinned: 5 tuples — (m1, Ana, Pune), (m2, Bala, Delhi), (m3, Cara, Pune), (m4, Divya, Nashik), (m5, Esha, Delhi).',
    'So, apply $\\sigma_{city=\\text{Pune}}(member)$: the predicate tests each tuple’s city, and only Ana’s and Cara’s hold — the result is 2 whole tuples under the unchanged heading (mid, name, city).',
    'Now, apply $\\pi_{city}(member)$ instead: the operation keeps the city column alone, and the 5 stored values read Pune, Delhi, Pune, Nashik, Delhi.',
    'Check the set discipline: duplicates collapse — Pune twice and Delhi twice land once each — so the result holds 3 values, not 5.',
    'Hence the pair’s census: σ keeps rows (5 tuples → 2 tuples) while π keeps columns and collapses values (5 rows → 3 distinct cities) — selection is truth, projection is relevance.',
  ], answer: 'σ city = Pune: 2 tuples (Ana m1, Cara m3) · π city: 3 values (Pune, Delhi, Nashik) — the 5-to-3 collapse is the set law made visible.' },
  { kind: 'para', text: 'The unary pair has a boundary, and the boundary is structural. σ and π look at one relation at a time. But the film club’s interesting questions cross tables — *who has a classic DVD out?* needs member and loan together. Even some one-table questions need help. “The mids of the Pune members together with the mids of the Delhi members” is two selections whose answers must then be merged. Merging is not something σ or π can do. The next section gives the algebra its merging operations — union, difference, and the derived intersection — and the gate all three must pass.' },
  { kind: 'terms', items: [
    { term: 'query language', def: 'a language in which a user requests information from the database; by temperament imperative, functional or declarative — the relational algebra is the functional one.' },
    { term: 'relational algebra', def: 'a set of operations that take one or two relations as input and produce a new relation as their result; the theoretical basis of SQL.' },
    { term: 'closure (of the algebra)', def: 'the law that every operation returns a relation, so every output is legal input to the next operation — the algebra composes, like arithmetic.' },
    { term: 'selection σ', def: 'σθ(r) — the whole tuples of r whose predicate θ holds; the heading untouched. On the roster: σ city = Pune (member) → 2 tuples (Ana, Cara).' },
    { term: 'projection π', def: 'πL(r) — the listed attributes of r, duplicates eliminated. On the roster: π city collapses 5 stored values to the 3 distinct cities Pune, Delhi, Nashik.' },
    { term: 'predicate', def: 'a condition built from comparisons (=, ≠, <, ≤, >, ≥) with the connectives ∧, ∨ and ¬, tested once per tuple.' },
  ] },
]

// ---------------------------------------------------------------------------
// seat 22 part part-db22-b.ts
// ---------------------------------------------------------------------------

// part-db22-b.ts — seat 22, lesson 2.2 'The Relational Algebra, Proved', middle third:
// the set operations under the arity gate (the union census 4, the loanless difference
// {m5}, the derived intersection) and the cartesian product (the 25-pairing census,
// the naming discipline on shared attributes) — ending on the bridge to the join.
// Registry: db22SetOpsSvg, used by the figure below.

function db22SetOpsSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const chip = (x: number, y: number, label: string, ink: string): string =>
    `<rect x="${x}" y="${y}" width="36" height="24" rx="5" fill="${ink}" fill-opacity="0.14" stroke="${ink}" stroke-width="1.2"/>` +
    `<text x="${x + 18}" y="${y + 16}" text-anchor="middle" font-family="${font}" font-size="12" fill="#1e293b">${label}</text>`
  const chipRow = (x: number, y: number, labels: string[], ink: string): string =>
    labels.map((l, i) => chip(x + i * 44, y, l, ink)).join('')
  const bandPanel = (x: number, y: number, w: number, h: number, bandInk: string, title: string): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<path d="M ${x} ${y + 20} L ${x} ${y + 8} Q ${x} ${y} ${x + 8} ${y} L ${x + w - 8} ${y} Q ${x + w} ${y} ${x + w} ${y + 8} L ${x + w} ${y + 20} Z" fill="${bandInk}"/>` +
    `<text x="${x + w / 2}" y="${y + 14}" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#ffffff">${title}</text>`

  // — left half: the union story —
  const panelA =
    bandPanel(16, 44, 204, 90, '#7c3aed', 'A — the Pune mids') +
    `<text x="26" y="78" font-family="${font}" font-size="12" fill="#64748b">π mid(σ city='Pune'(member))</text>` +
    chipRow(32, 86, ['m1', 'm3'], '#7c3aed') +
    `<text x="118" y="102" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">2 values · arity 1</text>`
  const panelB =
    bandPanel(236, 44, 204, 90, '#2563eb', 'B — the Delhi mids') +
    `<text x="246" y="78" font-family="${font}" font-size="12" fill="#64748b">π mid(σ city='Delhi'(member))</text>` +
    chipRow(252, 86, ['m2', 'm5'], '#2563eb') +
    `<text x="338" y="102" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">2 values · arity 1</text>`
  const unionPanel =
    bandPanel(16, 148, 424, 100, '#059669', 'A ∪ B — the union census') +
    chipRow(32, 180, ['m1', 'm2', 'm3', 'm5'], '#059669') +
    `<text x="228" y="226" text-anchor="middle" font-family="${font}" font-size="12" fill="#1e293b">4 mids — the lists are disjoint: 2 + 2 = 4</text>` +
    `<text x="228" y="242" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">a shared mid would land once — the union is a set</text>`

  // — right half: the difference story —
  const memberMids =
    `<rect x="456" y="44" width="288" height="64" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<text x="470" y="62" font-family="${font}" font-size="12.5" fill="#1e293b">π mid (member) — all 5 mids</text>` +
    chipRow(472, 68, ['m1', 'm2', 'm3', 'm4', 'm5'], '#2563eb')
  const borrowers =
    `<rect x="456" y="118" width="288" height="70" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<text x="470" y="136" font-family="${font}" font-size="12.5" fill="#1e293b">π mid (loan) — the borrowers</text>` +
    chipRow(472, 142, ['m1', 'm2', 'm3', 'm4'], '#7c3aed') +
    `<text x="470" y="180" font-family="${font}" font-size="12" fill="#64748b">the m3 double collapses — 4 values</text>`
  const difference =
    bandPanel(456, 198, 288, 92, '#d97706', 'π mid (member) − π mid (loan)') +
    chip(472, 228, 'm5', '#d97706') +
    `<text x="516" y="246" font-family="${font}" font-size="12" fill="#1e293b">Esha alone — the member with no loan</text>` +
    `<text x="600" y="274" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">5 − 4 = 1 — the loanless witness</text>`

  // — bottom band: the arity gate —
  const gate =
    `<rect x="16" y="304" width="728" height="100" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<text x="380" y="322" text-anchor="middle" font-family="${font}" font-size="13" fill="#1e293b">the arity gate — ∪, ∩ and − all demand union compatibility</text>` +
    `<rect x="32" y="336" width="340" height="52" rx="6" fill="#059669" fill-opacity="0.10" stroke="#059669" stroke-width="1"/>` +
    `<circle cx="56" cy="362" r="12" fill="none" stroke="#059669" stroke-width="1.6"/>` +
    `<path d="M 50 362 l 4.5 4.5 l 8 -9" fill="none" stroke="#059669" stroke-width="2"/>` +
    `<text x="78" y="359" font-family="${font}" font-size="12.5" fill="#059669">PASSES — arity 1 ∪ arity 1</text>` +
    `<text x="78" y="377" font-family="${font}" font-size="12" fill="#64748b">two mid lists — the gate opens</text>` +
    `<rect x="392" y="336" width="340" height="52" rx="6" fill="#dc2626" fill-opacity="0.08" stroke="#dc2626" stroke-width="1"/>` +
    `<circle cx="416" cy="362" r="12" fill="none" stroke="#dc2626" stroke-width="1.6"/>` +
    `<path d="M 410 356 l 12 12 M 422 356 l -12 12" stroke="#dc2626" stroke-width="2"/>` +
    `<text x="438" y="359" font-family="${font}" font-size="12.5" fill="#dc2626">REFUSED — member ∪ loan: arity 3 vs arity 4</text>` +
    `<text x="438" y="377" font-family="${font}" font-size="12" fill="#64748b">a result tuple would not know its own heading</text>`

  return (
    `<svg viewBox="0 0 760 404" role="img" aria-label="The set-operation board: A the Pune mids m1 and m3, and B the Delhi mids m2 and m5, with the union A union B holding four mids m1, m2, m3, m5 — the disjoint lists add, two plus two equals four. On the right the loanless census: the five member mids minus the four borrower mids leaves m5, Esha alone. Below, the arity gate: an arity-one union passes, while member union loan, arity three against arity four, is refused.">` +
    panelA +
    panelB +
    unionPanel +
    memberMids +
    borrowers +
    difference +
    gate +
    `</svg>`
  )
}

export const blocks22b: Block[] = [
  { kind: 'heading', text: 'The Set Operations under the Arity Gate' },
  { kind: 'para', text: 'The unary pair met its boundary: merging is not its business. The algebra’s merging operations are the binary set operations — **union** ∪, **set difference** −, and **intersection** ∩, which arrives shortly as a derived convenience — and they operate on two relations at once. You already know them from mathematics — the Mathematics shelf’s Set Theory book owns their laws. Here they move from sets of elements to sets of tuples. Pour two toy boxes into one bigger box — everything in either box lands there, kept once: that is **union** ∪. The move forces one new discipline, and it has a name worth learning cold: the inputs must be **union-compatible** — same shape, same number of columns — which working programmers call the arity gate.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — union, and the arity gate', text: 'The **union** $r \\cup s$ is the set of tuples in $r$, in $s$, or in both. In five-year-old words: tip two same-shaped boxes into one bigger box — a toy sitting in both boxes still gets counted once. The operation is legal only when $r$ and $s$ are **union-compatible**: the two relations have the same number of attributes — the same **arity** — and, attribute by attribute, the types agree. Same arity is the gate’s first check; type agreement is its second. Union, difference and intersection all pass through the same gate.' },
  { kind: 'formula', name: 'Union', latex: 'r \\cup s \\;=\\; \\{\\, t \\mid t \\in r \\;\\vee\\; t \\in s \\,\\}', note: 'both inputs must pass the arity gate — and the result is a set: a tuple shared by both inputs lands once.' },
  { kind: 'para', text: 'Run the census. The Pune mids and the Delhi mids are each one selection-and-projection away. $A = \\pi_{mid}(\\sigma_{city=\\text{Pune}}(member))$ evaluates to {m1, m3} — a 2-value relation of arity 1. And $B = \\pi_{mid}(\\sigma_{city=\\text{Delhi}}(member))$ evaluates to {m2, m5}, also arity 1. Both are mid lists, so the gate opens, and $A \\cup B$ holds {m1, m2, m3, m5} — 4 mids, engine-checked. Now give the count a second look. $2 + 2 = 4$ here only because the lists are disjoint. They are disjoint because a member has exactly one home city — no mid can be both a Pune mid and a Delhi mid. Had the lists overlapped, the union would still have counted the shared mid once. The census of a union is never the sum of the censuses unless the inputs are disjoint. That “never the sum” is the set law charging rent, and examinations collect on it constantly.' },
  { kind: 'table', caption: 'The union census on the roster — two arity-1 mid lists, disjoint, so the count is the sum: 2 + 2 = 4, and the shared-attribute heading of each list keeps the gate open.', head: ['expression', 'values', 'count'], rows: [
    ['A — the Pune mids', 'm1, m3', '2'],
    ['B — the Delhi mids', 'm2, m5', '2'],
    ['A ∪ B', 'm1, m2, m3, m5', '4 — disjoint, so the sum holds'],
  ] },
  { kind: 'para', text: 'Why the gate exists is easier to remember than the gate itself. A relation is not a bag of rows. It is a set of tuples *under a heading* — each column means something. member has degree 3 — mid, name, city. loan has degree 4 — mid, film, genre, due. If union were allowed to marry them, a result tuple would have either three values or four, and no heading could name its columns — the left input’s third column names a city, while the right input’s third names a genre. The union of member and loan is not merely a bad idea. It is not an expression in this language at all. The same gate guards difference and intersection: all three operations stack tuples vertically, and vertically stacked tuples must have the same shape.' },
  { kind: 'callout', tone: 'insight', title: 'The arity gate is a typing discipline', text: 'Union, difference and intersection require union-compatible inputs: same arity, pairwise-agreeing attribute types. This is not a stylistic preference. It is what makes each result readable under a single heading. On the roster: the 4-mid union above passes the gate (arity 1 against arity 1). member ∪ loan (arity 3 against arity 4) is refused at it — the arity discipline, engine-checked.' },
  { kind: 'para', text: 'Set difference is the algebra’s subtraction: $r - s$ keeps the tuples in $r$ that are not in $s$, and it passes through the same gate. Think of your toy box minus the toys you lent to a friend — what stays home is **set difference** −. The film club’s most useful difference answers a question every rental business asks: *which members hold nothing out right now?* Project both sides to mid lists and subtract. $\\pi_{mid}(member)$ is the 5 mids {m1, m2, m3, m4, m5}. $\\pi_{mid}(loan)$ reads the loan mid column — m1, m2, m3, m3, m4 — and, being a projection, collapses Cara’s double to a single m3, holding {m1, m2, m3, m4}. The difference keeps exactly the mids that never borrowed: {m5}. Esha alone has no DVD out — one member, engine-checked, the loanless witness.' },
  { kind: 'table', caption: 'The loanless census as one difference — 5 member mids minus 4 borrower mids leaves {m5}: Esha alone. Both inputs are arity-1 mid lists, so the gate opens.', head: ['expression', 'values', 'count'], rows: [
    ['π mid (member)', 'm1, m2, m3, m4, m5', '5'],
    ['π mid (loan)', 'm1, m2, m3, m4 — the m3 double collapses', '4'],
    ['π mid (member) − π mid (loan)', 'm5 — Esha alone', '1'],
  ] },
  { kind: 'derivation', title: 'The loanless-member census', statement: 'Which members currently hold no loan? The difference answers in three honest steps, and its single survivor is pinned.', steps: [
    { label: 'All member mids', formula: '\\pi_{mid}(member)', explanation: 'project the key column of the roster — 5 values, m1 through m5, arity 1.' },
    { label: 'The borrower mids', formula: '\\pi_{mid}(loan)', explanation: 'project the loan mid column — it stores m1, m2, m3, m3, m4, and the projection collapses Cara’s double: 4 values.' },
    { label: 'Subtract', formula: '\\pi_{mid}(member) - \\pi_{mid}(loan)', explanation: 'remove every mid that appears in the loan column; what survives never borrowed at all.' },
  ], result: '$\\{m5\\}$ — Esha alone carries no loan: the difference census, 1 mid, engine-checked.' },
  { kind: 'para', text: 'Difference is honest in one more way worth pausing on: it has a direction. Reversing it asks a different question. $\\pi_{mid}(loan) - \\pi_{mid}(member)$ — the borrowers who are not members — is empty on our roster. It is empty for a principled reason: every loan’s mid exists in member. That is exactly the referential-integrity discipline lesson 2.1 installed, and lesson 2.4 will name it as a foreign key. The forward difference finds Esha. The reverse difference finds nothing — and the nothing is itself a fact the algebra has now computed.' },
  { kind: 'callout', tone: 'warn', title: 'Difference is not commutative', text: '$r - s$ and $s - r$ are different queries with different answers. On the roster, member mids minus borrower mids is {m5} — Esha, the loanless member. Borrower mids minus member mids is empty: every borrower is a member, which is referential integrity doing its work. Examinations love the reversed difference. Before answering, always ask which side of the $-$ the question’s leftovers live on.' },
  { kind: 'para', text: 'Intersection rounds out the trio: $r \\cap s$ keeps the tuples in both inputs, under the same union-compatibility gate. Toys in both boxes — that is **intersection** ∩. On the roster, the borrowers who are also Pune residents are $\\pi_{mid}(loan) \\cap \\pi_{mid}(\\sigma_{city=\\text{Pune}}(member))$ = {m1, m2, m3, m4} ∩ {m1, m3} = {m1, m3} — 2 mids: Ana and Cara both hold DVDs out. Check the other pairing for contrast: the Pune mids and the Delhi mids are disjoint, so their intersection is empty. And here is the quiet surprise. The algebra does not actually need intersection as a primitive, because difference can build it, twice over.' },
  { kind: 'equation', latex: 'r \\cap s \\;=\\; r - (r - s)', note: 'intersection is difference done twice: remove from r everything that is not shared, and what remains is exactly the shared tuples. ∩ is convenience, not power — the algebra’s primitive set stays small.' },
  { kind: 'para', text: 'Three operations, one law. Union merges. Difference removes. Intersection double-checks. Every one of them returns a set, so a tuple shared by both inputs lands exactly once in the union and is judged once in each difference. The discipline you watched bite the projection — the 5-to-3 city collapse — is the same law wearing three more coats. That consistency is not decoration. It is why these operations can be reasoned about, and why an algebraic equivalence proved once holds everywhere.' },
  { kind: 'figure', caption: 'The set-operation board on the roster. Left: A the Pune mids {m1, m3} united with B the Delhi mids {m2, m5} — the union census 4, the lists disjoint so 2 + 2 holds. Right: the loanless census — the 5 member mids minus the 4 borrower mids leaves {m5}, Esha alone. Below: the arity gate — an arity-1 union passes; member ∪ loan, arity 3 against arity 4, is refused.', svg: db22SetOpsSvg() },
  { kind: 'para', text: 'The set operations stack tuples vertically — they merge lists of like-shaped rows. But the film club’s central question is horizontal: *member facts and loan facts live in different tables, and the interesting rows pair one of each.* Who is renting what? No vertical stack can answer that. The algebra needs an operation that walks two relations side by side and pairs their tuples. Once you have seen that operation’s honest, indiscriminate bulk, you will understand why the section after it exists to civilize it.' },
  { kind: 'heading', text: 'The Product and the Join: 25 Pairings, 5 Survivors' },
  { kind: 'para', text: 'Try every shirt on every pair of shorts, and count the outfits — that is the **cartesian product**: pairing everything with everything. Formally, the **cartesian product** of relations $r_1$ and $r_2$, written $r_1 \\times r_2$, concatenates the two schemas into one longer heading and then, for every tuple of $r_1$ and every tuple of $r_2$, concatenates the two tuples into one longer tuple under that heading. One deliberate refinement separates it from the product of raw sets: the mathematical product would build ordered pairs $(t_1, t_2)$, while the relational product welds each pair into a single flat tuple. If $r_1$ holds $n_1$ tuples and $r_2$ holds $n_2$, the product holds $n_1 \\times n_2$ of them — every pairing, true or false, relevant or absurd.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — cartesian product', text: 'For relations $r_1(R_1)$ and $r_2(R_2)$, the **cartesian product** $r_1 \\times r_2$ is the relation over the concatenated schema $R_1 R_2$ that contains, for every tuple $t_1$ of $r_1$ and every tuple $t_2$ of $r_2$, the concatenated tuple $t_1 t_2$. In five-year-old words: every shirt with every pair of shorts — and no outfit skipped, however silly it looks. Its cardinality — its row count — is $|r_1| \\cdot |r_2|$ — on the roster, 5 × 5 = 25.' },
  { kind: 'formula', name: 'Product cardinality', latex: '|\\, r_1 \\times r_2 \\,| \\;=\\; |r_1| \\cdot |r_2|', note: 'on the roster: 5 × 5 = 25 tuples — every member row beside every loan row, matched or not.' },
  { kind: 'para', text: 'One discipline before the census. The two schemas here share an attribute name — mid appears in both member and loan — and the product must be able to tell the two mids apart. The convention attaches the source relation’s name. That gives the product the 7-attribute heading (member.mid, name, city, loan.mid, film, genre, due). The convention also quietly requires the two arguments to carry distinct relation names. That becomes a real problem the moment we want member beside member — and it is exactly why the rename operation ρ exists, in the lesson’s final section. Count the census now: the product’s degree is $3 + 4 = 7$, and its cardinality is $5 \\times 5 = 25$.' },
  { kind: 'table', caption: 'Three of the 25 pairings in member × loan — one true, two false. The product keeps all 25 with perfect indifference; truth content is not its business.', head: ['member.mid', 'name', 'city', 'loan.mid', 'film', 'genre', 'due'], rows: [
    ['m1', 'Ana', 'Pune', 'm1', 'Sahib', 'classic', '03-02'],
    ['m1', 'Ana', 'Pune', 'm2', 'Ravan', 'drama', '05-02'],
    ['m5', 'Esha', 'Delhi', 'm3', 'Vastra', 'thriller', '03-02'],
  ] },
  { kind: 'para', text: 'Read those three rows again — the product’s whole character is there. The first pairing is true: Ana (m1) really did borrow Sahib. The second is false: Ana’s row welded to Bala’s loan (m2), a pairing that never happened. The third is false too: Esha (m5) beside Cara’s thriller. The product is honest but indiscriminate. It hands you every possible pairing and asserts nothing about which pairings describe the world. On the roster, of the 25 pairings only 5 are true — 1 for Ana, 1 for Bala, 2 for Cara (she holds two loans), 1 for Divya. The other $25 - 5 = 20$ are false. Esha’s five pairings are false to a member: she has no loan row for any of them to match.' },
  { kind: 'para', text: 'The fix is already in the toolbox, and it is the best one-sentence preview of the next section: select the true pairs. $\\sigma_{member.mid = loan.mid}(member \\times loan)$ keeps exactly the 5 honest pairings and discards the 20 false ones. That composition — a selection over a product, done so often it earned its own name — is the **join**: the second engine of this lesson, the operation under every multi-table query you will ever write. Walk it once, carefully, in the next section. Then compose it, push selections into it, and name its parts.' },
  { kind: 'terms', items: [
    { term: 'union ∪', def: 'r ∪ s — the tuples in r, in s or in both; legal only between union-compatible inputs. On the roster: the Pune mids ∪ the Delhi mids = 4 mids (m1, m2, m3, m5).' },
    { term: 'union compatibility', def: 'the arity gate: same number of attributes and pairwise-agreeing types — the discipline every one of ∪, − and ∩ demands before it will evaluate.' },
    { term: 'set difference −', def: 'r − s — the tuples of r that are not in s; direction matters. On the roster: member mids − borrower mids = {m5}, Esha alone.' },
    { term: 'intersection ∩', def: 'r ∩ s — the tuples in both inputs; a derived convenience, since r ∩ s = r − (r − s).' },
    { term: 'cartesian product ×', def: 'r1 × r2 — every tuple of r1 concatenated with every tuple of r2, over the concatenated heading; |r1| · |r2| tuples. On the roster: member × loan = 25.' },
  ] },
]

// ---------------------------------------------------------------------------
// seat 22 part part-db22-c.ts
// ---------------------------------------------------------------------------

// part-db22-c.ts — seat 22, lesson 2.2 'The Relational Algebra, Proved', last third:
// the join engine (the 25-cell pairing grid, Cara doubled, Esha dropped), the
// composition and naming census (closure, equivalent queries, ρ and ←), then the quiz
// and the exercises. Registry: db22JoinSvg (body) plus the solution builders
// db22UnionBoardSvg, db22CompositionPipeSvg and db22SameCitySvg (exercise figures).

function db22JoinSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const m: [string, string, string][] = [
    ['m1', 'Ana', 'Pune'],
    ['m2', 'Bala', 'Delhi'],
    ['m3', 'Cara', 'Pune'],
    ['m4', 'Divya', 'Nashik'],
    ['m5', 'Esha', 'Delhi'],
  ]
  const cols: [string, string, string][] = [
    ['L1', 'm1', 'Sahib'],
    ['L2', 'm2', 'Ravan'],
    ['L3', 'm3', 'Vastra'],
    ['L4', 'm3', 'Ravan'],
    ['L5', 'm4', 'Sahib'],
  ]
  const sub: string[] = ['classic · 03-02', 'drama · 05-02', 'thriller · 03-02', 'drama · 12-02', 'classic · 12-02']
  const kept = ['1 tuple', '1 tuple', '2 tuples', '1 tuple', '0 — dropped']
  const gx = 132
  const gy = 84
  const cw = 106
  const ch = 44

  const header =
    `<text x="16" y="36" font-family="${font}" font-size="13" fill="#1e293b">member × loan — the pairing census: 5 × 5 = 25</text>` +
    `<text x="16" y="62" font-family="${font}" font-size="12" fill="#64748b">member rows ↓ · loan columns →</text>` +
    cols
      .map((c, j) => {
        const cx = gx + j * cw + cw / 2
        return (
          `<text x="${cx}" y="62" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">${c[0]} · ${c[1]} · ${c[2]}</text>` +
          `<text x="${cx}" y="76" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">${sub[j]}</text>`
        )
      })
      .join('') +
    `<text x="674" y="76" font-family="${font}" font-size="12" fill="#64748b">rows out</text>`

  const cells: string[] = []
  for (let i = 0; i < 5; i++) {
    for (let j = 0; j < 5; j++) {
      const x = gx + j * cw + 2
      const y = gy + i * ch + 2
      const cx = x + (cw - 4) / 2
      const cy = y + (ch - 4) / 2
      if (m[i][0] === cols[j][1]) {
        cells.push(
          `<rect x="${x}" y="${y}" width="${cw - 4}" height="${ch - 4}" rx="4" fill="#059669" fill-opacity="0.16" stroke="#059669" stroke-width="1.4"/>` +
          `<text x="${cx}" y="${cy + 4}" text-anchor="middle" font-family="${font}" font-size="12" fill="#059669" paint-order="stroke" stroke="#ffffff" stroke-width="3">${m[i][0]} = ${cols[j][1]}</text>`
        )
      } else {
        cells.push(
          `<rect x="${x}" y="${y}" width="${cw - 4}" height="${ch - 4}" rx="4" fill="#e2e8f0" fill-opacity="0.45" stroke="#94a3b8" stroke-width="0.8"/>` +
          `<circle cx="${cx}" cy="${cy}" r="1.6" fill="#94a3b8"/>`
        )
      }
    }
  }

  const rowLabels = m
    .map((r, i) => {
      const cy = gy + i * ch + ch / 2 + 4
      const ink = i === 4 ? '#dc2626' : '#1e293b'
      return (
        `<text x="16" y="${cy}" font-family="${font}" font-size="12" fill="${ink}">${r[0]} · ${r[1]} · ${r[2]}</text>` +
        `<text x="674" y="${cy}" font-family="${font}" font-size="12" fill="${i === 4 ? '#dc2626' : '#334155'}">${kept[i]}</text>`
      )
    })
    .join('')

  const eshaOutline = `<rect x="${gx + 1}" y="${gy + 4 * ch + 1}" width="${5 * cw - 2}" height="${ch - 2}" rx="4" fill="none" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="5 4"/>`

  const census =
    `<text x="380" y="326" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#1e293b">25 pairing cells · 5 survive (emerald) · 20 discarded (grey)</text>` +
    `<text x="380" y="346" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">Ana 1 · Bala 1 · Cara 2 · Divya 1 · Esha 0 — the per-row census of true pairings</text>` +
    `<text x="380" y="366" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">Cara’s two cells — the duplication witness · Esha’s outlined empty row — the drop-out witness</text>`

  return (
    `<svg viewBox="0 0 760 380" role="img" aria-label="The cartesian product member times loan as a five-by-five grid: rows are the member tuples Ana, Bala, Cara, Divya and Esha; columns are the five loan tuples L1 to L5; five emerald cells survive the mid test — Ana with L1, Bala with L2, Cara with L3 and L4, Divya with L5; Esha’s row is outlined in red with no survivor; the twenty grey cells are the discarded false pairings.">` +
    header +
    cells.join('') +
    rowLabels +
    eshaOutline +
    census +
    `</svg>`
  )
}

function db22UnionBoardSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const chip = (x: number, y: number, label: string, ink: string, hot: boolean): string =>
    `<rect x="${x}" y="${y}" width="36" height="24" rx="5" fill="${hot ? '#d97706' : ink}" fill-opacity="${hot ? 0.18 : 0.14}" stroke="${hot ? '#d97706' : ink}" stroke-width="1.2"/>` +
    `<text x="${x + 18}" y="${y + 16}" text-anchor="middle" font-family="${font}" font-size="12" fill="#1e293b">${label}</text>`
  const bandPanel = (x: number, y: number, w: number, h: number, bandInk: string, title: string): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<path d="M ${x} ${y + 20} L ${x} ${y + 8} Q ${x} ${y} ${x + 8} ${y} L ${x + w - 8} ${y} Q ${x + w} ${y} ${x + w} ${y + 8} L ${x + w} ${y + 20} Z" fill="${bandInk}"/>` +
    `<text x="${x + w / 2}" y="${y + 14}" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#ffffff">${title}</text>`

  const panelA =
    bandPanel(16, 44, 352, 84, '#2563eb', 'A — the borrowers: π mid (loan)') +
    ['m1', 'm2', 'm3', 'm4'].map((l, i) => chip(32 + i * 44, 78, l, '#2563eb', false)).join('') +
    `<text x="192" y="118" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">4 values — Cara’s double collapsed by the projection</text>`
  const panelB =
    bandPanel(16, 140, 352, 84, '#7c3aed', "B — the Delhi mids: π mid(σ city='Delhi'(member))") +
    ['m2', 'm5'].map((l, i) => chip(32 + i * 44, 174, l, '#7c3aed', false)).join('') +
    `<text x="192" y="214" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">2 values — Bala and Esha</text>`
  const unionPanel =
    bandPanel(384, 44, 360, 180, '#059669', 'A ∪ B — the shared mid counted once') +
    `<text x="564" y="78" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">every mid of either list, each exactly once</text>` +
    ['m1', 'm2', 'm3', 'm4', 'm5'].map((l, i) => chip(400 + i * 44, 88, l, '#059669', l === 'm2')).join('') +
    `<text x="564" y="140" text-anchor="middle" font-family="${font}" font-size="12" fill="#1e293b">m2 sits in BOTH lists — kept once, not twice</text>` +
    `<text x="564" y="160" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">4 + 2 = 6 would double him — the set holds 5</text>` +
    `<text x="564" y="180" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">the union covers all 5 members — Esha rides in through B</text>`

  const strip =
    `<text x="380" y="248" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#1e293b">A ∪ B = {m1, m2, m3, m4, m5} — 5 mids: every member either borrowed or lives in Delhi</text>` +
    `<text x="380" y="268" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">both inputs arity 1 — the arity gate opens for this union</text>`

  return (
    `<svg viewBox="0 0 760 280" role="img" aria-label="The union board: A the borrower mids m1, m2, m3, m4; B the Delhi mids m2 and m5; the union holds five mids m1 through m5 with the shared m2 highlighted and counted once — four plus two would be six, but the set keeps five; both inputs are arity-one mid lists, so the arity gate opens.">` +
    panelA +
    panelB +
    unionPanel +
    strip +
    `</svg>`
  )
}

function db22CompositionPipeSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const stage = (x: number, band: string, ink: string, rows: string[], tint: boolean[], badge: string): string => {
    const w = 212
    const y = 44
    const bar = 24
    const rH = 19
    const h = 150
    const body = rows
      .map((r, i) => {
        const ry = y + bar + 10 + i * rH
        const mark = tint[i] ? `<rect x="${x + 6}" y="${ry - 12}" width="${w - 12}" height="17" rx="3" fill="#059669" fill-opacity="0.12"/>` : ''
        return mark + `<text x="${x + 14}" y="${ry}" font-family="${font}" font-size="12" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">${r}</text>`
      })
      .join('')
    return (
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.2"/>` +
      `<path d="M ${x} ${y + bar} L ${x} ${y + 8} Q ${x} ${y} ${x + 8} ${y} L ${x + w - 8} ${y} Q ${x + w} ${y} ${x + w} ${y + 8} L ${x + w} ${y + bar} Z" fill="${ink}"/>` +
      `<text x="${x + w / 2}" y="${y + 16}" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#ffffff">${band}</text>` +
      body +
      `<text x="${x + w / 2}" y="${y + h - 10}" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#334155">${badge}</text>`
    )
  }

  const stage1 = stage(16, 'member ⋈ loan — on mid', '#2563eb', ['Ana · Sahib', 'Bala · Ravan', 'Cara · Vastra', 'Cara · Ravan', 'Divya · Sahib'], [true, false, false, false, true], '5 tuples')
  const stage2 = stage(272, "σ genre = 'classic'", '#7c3aed', ['Ana · Sahib · classic', 'Divya · Sahib · classic'], [false, false], '2 tuples')
  const stage3 = stage(528, 'π name', '#059669', ['Ana', 'Divya'], [false, false], '2 values')

  const arrows =
    `<line x1="232" y1="119" x2="262" y2="119" stroke="#d97706" stroke-width="1.6" marker-end="url(#db22cp-arr)"/>` +
    `<text x="248" y="106" text-anchor="middle" font-family="${font}" font-size="12" fill="#d97706">5 → 2</text>` +
    `<line x1="488" y1="119" x2="518" y2="119" stroke="#d97706" stroke-width="1.6" marker-end="url(#db22cp-arr)"/>` +
    `<text x="504" y="106" text-anchor="middle" font-family="${font}" font-size="12" fill="#d97706">2 → 2</text>`

  const strip =
    `<text x="380" y="222" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#1e293b">closure carries the pipe — every stage’s output is a relation, legal input to the next</text>` +
    `<text x="380" y="240" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">5 tuples → 2 tuples → 2 values — one composed expression, one answer: {Ana, Divya}</text>`

  return (
    `<svg viewBox="0 0 760 254" role="img" aria-label="The composition pipe: stage one, member join loan, five tuples — Ana-Sahib, Bala-Ravan, Cara-Vastra, Cara-Ravan, Divya-Sahib, with the classic rows tinted; stage two, sigma genre equals classic, two tuples; stage three, pi name, the two values Ana and Divya; amber arrows carry the counts five to two and two to two.">` +
    stage1 +
    stage2 +
    stage3 +
    arrows +
    `<defs><marker id="db22cp-arr" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L7,4 L0,8 Z" fill="#d97706"/></marker></defs>` +
    strip +
    `</svg>`
  )
}

function db22SameCitySvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const m: [string, string, string][] = [
    ['m1', 'Ana', 'Pune'],
    ['m2', 'Bala', 'Delhi'],
    ['m3', 'Cara', 'Pune'],
    ['m4', 'Divya', 'Nashik'],
    ['m5', 'Esha', 'Delhi'],
  ]
  const matches = ['1 match', '1 match', '1 match', '0 — alone', '1 match']
  const gx = 132
  const gy = 94
  const cw = 100
  const ch = 40

  const header =
    `<text x="16" y="34" font-family="${font}" font-size="13" fill="#1e293b">ρ a (member) × ρ b (member) — the same-city board</text>` +
    `<text x="16" y="56" font-family="${font}" font-size="12" fill="#64748b">a-side ↓</text>` +
    `<text x="132" y="56" font-family="${font}" font-size="12" fill="#64748b">b-side →</text>` +
    m
      .map((r, j) => {
        const cx = gx + j * cw + cw / 2
        return (
          `<text x="${cx}" y="72" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">${r[0]} · ${r[1]}</text>` +
          `<text x="${cx}" y="86" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">${r[2]}</text>`
        )
      })
      .join('') +
    `<text x="646" y="86" font-family="${font}" font-size="12" fill="#64748b">matches</text>`

  const cells: string[] = []
  for (let i = 0; i < 5; i++) {
    for (let j = 0; j < 5; j++) {
      const x = gx + j * cw + 2
      const y = gy + i * ch + 2
      const cx = x + (cw - 4) / 2
      const cy = y + (ch - 4) / 2
      if (i === j) {
        cells.push(
          `<rect x="${x}" y="${y}" width="${cw - 4}" height="${ch - 4}" rx="4" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="0.8" stroke-dasharray="3 2"/>` +
          `<text x="${cx}" y="${cy + 4}" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">self</text>`
        )
      } else if (m[i][2] === m[j][2]) {
        cells.push(
          `<rect x="${x}" y="${y}" width="${cw - 4}" height="${ch - 4}" rx="4" fill="#059669" fill-opacity="0.16" stroke="#059669" stroke-width="1.4"/>` +
          `<text x="${cx}" y="${cy + 4}" text-anchor="middle" font-family="${font}" font-size="12" fill="#059669" paint-order="stroke" stroke="#ffffff" stroke-width="3">share</text>`
        )
      } else {
        cells.push(
          `<rect x="${x}" y="${y}" width="${cw - 4}" height="${ch - 4}" rx="4" fill="#e2e8f0" fill-opacity="0.45" stroke="#94a3b8" stroke-width="0.8"/>` +
          `<circle cx="${cx}" cy="${cy}" r="1.6" fill="#94a3b8"/>`
        )
      }
    }
  }

  const rowLabels = m
    .map((r, i) => {
      const cy = gy + i * ch + ch / 2 + 4
      const ink = i === 3 ? '#dc2626' : '#1e293b'
      return (
        `<text x="16" y="${cy}" font-family="${font}" font-size="12" fill="${ink}">${r[0]} · ${r[1]} · ${r[2]}</text>` +
        `<text x="646" y="${cy}" font-family="${font}" font-size="12" fill="${i === 3 ? '#dc2626' : '#334155'}">${matches[i]}</text>`
      )
    })
    .join('')

  const legend =
    `<rect x="16" y="308" width="12" height="12" rx="3" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="0.8" stroke-dasharray="3 2"/>` +
    `<text x="34" y="318" font-family="${font}" font-size="12" fill="#64748b">self — excluded</text>` +
    `<rect x="170" y="308" width="12" height="12" rx="3" fill="#059669" fill-opacity="0.16" stroke="#059669" stroke-width="1"/>` +
    `<text x="188" y="318" font-family="${font}" font-size="12" fill="#64748b">shares a city — kept</text>` +
    `<rect x="360" y="308" width="12" height="12" rx="3" fill="#e2e8f0" fill-opacity="0.45" stroke="#94a3b8" stroke-width="0.8"/>` +
    `<text x="378" y="318" font-family="${font}" font-size="12" fill="#64748b">no match</text>`

  const census =
    `<text x="380" y="344" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#1e293b">9 city-matched cells − 5 self-pairs = 4 true sharings — kept by σ a.city = b.city ∧ a.mid ≠ b.mid</text>` +
    `<text x="380" y="362" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">π a.name over the survivors → {Ana, Cara, Bala, Esha} — Divya (Nashik) matches nobody</text>`

  return (
    `<svg viewBox="0 0 760 372" role="img" aria-label="The same-city board for the renamed self-pairing: member against member as a five-by-five grid; the diagonal holds the five excluded self-pairs; four emerald cells are the true city sharings — m1 with m3, m3 with m1, m2 with m5, m5 with m2; the remaining cells do not match; the projection of a-side names yields Ana, Cara, Bala and Esha.">` +
    header +
    cells.join('') +
    rowLabels +
    legend +
    census +
    `</svg>`
  )
}

export const blocks22c: Block[] = [
  { kind: 'para', text: 'Pair socks from the laundry basket — two socks make one pair when their patterns match. The join is that move, done on relations. The join begins as a compression of two operations you have already run. A **theta join** over predicate θ is $r \\bowtie_{\\theta} s = \\sigma_{\\theta}(r \\times s)$ — pair everything, then keep what the predicate passes. The **natural join**, written plainly $member \\bowtie loan$, is the everyday form: θ is taken to be equality on every attribute name the two schemas share — here mid — and the shared attribute is reported once instead of twice. So the natural join member ⋈ loan evaluates as: pair each of the 5 member rows with each of the 5 loan rows (25 candidates), keep the pairings where the mids agree, and print the merged heading (mid, name, city, film, genre, due) — 6 attributes, the product’s 7 with the twin mid columns welded into one.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — join (theta and natural)', text: 'The **theta join** $r \\bowtie_{\\theta} s$ is $\\sigma_{\\theta}(r \\times s)$: the product, selected. The **natural join** $r \\bowtie s$ takes θ to be equality on all attributes shared by the two schemas, and reports the shared attributes once. In five-year-old words: pair the socks, keep only the matching pairs, and let the matched pattern stand for both socks — written once, not twice. The join is the workhorse of multi-table asking — SQL’s FROM–WHERE machinery in one symbol.' },
  { kind: 'formula', name: 'Join — the product selected', latex: 'r \\bowtie_{\\theta} s \\;=\\; \\sigma_{\\theta}(r \\times s)', note: 'on the roster: 25 pairings in, 5 tuples out — the join is never the product.' },
  { kind: 'algorithm', title: 'The natural join step — member ⋈ loan on mid', lines: [
    { code: 'P ← member × loan', note: 'the pairing census: 5 × 5 = 25 candidate pairings under 7 attributes' },
    { code: 'P2 ← σ member.mid = loan.mid (P)', note: 'keep the true pairings only — Ana 1, Bala 1, Cara 2, Divya 1, Esha 0: 5 survive' },
    { code: 'merge the twin mid columns', note: 'the shared attribute prints once — the natural join’s economy: 7 attributes → 6' },
    { code: 'return P2', note: 'the output: 5 tuples under (mid, name, city, film, genre, due)' },
  ], note: 'the join is the product selected — count survivors per member row, and Esha’s zero is as loud as Cara’s two.' },
  { kind: 'para', text: 'Evaluate it row by row, and the two named witnesses fall out. Ana (m1) matches exactly one loan row — Sahib, classic, due 03-02 — so she lands once. Bala (m2) matches one — Ravan, drama, 05-02 — once. Cara (m3) matches two — Vastra (thriller, 03-02) and Ravan (drama, 12-02) — so she lands twice. Divya (m4) matches one — Sahib, classic, 12-02 — once. Esha (m5) matches none, so she lands zero times. The count: $1 + 1 + 2 + 1 + 0 = 5$ tuples, engine-checked, under the 6-attribute heading.' },
  { kind: 'table', caption: 'The result of member ⋈ loan — the natural join on mid — 5 tuples. Cara (m3) appears in two rows, the duplication witness; Esha (m5) appears in none, the drop-out witness; four distinct members joined, five rows resulted.', head: ['mid', 'name', 'city', 'film', 'genre', 'due'], rows: [
    ['m1', 'Ana', 'Pune', 'Sahib', 'classic', '03-02'],
    ['m2', 'Bala', 'Delhi', 'Ravan', 'drama', '05-02'],
    ['m3', 'Cara', 'Pune', 'Vastra', 'thriller', '03-02'],
    ['m3', 'Cara', 'Pune', 'Ravan', 'drama', '12-02'],
    ['m4', 'Divya', 'Nashik', 'Sahib', 'classic', '12-02'],
  ] },
  { kind: 'figure', caption: 'The cartesian product member × loan as a 5 × 5 board: 25 pairing cells, one per member row and loan row. The 5 emerald cells are the true pairings that survive the mid test — Ana 1, Bala 1, Cara 2, Divya 1; the 20 grey cells are discarded. Esha’s row is outlined in red and carries no survivor — the drop-out witness; Cara’s two cells are the duplication witness.', svg: db22JoinSvg() },
  { kind: 'para', text: 'Cara’s double deserves its own paragraph, because it teaches the join’s most-missed lesson. The result is a relation — a set — yet it holds Cara twice. The set law permits this, because the two tuples are *different*: they agree on mid, name and city but differ in film and due (Vastra against Ravan, 03-02 against 12-02). The set discipline collapses identical tuples only. It never merges tuples that merely share a member. So a join can return more rows than one of its inputs has — one member row met two loan rows and became two result rows. The join is not a lookup. It is a pairing, and pairing multiplies.' },
  { kind: 'para', text: 'Esha’s zero teaches the opposite lesson. She is a member — five tuples in the member relation, Esha among them — and she is absent from the join, because no pairing of hers survives the mid test. The join answered “which members have a loan, with the loan’s details,” and it answered correctly. But it silently lost the loanless, and a report that must show every member would be wrong to use it bare. The repair — an outer join that keeps Esha with nulls where her loans would be — belongs to a later chapter of this book. The honest habit now is to notice the drop. The join is the product *selected*, and selection can only keep what is there.' },
  { kind: 'callout', tone: 'warn', title: 'The counting trap: 25 is not 5', text: 'Three different numbers live inside this one operation, and examinations shuffle them for sport. The product member × loan is 25. The join member ⋈ loan is 5. And the join’s 5 is not “the members who borrowed, counted once”: four distinct members appear (m1, m2, m3, m4), but Cara’s two loans make five rows. Product 25, join 5, distinct joiners 4 — say all three before answering any question that contains the word *join*.' },
  { kind: 'example', title: 'Illustration 2. Walk the join against the product.', steps: [
    'Take the product first: $member \\times loan$ pairs each of the 5 member rows with each of the 5 loan rows — $5 \\times 5 = 25$ candidate pairings, most of them false.',
    'So, count each member row’s true pairings: Ana (m1) matches only the Sahib classic row — 1; Bala (m2) matches only Ravan — 1; Cara (m3) matches Vastra and Ravan — 2; Divya (m4) matches only the Sahib row due 12-02 — 1; Esha (m5) matches nothing — 0.',
    'Now, select: $\\sigma_{member.mid = loan.mid}(member \\times loan)$ keeps exactly those 5 pairings and discards the other $25 - 5 = 20$.',
    'Check the survivors: $1 + 1 + 2 + 1 + 0 = 5$ tuples under the merged heading (mid, name, city, film, genre, due) — Cara in two rows, Esha in none.',
    'Hence the join census: 25 pairings → 5 tuples, Cara doubled and Esha dropped — the join is the product selected, and both witnesses are engine-checked.',
  ], answer: 'member ⋈ loan = 5 tuples: Ana 1, Bala 1, Cara 2, Divya 1, Esha 0 — of 25 pairings, 5 true.' },
  { kind: 'para', text: 'Stand back, and the join’s shape is general. Its result can never exceed the product — selection only removes. And each left row contributes exactly as many result rows as it has matches on the right: zero, one, two, as many as it has loans. That “as many as” is why the join is the workhorse under every multi-table ask. SQL’s FROM and WHERE are this operation in industry dress — chapter 3 opens that door; this lesson only names it. What matters here is what the join is *made of*: a product and a selection, two operations from this lesson, composed. Which is the cue for the section that was promised all along.' },
  { kind: 'heading', text: 'Composing and Naming: the Closure Law at Work' },
  { kind: 'para', text: 'Closure was stated in the opening as a law; now watch it work. A recipe can start from yesterday’s stew: cook it down, season it, serve — and every step still handles food. The film club’s everyday ask — *the names of members with a classic DVD out* — crosses both tables, filters by truth, and trims to relevance: three operations, one expression, $\\pi_{name}(\\sigma_{genre=\\text{classic}}(member \\bowtie loan))$. Evaluate inside-out: the join delivers 5 tuples (the census above). The selection keeps the classic rows — Ana’s Sahib (03-02) and Divya’s Sahib (12-02), 2 tuples. The projection keeps the name column — {Ana, Divya}, 2 values. Five to two to two, and at no stage did any operation receive anything but a relation. That is the whole trick: because every output is a relation, every output can be the next input, and arbitrarily deep nestings are just expressions.' },
  { kind: 'callout', tone: 'theorem', title: 'Theorem — the closure law', text: 'Every operation of the relational algebra maps relations — one or two — to a relation. Therefore algebra operations compose into algebra expressions without limit, exactly as arithmetic operations compose, and any expression’s result may itself be an argument. Engine-checked: the algebra composes — every output feeds the next operation. This is not a convenience; it is the property that makes the algebra a query language.' },
  { kind: 'para', text: 'Composition brings a freedom beginners rarely expect: the same ask usually has more than one correct expression. Compare $\\sigma_{city=\\text{Pune}}(member \\bowtie loan)$ — join everything, then keep Pune — with $(\\sigma_{city=\\text{Pune}}(member)) \\bowtie loan$ — keep Pune first, then join. Both evaluate to the same 3 tuples on our roster: Pune’s members are Ana and Cara, and their pairings number $1 + 2 = 3$. When a predicate touches only one input’s attributes, the selection commutes with the join, and the equivalence holds in general, not just on this roster. The industry consequence is enormous. The engine may evaluate whichever shape is cheaper — filter 5 tuples then pair, rather than pair 25 then filter. A query optimizer is, at heart, a machine that rewrites your expression into an equivalent one it likes better. The algebra is silent about storage throughout: no index is named, no file is read. That silence bottoms out in the Operating Systems book’s file systems — and it is exactly what leaves the engine free to plan beneath the mathematics.' },
  { kind: 'para', text: 'Deep expressions create a naming problem, and the algebra solves it with honest bookkeeping. Think of identical twins on the first day of school: until each wears a name tag, the register cannot tell them apart. The result of $member \\bowtie loan$ has no name you can use in the next operation — and worse, some expressions need the *same* relation twice, where the plain product would collide with itself: member × member cannot even name its columns, two mid columns with nothing to tell them apart. The **rename** operator ρ fixes both — it is the name tag: $\\rho_{x}(E)$ returns the result of expression E under the name x, and the longer form $\\rho_{x}(A_1, \\ldots, A_n)(E)$ renames the attributes too. Rename changes names and never tuples — the same set under a new label — and it adds no power, only reference: after it, $\\rho_{a}(member) \\times \\rho_{b}(member)$ can say a.mid against b.mid and mean something.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — rename', text: 'For an expression $E$ of arity $n$: $\\rho_{x}(E)$ is E’s result under the relation name x, and $\\rho_{x}(A_1, \\ldots, A_n)(E)$ also renames the attributes to $A_1, \\ldots, A_n$. In five-year-old words: stick a fresh name tag on the box — nothing inside moves, but everyone can now call the box by name. Rename never changes a tuple — it changes what the next operation may call things.' },
  { kind: 'para', text: 'The final piece of bookkeeping is not an operation on relations at all, but a notation for writing long queries readably. Cook from written-out steps: one card per stage, and the last card is the dish — that is **assignment**, written ←. It binds the result of an expression to a temporary relation variable: it works like assignment in a programming language, and it lets a query be written as a short sequential program — assign the stages, display the last line. Two disciplines keep it honest. Assignments go to temporaries only: assigning to a permanent relation is a database modification, a different animal entirely. And the assignment adds no power to the algebra — anything writable with ← was already writable as one nested expression. It is convenience, and it is exactly the convenience a long expression wants.' },
  { kind: 'algorithm', title: 'The assignment program — the loanless census, written readably', lines: [
    { code: 'all_mids ← π mid (member)', note: 'a temporary: the 5 member mids' },
    { code: 'borrowers ← π mid (loan)', note: 'a temporary: the 4 borrower mids — Cara’s double collapsed by the projection' },
    { code: 'all_mids − borrowers', note: 'the displayed line: {m5} — Esha alone, the loanless witness' },
  ], note: 'the first two lines evaluate silently and name their results; only the final line’s relation is the query’s answer — and the same census was one nested expression all along.' },
  { kind: 'para', text: 'So the census of names, stated honestly, because the algebra never lets a name lie: **ρ renames** — a relation, or an expression’s result, under a new label, attributes included when needed; **← names temporaries** — stages of a computation bound to variables for readability. Neither touches a tuple; both exist so that the next expression can refer to what the last one produced. The engine-checked pin says it in seven words: rho renames, the assignment arrow names temporaries — both named honestly.' },
  { kind: 'para', text: 'The lesson promised *proved*, and the census is now complete enough to print as one table. Every operation was run on the film club’s own two relations; every count was checked by the engine before it was written; and the two witnesses — Cara doubled, Esha dropped — were computed, not asserted. Read the table as the lesson’s receipt.' },
  { kind: 'table', caption: 'The lesson’s receipt — every operation computed on the pinned film-club roster, every count engine-checked.', head: ['operation', 'expression on the roster', 'engine-checked result'], rows: [
    ['selection σ', 'σ city = Pune (member)', '2 tuples — Ana, Cara'],
    ['selection σ', 'σ city = Delhi (member)', '2 tuples — Bala, Esha'],
    ['projection π', 'π name (member)', '5 values — no collapse'],
    ['projection π', 'π city (member)', '3 values — the 5-to-3 collapse'],
    ['projection π', 'π genre (loan)', '3 values — classic, drama, thriller'],
    ['union ∪', 'the Pune mids ∪ the Delhi mids', '4 mids — m1, m2, m3, m5'],
    ['difference −', 'π mid (member) − π mid (loan)', '{m5} — Esha alone'],
    ['product ×', 'member × loan', '25 tuples — 5 × 5'],
    ['join ⋈', 'member ⋈ loan (on mid)', '5 tuples — Cara 2, Esha 0'],
  ] },
  { kind: 'para', text: 'Where this sits in the book’s arc. The algebra is the procedural half of the relational model’s query mathematics. Lesson 2.3 builds the declarative mirror — the relational calculus, where you describe the loans you want (the same two 03-02 films will appear, asked for without any operation order), and a completeness equivalence guarantees that everything sayable in one notation is sayable in the other. Chapter 3 then hands the mathematics an industrial voice: every expression of this lesson has an SQL counterpart, and learning SQL will be, in large part, recognizing this algebra under new keywords. And for the examination ledger — GATE CSE Section 9 and UGC NET Unit 4 — the walked expressions of this lesson *are* the standing question form: two small relations, six symbols, honest counting.' },
  { kind: 'callout', tone: 'exam', title: 'The standing S9 set, and its distractor factory', text: 'Relational-algebra questions on GATE CSE Section 9 and UGC NET Unit 4 hand you two small relations and ask for an expression’s value or a count. The distractor factory has three favorite products: the product count where the join count belongs (25 for 5), the un-deduplicated projection count (5 for 3), and the once-per-member count where the join duplicates (4 for 5). This lesson’s receipt table is the antidote — rehearse it until each count arrives with its witness attached.' },
  { kind: 'terms', items: [
    { term: 'theta join ⋈θ', def: 'r ⋈θ s = σθ(r × s) — the product, selected by the predicate θ; the general form.' },
    { term: 'natural join ⋈', def: 'equality on the shared attribute names, the shared attribute reported once; on the roster: member ⋈ loan = 5 tuples, Cara doubled, Esha dropped.' },
    { term: 'rename ρ', def: 'ρx(E) — the result of E under the name x, attributes renameable too; changes names, never tuples.' },
    { term: 'assignment ←', def: 'temp ← expression — binds a temporary relation variable; a readability device that adds no power.' },
  ] },
  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'On the pinned member roster, what does σ city = ‘Pune’ (member) return?', options: [
      '1 tuple — only Ana, because Pune keeps one row per city',
      '3 tuples — Ana, Cara and Divya',
      '2 tuples — Ana (m1) and Cara (m3), whole rows under (mid, name, city)',
      '4 tuples — everyone except Divya',
      '5 tuples — the entire roster, because selection never drops rows',
    ], answer: 2, explain: 'The predicate city = ‘Pune’ tests each of the 5 tuples. Exactly Ana’s (m1) and Cara’s (m3) hold, so 2 whole tuples survive — the engine-checked pin. The 1-tuple option undercounts: it would take an added conjunct such as ∧ name ≠ ‘Ana’ to lose Ana. The 3-tuple option smuggles in Divya, who lives in Nashik, not Pune. The 4-tuple option is the ∨ census (city = ‘Pune’ ∨ city = ‘Delhi’) or the union census — a different operation entirely. The 5-tuple option denies selection its purpose: σ exists precisely to drop the rows that fail.' },
    { q: 'π city (member) collapses the 5 member tuples to how many values — and why?', options: [
      '2 values, because two members live in Pune',
      '4 values, because four members have borrowed',
      '5 values, one per tuple — projection never changes counts',
      '3 values — Pune, Delhi, Nashik: the set discipline collapses the repeats',
      '1 value, because every member shares one city',
    ], answer: 3, explain: 'The city column stores 5 values — Pune, Delhi, Pune, Nashik, Delhi — but a relation is a set, so π city keeps each distinct value once: 3 values, the 5-to-3 collapse witness, engine-checked. The 2-value option forgets Nashik, where Divya lives alone. The 4-value option confuses projection with the borrower census. The 5-value option describes a multiset — the formal algebra deduplicates, and SQL’s duplicate story is chapter 3’s. The 1-value option would need every member in one city. The collapse is the set law made visible.' },
    { q: 'How many tuples does the cartesian product member × loan contain?', options: [
      '5 tuples — the product pairs each member with the right loan',
      '10 tuples — the sum 5 + 5',
      '20 tuples — the discarded false pairings',
      '6 tuples — one per column of the joined heading',
      '25 tuples — every member row beside every loan row, 5 × 5',
    ], answer: 4, explain: 'The product is indiscriminate: it welds every member tuple to every loan tuple. That gives 5 × 5 = 25 pairings, true and false alike — the pairing census. The 5-tuple option reports the JOIN — the classic trap; the join is the product selected, 25 → 5. The 10-tuple option adds where the operation multiplies. The 20-tuple option counts only the discarded false pairings, 25 − 5. The 6-tuple option misreads the natural join’s attribute count (6 columns after the twin mid columns merge) as a tuple count.' },
    { q: 'In member ⋈ loan — the natural join on mid — which member appears twice in the result, and why?', options: [
      'Ana (m1), because Sahib is a classic',
      'Cara (m3), because she carries two loans — Vastra and Ravan',
      'Bala (m2), because Ravan is a drama',
      'Divya (m4), because her loan is due 12-02',
      'Esha (m5), because she has no loan at all',
    ], answer: 1, explain: 'The join keeps one result row per matching loan row. Cara (m3) holds two loans — Vastra (thriller, 03-02) and Ravan (drama, 12-02) — so her single member row pairs with two loan rows and lands twice: the duplication witness. The two result tuples are different (they differ in film and due), so the set law does not merge them. Ana, Bala and Divya each hold exactly one loan, so each lands once. Esha holds none — she is not doubled but dropped, 0 rows: the drop-out witness. The genre and due-date facts quoted in the distractors are true but irrelevant to doubling.' },
    { q: 'π mid (member) − π mid (loan) evaluates to —', options: [
      '{m5} — Esha alone, the member holding no loan',
      '{m4} — Divya alone, the loanless member',
      '∅ — the empty relation, because every member has borrowed',
      '{m1, m3} — the Pune mids, both active borrowers',
      '{m2, m5} — the Delhi mids',
    ], answer: 0, explain: 'The member mids number 5 (m1 through m5). The borrower mids number 4 after π collapses Cara’s double (m1, m2, m3, m4). The difference keeps the mids that never borrowed: {m5} — Esha alone, the loanless witness, engine-checked. The {m4} option slanders Divya, who holds Sahib (classic, due 12-02). The empty option would require every member to have borrowed — Esha breaks it. The {m1, m3} option is the Pune mid list — the answer to an intersection question, not a difference. The {m2, m5} option is the Delhi mid list, which contains the true answer plus one borrower too many.' },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Compute σ genre = ‘drama’ (loan) on the pinned loan roster: how many tuples, and which films?', solution: [
        'Take the loan roster as pinned: 5 tuples — Sahib (m1, classic, 03-02), Ravan (m2, drama, 05-02), Vastra (m3, thriller, 03-02), Ravan (m3, drama, 12-02), Sahib (m4, classic, 12-02).',
        'So, test the predicate genre = ‘drama’ on each tuple in turn: only the second and fourth rows hold.',
        'Now, read the survivors whole: (m2, Ravan, drama, 05-02) and (m3, Ravan, drama, 12-02) — Bala’s row and one of Cara’s two.',
        'Check the heading: σ keeps (mid, film, genre, due) untouched — the cardinality falls 5 → 2 while the degree stays 4.',
        'Hence σ genre = ‘drama’ (loan) = 2 tuples, both Ravan rows — one held by Bala, one by Cara.',
      ], answer: '2 tuples — (m2, Ravan, drama, 05-02) and (m3, Ravan, drama, 12-02).' },
      { q: 'Let A = π mid (loan) — the borrower mids — and B = π mid (σ city = ‘Delhi’ (member)). Compute A ∪ B, and explain why the count is not 6.', solution: [
        'Take A first: the loan mid column reads m1, m2, m3, m3, m4, and π collapses Cara’s double — A = {m1, m2, m3, m4}, 4 values, arity 1.',
        'So, take B: σ city = ‘Delhi’ (member) keeps Bala (m2) and Esha (m5), and π mid gives B = {m2, m5} — 2 values, arity 1.',
        'Now, pass the arity gate: both inputs are mid lists of degree 1, so the union is legal.',
        'Check the members: m1, m3 and m4 live only in A; m5 lives only in B; m2 lives in BOTH — and the union keeps a shared value exactly once.',
        'Hence A ∪ B = {m1, m2, m3, m4, m5} — 5 mids, not 4 + 2 = 6: the shared m2 is counted once, the set discipline at work.',
      ], answer: 'A ∪ B = {m1, m2, m3, m4, m5} — 5 values; the shared m2 is counted once.', figures: [
        { caption: 'The union board: A the borrower mids (4) and B the Delhi mids (2) united to 5 mids, the shared m2 highlighted and counted once — both inputs arity 1, so the arity gate passes.', svg: db22UnionBoardSvg() },
      ] },
    ] },
    { level: 'L2', questions: [
      { q: 'Compute π name (σ genre = ‘classic’ (member ⋈ loan)) — the names of members with a classic DVD out.', solution: [
        'Take the join first: member ⋈ loan on mid pairs each member row with its matching loan rows — Ana 1, Bala 1, Cara 2, Divya 1, Esha 0 — 5 tuples under (mid, name, city, film, genre, due).',
        'So, apply σ genre = ‘classic’: only the classic rows survive — Ana’s Sahib row (03-02) and Divya’s Sahib row (12-02); Cara’s rows are thriller and drama, so both fall.',
        'Now, apply π name: keep the name column alone — Ana and Divya, 2 values.',
        'Check the closure discipline: each stage ate a relation and returned one — 5 tuples → 2 tuples → 2 values — which is exactly why the three stages could compose into a single expression.',
        'Hence the pipe’s census is 5 → 2 → 2, and the answer is {Ana, Divya}.',
      ], answer: '{Ana, Divya} — 2 names; the pipe runs 5 tuples → 2 tuples → 2 values.', figures: [
        { caption: 'The composition pipe: member ⋈ loan (5 tuples, the classic rows tinted) → σ genre = ‘classic’ (2 tuples) → π name (2 values) — every stage’s output is a relation, so the pipe never breaks.', svg: db22CompositionPipeSvg() },
      ] },
      { q: 'Two students write the same ask differently: E1 = σ city = ‘Pune’ (member ⋈ loan) and E2 = (σ city = ‘Pune’ (member)) ⋈ loan. Do they agree on the roster? Count both.', solution: [
        'Take E1 from the inside out: member ⋈ loan = 5 tuples by the join census — Ana 1, Bala 1, Cara 2, Divya 1, Esha 0.',
        'So, filter after the join: only Pune rows survive — Ana’s 1 row and Cara’s 2 rows — 3 tuples.',
        'Now, take E2 the pushed-down way: σ city = ‘Pune’ (member) keeps {m1 Ana, m3 Cara}, 2 tuples, and joining with loan gives m1 × 1 loan plus m3 × 2 loans — 3 tuples.',
        'Check: both expressions deliver the same 3 tuples, tuple for tuple — the Pune pairings only.',
        'Hence E1 and E2 agree: a predicate over member’s attributes commutes with the join. The push-down form is the query optimizer’s favourite lever — filtering 5 tuples before pairing beats pairing 25 and filtering after.',
      ], answer: 'Both give 3 tuples — the expressions are equivalent (in general, for predicates over one side); the push-down form is the cheaper evaluation.' },
    ] },
    { level: 'L3', questions: [
      { q: 'Use the rename operator ρ to find, in one expression, the members who live in the same city as some other member.', solution: [
        'Take the two scans first: the member relation must appear twice — once as the seeker, once as the neighbour — and the bare product member × member is ambiguous, two mid columns with nothing to tell them apart.',
        'So, rename: ρ a (member) × ρ b (member) gives 25 pairings under honest attribute names — a.mid, a.name, a.city beside b.mid, b.name, b.city.',
        'Now, select the true sharings: σ a.city = b.city ∧ a.mid ≠ b.mid keeps pairings where the cities agree but the members differ. The five self-pairs on the diagonal are excluded, and Divya, alone in Nashik, has nothing to keep.',
        'Check the count: the city-matched cells number 9 on the 5 × 5 board — the 5 self-pairs plus 4 true sharings — so the ∧ conjunct leaves 4 tuples: (m1, m3), (m3, m1), (m2, m5), (m5, m2).',
        'Hence π a.name over the survivors gives {Ana, Cara, Bala, Esha} — 4 names, and Divya shares her city with no one.',
      ], answer: '4 tuples survive the selection — π a.name gives {Ana, Cara, Bala, Esha}; Divya (Nashik) matches nobody.', figures: [
        { caption: 'The same-city board: ρ a (member) × ρ b (member) as a 5 × 5 grid — 9 city-matched cells, of which 5 are the excluded self-pairs on the diagonal; the 4 emerald cells off the diagonal are the true sharings.', svg: db22SameCitySvg() },
      ] },
      { q: 'Write the ask “the names of members with a classic loan due 12-02” as a sequential program using the assignment operation ←, and give the answer.', solution: [
        'Take the loan side first, with a compound predicate: σ due = ‘12-02’ ∧ genre = ‘classic’ (loan). Of the two 12-02 rows (Cara’s Ravan drama and Divya’s Sahib classic), only Divya’s row holds — so d2 ← that row: 1 tuple.',
        'So, join with the membership: j ← member ⋈ d2 — m4 pairs with Divya’s row, giving 1 tuple (m4, Divya, Nashik, Sahib, classic, 12-02).',
        'Now, project the answer: π name (j) = {Divya} — 1 value.',
        'Check the census: 1 loan row → 1 join tuple → 1 name; the assignments named the temporaries d2 and j honestly, and only the final line is displayed.',
        'Hence the program’s answer is Divya — and note the honesty: the assignment added convenience (two readable temporaries) but no power, since the same ask was one nested expression all along.',
      ], answer: '{Divya} — 1 name; the temporaries d2 and j carry the stages, and π name (j) is the displayed line.' },
    ] },
  ] },
]

// ---------------------------------------------------------------------------
// Lesson 2.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson22: Lesson = {
  id: 'db-relational-algebra-proved',
  number: '2.2',
  title: 'The Relational Algebra, Proved',
  concepts: [
    'the unary pair: σ selection — Pune 2 (Ana, Cara), Delhi 2 (Bala, Esha), predicates compounding with ∧ ∨ ¬',
    'π projection — name 5 values, city the 5-to-3 collapse (Pune, Delhi, Nashik), genre 3 — the set-dedup witness',
    'the set operations: ∪ the union 4 (m1, m2, m3, m5) under the arity discipline; − the difference {m5}, Esha the alone witness',
    '× the cartesian product 25 (5 × 5) and ⋈ the natural join 5 — Cara doubled (the duplication witness), Esha dropped (the drop-out witness)',
    'the closure law: every output a relation again — π over σ over ⋈ composes like arithmetic',
    'ρ the rename and ← the assignment: temporaries named honestly, the expression census proved on the club',
  ],
  objectives: [
    'you can walk σ and π on the member relation, tuple by tuple',
    'you can price the union’s arity gate and the difference’s direction',
    'you can compute the product 25 and the join 5 against each other',
    'you can compose a three-stage expression and name every temporary',
    'you can recite the closure law and say why it makes the algebra a query language',
  ],
  prerequisites: [
    'db-relations-tuples-keys',
    'db-schemas-instances-data-models',
  ],
  sources: [
    'cs-db-sks7e-ch2',
    'cs-db-gate-s9',
  ],
  blocks: [...blocks22a, ...blocks22b, ...blocks22c],
}

import type { Block } from '../../../src/data/library/types'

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
  { kind: 'para', text: 'The unary pair met its boundary: merging is not its business. The algebra’s merging operations are the binary set operations — **union** ∪, **set difference** −, and **intersection** ∩, which arrives shortly as a derived convenience — and they operate on two relations at once. They are exactly the set operations you already know from mathematics — the Mathematics shelf’s Set Theory book owns their laws — relocated from sets of elements to sets of tuples. But relocating them forces one new discipline, and the discipline has a name worth learning cold: the inputs must be **union-compatible**, which working programmers call the arity gate.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — union, and the arity gate', text: 'The **union** $r \\cup s$ is the set of tuples in $r$, in $s$, or in both. The operation is legal only when $r$ and $s$ are **union-compatible**: the two relations have the same number of attributes — the same **arity** — and, attribute by attribute, the types agree. Same arity is the gate’s first check; type agreement is its second. Union, difference and intersection all pass through the same gate.' },
  { kind: 'formula', name: 'Union', latex: 'r \\cup s \\;=\\; \\{\\, t \\mid t \\in r \\;\\vee\\; t \\in s \\,\\}', note: 'both inputs must pass the arity gate — and the result is a set: a tuple shared by both inputs lands once.' },
  { kind: 'para', text: 'Run the census. The Pune mids and the Delhi mids are each one selection-and-projection away: $A = \\pi_{mid}(\\sigma_{city=\\text{Pune}}(member))$ evaluates to {m1, m3} — a 2-value relation of arity 1 — and $B = \\pi_{mid}(\\sigma_{city=\\text{Delhi}}(member))$ to {m2, m5}, also arity 1. Both are mid lists, so the gate opens, and $A \\cup B$ holds {m1, m2, m3, m5} — 4 mids, engine-checked. The count deserves a second look: $2 + 2 = 4$ here only because the lists are disjoint, and they are disjoint because a member has exactly one home city — no mid can be both a Pune mid and a Delhi mid. Had the lists overlapped, the union would still have counted the shared mid once. The census of a union is never the sum of the censuses unless the inputs are disjoint; that “never the sum” is the set law charging rent, and examinations collect on it constantly.' },
  { kind: 'table', caption: 'The union census on the roster — two arity-1 mid lists, disjoint, so the count is the sum: 2 + 2 = 4, and the shared-attribute heading of each list keeps the gate open.', head: ['expression', 'values', 'count'], rows: [
    ['A — the Pune mids', 'm1, m3', '2'],
    ['B — the Delhi mids', 'm2, m5', '2'],
    ['A ∪ B', 'm1, m2, m3, m5', '4 — disjoint, so the sum holds'],
  ] },
  { kind: 'para', text: 'Why the gate exists is easier to remember than the gate itself. A relation is not a bag of rows; it is a set of tuples *under a heading* — each column means something. If union were allowed to marry member (arity 3: mid, name, city) with loan (arity 4: mid, film, genre, due), a result tuple would have either three values or four, and no heading could name its columns — the third column of the left input names a city while the right input’s third names a genre. The union of member and loan is not merely a bad idea; it is not an expression in this language at all. The same gate guards difference and intersection: all three operations stack tuples vertically, and vertically stacked tuples must have the same shape.' },
  { kind: 'callout', tone: 'insight', title: 'The arity gate is a typing discipline', text: 'Union, difference and intersection require union-compatible inputs: same arity, pairwise-agreeing attribute types. This is not a stylistic preference — it is what makes each result interpretable under a single heading. On the roster: the 4-mid union above passes the gate (arity 1 against arity 1), while member ∪ loan (arity 3 against arity 4) is refused at it — the arity discipline, engine-checked.' },
  { kind: 'para', text: 'Set difference is the algebra’s subtraction: $r - s$ keeps the tuples in $r$ that are not in $s$, and it passes through the same gate. The film club’s most useful difference answers a question every rental business asks — *which members hold nothing out right now?* Project both sides to mid lists and subtract: $\\pi_{mid}(member)$ is the 5 mids {m1, m2, m3, m4, m5}; $\\pi_{mid}(loan)$ reads the loan mid column — m1, m2, m3, m3, m4 — and, being a projection, collapses Cara’s double to a single m3, holding {m1, m2, m3, m4}. The difference keeps exactly the mids that never borrowed: {m5}. Esha alone has no DVD out — one member, engine-checked, the loanless witness.' },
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
  { kind: 'para', text: 'Difference is honest in one more way worth pausing on: it has a direction, and reversing it asks a different question. $\\pi_{mid}(loan) - \\pi_{mid}(member)$ — the borrowers who are not members — is empty on our roster, and it is empty for a principled reason: every loan’s mid exists in member, which is exactly the referential-integrity discipline lesson 2.1 installed and lesson 2.4 will name as a foreign key. The forward difference finds Esha; the reverse difference finds nothing, and the nothing is itself a fact the algebra has now computed.' },
  { kind: 'callout', tone: 'warn', title: 'Difference is not commutative', text: '$r - s$ and $s - r$ are different queries with different answers: on the roster, member mids minus borrower mids is {m5} (Esha, the loanless member), while borrower mids minus member mids is empty — every borrower is a member, which is referential integrity doing its work. Examinations love the reversed difference; before answering, always ask which side of the $-$ the question’s leftovers live on.' },
  { kind: 'para', text: 'Intersection rounds out the trio: $r \\cap s$ keeps the tuples in both inputs, under the same union-compatibility gate. On the roster, the borrowers who are also Pune residents are $\\pi_{mid}(loan) \\cap \\pi_{mid}(\\sigma_{city=\\text{Pune}}(member))$ = {m1, m2, m3, m4} ∩ {m1, m3} = {m1, m3} — 2 mids: Ana and Cara both hold DVDs out. Check the other pairing for contrast: the Pune mids and the Delhi mids are disjoint, so their intersection is empty. And here is the quiet surprise — the algebra does not actually need intersection as a primitive, because difference can build it, twice over.' },
  { kind: 'equation', latex: 'r \\cap s \\;=\\; r - (r - s)', note: 'intersection is difference done twice: remove from r everything that is not shared, and what remains is exactly the shared tuples. ∩ is convenience, not power — the algebra’s primitive set stays small.' },
  { kind: 'para', text: 'Three operations, one law. Union merges, difference removes, intersection double-checks — and every one of them returns a set, so a tuple shared by both inputs lands exactly once in the union and is judged once in each difference. The discipline you watched bite the projection — the 5-to-3 city collapse — is the same law wearing three more coats. That consistency is not decoration: it is why these operations can be reasoned about, and why an algebraic equivalence proved once holds everywhere.' },
  { kind: 'figure', caption: 'The set-operation board on the roster. Left: A the Pune mids {m1, m3} united with B the Delhi mids {m2, m5} — the union census 4, the lists disjoint so 2 + 2 holds. Right: the loanless census — the 5 member mids minus the 4 borrower mids leaves {m5}, Esha alone. Below: the arity gate — an arity-1 union passes; member ∪ loan, arity 3 against arity 4, is refused.', svg: db22SetOpsSvg() },
  { kind: 'para', text: 'The set operations stack tuples vertically — they merge lists of like-shaped rows. But the film club’s central question is horizontal: *member facts and loan facts live in different tables, and the interesting rows pair one of each.* Who is renting what? No vertical stack can answer that. The algebra needs an operation that walks two relations side by side and pairs their tuples — and once you have seen that operation’s honest, indiscriminate bulk, you will understand why the section after it exists to civilize it.' },
  { kind: 'heading', text: 'The Product and the Join: 25 Pairings, 5 Survivors' },
  { kind: 'para', text: 'The **cartesian product** of relations $r_1$ and $r_2$, written $r_1 \\times r_2$, concatenates the two schemas into one longer heading and then, for every tuple of $r_1$ and every tuple of $r_2$, concatenates the two tuples into one longer tuple under that heading. One deliberate refinement separates it from the product of raw sets: the mathematical product would build ordered pairs $(t_1, t_2)$, while the relational product welds each pair into a single flat tuple. If $r_1$ holds $n_1$ tuples and $r_2$ holds $n_2$, the product holds $n_1 \\times n_2$ of them — every pairing, true or false, relevant or absurd.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — cartesian product', text: 'For relations $r_1(R_1)$ and $r_2(R_2)$, the **cartesian product** $r_1 \\times r_2$ is the relation over the concatenated schema $R_1 R_2$ that contains, for every tuple $t_1$ of $r_1$ and every tuple $t_2$ of $r_2$, the concatenated tuple $t_1 t_2$. Its cardinality is $|r_1| \\cdot |r_2|$ — on the roster, 5 × 5 = 25.' },
  { kind: 'formula', name: 'Product cardinality', latex: '|\\, r_1 \\times r_2 \\,| \\;=\\; |r_1| \\cdot |r_2|', note: 'on the roster: 5 × 5 = 25 tuples — every member row beside every loan row, matched or not.' },
  { kind: 'para', text: 'One discipline before the census. The two schemas here share an attribute name — mid appears in both member and loan — and the product must be able to tell the two mids apart. The convention attaches the source relation’s name, giving the product the 7-attribute heading (member.mid, name, city, loan.mid, film, genre, due). The convention also quietly requires the two arguments to carry distinct relation names, which becomes a real problem the moment we want member beside member — and is exactly why the rename operation ρ exists, in the lesson’s final section. Count the census now: the product’s degree is $3 + 4 = 7$, and its cardinality is $5 \\times 5 = 25$.' },
  { kind: 'table', caption: 'Three of the 25 pairings in member × loan — one true, two false. The product keeps all 25 with perfect indifference; truth content is not its business.', head: ['member.mid', 'name', 'city', 'loan.mid', 'film', 'genre', 'due'], rows: [
    ['m1', 'Ana', 'Pune', 'm1', 'Sahib', 'classic', '03-02'],
    ['m1', 'Ana', 'Pune', 'm2', 'Ravan', 'drama', '05-02'],
    ['m5', 'Esha', 'Delhi', 'm3', 'Vastra', 'thriller', '03-02'],
  ] },
  { kind: 'para', text: 'Read those three rows again, because the product’s character is all there. The first pairing is true — Ana (m1) really did borrow Sahib. The second is false — Ana’s row welded to Bala’s loan (m2), a pairing that never happened. The third is false too — Esha (m5) beside Cara’s thriller. The product is honest but indiscriminate: it hands you every possible pairing and asserts nothing about which pairings describe the world. On the roster, of the 25 pairings only 5 are true — 1 for Ana, 1 for Bala, 2 for Cara (she holds two loans), 1 for Divya — and the other $25 - 5 = 20$ are false. Esha’s five pairings are false to a member: she has no loan row for any of them to match.' },
  { kind: 'para', text: 'The fix is already in the toolbox, and seeing it is the best one-sentence preview of the next section: select the true pairs. $\\sigma_{member.mid = loan.mid}(member \\times loan)$ keeps exactly the 5 honest pairings and discards the 20 false ones. That composition — a selection over a product, done so often that it deserves its own name — is the **join**, the second engine of this lesson and the operation under every multi-table query you will ever write. Walk it once, carefully, in the next section; then compose it, push selections into it, and name its parts.' },
  { kind: 'terms', items: [
    { term: 'union ∪', def: 'r ∪ s — the tuples in r, in s or in both; legal only between union-compatible inputs. On the roster: the Pune mids ∪ the Delhi mids = 4 mids (m1, m2, m3, m5).' },
    { term: 'union compatibility', def: 'the arity gate: same number of attributes and pairwise-agreeing types — the discipline every one of ∪, − and ∩ demands before it will evaluate.' },
    { term: 'set difference −', def: 'r − s — the tuples of r that are not in s; direction matters. On the roster: member mids − borrower mids = {m5}, Esha alone.' },
    { term: 'intersection ∩', def: 'r ∩ s — the tuples in both inputs; a derived convenience, since r ∩ s = r − (r − s).' },
    { term: 'cartesian product ×', def: 'r1 × r2 — every tuple of r1 concatenated with every tuple of r2, over the concatenated heading; |r1| · |r2| tuples. On the roster: member × loan = 25.' },
  ] },
]

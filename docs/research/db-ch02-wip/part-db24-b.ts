import type { Block } from '../../../src/data/library/types'

// part-db24-b.ts — CS RUN 44, seat 2.4 'The Identification Craft: Superkeys to Foreign Keys'.
// Middle third: the composite key on the screening grid (Illustration 2, the minimality
// derivation and the key-minimality algorithm), then the foreign key — loan.mid →
// member.mid, the referential census and the m9 refusal. Builder db24CompositeSvg
// (registry: the screening roster as a hall × hour grid with the 4 key pairs).

export function db24CompositeSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const hours = ['18:00', '21:00']
  const halls = ['Aurora', 'Beta']
  const films = [['Sahib', 'Sahib'], ['Sahib', 'Ravan']]
  const cell = (x: number, y: number, film: string, pair: string): string =>
    `<rect x="${x}" y="${y}" width="150" height="110" rx="6" fill="#e2e8f0" fill-opacity="0.45" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<text x="${x + 75}" y="${y + 52}" text-anchor="middle" font-family="${font}" font-size="14" fill="#1e293b">${film}</text>` +
    `<text x="${x + 75}" y="${y + 76}" text-anchor="middle" font-family="${font}" font-size="12" fill="#7c3aed">(${pair})</text>`
  const cells =
    cell(170, 84, films[0][0], 'Aurora, 18:00') +
    cell(320, 84, films[0][1], 'Aurora, 21:00') +
    cell(170, 194, films[1][0], 'Beta, 18:00') +
    cell(320, 194, films[1][1], 'Beta, 21:00')
  const colHeads = hours
    .map((h, i) => `<text x="${170 + i * 150 + 75}" y="74" text-anchor="middle" font-family="${font}" font-size="13" fill="#334155">${h}</text>`)
    .join('')
  const rowLabels = halls
    .map((h, i) => `<text x="162" y="${84 + i * 110 + 59}" text-anchor="end" font-family="${font}" font-size="13" fill="#334155">${h}</text>`)
    .join('')
  const panel = (y: number, title: string, line: string): string =>
    `<rect x="490" y="${y}" width="254" height="56" rx="6" fill="#e2e8f0" fill-opacity="0.45" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<text x="502" y="${y + 22}" font-family="${font}" font-size="13" fill="#1e293b">${title}</text>` +
    `<text x="502" y="${y + 42}" font-family="${font}" font-size="12" fill="#64748b">${line}</text>` +
    `<text x="732" y="${y + 22}" text-anchor="end" font-family="${font}" font-size="12" fill="#dc2626">repeats</text>`
  return (
    `<svg viewBox="0 0 760 348" role="img" aria-label="The screening grid: halls Aurora and Beta against hours 18:00 and 21:00 as a two-by-two grid, one screening per cell — Sahib at Aurora 18:00, Sahib at Aurora 21:00, Sahib at Beta 18:00, Ravan at Beta 21:00, each cell tagged with its hall-hour key pair. The census panels beside it show hall alone, hour alone and film alone each repeating at 2 distinct of 4, while the pair hall-hour holds 4 distinct pairs of 4 tuples — the composite key.">` +
    `<text x="380" y="36" text-anchor="middle" font-family="${font}" font-size="13" fill="#1e293b">the screening grid — 2 halls × 2 hours — one screening per cell</text>` +
    colHeads +
    cells +
    rowLabels +
    `<text x="320" y="330" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">no single column identifies — the craft must build a pair</text>` +
    panel(40, 'hall alone', 'Aurora ×2 · Beta ×2 — 2 distinct of 4') +
    panel(108, 'hour alone', '18:00 ×2 · 21:00 ×2 — 2 distinct of 4') +
    panel(176, 'film alone', 'Sahib ×3 · Ravan ×1 — 2 distinct of 4') +
    `<rect x="490" y="244" width="254" height="92" rx="6" fill="#7c3aed" fill-opacity="0.08" stroke="#7c3aed" stroke-width="1.5"/>` +
    `<text x="502" y="266" font-family="${font}" font-size="13" fill="#7c3aed">{hall, hour}</text>` +
    `<text x="502" y="288" font-family="${font}" font-size="12" fill="#334155">(Aurora, 18:00) · (Aurora, 21:00)</text>` +
    `<text x="502" y="306" font-family="${font}" font-size="12" fill="#334155">(Beta, 18:00) · (Beta, 21:00)</text>` +
    `<text x="502" y="326" font-family="${font}" font-size="12" fill="#059669">4 distinct of 4 — the composite key</text>` +
    `</svg>`
  )
}

export const blocks24b: Block[] = [
  { kind: 'heading', text: 'The Composite Key: One Hall at One Hour' },
  { kind: 'para', text: 'The patron roster let one column do all the identifying, which is why its ladder climb was so tidy. The club’s evening schedule is not so generous. The programme office keeps a **screening** relation — one row per scheduled show — with three attributes: **hall**, the auditorium the show runs in; **hour**, the evening slot it occupies; and **film**, what is on that night. Opening week ran four screenings across two halls and two evening slots, and the hit of the season did what hits do: it spread across the grid. Sahib, the classic the whole city is quoting, plays three of the four slots; Ravan holds the one late slot left over. The relation is small enough to hold in your head, and every claim about it is one count away.' },
  { kind: 'table', caption: 'The screening roster for opening week — 4 tuples over 2 halls × 2 hours, with the hit film Sahib taking three of the four slots.', head: ['hall', 'hour', 'film'], rows: [
    ['Aurora', '18:00', 'Sahib'],
    ['Aurora', '21:00', 'Sahib'],
    ['Beta', '18:00', 'Sahib'],
    ['Beta', '21:00', 'Ravan'],
  ] },
  { kind: 'para', text: 'Run the census and watch every single column fail. The hall column holds Aurora, Aurora, Beta, Beta — two distinct values over four tuples — so hall alone cannot identify anything: “the Aurora screening” names two shows, not one. The hour column holds 18:00, 21:00, 18:00, 21:00 — two distinct of four — so “the 18:00 screening” is equally ambiguous. Even the film column repeats: Sahib three times, Ravan once, two distinct of four, so “the Sahib screening” names three shows. On this relation, no single attribute is even a superkey. The patron roster’s tidy climb — find the column that never repeats — has nothing to climb on here, and the craft must move from columns to *sets* of columns.' },
  { kind: 'figure', caption: 'The screening grid. Left: the 2 × 2 grid of halls against hours, one screening per cell, each cell tagged with its {hall, hour} key pair. Right: the column census — hall alone, hour alone and film alone each repeat (2 distinct of 4), while the pair {hall, hour} holds 4 distinct pairs of 4 tuples: the composite key.', svg: db24CompositeSvg() },
  { kind: 'para', text: 'With singletons dead, the hunt moves to pairs, and the craft learns its second refinement. Three two-attribute sets are available; census them one by one, the way the engine did. The pair {hall, film} collapses to three distinct pairs over four tuples, because (Aurora, Sahib) occurs twice — the hit plays both Aurora slots. The pair {hour, film} collapses the same way, because (18:00, Sahib) occurs twice — the hit plays both halls at six o’clock. The last pair, {hall, hour}, holds all four pairs distinct: (Aurora, 18:00), (Aurora, 21:00), (Beta, 18:00), (Beta, 21:00) — one pair per tuple, every pair different. Exactly one pair identifies, and it identifies by *being two things at once*: one hall at one hour.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — composite key', text: 'A **composite key** is a candidate key consisting of two or more attributes: neither component alone identifies, together they do, and neither can be dropped without breaking the promise. The screening relation’s key is composite — {hall, hour} — and the underline convention records it as a *distributed* underline: one stroke under hall and one under hour, meaning the pair is one key, not two.' },
  { kind: 'para', text: 'The grid explains why, better than any list of pairs can. Two halls against two hours make four cells, and the instance fills every cell exactly once — the relation and the grid share a shape. The pair {hall, hour} is a cell’s coordinates: one hall at one hour names exactly one cell, and the full grid promises exactly one screening per cell. Neither coordinate alone can do it, because each row of the grid and each column of the grid holds two screenings — the hall coordinate repeats down its row, the hour coordinate repeats across its column. A composite key is always some version of this picture: a set of coordinates that, taken together, pin exactly one cell of a crowded board.' },
  { kind: 'derivation', title: 'Why {hall, hour} is minimal — the two-gate walk', statement: 'The pair {hall, hour} passes both gates of the key craft — identification, then minimality — and each gate closes as a count.', steps: [
    { label: 'Gate 1 — identification', formula: '\\lvert\\pi_{hall,\\ hour}(\\text{screening})\\rvert = 4', explanation: 'The projection onto hall and hour keeps all four pairs distinct — (Aurora, 18:00), (Aurora, 21:00), (Beta, 18:00), (Beta, 21:00) — so no two distinct tuples agree on the pair: it is a superkey.' },
    { label: 'Gate 2 — drop hour', formula: '\\lvert\\pi_{hall}(\\text{screening})\\rvert = 2 < 4', explanation: 'Removing hour leaves hall alone, which holds only 2 distinct values over 4 tuples — the two Aurora tuples agree on it, so the promise breaks: hall is not a superkey.' },
    { label: 'Gate 2 — drop hall', formula: '\\lvert\\pi_{hour}(\\text{screening})\\rvert = 2 < 4', explanation: 'Removing hall leaves hour alone, likewise 2 distinct of 4 — the two 18:00 tuples agree on it, so hour is not a superkey either.' },
    { label: 'Verdict', explanation: 'No proper subset of {hall, hour} still identifies, so the pair is minimal: a candidate key — and because its parts cannot stand alone, a composite one.' },
  ], result: '{hall, hour} is a candidate key of screening — the composite key: one hall at one hour, exactly one screening.' },
  { kind: 'example', title: 'Illustration 2. Price the composite key on the screening grid.', steps: [
    'Take the four tuples as pinned: (Aurora, 18:00, Sahib), (Aurora, 21:00, Sahib), (Beta, 18:00, Sahib) and (Beta, 21:00, Ravan).',
    'So, every single column repeats — hall 2 distinct of 4, hour 2 distinct of 4, film 2 distinct of 4 (Sahib ×3, Ravan ×1) — and no singleton is even a superkey.',
    'Now, price the pairs: {hall, film} collapses to 3 distinct of 4, the pair (Aurora, Sahib) occurring twice; {hour, film} collapses to 3 distinct of 4, the pair (18:00, Sahib) occurring twice.',
    'Check the survivor: {hall, hour} holds 4 distinct pairs of 4 tuples — the four cells of a full 2 × 2 grid, one screening per cell.',
    'Hence {hall, hour} identifies and is minimal — the composite candidate key — while both other pairs fail as superkeys and all three singletons fail outright.',
  ], answer: '{hall, hour} — 4 distinct pairs of 4; the other pairs manage only 3 of 4; no single column identifies.' },
  { kind: 'para', text: 'One fallacy needs a named warning, because it costs marks every single year. The fallacy says: if two columns identify well, three identify better — so {hall, hour, film} must be the “strongest” key of all. The census says otherwise. {hall, hour, film} identifies exactly as well as {hall, hour}, because it contains it, and it pays a passenger for the privilege: the film attribute contributes nothing that the cell coordinates lacked. *Candidate* does not mean strongest; it means **leanest**. The best key is the smallest set that still does the whole job, not the largest set that mentions the most columns — and the smallest set is discovered by dropping, never by adding.' },
  { kind: 'callout', tone: 'warn', title: 'The size fallacy', text: 'Examinations plant the fallacy deliberately. Given a relation and a list of sets, the option {hall, hour, film} is always present, always identifies — it contains the true key — and is always wrong for “candidate key”: it fails minimality, because {hall, hour} already identifies. The mirror trap is subtler: a set can be small and still fail — {hall} and {hour} are as small as sets get, and neither identifies. Lean is a claim about *subsets*, not about length: check whether anything can be dropped, not whether the set looks modest.' },
  { kind: 'para', text: 'The craft you have now run twice deserves to be written down as a procedure, because procedures are what scale. On a three-attribute relation the attribute sets number $2^{3} = 8$ — the empty set, three singletons, three pairs, the full set — small enough to exhaust by hand, which is exactly what the engine did before certifying this chapter’s censuses. On the patron roster’s four attributes the count is $2^{4} = 16$, still countable. As relations grow, the counting grows with them, but the two gates never change: identify first, then refuse every passenger. Write the test once, honestly, and you own it for any relation you will ever meet on an examination bench.' },
  { kind: 'algorithm', title: 'The key-minimality test — is a set K a candidate key of relation r?', lines: [
    { code: 'UNIQUE(K, r):  no two distinct tuples of r agree on all of K', note: 'gate 1 — identification' },
    { code: 'if not UNIQUE(K, r):  K is not a superkey — stop here', note: 'one shared pair kills the whole set' },
    { code: 'for each attribute A in K:', note: 'gate 2 — the passenger sweep' },
    { code: '    if UNIQUE(K - {A}, r):  K is not minimal — drop A, repeat', note: 'a smaller set still identifies' },
    { code: 'if no attribute could be dropped:  K is a candidate key', note: 'minimal — the lean identifier' },
  ], note: 'Every claim the test makes is a pair of counts: distinct values of the set over the tuples, then the same count for each set-minus-one. On a relation of $n$ attributes the sets number $2^{n}$ — small rosters are exhaustible by hand, and the chapter’s engine exhausts them before any prose is written.' },
  { kind: 'callout', tone: 'insight', title: 'Two gates, one habit', text: 'Identification is a count — distinct values of the set over the tuples. Minimality is a sweep of smaller counts — one for each attribute you might drop. Every key claim you will ever meet, on an examination bench or in a production schema review, reduces to these counts; the verification engine that green-lit this chapter did nothing more exotic than run them exhaustively. Trust no key claim you have not counted — including, and especially, your own.' },
  { kind: 'para', text: 'Both engines so far point inward: a relation identifying its own tuples by its own values. But the club’s world is a pair of relations that lean on each other. Every loan row names a borrower, and every borrower is supposed to be a member. Nothing in the loan relation’s own values can guarantee that — the promise points *outside* the relation, at another relation’s primary key. That outward promise is the last rung of the identification craft, and the section title has been holding its name all along: the foreign key.' },
  { kind: 'heading', text: 'The Foreign Key: The Promise That Points Outside' },
  { kind: 'para', text: 'The chapter’s standing pair returns, carried over from Lesson 2.1’s ground. The **member** relation holds the club’s five members — mid, name, city — with mid the membership identifier. The **loan** relation is the lending ledger: one row per outstanding loan, carrying the borrower’s mid, the film taken, its genre, and the date it is due back. Five loans stand on the ledger today. The question this section asks is not what identifies a loan — the composite craft of the previous section already answers that, and the ledger’s rows are pinned unique as pairs — but something sideways: what does the loan relation promise about the member relation every time one of its rows names a borrower?' },
  { kind: 'table', caption: 'The member relation — the referenced side of the club’s one foreign key.', head: ['mid', 'name', 'city'], rows: [
    ['m1', 'Ana', 'Pune'],
    ['m2', 'Bala', 'Delhi'],
    ['m3', 'Cara', 'Pune'],
    ['m4', 'Divya', 'Nashik'],
    ['m5', 'Esha', 'Delhi'],
  ] },
  { kind: 'table', caption: 'The loan relation — the referencing side: five standing loans, each naming a borrower.', head: ['mid', 'film', 'genre', 'due'], rows: [
    ['m1', 'Sahib', 'classic', '03-02'],
    ['m2', 'Ravan', 'drama', '05-02'],
    ['m3', 'Vastra', 'thriller', '03-02'],
    ['m3', 'Ravan', 'drama', '12-02'],
    ['m4', 'Sahib', 'classic', '12-02'],
  ] },
  { kind: 'para', text: 'Census the pointing. The ledger’s mid column holds m1, m2, m3, m3, m4 — five loan rows naming four distinct borrowers, since Cara of Pune has two films out at once. Every one of those values appears in the member relation’s mid column: m1 is Ana, m2 is Bala, m3 is Cara, m4 is Divya. The engine’s census is the one to quote: every borrower ∈ member, all five loans landed, none dangling. One member appears on no loan at all — m5, Esha of Delhi, who borrows nothing this week — a fact Lesson 2.2’s difference census already knew, and which matters here for a reason that will surface in a moment. Notice, too, that the ledger’s own columns offer no singleton key: mid repeats, film repeats, genre repeats, due repeats — the ledger identifies its rows the composite way, while this section’s question runs across the two relations instead.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — foreign key', text: 'A set of attributes $A$ of relation $r_1$ is a **foreign key** referencing relation $r_2$ when every value of $A$, in every tuple of $r_1$, must also be a value of the primary key $B$ of some tuple of $r_2$. The relation $r_1$ is the **referencing relation**; $r_2$ is the **referenced relation**. On the club’s world: loan.mid is a foreign key referencing member — every loan’s borrower must exist as a member, and the census above confirms all five do.' },
  { kind: 'para', text: 'Why the model bothers is worth a paragraph, because the constraint looks bureaucratic until the day it is not. A loan row naming a member who does not exist is a cheque made out to nobody: the ledger still answers “who owes this film?”, but the answer — m9, say — answers to nothing at all. Every query the algebra of Lesson 2.2 can write would quietly meet the ghost: the join of loan with member would drop the row, the ledger’s own totals would disagree with the database’s answers, and the store would be lying in a way no single relation reveals. The foreign-key constraint is the model refusing the silence in advance — a promise the database keeps at the door, on every insert and every update, before the damage can spread anywhere.' },
  { kind: 'para', text: 'So watch the refusal happen. A new patron walks up, the clerk types a fresh row into the ledger — loan(m9, Vastra, thriller, 14-02) — and the database declines it. The check is one census: the row’s mid value, m9, must appear as a mid value in member; the member census is m1 through m5; m9 appears in none of them. The row would *dangle* — a reference with no target — and the foreign-key constraint refuses the insert outright. No warning, no quarantine row, no “insert anyway and sort it out later”: the constraint is a promise the database keeps, and it keeps it by refusing. The exercise set draws this panel in full — five landed references and one refused at the door.' },
  { kind: 'callout', tone: 'warn', title: 'What the refusal protects', text: 'Admit m9 and the ledger’s census — every borrower ∈ member — breaks on one row, silently, since nothing else about the row looks wrong. The natural join of Lesson 2.2 has already shown you the benign mirror: Esha, the member no loan names, drops out of the join with zero rows, and the census stays honest — a *referenced* tuple with nothing pointing at it is legal. The fatal mirror is the pointing row with nothing to point at — the dangling reference — and that is the one the constraint refuses. The discipline is asymmetric by design: members may go unborrowed; loans may never go unmembered.' },
  { kind: 'para', text: 'That asymmetry deserves its own paragraph, because it is the shape of every foreign key you will ever declare. The constraint is one-directional: it binds the referencing relation — loan — and says nothing about the referenced one. Esha may sit in member for years without borrowing a thing, and nothing in the model objects; the ledger may not add one row that points past its relation’s census. When you meet a foreign key in a schema — drawn, declared, or examined — read its direction first: from the attribute that points, to the primary key that is pointed at. The arrow is the promise, and the promise runs one way. Getting the direction backwards is the single most common error on this ground, in designs and on examinations alike.' },
  { kind: 'para', text: 'One piece of honesty belongs here before the picture. The foreign key is the special case of a wider idea — **referential integrity** — which demands, in general, that values appearing in specified attributes of the referencing relation also appear in specified attributes of the referenced relation. The special case the foreign key adds is that the referenced attributes are exactly the referenced relation’s primary key. Our promise — loan.mid values must exist as member.mid values — is the special case, since mid is member’s primary key. Database systems today typically enforce the special case; the general one they mostly leave to the designer’s own discipline. The club’s ledger, sensibly, promises only what its system can keep.' },
  { kind: 'para', text: 'Promises this precise deserve a notation. The chapter has been writing schemas as text — member(mid, name, city) — and the conventions have been slipping in one at a time: the primary key listed first, the underline, the arrow waiting in the wings. The next section gathers all of them into the picture every design tool speaks, and the picture is small enough to read at a glance: the schema diagram.' },
]

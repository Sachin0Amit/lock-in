import type { Block } from '../../../src/data/library/types'

/* part-db21-b.ts — CS RUN 44, seat 2.1 'Relations, Tuples and Keys', middle third:
   the set law — a relation is a set of tuples, no duplicates and no order, with
   the duplicate-refusal priced — and then the tuple itself as an ordered list of
   values. Registry: the builder db21SetLawSvg is defined here and used by this
   file's figure only. */

function db21SetLawSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const W = 720
  const cards: { x: number; y: number; t: string }[] = [
    { x: 36, y: 108, t: '(m2, Bala, Delhi)' },
    { x: 214, y: 124, t: '(m4, Divya, Nashik)' },
    { x: 36, y: 168, t: '(m1, Ana, Pune)' },
    { x: 214, y: 184, t: '(m5, Esha, Delhi)' },
    { x: 125, y: 240, t: '(m3, Cara, Pune)' },
  ]
  const card = (c: { x: number; y: number; t: string }): string =>
    `<rect x="${c.x}" y="${c.y}" width="172" height="30" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<text x="${c.x + 86}" y="${c.y + 19}" text-anchor="middle" font-family="${font}" font-size="12" fill="#1e293b">${c.t}</text>`
  const setCards = cards.map(card).join('')
  return (
    `<svg viewBox="0 0 ${W} 368" role="img" aria-label="The member relation drawn as a set, and a duplicate refused. Left: a set panel holding five tuple cards in a deliberately shuffled order — (m2, Bala, Delhi), (m4, Divya, Nashik), (m1, Ana, Pune), (m5, Esha, Delhi), (m3, Cara, Pune) — with the note that no order lives among them. Right: a sixth card reading (m4, Divya, Nashik) — the clerk's retype — sends a violet arrow toward the set and is blocked by a red cross: refused, because the set already holds it, and the cardinality stays 5.">` +
    `<text x="214" y="52" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">drawn as a set — the card order is deliberately shuffled</text>` +
    `<rect x="16" y="64" width="396" height="240" rx="10" fill="#2563eb" fill-opacity="0.08" stroke="#2563eb" stroke-width="1.4"/>` +
    `<text x="214" y="88" text-anchor="middle" font-family="${font}" font-size="13" font-weight="600" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">the member relation — a set of five tuples</text>` +
    setCards +
    `<text x="214" y="290" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">no order — the same relation however the cards are listed</text>` +
    `<text x="574" y="52" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">the clerk retypes Divya’s row</text>` +
    `<rect x="468" y="64" width="212" height="30" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<text x="574" y="83" text-anchor="middle" font-family="${font}" font-size="12" fill="#1e293b">(m4, Divya, Nashik)</text>` +
    `<line x1="468" y1="79" x2="452" y2="79" stroke="#7c3aed" stroke-width="1.6" marker-end="url(#db21sl-arr)"/>` +
    `<line x1="435" y1="72" x2="449" y2="86" stroke="#dc2626" stroke-width="2"/>` +
    `<line x1="435" y1="86" x2="449" y2="72" stroke="#dc2626" stroke-width="2"/>` +
    `<text x="574" y="122" text-anchor="middle" font-family="${font}" font-size="13" font-weight="600" fill="#dc2626">REFUSED</text>` +
    `<text x="574" y="142" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">the set already holds (m4, Divya, Nashik)</text>` +
    `<text x="574" y="162" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">a set admits an element at most once</text>` +
    `<text x="574" y="182" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">cardinality stays 5 — retyping adds nothing</text>` +
    `<text x="360" y="344" text-anchor="middle" font-family="${font}" font-size="13" fill="#1e293b">the set law: no duplicates, no order — the relation is the set, not the listing</text>` +
    `<defs><marker id="db21sl-arr" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L7,4 L0,8 Z" fill="#7c3aed"/></marker></defs>` +
    `</svg>`
  )
}

export const blocks21b: Block[] = [
  { kind: 'heading', text: 'The Relation Is a Set of Tuples' },
  { kind: 'para', text: 'The model’s first law, and in the long run its deepest: a relation is not a sequence of rows — it is a **set** of tuples. The word is the mathematician’s, and it carries both of its meanings at once. A set holds each of its elements at most once: no duplicates, ever. And a set keeps no order among its elements: the member relation is not ‘Ana’s row first, then Bala’s’; it is the five tuples, full stop. The Mathematics shelf’s Set Theory book owns this ground from first principles, and the relational model borrows it whole. This section prices what the borrowing means for a table with real rows in it — one refusal and one liberation.' },
  { kind: 'figure', caption: 'The same member relation drawn as a set: five tuple cards in a deliberately shuffled listing — the order carries no meaning. A sixth card, (m4, Divya, Nashik), knocks and is refused with a red cross: the set already holds it, so the retype adds nothing and the cardinality stays 5.', svg: db21SetLawSvg() },
  { kind: 'para', text: 'Read the left panel of the figure first. The five member tuples sit as cards, shuffled on purpose: (m2, Bala, Delhi) near the top, (m3, Cara, Pune) low, the rest scattered between. Nothing about the club changed when the cards were rearranged — the relation is the set, not the listing, and any two listings of the same five tuples denote exactly the same relation. Now read the right panel. A clerk retypes Divya’s row at the end of a long day, and the model refuses the second copy before it can exist as data: (m4, Divya, Nashik) is already an element of the set, a set cannot hold an element twice, and the cardinality stays 5. Notice what the refusal is not: it is not an error message bolted on afterwards, and it is not a cleanup job for the night batch. It is what the word set means, applied to data.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — the set law', text: 'A relation is a **set** of tuples. Each tuple is held at most once — an attempted insertion of a tuple the relation already holds is refused, changing nothing — and no order exists among the tuples: two listings denote the same relation exactly when they hold the same set of tuples.' },
  { kind: 'para', text: 'A word on what ‘the same tuple’ means, because the whole refusal hangs on it, and the precision will save you from a standard trap. Two tuples are the same exactly when they agree in every position: same values, same order, all the way along. (m4, Divya, Nashik) and (m4, Divya, Pune) are therefore different tuples — they state different facts, Divya in two cities — and the set law says nothing against a relation holding both; what it refuses is only the exact double. The distinction matters because the set law is honest about its own reach: it bans repetition, not contradiction. The pair ‘Divya in Nashik’ and ‘Divya in Pune’ is a contradiction the set law alone would tolerate, and what forbids it is the key discipline — the declaration that mid names a row — which the section after next takes up. One law at a time; each law does its own work.' },
  { kind: 'para', text: 'Why forbid duplicates at all? Chapter 1’s answer and this chapter’s are the same answer at two scales. Chapter 1 priced the same fact stored in two files — six addresses living as twelve stored values — and every extra home was a chance to disagree and a bill to pay on update day. A duplicate row inside one relation is the same disease at one remove: the same tuple stored twice states a fact that is already stated, adds nothing, and quietly inflates every count that touches it. Ask the club how many discs are out, and a retyped Ravan row would answer 6 for a shelf of 5; ask how many members, and a doubled Divya row would answer 6 for a club of 5. The set law refuses the duplicate at the door so that the question ‘how many tuples?’ always means ‘how many facts?’ — the census habit survives contact with the data.' },
  { kind: 'list', marker: 'disc', items: [
    '**Counting stays honest:** the cardinality is the number of distinct facts held, so every count, total and average downstream counts each fact exactly once.',
    '**Equality stays simple:** two relations are equal exactly when they hold the same set of tuples — no listing to compare, no order to reconstruct.',
    '**Updates stay pointed:** an insertion adds a tuple the set lacks, a deletion removes one it holds, and a retype of a tuple already held changes nothing at all.',
    '**The algebra stays closed:** lesson 2.2’s operations take relations in and hand relations back out — sets to sets — which is what lets them compose into pipelines.',
  ] },
  { kind: 'algorithm', title: 'Refusing a duplicate — the insert test the set law imposes', lines: [
    { code: 'on insert(t) into r:', note: 'a tuple t knocks at the relation r' },
    { code: '  if t ∈ r:', note: 'set membership — compare t against every tuple already held, position by position' },
    { code: '    refuse: r already holds t', note: 'the set law — an element is held at most once' },
    { code: '  else:', note: 'the newcomer is genuinely new' },
    { code: '    r ← r ∪ {t}', note: 'admit it; the cardinality rises by exactly one' },
  ], note: 'The test is why a retype can never grow the relation: whatever the clerk types, the relation after the attempt is the same set as before.' },
  { kind: 'example', title: 'Illustration 2. Price the set law on a duplicate refusal.', steps: [
    'Take the member relation as pinned: 5 tuples, one of which is $t = (m4, Divya, Nashik)$.',
    'So, suppose the clerk retypes that row at day’s end: the proposed insertion is the tuple $t$, a second time.',
    'Now, apply the set law: $t \\in member$ already, and a set holds each element at most once — the retype is refused, nothing is stored, and the cardinality stays 5.',
    'Check the shuffle face of the same law: relist the five tuples in any order — Divya first, Esha second, the rest however — and the set is unchanged, so the relation is unchanged.',
    'Hence the refusal and the order blindness are one law wearing two faces: the relation is the set of its tuples, not the listing of them, and both the clerk’s retype and the tutor’s reorder touch only listings.',
  ], answer: 'The retype is refused — member still holds exactly 5 tuples; every reordering of the five denotes the same relation.' },
  { kind: 'para', text: 'The order blindness deserves its own paragraph, because it is where the model breaks most sharply from the file habits chapter 1 audited. In payroll.txt, position was meaning: fields sat at fixed byte offsets, the program that read the thirtieth byte expected a salary, and the Operating Systems book’s chapter 7 could tell you exactly how those bytes were laid out. In a relation, no tuple is ‘first’. A listing you see on screen — sorted by mid, say — is a display choice made for your eyes, a convenience of the reader, not a property of the data; the engine may keep the rows on disk in whatever arrangement makes its files fast, provided it answers every question as if only the set existed. That provision is not a small one — it is lesson 1.3’s data-independence shields in miniature: the storage may be rearranged freely beneath a logical structure that does not move, and you will meet the shields again when Codd’s rules are audited in lesson 2.5.' },
  { kind: 'callout', tone: 'warn', title: 'The honest footnote: real SQL allows duplicates', text: 'The pure model of this chapter is a set discipline — no duplicates, ever. The industrial voice, SQL, is honestly looser: in practice its tables may carry duplicate rows — the trade calls those bags or multisets — until you ask for DISTINCT, which collapses the bag back to a set. The looseness was bought deliberately, mostly for counting over bulk data, and it is chapter 3’s story, named here at the doorstep and not opened early. The examination line follows the pure model — a relation is a set of tuples — and so does this book, until SQL proper arrives to confess its differences.' },
  { kind: 'callout', tone: 'insight', title: 'The set law is a constraint, not a service', text: 'It is worth pausing on who does the refusing. A file system would have stored the clerk’s second copy without complaint — the operating system that owns the bytes cannot see that two rows state one fact, and chapter 1 priced exactly that blindness. A database-management system is different in kind: part of its job is to say no. The schema declares the shape and the laws; the engine enforces them on every insertion, every update, every batch load; and the refusal of a duplicate is the smallest example of the pattern — the same pattern that will refuse a dangling member id in lesson 2.4 and a half-finished change later in the book. The model does not trust the clerk’s habits. It checks.' },
  { kind: 'para', text: 'So the relation is a set — a set of what? Of tuples, and the tuple deserves its own careful sentence. A **tuple** is an ordered list of values, one per attribute of the schema, in the schema’s order. (m1, Ana, Pune) is three values: the first is the mid, the second the name, the third the city. The order inside the tuple is real and fixed — swap the first two values and you get (Ana, m1, Pune), which is not a member tuple of a harsher kind but not a member tuple at all — while the order among tuples, as the last section insisted, means nothing. Keep the two orders apart and the model stops being confusing: within a tuple, position is meaning; among tuples, position is nothing.' },
  { kind: 'formula', name: 'The tuple as an ordered draw', latex: 't = (v_1, v_2, \\ldots, v_n) \\in D_1 \\times D_2 \\times \\cdots \\times D_n', note: 'one value per attribute, in the schema’s order; the number of positions $n$ is the relation’s degree — 3 for member, 4 for loan.' },
  { kind: 'para', text: 'The arity is therefore a discipline, not a description. Every member tuple carries exactly 3 values — the engine’s census checked each of the five, tuple by tuple, and the same discipline holds 4 values in every loan tuple — and a proposed row with two values, or five, is not a member tuple of a harsher kind; it is not a member tuple at all, and the relation refuses it the way a typed variable refuses the wrong shape. This is the schema-versus-instance contract of lesson 1.2 wearing arithmetic clothes: the schema is a type, the instance is a value of that type, and a value that does not fit the type simply is not one. The degree is the type’s arity; the cardinality is the value’s size; and the model never lets you forget which is which.' },
  { kind: 'para', text: 'A tuple can be read two ways, and both readings have careers ahead of them. Read **positionally**, (m3, Cara, Pune) says: the first value is m3, the second is Cara, the third is Pune. Read **by name**, it says: mid is m3, name is Cara, city is Pune. The positional reading is the relational algebra’s dialect — lesson 2.2’s operations address positions and columns by order, and the algebra takes its name from the mathematics of relations. The by-name reading is SQL’s dialect — chapter 3’s language asks for name = ‘Cara’ and never for ‘the second column’, which is precisely why relation schemas carry attribute names at all. A professional reads both without conscious translation, the way you read two dialects of one language; the exercises below make you practise while the stakes are still low.' },
  { kind: 'para', text: 'One question is now standing in the room, and it is the right door to the next section. The values inside the tuples — m3, Cara, Pune, Sahib, 03-02 — where are they allowed to come from? The positions are typed by the schema’s arity, but what types the values? A name is not a date; a genre is not an id; and nothing in the attribute list so far says so. The answer is the **domain** — the declared set of permitted values for one attribute — and with it comes the model’s second law, the atomic-value law. The set law disciplined the rows; the domain law disciplines the cells. That is the next section’s work, and it is where part of the club’s design — why one film per cell, why two tuples for Cara — finally gets its reason.' },
  { kind: 'terms', items: [
    { term: 'set law', def: 'a relation is a set of tuples: each tuple held at most once — an exact re-insertion is refused — and no order among tuples, so any two listings of the same tuples denote the same relation.' },
    { term: 'duplicate refusal', def: 'the set law’s enforcement face: inserting a tuple the relation already holds changes nothing — the cardinality cannot rise by retyping.' },
    { term: 'tuple (formal)', def: 'an ordered list of values, one per attribute, in the schema’s order — (m1, Ana, Pune) for member; (m3, Vastra, thriller, 03-02) for loan.' },
    { term: 'arity', def: 'the number of positions in each tuple — the degree. Every member tuple carries exactly 3 values; every loan tuple exactly 4.' },
  ] },
]

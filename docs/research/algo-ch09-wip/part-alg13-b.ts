import type { Block } from '../../../src/data/library/types'

/* ================================================================== */
/* 10.3 THE DOORSTEPS: LIMITS AND LEARNING — CS RUN 80, seat alg13,     */
/* part B. The hand-off map (ToC the limits, ML the data-bearing        */
/* cousins), the learning door with its data-bearing cousins named not  */
/* taught, the book's closing arithmetic 44 lessons over 10 chapters    */
/* (34 + 7 + 3), the four poles (CLRS theory, Skiena catalog craft,     */
/* Sedgewick implementations, the Grokking on-ramp), the promise kept   */
/* (every register engine-pinned before its prose, per pin_check_alg10  */
/* .py: 2^10 = 1024; 2^20 = 1,048,576; 2^64 ~ 584.5 years; 30 checks    */
/* (10 x 3); Cook-Levin 1971; Karp 1972 with 21 problems), the 5x5 quiz */
/* pinned to the key [0,3,0,1,4], and the formula cards. SVG law as in  */
/* part A: sanctioned palette, aria-label on every svg, Unicode         */
/* superscripts only inside SVG text, no caret in plain text.           */
/* ================================================================== */

/* A small pill whose width grows with its label (never a fixed box). */
function pill13b(x: number, y: number, label: string, fill: string, ink: string): string {
  const w = Math.round(label.length * 6.3 + 18)
  return `<rect x="${x}" y="${y}" width="${w}" height="21" rx="10.5" fill="${fill}"/><text x="${x + w / 2}" y="${y + 14.5}" font-size="11" font-weight="700" text-anchor="middle" fill="${ink}">${label}</text>`
}

/* Body figure 4 — the hand-off map. One parcel station in the middle,   */
/* two shelves at the sides: the limits go to ToC, the data-bearing      */
/* cousins go to ML. Both short pills carry the pinned map tokens.       */
function handOffMapSvg(): string {
  const W = 640
  const H = 360
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<defs><marker id="a13b-red" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#dc2626"/></marker><marker id="a13b-vio" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#7c3aed"/></marker></defs>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">The hand-off map: which shelf takes which parcel</text>`
  /* left shelf — ToC */
  out += `<rect x="24" y="64" width="190" height="120" rx="10" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>`
  out += `<rect x="32" y="72" width="174" height="22" rx="5" fill="#dc2626"/>`
  out += `<text x="119" y="87" font-size="9.5" font-weight="700" text-anchor="middle" fill="#ffffff">ToC — Theory of Computation</text>`
  out += `<text x="34" y="112" font-size="10" fill="#334155">the proof theory from here</text>`
  out += `<text x="34" y="129" font-size="10" fill="#334155">hardness proofs and reductions</text>`
  out += `<text x="34" y="146" font-size="10" fill="#334155">complexity classes</text>`
  out += `<text x="34" y="163" font-size="10" fill="#334155">the P versus NP question</text>`
  out += pill13b(30, 194, 'ToC the limits', '#fee2e2', '#dc2626')
  /* right shelf — ML */
  out += `<rect x="426" y="64" width="190" height="120" rx="10" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/>`
  out += `<rect x="434" y="72" width="174" height="22" rx="5" fill="#7c3aed"/>`
  out += `<text x="521" y="87" font-size="9.5" font-weight="700" text-anchor="middle" fill="#ffffff">ML — Machine Learning</text>`
  out += `<text x="436" y="112" font-size="10" fill="#334155">hashing's fingerprinting</text>`
  out += `<text x="436" y="129" font-size="10" fill="#334155">the randomized samplers</text>`
  out += `<text x="436" y="146" font-size="10" fill="#334155">the approximation's</text>`
  out += `<text x="436" y="163" font-size="10" fill="#334155">nearness promises</text>`
  out += pill13b(430, 194, 'ML the data-bearing cousins', '#dbeafe', '#7c3aed')
  /* the parcel station in the middle */
  out += `<rect x="245" y="150" width="150" height="64" rx="10" fill="#1e293b"/>`
  out += `<text x="320" y="178" font-size="11.5" font-weight="700" text-anchor="middle" fill="#ffffff">the algorithm map</text>`
  out += `<text x="320" y="196" font-size="10" text-anchor="middle" fill="#94a3b8">this book, chapters 1-10</text>`
  out += `<line x1="245" y1="182" x2="218" y2="150" stroke="#dc2626" stroke-width="2.2" marker-end="url(#a13b-red)"/>`
  out += `<line x1="395" y1="182" x2="422" y2="150" stroke="#7c3aed" stroke-width="2.2" marker-end="url(#a13b-vio)"/>`
  /* footer */
  out += `<text x="${W / 2}" y="252" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">named here, taught there — no parcel is taught twice</text>`
  out += `<text x="${W / 2}" y="272" font-size="10.5" text-anchor="middle" fill="#64748b">ToC owns the proof theory from here; ML takes the data-bearing cousins</text>`
  out += pill13b(261, 290, 'the hand-off map', '#dcfce7', '#047857')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A map with one parcel station and two shelves. The centre box is the algorithm map, this book, chapters one to ten. An arrow runs left to a shelf headed ToC, Theory of Computation, which takes the proof theory from here, hardness proofs and reductions, complexity classes, and the P versus NP question; its pill reads ToC the limits. An arrow runs right to a shelf headed ML, Machine Learning, which takes hashing fingerprints, the randomized samplers, and the approximation nearness promises; its pill reads ML the data-bearing cousins. The footer reads: named here, taught there, no parcel is taught twice.">${out}</svg>`
}

/* Body figure 5 — the book's own census. Ten chapter spines with their  */
/* true lesson counts (6, then 4 x 7, then 7 and 3), brackets summing    */
/* 34 + 7 + 3, the 44-lesson card, and the four poles under the beam.    */
function bookCensusSvg(): string {
  const W = 640
  const H = 380
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">The book's own census: 44 lessons over 10 chapters (34 + 7 + 3)</text>`
  /* the shelf board */
  out += `<rect x="20" y="200" width="600" height="8" rx="3" fill="#cbd5e1"/>`
  /* chapter 1 */
  out += `<rect x="40" y="56" width="34" height="144" rx="3" fill="#dbeafe" stroke="#94a3b8" stroke-width="1.5"/>`
  out += `<text x="57" y="48" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">6</text>`
  out += `<text x="57" y="192" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">1</text>`
  /* chapters 2-8 */
  for (let i = 0; i < 7; i++) {
    const x = 84 + i * 34
    out += `<rect x="${x}" y="92" width="30" height="108" rx="3" fill="${i % 2 === 0 ? '#e2e8f0' : '#dbeafe'}" stroke="#94a3b8" stroke-width="1.5"/>`
    out += `<text x="${x + 15}" y="84" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">4</text>`
    out += `<text x="${x + 15}" y="192" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">${i + 2}</text>`
  }
  /* chapter 9 */
  out += `<rect x="326" y="44" width="40" height="156" rx="3" fill="#2563eb" stroke="#1e293b" stroke-width="1.5"/>`
  out += `<text x="346" y="36" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">7</text>`
  out += `<text x="346" y="192" font-size="11" font-weight="700" text-anchor="middle" fill="#ffffff">9</text>`
  /* chapter 10 */
  out += `<rect x="372" y="104" width="40" height="96" rx="3" fill="#7c3aed" stroke="#1e293b" stroke-width="1.5"/>`
  out += `<text x="392" y="96" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">3</text>`
  out += `<text x="392" y="192" font-size="11" font-weight="700" text-anchor="middle" fill="#ffffff">10</text>`
  /* brackets under the shelf */
  out += `<path d="M40,214 L40,224 L318,224 L318,214" fill="none" stroke="#94a3b8" stroke-width="1.5"/>`
  out += `<text x="179" y="242" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">chapters 1-8: 34 lessons together</text>`
  out += `<path d="M326,214 L326,224 L366,224 L366,214" fill="none" stroke="#94a3b8" stroke-width="1.5"/>`
  out += `<text x="343" y="242" font-size="10.5" text-anchor="middle" fill="#334155">ch 9: 7</text>`
  out += `<path d="M372,214 L372,224 L412,224 L412,214" fill="none" stroke="#94a3b8" stroke-width="1.5"/>`
  out += `<text x="397" y="242" font-size="10.5" text-anchor="middle" fill="#334155">ch 10: 3</text>`
  /* the total card */
  out += `<rect x="440" y="70" width="180" height="100" rx="10" fill="#dcfce7" stroke="#047857" stroke-width="2"/>`
  out += `<text x="530" y="104" font-size="24" font-weight="700" text-anchor="middle" fill="#047857">44</text>`
  out += `<text x="530" y="124" font-size="11" text-anchor="middle" fill="#1e293b">lessons over</text>`
  out += `<text x="530" y="140" font-size="11" text-anchor="middle" fill="#1e293b">10 chapters</text>`
  out += `<text x="530" y="158" font-size="11.5" font-weight="700" text-anchor="middle" fill="#047857">34 + 7 + 3</text>`
  /* the four poles under the beam */
  out += `<text x="320" y="266" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">the four poles, kept whole</text>`
  out += `<rect x="20" y="272" width="600" height="8" rx="3" fill="#334155"/>`
  const poles = [
    { x: 30, name: 'CLRS theory', sub: 'definitions + proofs', fill: '#dbeafe', stroke: '#2563eb', ink: '#1e293b' },
    { x: 182, name: 'Skiena catalog craft', sub: 'recognize the family', fill: '#dcfce7', stroke: '#047857', ink: '#047857' },
    { x: 334, name: 'Sedgewick implementations', sub: 'running code, honest', fill: '#fef9c3', stroke: '#94a3b8', ink: '#334155' },
    { x: 486, name: 'Grokking on-ramp', sub: 'pictures before symbols', fill: '#fee2e2', stroke: '#dc2626', ink: '#dc2626' },
  ]
  poles.forEach((p) => {
    out += `<rect x="${p.x}" y="280" width="142" height="72" rx="6" fill="${p.fill}" stroke="${p.stroke}" stroke-width="1.5"/>`
    out += `<text x="${p.x + 71}" y="312" font-size="10" font-weight="700" text-anchor="middle" fill="${p.ink}">${p.name}</text>`
    out += `<text x="${p.x + 71}" y="330" font-size="9.5" text-anchor="middle" fill="#64748b">${p.sub}</text>`
  })
  out += `<rect x="20" y="352" width="600" height="6" rx="3" fill="#cbd5e1"/>`
  out += `<text x="320" y="374" font-size="10.5" text-anchor="middle" fill="#64748b">four poles hold one shelf — drop one and the census sags</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A shelf of ten chapter spines. Chapter one carries six lessons, chapters two to eight carry four each, thirty-four in all; chapter nine carries seven; chapter ten carries three. A green card totals it: 44 lessons over 10 chapters, written 34 + 7 + 3. Below the shelf, a beam rests on four pillars labelled CLRS theory, Skiena catalog craft, Sedgewick implementations, and Grokking on-ramp.">${out}</svg>`
}

/* Body figure 6 — the promise kept: the pin-before-prose loop. Engine    */
/* counts, register pinned, prose asserts, verifier greps, round again.   */
function pinPromiseSvg(): string {
  const W = 640
  const H = 320
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<defs><marker id="a13b-grey" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#64748b"/></marker></defs>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">The promise kept: every register engine-pinned before its prose</text>`
  /* clockwise loop arrows first, then nodes on top */
  out += `<line x1="392" y1="62" x2="516" y2="144" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#a13b-grey)"/>`
  out += `<line x1="516" y1="196" x2="392" y2="250" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#a13b-grey)"/>`
  out += `<line x1="248" y1="275" x2="124" y2="196" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#a13b-grey)"/>`
  out += `<line x1="124" y1="144" x2="248" y2="66" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#a13b-grey)"/>`
  out += `<rect x="250" y="42" width="140" height="46" rx="10" fill="#2563eb"/>`
  out += `<text x="320" y="70" font-size="11.5" font-weight="700" text-anchor="middle" fill="#ffffff">the engine counts</text>`
  out += `<rect x="470" y="147" width="150" height="46" rx="10" fill="#047857"/>`
  out += `<text x="545" y="175" font-size="11" font-weight="700" text-anchor="middle" fill="#ffffff">the register is pinned</text>`
  out += `<rect x="250" y="252" width="140" height="46" rx="10" fill="#7c3aed"/>`
  out += `<text x="320" y="273" font-size="11.5" font-weight="700" text-anchor="middle" fill="#ffffff">the prose asserts</text>`
  out += `<text x="320" y="289" font-size="9.5" text-anchor="middle" fill="#ffffff">only pinned numbers</text>`
  out += `<rect x="20" y="147" width="150" height="46" rx="10" fill="#dc2626"/>`
  out += `<text x="95" y="175" font-size="11.5" font-weight="700" text-anchor="middle" fill="#ffffff">the verifier greps</text>`
  out += `<text x="95" y="191" font-size="9.5" text-anchor="middle" fill="#ffffff">the pinned token</text>`
  out += `<text x="320" y="162" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">the promise kept</text>`
  out += `<text x="320" y="182" font-size="10.5" text-anchor="middle" fill="#64748b">count first, write second</text>`
  /* pinned token examples floating at the corners */
  out += `<text x="95" y="40" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">30 checks (10 x 3)</text>`
  out += `<text x="545" y="40" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">2¹⁰ = 1024</text>`
  out += `<text x="95" y="310" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">Cook-Levin 1971</text>`
  out += `<text x="545" y="310" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">44 lessons</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A four-node loop drawn clockwise with dashed arrows. The engine counts, the register is pinned, the prose asserts only pinned numbers, the verifier greps the pinned token, and the loop returns to the engine. In the centre: the promise kept, count first, write second. Four example tokens float at the corners: thirty checks, 1024, Cook-Levin 1971, and 44 lessons.">${out}</svg>`
}

export const blocks13b: Block[] = [
  { kind: 'heading', text: 'The Hand-Off Map' },
  { kind: 'para', text: 'Every library keeps a forwarding ledger: which shelf takes which topic when one book ends. Ours fits in one sentence. **Theory of Computation owns the proof theory from here. Machine Learning takes the data-bearing cousins.** We even drew it as a map, because maps outlive goodbyes.' },
  { kind: 'para', text: 'The short form of the map reads **ToC the limits, ML the data-bearing cousins**. ToC is the nickname for the Theory of Computation — the subject that owns automata, computability, complexity classes and reductions. ML is the nickname for Machine Learning — the subject that owns programs which improve from data. Both shelves hold real books for another day. Today we only label the parcels.' },
  { kind: 'figure', caption: "The hand-off map. The left shelf receives the limits: the proof theory from here, hardness proofs and reductions, complexity classes, and the P versus NP question — its pill reads ToC the limits. The right shelf receives the data-bearing cousins: hashing's fingerprinting, the randomized samplers, the approximation's nearness promises — its pill reads ML the data-bearing cousins. Named here; taught there.", svg: handOffMapSvg() },
  { kind: 'table', caption: 'The forwarding ledger, parcel by parcel. The first three parcels are limits-side; the last three carry their power in data.', head: ['the parcel', 'the shelf that takes it', 'why it lands there'], rows: [
    ['the proof theory (hardness, reductions, classes)', 'Theory of Computation', 'the limits need proofs, not just prices'],
    ['the exponential census', 'Theory of Computation', 'doubling is the floor the proofs stand on'],
    ['the P versus NP question', 'Theory of Computation', 'the open question belongs with the proof keepers'],
    ["hashing's fingerprinting", 'Machine Learning', 'a fingerprint of a long input is a feature in training clothes'],
    ['the randomized samplers', 'Machine Learning', 'drawing fair samples is how learning meets a wide world'],
    ["the approximation's nearness promises", 'Machine Learning', 'a proved nearness is the guarantee a learned model aspires to'],
  ] },
  { kind: 'para', text: 'Three parcels cross the left threshold, and honesty asks us to name them without teaching them. *Diagonalization* builds an object that differs from every object on a listed page. *Complexity classes* sort problems into clubs beyond P and NP — clubs for little memory, for random bits, for counting. *Reductions* carry hardness from one problem to the next, exactly the walk Karp made in 1972 across his 21 problems. We name them; we do not open them. They are the next course, not this one.' },
  { kind: 'heading', text: 'The Learning Door and Its Cousins' },
  { kind: 'para', text: 'Now the violet door. Machine Learning is the craft of programs that get better as they see more data. This book does not teach that craft — whole shelves elsewhere in the library own it. But three of our cousins carry data the way bees carry pollen, and it would be dishonest to walk past without naming them.' },
  { kind: 'para', text: "The first cousin is **hashing's fingerprinting**. A rolling fingerprint boils a long string into a short stamp that almost never lies, the way our string-matching lesson slid a hash window across a text. A Bloom filter boils a whole set into a row of bits, as the randomized chapter built it. Learning systems eat exactly this: short, faithful stamps of long, messy inputs." },
  { kind: 'para', text: 'The second cousin is **the randomized sampler**. When counting exactly is hopeless, draw fair random items and measure the draw — the birthday surprise, the quicksort pivot, the expected-time sketches. Learning does the same dance: sample the world, train on the sample, trust the estimate. Our birthday arithmetic was the first rung of that ladder.' },
  { kind: 'para', text: "The third cousin is **the approximation's nearness promise**. When the best answer cannot be found in this lifetime, ship a good answer with a proved distance from best — the double-tree tour within 1.5 of optimal, the vertex cover at most twice too big. Learning pipelines keep the same habit: report the answer with a promise beside it." },
  { kind: 'callout', tone: 'definition', title: 'Data-bearing cousin', text: 'A technique is said to be a data-bearing cousin if its power on new problems comes chiefly from the data it carries — a fingerprint of the input, a drawn sample, a measured nearness — rather than from a closed-form recipe. In five-year-old words: some helpers do not finish the puzzle for you. They hand you a tidy snack made from the puzzle, and somebody else learns from the snack.' },
  { kind: 'callout', tone: 'warn', title: 'Named is not taught', text: 'One honest line before the violet door closes. Naming a cousin is not teaching it. No training loops, no loss functions, no models live in this book. If you leave claiming you learned Machine Learning here, the door has been misread. You learned where Machine Learning grabs its groceries — which is a true, small, useful thing to know, and it is all this book promises.' },
  { kind: 'terms', items: [
    { term: 'fingerprint', def: 'A short stamp computed from a long input, built to differ whenever the inputs differ — the rolling hash of the string-matching lesson and the Bloom filter of the randomized lesson are this book\'s exhibits.' },
    { term: 'sampler', def: 'A procedure that draws fair random items and estimates the whole from the drawing — the engine behind expected-time pivots and the birthday surprise.' },
    { term: 'nearness promise', def: 'A proved distance from the best answer, shipped beside a good answer — the approximation family\'s signature move, as in the double-tree tour within 1.5 of optimal.' },
    { term: 'feature', def: 'Machine Learning\'s name for a fingerprint it plans to eat: one measured property of one example, small enough to store and useful enough to learn from.' },
    { term: 'generalization', def: 'Machine Learning\'s goal — doing well on data never seen. The question begins the moment our map ends.' },
    { term: 'diagonalization', def: 'The ToC-side trick of building an object that differs from every object on a listed page — named at the door, taught in the next course.' },
  ] },
  { kind: 'heading', text: 'The Book Closes: 44 Lessons over 10 Chapters' },
  { kind: 'para', text: 'Turn the census inward, one last time, onto the book itself. The book closes at **44 lessons over 10 chapters (34 + 7 + 3)**. Thirty-four lessons built the engines: the idea, the analysis, the divide-and-conquer, the sorting, the searching, the graphs, the dynamic programming, the greedy proof duty. Seven lessons walked the frontier of chapter nine. Three lessons — this one the last — close chapter ten and the whole story.' },
  { kind: 'para', text: 'The sum is small enough to check by hand. $34 + 7 = 41$, and $41 + 3 = 44$. Before chapter ten landed, the registry read 41 lessons over 9 chapters. The final chapter adds exactly 3 — the map with costs, the catalog craft, and these doorsteps. Nothing else moved.' },
  { kind: 'figure', caption: "The book's own census on one shelf. Chapter one stacks 6 lessons, chapters two to eight stack 4 each — 34 together; chapter nine adds 7 frontier lessons; chapter ten closes the cover with 3. The card reads 44 lessons over 10 chapters (34 + 7 + 3), and the whole shelf rests on the four poles.", svg: bookCensusSvg() },
  { kind: 'para', text: 'Under the shelf stand **the four poles** — and they never wobbled once in ten chapters. CLRS theory gave the definitions, the theorems and the proof discipline. Skiena catalog craft gave the war stories and the reading discipline: recognize the family before you reach for a tool. Sedgewick implementations gave running code and engineering honesty. The Grokking on-ramp gave pictures before symbols, so a five-year-old could walk in the front door. Keep all four poles whole and the map stays a map.' },
  { kind: 'table', caption: 'The four-pole arc, pole by pole. Each pole lent the book a different strength, and each appears in every lesson, not just its favourite chapters.', head: ['the pole', 'what it lent this book', 'where you met it'], rows: [
    ['CLRS theory', 'definitions, theorems, proof discipline', 'every definition and theorem box'],
    ['Skiena catalog craft', 'recognize the family first, then reach', 'the catalog craft of chapter ten'],
    ['Sedgewick implementations', 'running code and engineering honesty', 'the algorithm blocks of every lesson'],
    ['the Grokking on-ramp', 'pictures before symbols, always', 'the home-first opening of every lesson'],
  ] },
  { kind: 'callout', tone: 'insight', title: 'A map, not a maze', text: 'Ask what kind of thing this field is, and the four poles answer together: a theory, a catalog, a workshop, and a doorway. Drop any one pole and the shelf sags. Theory without a catalog cannot recognize. A catalog without code cannot run. Code without pictures cannot welcome. This book kept all four standing from the first page to the last — and so should you, in every course you take next.' },
  { kind: 'heading', text: 'The Promise This Book Kept' },
  { kind: 'para', text: 'One promise ran under every chapter, quiet as a floorboard: **every register engine-pinned before its prose**. The pin engine computed each number first — the 1024, the 1,048,576, the 584.5 years, the 30 checks (10 x 3), the 44. Only then did the prose assert them. You never met an invented number in this book. That is rare, and it was on purpose.' },
  { kind: 'figure', caption: 'The promise, drawn as a loop. The engine counts first; the register is pinned as a token; the prose asserts only what was pinned; the verifier greps the token and complains at any drift. Round the loop goes — ten chapters wide, from 2^10 = 1024 all the way to 44 lessons.', svg: pinPromiseSvg() },
  { kind: 'para', text: 'Why should you care about a publishing habit? Because a textbook that invents numbers is a treasure map with fake rivers. Because you will write reports, and the same law will serve you: count first, then claim. The loop in the figure is small enough to carry in your head — the engine counts, the register is pinned, the prose asserts, the verifier greps.' },
  { kind: 'list', items: [
    'Price every new problem you meet: count its switches, its census, its checking bill.',
    'Recite the hand-off when a topic leaves you: ToC the limits, ML the data-bearing cousins.',
    'Recompute before you repeat: 2^10 = 1024, 2^20 = 1,048,576, and 584.5 years are three taps away.',
    'Keep the four poles on your shelf: a theory, a catalog, a workshop, and a doorway.',
    'Write pin-before-prose into your own notes: count first, pin it, claim it, check it.',
  ] },
  { kind: 'callout', tone: 'exam', title: 'Exam map (honest)', text: 'In GATE-style computer-science papers this doorstep appears as numericals and MCQs: compute 2^10 = 1024 and 2^20 = 1,048,576 settings; convert a 2^64-operation brute force at one operation per nanosecond into about 584.5 years; total a verification bill of 10 clauses x 3 literals = 30 checks; recall Cook-Levin 1971 and Karp 1972 with 21 problems; state P versus NP as the open question; and read a hand-off question as a sorting exercise between proof-side and data-side topics. This is an exam-style map written for practice — not a claim about any real past paper.' },
  { kind: 'quiz', title: 'Doorsteps quiz', items: [
    { q: 'Ten true-false switches carve how many settings?', options: [
      '2¹⁰ = 1024',
      '2²⁰ = 1,048,576',
      '30 checks (10 x 3)',
      '584.5 years',
      '44 lessons',
    ], answer: 0, explain: 'Every switch doubles the count, so ten switches give 2^10 = 1024 — the pinned head of the census. Option two is the twenty-switch register 1,048,576, one full ladder rung higher. Option three is the verification bill, a cost rather than a count of settings. Option four is the clock reading for the sixty-four-switch brute force, and option five is the book\'s own closing count — all true registers, all answering different questions.' },
    { q: 'One verification pass over a 10-clause formula with 3 literals per clause spends how many single-literal checks?', options: [
      '10 checks',
      '1024 checks',
      '3 checks',
      '30 checks',
      '1,048,576 checks',
    ], answer: 3, explain: 'The ledger is clauses times literals per clause: 10 clauses x 3 literals = 30 checks, the pinned 30 checks (10 x 3). Option one counts only the clauses, option three prices a single clause, option two is the ten-switch search space that finding would face, and option five is the twenty-switch census — a real number, but from a different ladder.' },
    { q: 'Which pair of history pins is exactly right?', options: [
      'Cook and Levin in 1971; Karp in 1972 with 21 problems',
      'Cook and Levin in 1972; Karp in 1971 with 21 problems',
      'Cook and Levin in 1971; Karp in 1972 with 30 problems',
      'Cook and Levin in 1970; Karp in 1973 with 21 problems',
      'Cook alone in 1972; Levin and Karp together in 1971 with 30 problems',
    ], answer: 0, explain: 'The pinned plaque reads Cook-Levin 1971 for the first NP-completeness proof and Karp 1972 with 21 problems for the walk that spread it. Option two swaps the two years, option three inflates the list with the 30-check register, option four shifts both dates, and option five reshuffles the names while borrowing the wrong count. The honest dates are 1971 and 1972, and the honest list is 21.' },
    { q: 'In the hand-off map, which parcel goes to which new owner?', options: [
      'The proof theory goes to Machine Learning',
      'The data-bearing cousins go to Machine Learning',
      'The exponential census goes to Machine Learning',
      'The P versus NP question goes to Machine Learning',
      'Nothing leaves this book; the map keeps every topic forever',
    ], answer: 1, explain: 'The map reads ToC the limits, ML the data-bearing cousins: fingerprints, samplers and nearness promises cross to Machine Learning, while the census, the proof theory and the open question stay with the Theory of Computation. Options one, three and four ship limits-side parcels to the violet shelf, and option five denies the hand-off that gives this lesson its name.' },
    { q: 'The book closes with how many lessons across how many chapters?', options: [
      '34 lessons over 3 chapters',
      '7 lessons over 10 chapters',
      '44 chapters over 10 lessons',
      '41 lessons over 10 chapters',
      '44 lessons over 10 chapters (34 + 7 + 3)',
    ], answer: 4, explain: 'The engine pins the closing arithmetic: the book closes at 44 lessons over 10 chapters (34 + 7 + 3) — chapters one to eight carry 34 together, chapter nine adds 7, chapter ten closes with 3. Option one keeps only the first summand, option two keeps only the second, option three swaps chapters with lessons, and option four is the honest pre-chapter-ten census of 41 — one final chapter short of the closing number.' },
  ] },
  { kind: 'formula', name: 'The doubling census', latex: '2^{10} = 1024, \\qquad 2^{20} = 1{,}048{,}576', note: 'every new switch doubles the settings: ten switches make 1024, twenty make 1,048,576 — the pinned head and second rung of the exponential census' },
  { kind: 'formula', name: 'The exponential clock', latex: '2^{64} \\approx 1.845 \\times 10^{19} \\text{ ops} \\approx 584.5 \\text{ years at } 10^{9} \\text{ ops/s}', note: 'at one operation per nanosecond the sixty-four-switch brute force waits 2^64 ~ 584.5 years at 1 op/ns — more than five centuries for a card-sized puzzle' },
  { kind: 'formula', name: 'The verification ledger', latex: 'T_{\\text{verify}} = (\\text{clauses}) \\times (\\text{literals per clause}) = 10 \\times 3 = 30', note: 'one look-up per literal: 10 clauses x 3 literals = 30 checks — the gentle side of the doorstep, priced at thirty ticks' },
  { kind: 'formula', name: 'The ladder rhythm', latex: 'n \\rightarrow n + 10 \\implies \\text{settings} \\times 2^{10} = \\text{settings} \\times 1024', note: 'ten more switches multiply the brute-force count by 1024 — the rhythm the census repeats, and the exact size of the gift a 1024-fold faster machine buys' },
  { kind: 'formula', name: 'The closing arithmetic', latex: '34 + 7 + 3 = 44 \\text{ lessons over } 10 \\text{ chapters}', note: 'the book closes at 44 lessons over 10 chapters (34 + 7 + 3): thirty-four engine lessons, seven frontier lessons, three synthesis lessons' },
  { kind: 'formula', name: 'The hand-off map', latex: '\\text{ToC} \\leftarrow \\text{the limits}, \\qquad \\text{ML} \\leftarrow \\text{the data-bearing cousins}', note: 'Theory of Computation owns the proof theory from here; Machine Learning takes the data-bearing cousins — named, not taught, honestly' },
]

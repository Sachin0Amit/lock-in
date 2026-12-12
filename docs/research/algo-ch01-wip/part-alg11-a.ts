import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/*  CS RUN 65 · algorithms ch.1 · seat 1.1 ‘What an Algorithm Owes’    */
/*  part A — the two part-A SVG builders (DLD slate palette) + the    */
/*  first third of the lesson blocks (opening + definition census +  */
/*  the first priced example).                                        */
/* ------------------------------------------------------------------ */

/* Body figure — the definition census: the input → steps → output
   pipeline with the five property tollgates beneath it. */
function alg11DefinitionCensusSvg(): string {
  const gates = [
    { name: 'Finiteness', l1: 'halts after', l2: 'finitely many steps' },
    { name: 'Definiteness', l1: 'every step is', l2: 'precisely defined' },
    { name: 'Input', l1: 'zero or more values', l2: 'given initially' },
    { name: 'Output', l1: 'one or more values', l2: 'produced' },
    { name: 'Effectiveness', l1: 'each step basic', l2: 'enough to carry out' },
  ]
  const gateX = [20, 200, 380, 560, 740]
  let tollgates = ''
  for (let i = 0; i < gates.length; i++) {
    const x = gateX[i]
    const cx = x + 85
    tollgates += `<rect x="${x}" y="185" width="170" height="118" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
    tollgates += `<circle cx="${cx}" cy="215" r="14" fill="none" stroke="#2563eb" stroke-width="1.5"/>`
    tollgates += `<text x="${cx}" y="219" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">${i + 1}</text>`
    tollgates += `<text x="${cx}" y="251" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">${gates[i].name}</text>`
    tollgates += `<text x="${cx}" y="271" text-anchor="middle" font-size="12" fill="#64748b">${gates[i].l1}</text>`
    tollgates += `<text x="${cx}" y="287" text-anchor="middle" font-size="12" fill="#64748b">${gates[i].l2}</text>`
    tollgates += `<path d="M ${cx - 9} 295 L ${cx - 4} 300 L ${cx + 7} 289" fill="none" stroke="#059669" stroke-width="2"/>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 340" role="img" aria-label="Definition census: given input values flow through a sequence of computational steps and leave as produced output values, passing five tollgates: finiteness, definiteness, input, output and effectiveness.">
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <rect x="20" y="60" width="150" height="64" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>
    <text x="95" y="88" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">INPUT</text>
    <text x="95" y="106" text-anchor="middle" font-size="12" fill="#64748b">the given values</text>
    <line x1="170" y1="92" x2="195" y2="92" stroke="#334155" stroke-width="1.5"/>
    <path d="M 195 88 L 205 92 L 195 96 Z" fill="#334155"/>
    <rect x="205" y="44" width="530" height="96" rx="10" fill="none" stroke="#2563eb" stroke-width="1.5"/>
    <text x="470" y="68" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">A SEQUENCE OF COMPUTATIONAL STEPS</text>
    <circle cx="280" cy="104" r="14" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
    <text x="280" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">1</text>
    <circle cx="470" cy="104" r="14" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
    <text x="470" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">2</text>
    <circle cx="660" cy="104" r="14" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
    <text x="660" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">3</text>
    <line x1="294" y1="104" x2="447" y2="104" stroke="#94a3b8" stroke-width="1.5"/>
    <path d="M 447 100 L 456 104 L 447 108 Z" fill="#94a3b8"/>
    <line x1="484" y1="104" x2="637" y2="104" stroke="#94a3b8" stroke-width="1.5"/>
    <path d="M 637 100 L 646 104 L 637 108 Z" fill="#94a3b8"/>
    <text x="280" y="134" text-anchor="middle" font-size="12" fill="#64748b">compare</text>
    <text x="470" y="134" text-anchor="middle" font-size="12" fill="#64748b">decide</text>
    <text x="660" y="134" text-anchor="middle" font-size="12" fill="#64748b">move</text>
    <line x1="735" y1="92" x2="760" y2="92" stroke="#334155" stroke-width="1.5"/>
    <path d="M 760 88 L 770 92 L 760 96 Z" fill="#334155"/>
    <rect x="770" y="60" width="150" height="64" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>
    <text x="845" y="88" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">OUTPUT</text>
    <text x="845" y="106" text-anchor="middle" font-size="12" fill="#64748b">the produced values</text>
    <path d="M 640 140 L 640 170" stroke="#94a3b8" stroke-width="1"/>
    <line x1="105" y1="170" x2="825" y2="170" stroke="#94a3b8" stroke-width="1"/>
    <line x1="105" y1="170" x2="105" y2="183" stroke="#94a3b8" stroke-width="1"/>
    <line x1="285" y1="170" x2="285" y2="183" stroke="#94a3b8" stroke-width="1"/>
    <line x1="465" y1="170" x2="465" y2="183" stroke="#94a3b8" stroke-width="1"/>
    <line x1="645" y1="170" x2="645" y2="183" stroke="#94a3b8" stroke-width="1"/>
    <line x1="825" y1="170" x2="825" y2="183" stroke="#94a3b8" stroke-width="1"/>
    <text x="470" y="160" text-anchor="middle" font-size="12" font-style="italic" fill="#64748b">the five tollgates — a procedure must clear all five</text>
    ${tollgates}
  </g>
</svg>`
}

/* Body figure — the shelf hunt: the 16-title shelf drawn, the linear
   arrow walking all 16 spines, the halving bars cutting 16 → 8 → 4 → 2 → 1. */
function alg11ShelfHuntSvg(): string {
  const n = 16
  const spineW = 48
  const gap = 5
  const x0 = 44
  let spines = ''
  let ticks = ''
  for (let i = 0; i < n; i++) {
    const x = x0 + i * (spineW + gap)
    const cx = x + spineW / 2
    spines += `<rect x="${x}" y="48" width="${spineW}" height="78" rx="3" fill="#e2e8f0" stroke="#334155" stroke-width="1"/>`
    spines += `<text x="${cx}" y="142" text-anchor="middle" font-size="12" fill="#64748b">${i + 1}</text>`
    ticks += `<circle cx="${cx}" cy="210" r="3.5" fill="#2563eb"/>`
  }
  const rows = [
    { y: 272, w: 768, count: '16 titles', dia: 494, glossAnchor: 'end', glossX: 848, gloss: 'one look: 16 → 8' },
    { y: 298, w: 384, count: '8 titles', dia: 302, glossAnchor: 'start', glossX: 502, gloss: 'one look: 8 → 4' },
    { y: 324, w: 192, count: '4 titles', dia: 206, glossAnchor: 'start', glossX: 310, gloss: 'one look: 4 → 2' },
    { y: 350, w: 96, count: '2 titles', dia: 158, glossAnchor: 'start', glossX: 214, gloss: 'one look: 2 → 1' },
    { y: 376, w: 48, count: '1 title', dia: 134, glossAnchor: 'start', glossX: 166, gloss: 'the fifth look examines the last title' },
  ]
  let halving = ''
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i]
    const cy = r.y + 8
    halving += `<rect x="110" y="${r.y}" width="${r.w}" height="16" rx="3" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
    halving += `<text x="48" y="${r.y + 12}" text-anchor="start" font-size="12" fill="#64748b">look ${i + 1}</text>`
    halving += `<text x="118" y="${r.y + 12}" text-anchor="start" font-size="12" fill="#1e293b">${r.count}</text>`
    halving += `<path d="M ${r.dia} ${cy - 5} L ${r.dia + 5} ${cy} L ${r.dia} ${cy + 5} L ${r.dia - 5} ${cy} Z" fill="#d97706"/>`
    halving += `<text x="${r.glossX}" y="${r.y + 12}" text-anchor="${r.glossAnchor}" font-size="12" fill="#64748b">${r.gloss}</text>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 430" role="img" aria-label="A shelf of sixteen sorted titles: a linear scan lane touching all sixteen spines, and five halving rows whose live range falls sixteen to eight to four to two to one, at most five looks; on eight titles the same walk needs at most four looks.">
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">A sorted shelf of 16 titles — two hunts, one wanted call number</text>
    ${spines}
    <text x="470" y="158" text-anchor="middle" font-size="12" fill="#64748b">titles stand in call-number order — position 1 smallest, position 16 largest</text>
    <text x="44" y="196" text-anchor="start" font-size="13" font-weight="700" fill="#2563eb">linear scan — one spine at a time, up to 16 looks</text>
    <line x1="44" y1="210" x2="890" y2="210" stroke="#2563eb" stroke-width="2"/>
    <path d="M 890 205 L 900 210 L 890 215 Z" fill="#2563eb"/>
    ${ticks}
    <text x="44" y="248" text-anchor="start" font-size="13" font-weight="700" fill="#059669">halving scan — cut the live range in half each look</text>
    ${halving}
    <rect x="724" y="372" width="156" height="22" rx="11" fill="#059669"/>
    <text x="802" y="387" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">at most 5 looks</text>
    <text x="470" y="416" text-anchor="middle" font-size="12" fill="#64748b">on an 8-title shelf the same walk reads 8 → 4 → 2 → 1 — at most 4 looks</text>
  </g>
</svg>`
}

export const blocks11a: Block[] = [
  {
    kind: 'heading',
    text: 'A shelf of sixteen titles',
  },
  {
    kind: 'para',
    text: 'Picture the reference desk of a small college library. Behind it stands a single shelf of exactly 16 titles, and every spine carries a call number; because the library is an orderly place, the titles stand in call-number order — position 1 holds the smallest call number on the shelf, position 16 the largest. A reader arrives holding a torn slip of paper with one call number written on it and asks the only question that matters here: is that title on this shelf, and if so, where does it stand? The clerk can answer in more than one way, and — as this whole book will argue — the ways do not all cost the same.',
  },
  {
    kind: 'para',
    text: 'The obvious answer is to walk the shelf. Read the spine at position 1; if its call number is not the wanted one, read position 2; keep going until the wanted title appears or the shelf runs out, and in the worst case — the wanted title stands last, or is not there at all — the clerk reads all 16 spines. There is a second answer, and it is available only because this shelf is sorted: open the middle of the live range, compare the spine there once against the slip, and discard the half of the shelf that cannot possibly hold the wanted title. Both answers are procedures — finite-looking lists of instructions a tired clerk could follow. Whether both deserve the name *algorithm* is the business of this lesson.',
  },
  {
    kind: 'para',
    text: 'The book opens here on purpose, because the distinction is the foundation everything else stands on. A procedure is cheap to write: a recipe, a route to campus and a set of filing instructions all qualify as ordered steps. An algorithm owes more. It owes a precise definition of what its steps are, a correctness claim that holds on every input the problem allows, and a price — a defensible count of the steps it will need before it halts. Those three debts are the lesson: we name them, we price them, and we show that paying them is not paperwork but the difference between a sort that takes 1.30 ms and a sort that takes seventeen minutes.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Where this book begins',
    text: 'One idea carries the whole chapter: procedures are cheap to write, but algorithms are expensive to owe. Definition, correctness and price are three separate debts, and the shelf hunt pays all three in miniature — the definition census says what a hunt must be, the correctness census says whom it must serve, and the two priced hunts show that two correct answers can still carry wildly different bills.',
  },
  {
    kind: 'para',
    text: 'The lesson runs in three movements. First the definition census: one working definition, three roles — problem, instance, correctness — and five standing properties, each priced on the shelf. Second the first priced example: the shelf hunted two ways, 16 looks against 5, with the halving pattern named as a preview of chapter 3. Third the technology argument: two laptops and two sorting methods, priced until the numbers argue for themselves. A short close puts the debts on the ledger that the rest of the chapter — and the rest of the book — pays down.',
  },
  {
    kind: 'heading',
    text: 'The definition census: what the word owes',
  },
  {
    kind: 'para',
    text: 'Start with the definition the field actually uses, stated informally but honestly. An algorithm is a well-defined computational procedure that takes some value, or set of values, as input and produces some value, or set of values, as output. It is, at heart, a sequence of computational steps that transforms the input into the output. Nothing in the definition demands a particular medium: an algorithm may be specified in English prose, as a computer program, or even as a hardware design — and whatever carries it, the specification must be a precise description of the procedure, never a loose sketch of a hope.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Algorithm — the working definition',
    text: 'An algorithm is a well-defined computational procedure that takes some value, or set of values, as input and produces some value, or set of values, as output — a sequence of computational steps that transforms the input into the output. It may be specified in English, as a computer program, or as a hardware design; whatever the medium, the specification must be precise.',
  },
  {
    kind: 'para',
    text: 'Precision is the definition’s quiet demand, and it is worth pricing on a small refusal. “Look through the shelf for the book” is a wish, not a specification: it does not say where to start, what to compare, or when to stop. “Starting at position 1, compare the wanted call number with the spine in hand, move one position right, and stop when the numbers match or the shelf ends” is a specification — written in English, yes, but exact enough to follow, to check and to time. The same demand would hold had we written the hunt as a program or wired it into the library’s terminals: the medium may change; the precision may not.',
  },
  {
    kind: 'para',
    text: 'The definition quietly contains three roles that must be kept apart, because examinations love to blur them. A computational problem states the desired relationship between input and output in general terms — it is the wish, not the worker. An algorithm is a specific computational procedure for achieving that relationship. And an instance of a problem is one particular input, satisfying whatever constraints the problem imposes, for which a solution is wanted. Our shelf with its 16 sorted titles and one torn slip is an instance of the shelf-hunt problem, exactly the way one particular sequence of keys is an instance of the sorting problem this book returns to again and again.',
  },
  {
    kind: 'para',
    text: 'Correctness is defined against the whole family of instances, never against one lucky run. An algorithm is correct if, for every input instance, it halts with the correct output. An incorrect algorithm is not merely an algorithm having a bad day: it is a procedure that, on some instances, fails to halt at all or halts with a wrong answer. The definition is demanding on purpose. It is what lets us trust a method on inputs nobody has run yet — which is, in the end, the entire point of having methods instead of habits.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Problem, instance, correctness',
    text: 'A computational problem states the desired input/output relationship in general terms. An instance is one particular input, satisfying the problem’s constraints, for which a solution is to be computed. An algorithm is correct if, for every input instance, it halts with the correct output; an incorrect algorithm might not halt, or might halt with a wrong answer.',
  },
  {
    kind: 'para',
    text: 'There is an honest footnote to the census: an incorrect algorithm can still be useful when its error rate is controlled. The classic case — named here only as a preview, owned by later courses — is randomized primality testing, where the chance of a wrong verdict is engineered to be small enough to trust. The shelf hunts of this lesson carry no such footnote: each either finds the wanted title or reports its absence, exactly, every time. The general census stands as the default: correctness on every instance is the debt, and controlled error is a special exception that must argue for itself.',
  },
  {
    kind: 'figure',
    caption:
      'The definition census as a pipeline: given values enter as input, flow through a sequence of computational steps — compare, decide, move — and leave as output values. Below the pipeline stand the five tollgates a procedure must clear before it earns the name algorithm.',
    svg: alg11DefinitionCensusSvg(),
  },
  {
    kind: 'para',
    text: 'The figure’s lower lane is the second census, and it is the one every syllabus asks for. Five properties have stood as the tollgates of the word since Knuth set them out in the opening section of *The Art of Computer Programming*, and this book checks all five on every procedure it meets:',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'Finiteness — the procedure terminates after finitely many steps.',
      'Definiteness — each step is precisely defined.',
      'Input — the procedure receives zero or more values initially.',
      'Output — the procedure produces one or more values.',
      'Effectiveness — each step is basic enough to be carried out exactly, and in finite time.',
    ],
  },
  {
    kind: 'para',
    text: 'The census reads best when each property is priced on a live procedure, so price it on the shelf hunt. Finiteness: the scan examines at most 16 spines and then stops, and a clerk who might browse forever fails the first tollgate. Definiteness: “compare the wanted call number with the spine in hand” names one exact action, while “check whether the spine looks about right” names none. Input: the wanted call number and the 16 sorted titles are the values given initially. Output: the position where the title stands, or the honest report that it is not on this shelf. Effectiveness: comparing two call numbers and moving one position along a shelf are basic acts, each performable exactly and in finite time — by a clerk, by a card catalogue, or by a machine.',
  },
  {
    kind: 'para',
    text: 'Read as a set of tollgates, the census explains refusals and not just definitions. A procedure that fails any one gate is refused the name, however plausible it looks — the exercises at the close of this lesson stage a small gallery of refusals: one loop that never ends, one step written in fog, one step no human or machine could carry out. The gates are also independent of one another: a perfectly definite step can still be impossible to perform, and a procedure that always halts can still leave every step vague. Five gates, five questions, and the answer must be yes five times.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The repeat marks',
    text: 'GATE CSE and UGC NET have both asked this census as a direct-answer mark: list the five properties an algorithm must satisfy, or identify which property a named procedure violates. Cambridge 9618 and the IB expect the same census inside computational thinking. Write the five in the standing order — finiteness, definiteness, input, output, effectiveness — and define correctness as halting with the correct output on every input instance, never on the instances you happened to test.',
  },
  {
    kind: 'heading',
    text: 'The first priced example: two hunts, one shelf',
  },
  {
    kind: 'para',
    text: 'Now price the two hunts. The linear scan is the clerk’s walk: examine the spine at position 1, then position 2, and so on until the wanted call number appears or the shelf ends. Its worst case is exactly 16 examinations — the wanted title last, or absent — and its best case is a single examination. The halving hunt is greedier with its attention: hold the whole live range of the shelf, open the title in the middle of that range, compare once, and discard the half that cannot possibly hold the wanted call number. On a sorted shelf the discard is safe, because order guarantees which half the wanted title must stand in; on an unsorted shelf the same move is vandalism.',
  },
  {
    kind: 'para',
    text: 'The halving walk prices out beautifully on our shelf. Look 1 opens the middle of 16 titles and leaves 8 candidates; look 2 leaves 4; look 3 leaves 2; look 4 leaves 1; and look 5 examines that single survivor. Written as a ladder, the live range falls 16 → 8 → 4 → 2 → 1, so the halving hunt needs at most 5 looks where the linear walk needs as many as 16. On a half-size shelf of 8 sorted titles the census reads 8 versus 4: the ladder 8 → 4 → 2 → 1 costs the halving hunt one look fewer, while the linear worst case simply halves.',
  },
  {
    kind: 'algorithm',
    title: 'The halving shelf hunt',
    lines: [
      { code: 'HALVING-SHELF-HUNT(S, w)', note: 'S holds the shelf’s titles in call-number order; w is the wanted call number.' },
      { code: 'lo = 1' },
      { code: 'hi = 16', note: 'the live range is positions lo through hi — all 16 titles to begin with' },
      { code: 'while lo ≤ hi' },
      { code: '    mid = ⌊(lo + hi) / 2⌋', note: 'the middle of the live range' },
      { code: '    if S[mid] = w' },
      { code: '        return mid', note: 'found — the wanted title stands at position mid' },
      { code: '    if S[mid] < w' },
      { code: '        lo = mid + 1', note: 'on a sorted shelf the wanted number can only stand right of mid' },
      { code: '    else' },
      { code: '        hi = mid − 1', note: '…or left of mid' },
      { code: 'return NOT-ON-SHELF', note: 'the live range emptied — the title is not on this shelf' },
    ],
    note: 'Halving guarantees termination: every look removes at least half the live range, so at most 5 looks on 16 titles. This is chapter 3’s binary search, previewed here only; the pseudocode conventions themselves are priced in lesson 1.5.',
  },
  {
    kind: 'para',
    text: 'Read the loop as a finiteness proof in miniature. The live range begins at 16 titles and loses at least half at every comparison, so after four comparisons a single title can remain and the fifth look must end the hunt one way or the other — the first tollgate paid with room to spare. Definiteness pays in the same lines: every step is an assignment, a comparison or a return, each one precise. Correctness, though, is a conditional purchase: the discard steps are honest only because the shelf is sorted, a claim chapter 3 will state and prove properly under the name binary search. The lesson 1.2 discipline of loop invariants is exactly the tool that turns such claims into proofs.',
  },
  {
    kind: 'figure',
    caption:
      'The 16-title shelf and its two hunts. The blue lane is the linear scan — one comparison per spine, up to 16 looks. The five bars are the halving scan’s live range, falling 16 → 8 → 4 → 2 → 1 across five looks; on an 8-title shelf the same walk needs at most 4 looks.',
    svg: alg11ShelfHuntSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. The shelf hunt priced',
    steps: [
      'Take the worst case for each hunt on the 16-title shelf: the wanted title stands last — or is absent entirely.',
      'So, the linear scan reads all 16 spines, one comparison per spine: its worst case is 16 looks.',
      'Now, price the halving hunt the same way: the live range halves every look — $16 \\to 8 \\to 4 \\to 2 \\to 1$ — and the fifth look examines the single survivor, so its worst case is 5 looks.',
      'Check the smaller shelf: on 8 sorted titles the ladder reads $8 \\to 4 \\to 2 \\to 1$, so the census there is 8 versus 4.',
      'Hence on our shelf the halving hunt wins 16 to 5, and on the half-size shelf it wins 8 to 4 — halving the shelf cost the halving hunt only one look, but cost the linear hunt half its work.',
    ],
    answer: 'Worst cases on 16 titles: linear 16 looks, halving 5 looks (the ladder 16 → 8 → 4 → 2 → 1); on 8 titles: linear 8, halving 4.',
  },
  {
    kind: 'para',
    text: 'The two numbers grow differently, and the difference is the seed of the whole book. Double the shelf to 32 sorted titles and the linear worst case doubles with it to 32 examinations, while the halving worst case grows by exactly one look, to 6 — one extra halving absorbs the entire doubled range. Grow the shelf again and again: the linear bill tracks the shelf’s size, while the halving bill tracks only the number of halvings the size admits — four on our shelf, one more each doubling. Chapter 2 builds the machinery that prices such growth honestly; chapter 3 names the halving pattern binary search and generalises it far beyond shelves; and chapter 4’s sorting census will lean on the same pattern at a million-key scale.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The precondition is part of the contract',
    text: 'The halving hunt is correct only on shelves that are actually sorted — sortedness is an input condition, not a wish. On an unsorted shelf, the middle comparison can point the hunt away from a title standing right there, and the hunt will end by reporting an absence that never happened. The linear scan needs no order at all. When a procedure’s correctness claim carries a condition, the condition belongs inside the claim — a discipline the exercises test at the end of this lesson and the invariant proofs of lesson 1.2 make exact.',
  },
  {
    kind: 'para',
    text: 'One honesty rule before any bigger price is quoted. A “look” on the shelf means one comparison of two call numbers, and this lesson counts exactly that — a comparison, a step, a basic operation — the way a shopkeeper counts coins. Choosing what to count is itself a modelling decision, and chapter 2 will make the choice formal with asymptotic notation; every price in this lesson is the honest, hand-counted version of that machinery. With the counting rule fixed and both hunts priced, the natural next question is what happens when the machine doing the hunting changes — and that question has a famous answer.',
  },
]

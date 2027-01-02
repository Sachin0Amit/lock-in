
import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Algorithms — chapter 1 "The Algorithm Idea" (whole-chapter 6-of-6:
 * CS RUN 65, 2026-12-15 — the book's FIRST written chapter). The pins
 * engine ALL GREEN 31/31 before any prose (the shelf hunt 16 vs 5, the
 * two-laptops technology pricing 10^9-vs-10^8 steps/s, the witness-array
 * insertion walk 12 comparisons / 10 shifts, the 30031 composite audit
 * 59 x 509 with the honest wording, the grid-city counterexample
 * optimal 46 vs nearest-neighbour 58 brute-forced over all 120 tours,
 * the film festival 4-of-8 earliest-end against the 2-film longest
 * trap, the exam-clash graph two triangles three slots, the engine
 * trace table best 88 at position 5). The six seats: 1.1 what an
 * algorithm owes (the definition census + the five properties + the
 * first priced example + algorithms as a technology), 1.2 correctness
 * reasoning (the loop invariant walk + induction + contradiction +
 * the counterexample craft), 1.3 computational thinking (decompose,
 * pattern, abstract + the 439/500 topper), 1.4 modeling story to
 * structure (the objects census + the film festival + the exam clash
 * + the courier), 1.5 expressing algorithms (the pseudocode
 * conventions + the 9618 census + the flowchart census + the trace
 * table), 1.R the unit completion review (the concept map, the three
 * bloodlines, the honest trades, the self-test ladder, the ch.2
 * doorstep). Sources: CLRS 3e ch.1-2 + Skiena 3e ch.1 (the banked
 * extracts). STUDY-NEVER-REPRODUCE absolute: every roster, program,
 * output, figure, quiz item and exercise below is OUR OWN,
 * engine-pinned in scripts/pins_alg1.py and scanned per-file by
 * scripts/scan_cs65.py.
 */
// ---------------------------------------------------------------------------
// seat 11 part part-alg11-a.ts
// ---------------------------------------------------------------------------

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
    tollgates += `<text x="${cx}" y="247" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">${gates[i].name}</text>`
    tollgates += `<text x="${cx}" y="266" text-anchor="middle" font-size="12" fill="#64748b">${gates[i].l1}</text>`
    tollgates += `<text x="${cx}" y="281" text-anchor="middle" font-size="12" fill="#64748b">${gates[i].l2}</text>`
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
    { y: 272, w: 704, count: '16 titles', dia: 512, glossAnchor: 'end', glossX: 848, gloss: 'one look: 16 → 8' },
    { y: 298, w: 352, count: '8 titles', dia: 336, glossAnchor: 'start', glossX: 520, gloss: 'one look: 8 → 4' },
    { y: 324, w: 176, count: '4 titles', dia: 248, glossAnchor: 'start', glossX: 344, gloss: 'one look: 4 → 2' },
    { y: 350, w: 88, count: '2 titles', dia: 204, glossAnchor: 'start', glossX: 256, gloss: 'one look: 2 → 1' },
    { y: 376, w: 44, count: '1 title', dia: 182, glossAnchor: 'start', glossX: 212, gloss: 'the fifth look examines the last title' },
  ]
  let halving = ''
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i]
    const cy = r.y + 8
    halving += `<rect x="160" y="${r.y}" width="${r.w}" height="16" rx="3" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
    halving += `<text x="48" y="${r.y + 12}" text-anchor="start" font-size="12" fill="#64748b">look ${i + 1}</text>`
    halving += `<text x="84" y="${r.y + 12}" text-anchor="start" font-size="12" fill="#1e293b">${r.count}</text>`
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
    text: 'Picture a small college library. Behind the reference desk stands one shelf. It holds exactly 16 titles. Every spine carries a call number — the book’s address on the shelf. The library is an orderly place. So the titles stand in call-number order: position 1 holds the smallest call number on the shelf, position 16 the largest. Now a reader walks up holding a torn slip of paper. One call number is written on it. She asks the only question that matters here: is that title on this shelf? And if it is, where does it stand? The clerk can answer in more than one way. As this whole book will argue, the ways do not all cost the same.',
  },
  {
    kind: 'para',
    text: 'The obvious answer is to walk the shelf. Read the spine at position 1. If its call number is not the wanted one, read position 2. Keep going until the wanted title appears or the shelf runs out. In the worst case the clerk reads all 16 spines. That worst case comes when the wanted title stands last — or is not there at all. There is a second answer. It is available only because this shelf is sorted. Open the middle of the live range — the stretch of shelf still worth searching. Compare the spine there once against the slip. Then discard the half of the shelf that cannot possibly hold the wanted title. Both answers are **procedures** — lists of steps with an end in sight, plain enough for a tired clerk to follow. Do both deserve the name **algorithm**? That is the business of this lesson.',
  },
  {
    kind: 'para',
    text: 'The book opens here on purpose. This distinction is the foundation everything else stands on. A procedure is cheap to write. A recipe is one. So is a route to campus, or a set of filing instructions — ordered steps, all of them. An algorithm owes more. It owes a precise definition of what its steps are. It owes a correctness claim that holds on every input the problem allows. And it owes a price — a count of the steps it will need before it halts, before it stops once and for all. The count must be one you can defend. Those three debts are the lesson. We name them. We price them. Then we show that paying them is not paperwork. It is the difference between a sort that takes 1.30 ms and a sort that takes seventeen minutes.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Where this book begins',
    text: 'One idea carries the whole chapter. Procedures are cheap to write. Algorithms are expensive to owe. Definition, correctness and price are three separate debts, and the shelf hunt pays all three in miniature. The definition census says what a hunt must be. The correctness census says whom it must serve. The two priced hunts show that two correct answers can still carry wildly different bills.',
  },
  {
    kind: 'para',
    text: 'The lesson runs in three movements. First comes the definition census. A census is a full, careful count — nothing skipped. This one holds a working definition, three roles — problem, instance, correctness — and five standing properties, each priced on the shelf. Second comes the first priced example: the shelf hunted two ways, 16 looks against 5. The halving pattern is named there as a preview of chapter 3. Third comes the technology argument: two laptops and two sorting methods, priced until the numbers argue for themselves. A short close puts the debts on the ledger. The rest of the chapter — and the rest of the book — pays it down.',
  },
  {
    kind: 'heading',
    text: 'The definition census: what the word owes',
  },
  {
    kind: 'para',
    text: 'Start with the definition the field actually uses. It is stated informally here, but honestly. An algorithm is a well-defined computational procedure that takes some value, or set of values, as input and produces some value, or set of values, as output. In five-year-old words: you hand the procedure some values, it follows its steps, and it hands you back new values. At heart it is a sequence of computational steps that transforms the input into the output. Nothing in the definition demands a particular medium. The algorithm may be written in English prose. It may be a computer program. It may even be a hardware design. Whatever carries it, the specification must be a precise description of the procedure — never a loose sketch of a hope.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Algorithm — the working definition',
    text: 'An algorithm is a well-defined computational procedure that takes some value, or set of values, as input and produces some value, or set of values, as output — a sequence of computational steps that transforms the input into the output. It may be specified in English, as a computer program, or as a hardware design; whatever the medium, the specification must be precise. In five-year-old words: an algorithm is a list of steps so clear that anybody — or any machine — can follow it from the first step to the last. You hand over the input, the steps run, and the output comes back.',
  },
  {
    kind: 'para',
    text: 'Precision is the definition’s quiet demand. Price it on a small refusal. “Look through the shelf for the book” is a wish, not a specification. A specification is the steps written so exactly that nobody has to guess. The wish fails on all three counts: it does not say where to start, what to compare, or when to stop. Now try again. “Starting at position 1, compare the wanted call number with the spine in hand, move one position right, and stop when the numbers match or the shelf ends.” That is a specification. It is written in English, yes. But it is exact enough to follow, to check and to time. The same demand would hold if we wrote the hunt as a program, or wired it into the library’s terminals. The medium may change. The precision may not.',
  },
  {
    kind: 'para',
    text: 'The definition quietly contains three roles. They must be kept apart, because examinations love to blur them. A **computational problem** states the desired relationship between input and output in general terms — it is the wish, not the worker. In five-year-old words: the problem is the request written once, for everybody. An algorithm is a specific computational procedure for achieving that relationship. And an **instance** of a problem is one particular input, satisfying whatever constraints the problem imposes, for which a solution is wanted. One real job, walked in the door. Our shelf with its 16 sorted titles and one torn slip is an instance of the shelf-hunt problem. Exactly the way one particular sequence of keys is an instance of the sorting problem — the one this book returns to again and again.',
  },
  {
    kind: 'para',
    text: 'Correctness is defined against the whole family of instances, never against one lucky run. An algorithm is **correct** if, for every input instance, it halts with the correct output. Halting just means stopping, on purpose, at the end. An **incorrect** algorithm is not merely an algorithm having a bad day. It is a procedure that, on some instances, fails to halt at all — or halts with a wrong answer. The definition is demanding on purpose. It is what lets us trust a method on inputs nobody has run yet. That is, in the end, the entire point of having methods instead of habits.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Problem, instance, correctness',
    text: 'A computational problem states the desired input/output relationship in general terms. An instance is one particular input, satisfying the problem’s constraints, for which a solution is to be computed. An algorithm is correct if, for every input instance, it halts with the correct output; an incorrect algorithm might not halt, or might halt with a wrong answer. In five-year-old words: the problem is the standing request; an instance is one real job under that request; a correct algorithm answers every job right, and then stops.',
  },
  {
    kind: 'para',
    text: 'There is an honest footnote to the census. An incorrect algorithm can still be useful when its error rate is controlled. The classic case is randomized primality testing — named here only as a preview, owned by later courses. There the chance of a wrong verdict is engineered to be small enough to trust. The shelf hunts of this lesson carry no such footnote. Each either finds the wanted title or reports its absence — exactly, every time. So the general census stands as the default. Correctness on every instance is the debt. Controlled error is a special exception, and it must argue for itself.',
  },
  {
    kind: 'figure',
    caption:
      'The definition census as a pipeline. Given values enter as input. They flow through a sequence of computational steps — compare, decide, move — and leave as output values. Below the pipeline stand the five tollgates. A procedure must clear all five before it earns the name algorithm.',
    svg: alg11DefinitionCensusSvg(),
  },
  {
    kind: 'para',
    text: 'The figure’s lower lane is the second census. It is the one every syllabus asks for. Five properties have stood as the tollgates of the word since Knuth set them out in the opening section of *The Art of Computer Programming*. This book checks all five on every procedure it meets:',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'Finiteness — the procedure terminates after finitely many steps. In five-year-old words: it must finish; it cannot run on forever.',
      'Definiteness — each step is precisely defined. In five-year-old words: every step says exactly what to do; nobody has to guess.',
      'Input — the procedure receives zero or more values initially. In five-year-old words: it is given something to work on — maybe nothing, maybe a lot.',
      'Output — the procedure produces one or more values. In five-year-old words: it must hand back at least one answer.',
      'Effectiveness — each step is basic enough to be carried out exactly, and in finite time. In five-year-old words: each step is small and plain enough to actually do.',
    ],
  },
  {
    kind: 'para',
    text: 'The census reads best when each property is priced on a live procedure. So price it on the shelf hunt. Finiteness: the scan examines at most 16 spines and then stops. A clerk who might browse forever fails the first tollgate. Definiteness: “compare the wanted call number with the spine in hand” names one exact action. “Check whether the spine looks about right” names none. Input: the wanted call number and the 16 sorted titles are the values given initially. Output: the position where the title stands — or the honest report that it is not on this shelf. Effectiveness: comparing two call numbers and moving one position along a shelf are basic acts. Each can be carried out exactly, in finite time — by a clerk, by a card catalogue, or by a machine.',
  },
  {
    kind: 'para',
    text: 'Read as a set of tollgates, the census explains refusals, not just definitions. A procedure that fails any one gate is refused the name — however plausible it looks. The exercises at the close of this lesson stage a small gallery of refusals. One loop that never ends. One step written in fog. One step no human or machine could carry out. The gates are also independent of one another. A perfectly definite step can still be impossible to perform. A procedure that always halts can still leave every step vague. Five gates, five questions. The answer must be yes five times.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The repeat marks',
    text: 'GATE CSE and UGC NET have both asked this census as a direct-answer mark. List the five properties an algorithm must satisfy. Or name which property a given procedure violates. Cambridge 9618 and the IB expect the same census inside computational thinking. Write the five in the standing order — finiteness, definiteness, input, output, effectiveness. Define correctness as halting with the correct output on every input instance — never just on the instances you happened to test.',
  },
  {
    kind: 'heading',
    text: 'The first priced example: two hunts, one shelf',
  },
  {
    kind: 'para',
    text: 'Now price the two hunts. The **linear scan** is the clerk’s walk. Examine the spine at position 1, then position 2, and so on. Stop when the wanted call number appears or the shelf ends. Its worst case is exactly 16 examinations — the wanted title last, or absent. Its best case is a single examination. The **halving hunt** is greedier with its attention. Hold the whole live range. Open the title in the middle of that range. Compare once. Then discard the half that cannot possibly hold the wanted call number. On a sorted shelf the discard is safe: order guarantees which half the wanted title must stand in. On an unsorted shelf the same move is vandalism.',
  },
  {
    kind: 'para',
    text: 'The halving walk prices out beautifully on our shelf. Look 1 opens the middle of 16 titles and leaves 8 candidates. Look 2 leaves 4. Look 3 leaves 2. Look 4 leaves 1. Look 5 examines that single survivor. Written as a ladder, the live range falls 16 → 8 → 4 → 2 → 1. So the halving hunt needs at most 5 looks, where the linear walk needs as many as 16. Now try a half-size shelf of 8 sorted titles. The census there reads 8 versus 4. The ladder 8 → 4 → 2 → 1 costs the halving hunt one look fewer. The linear worst case simply halves.',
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
    note: 'Halving guarantees termination: every look removes at least half the live range, so at most 5 looks on 16 titles. In five-year-old words: each look throws half the shelf away, so the hunt must end fast. This is chapter 3’s binary search, previewed here only; the pseudocode conventions themselves are priced in lesson 1.5.',
  },
  {
    kind: 'para',
    text: 'Read the loop as a finiteness proof in miniature. The live range begins at 16 titles. It loses at least half at every comparison. So after four comparisons a single title can remain. The fifth look must end the hunt one way or the other — the first tollgate paid, with room to spare. Definiteness pays in the same lines: every step is an assignment, a comparison or a return, each one precise. Correctness, though, is a conditional purchase. The discard steps are honest only because the shelf is sorted. Chapter 3 will state and prove that claim properly, under the name **binary search** — the grown-up name for this halving hunt. The lesson 1.2 discipline of loop invariants is exactly the tool that turns such claims into proofs.',
  },
  {
    kind: 'figure',
    caption:
      'The 16-title shelf and its two hunts. The blue lane is the linear scan — one comparison per spine, up to 16 looks. The five bars are the halving scan’s live range, falling 16 → 8 → 4 → 2 → 1 across five looks. On an 8-title shelf the same walk needs at most 4 looks.',
    svg: alg11ShelfHuntSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. The shelf hunt priced',
    steps: [
      'Take the worst case for each hunt on the 16-title shelf: the wanted title stands last — or is absent entirely.',
      'So, the linear scan reads all 16 spines, one comparison per spine: its worst case is 16 looks.',
      'Now, price the halving hunt the same way: the live range halves every look — $16 \\to 8 \\to 4 \\to 2 \\to 1$ — and the fifth look examines the single survivor. Its worst case is 5 looks.',
      'Check the smaller shelf: on 8 sorted titles the ladder reads $8 \\to 4 \\to 2 \\to 1$, so the census there is 8 versus 4.',
      'Hence on our shelf the halving hunt wins 16 to 5, and on the half-size shelf it wins 8 to 4. Halving the shelf cost the halving hunt only one look. It cost the linear hunt half its work.',
    ],
    answer: 'Worst cases on 16 titles: linear 16 looks, halving 5 looks (the ladder 16 → 8 → 4 → 2 → 1); on 8 titles: linear 8, halving 4.',
  },
  {
    kind: 'para',
    text: 'The two numbers grow differently, and the difference is the seed of the whole book. Double the shelf to 32 sorted titles. The linear worst case doubles with it, to 32 examinations. The halving worst case grows by exactly one look, to 6 — one extra halving absorbs the entire doubled range. Grow the shelf again and again. The linear bill tracks the shelf’s size. The halving bill tracks only the number of halvings the size admits — four on our shelf, one more each doubling. Chapter 2 builds the machinery that prices such growth honestly. Chapter 3 names the halving pattern binary search and generalises it far beyond shelves. And chapter 4’s sorting census will lean on the same pattern at a million-key scale.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The precondition is part of the contract',
    text: 'The halving hunt is correct only on shelves that are actually sorted. Sortedness is an input condition, not a wish. On an unsorted shelf, the middle comparison can point the hunt away from a title standing right there. The hunt will end by reporting an absence that never happened. The linear scan needs no order at all. When a procedure’s correctness claim carries a condition, the condition belongs inside the claim. The exercises test that discipline at the end of this lesson. The invariant proofs of lesson 1.2 make it exact.',
  },
  {
    kind: 'para',
    text: 'One honesty rule before any bigger price is quoted. A “look” on the shelf means one comparison of two call numbers. This lesson counts exactly that — a comparison, a step, a basic operation — the way a shopkeeper counts coins. Choosing what to count is itself a modelling decision. Chapter 2 will make the choice formal with asymptotic notation. Every price in this lesson is the honest, hand-counted version of that machinery. The counting rule is fixed, and both hunts are priced. So the next question is natural: what happens when the machine doing the hunting changes? That question has a famous answer.',
  },
]

// ---------------------------------------------------------------------------
// seat 11 part part-alg11-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 65 · algorithms ch.1 · seat 1.1 ‘What an Algorithm Owes’    */
/*  part B — the machine-race SVG builder (DLD slate palette) + the  */
/*  middle third of the lesson blocks (algorithms as a technology,  */
/*  the two-laptop pricing, and the running problem: sorting).        */
/* ------------------------------------------------------------------ */

/* Body figure — the two-laptop step-count race: the four pinned
   panels (fast+quadratic and slow+n lg n at n = 10,000 and 1,000,000). */
function alg11MachineRaceSvg(): string {
  const panels = [
    { x: 48, y: 92, stroke: '#2563eb', head: 'fast laptop · quadratic (n²)', big: '100,000,000 steps', time: 'runs in 0.1 s', winner: false },
    { x: 492, y: 92, stroke: '#d97706', head: 'slow laptop · n lg n method', big: '130,000 steps', time: 'runs in 1.30 ms — the slower machine finishes first', winner: true },
    { x: 48, y: 236, stroke: '#2563eb', head: 'fast laptop · quadratic (n²)', big: '1,000,000,000,000 steps', time: 'runs in 1,000 s — seventeen minutes', winner: false },
    { x: 492, y: 236, stroke: '#d97706', head: 'slow laptop · n lg n method', big: '19,000,000 steps', time: 'runs in 190 ms', winner: true },
  ]
  let panelSvg = ''
  for (const p of panels) {
    const cx = p.x + 200
    panelSvg += `<rect x="${p.x}" y="${p.y}" width="400" height="96" rx="10" fill="none" stroke="${p.stroke}" stroke-width="1.5"/>`
    panelSvg += `<text x="${cx}" y="${p.y + 20}" text-anchor="middle" font-size="12" font-weight="700" fill="${p.stroke}">${p.head}</text>`
    panelSvg += `<text x="${cx}" y="${p.y + 46}" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">${p.big}</text>`
    panelSvg += `<text x="${cx}" y="${p.y + 70}" text-anchor="middle" font-size="12" fill="#334155">${p.time}</text>`
    if (p.winner) {
      panelSvg += `<rect x="${p.x + 326}" y="${p.y + 8}" width="58" height="20" rx="10" fill="#059669"/>`
      panelSvg += `<text x="${p.x + 355}" y="${p.y + 22}" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">faster</text>`
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 400" role="img" aria-label="The priced race between two laptops: at n = 10,000 the fast laptop runs the quadratic method in 0.1 s while the ten-times-slower laptop runs the n lg n method in 1.30 ms; at n = 1,000,000 the fast laptop needs 1,000 s, seventeen minutes, while the slow laptop needs 190 ms — the method beats the machine by four orders of magnitude.">
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Two laptops, two methods — the priced race</text>
    <text x="470" y="46" text-anchor="middle" font-size="12" fill="#64748b">fast laptop 10⁹ steps/s · slow laptop 10⁸ steps/s — ten times slower</text>
    <text x="48" y="80" text-anchor="start" font-size="13" font-weight="700" fill="#1e293b">n = 10,000</text>
    ${panelSvg}
    <text x="470" y="144" text-anchor="middle" font-size="13" font-weight="700" fill="#64748b">vs</text>
    <text x="48" y="224" text-anchor="start" font-size="13" font-weight="700" fill="#1e293b">n = 1,000,000</text>
    <text x="470" y="288" text-anchor="middle" font-size="13" font-weight="700" fill="#64748b">vs</text>
    <rect x="190" y="356" width="560" height="30" rx="15" fill="#059669"/>
    <text x="470" y="375" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">the method beats the machine by four orders of magnitude</text>
  </g>
</svg>`
}

export const blocks11b: Block[] = [
  {
    kind: 'heading',
    text: 'Algorithms as a technology: the two-laptop pricing',
  },
  {
    kind: 'para',
    text: 'A fair question opens the second census. It deserves a straight answer before any number is computed. Suppose computers were infinitely fast and memory were free. Would anyone still need to study algorithms? Yes — and for a reason that has nothing to do with speed. You would still want to show that your method terminates, and that it finishes with the correct answer. Correctness is not delivered by hardware. An infinitely fast machine running a wrong method is merely an infinitely fast way of being wrong. The definition census of the previous section survives even a miracle machine intact.',
  },
  {
    kind: 'para',
    text: 'Reality, of course, supplies no miracles. Computers may be fast, but they are not infinitely fast. Memory may be inexpensive, but it is not free. Computing time is a bounded resource. So is the space in memory. A responsible discipline spends both the way an engineer spends load-bearing steel — deliberately, and with arithmetic. That is the technology argument. **Efficiency** — how much time and memory a method eats — is a technology in its own right. It stands beside processors, networks and compilers. Choosing methods wisely contributes as much to total system performance as choosing hardware does. The claim sounds abstract until you price it. So price it.',
  },
  {
    kind: 'para',
    text: 'The pricing needs two laptops and two sorting methods. The fast laptop executes $10^{9}$ steps per second — a billion basic operations every second. The slow laptop executes $10^{8}$, exactly ten times fewer. The methods are priced by how their step counts grow with the input size $n$. The **quadratic method** — the insertion-sort family that lesson 1.2 and chapter 4 walk in full — needs a step count that grows like $n^2$. Doubling the input roughly quadruples the work. The $n \\lg n$ method — the merge-sort family of chapter 4 — grows like $n \\lg n$. Here $\\lg n$ means $\\log_2 n$: the number of times $n$ can be halved before reaching 1. That is the very ladder the shelf hunt climbed.',
  },
  {
    kind: 'para',
    text: 'A step, for this pricing, is one basic operation. One comparison. One move of a key. One arithmetic act. It is the shelf hunt’s “look”, promoted to general currency. Hand-counting steps is honest enough to rank methods — which is all this lesson asks of it. Chapter 2 will replace the hand count with real asymptotic machinery. And — a promise worth making early — the ranking will survive the upgrade unchanged. What no upgrade survives is a method that is wrong about its own growth. The table below is the discipline that keeps the counting honest.',
  },
  {
    kind: 'table',
    caption: 'The two-laptop pricing — step counts first, then one division each by a laptop’s step rate.',
    head: ['input size', 'method', 'steps', 'the priced run'],
    rows: [
      ['n = 10,000', 'quadratic (n²)', '100,000,000', '0.1 s on the fast laptop · 1.0 s on the slow laptop'],
      ['n = 10,000', 'n lg n', '130,000', '1.30 ms on the slow laptop'],
      ['n = 1,000,000', 'quadratic (n²)', '1,000,000,000,000', '1,000 s — seventeen minutes — on the fast laptop'],
      ['n = 1,000,000', 'n lg n', '19,000,000', '190 ms on the slow laptop'],
    ],
  },
  {
    kind: 'para',
    text: 'The four counts are not conjured. Each is one honest step from a growth law. The quadratic law at $n = 10{,}000$ is $10{,}000^2 = 100{,}000{,}000$ — the square of the input size. At $n = 1{,}000{,}000$ it is $1{,}000{,}000^2$, the trillion-step row. The $n \\lg n$ law multiplies each input size by its own halving count. $\\lg 10{,}000 \\approx 13$, giving $10{,}000 \\times 13 = 130{,}000$ steps. And $\\lg 1{,}000{,}000 \\approx 19$, giving $1{,}000{,}000 \\times 19 = 19{,}000{,}000$. Those halving counts are the ladder again — four halvings served the 16-title shelf; thirteen and nineteen serve these inputs. They are the reason the better method barely notices the bigger input.',
  },
  {
    kind: 'para',
    text: 'Walk the first row. At $n = 10{,}000$ the quadratic method costs $100{,}000{,}000$ steps. The fast laptop runs that in $0.1$ s. The ten-times-slower laptop needs $1.0$ s. The $n \\lg n$ method on the same input costs $130{,}000$ steps, and even the slow laptop finishes that in $1.30$ ms. Now pair the finishes honestly. The fast machine running the quadratic method needs $0.1$ s. The slow machine running the better method needs $1.30$ ms. The slower laptop is the faster finisher — and no overclocking was involved. Put the buyer’s hat on. A hardware upgrade buys one factor of ten, once, at whatever the machine costs. The method switch bought more, on the laptop already owned. And the saving compounds as $n$ grows.',
  },
  {
    kind: 'para',
    text: 'At $n = 1{,}000{,}000$ the lesson hardens into a verdict. The quadratic method costs $1{,}000{,}000{,}000{,}000$ steps — a trillion. Even the fast laptop grinds for $1{,}000$ s, seventeen minutes, before the sort completes. The $n \\lg n$ method costs $19{,}000{,}000$ steps, and the slow laptop finishes those in $190$ ms. Set the two finishes side by side: $1{,}000$ s against $0.19$ s. The method beats the machine by four orders of magnitude. The slower hardware, running the better method, wins by a margin no ten-fold speed-up can overturn. And the margin widens as inputs grow. That single sentence is the whole argument for algorithms as a technology.',
  },
  {
    kind: 'figure',
    caption:
      'The race, priced. Left column: the fast laptop (10⁹ steps/s) running the quadratic method. Right column: the ten-times-slower laptop (10⁸ steps/s) running the n lg n method. At n = 10,000 it is 0.1 s against 1.30 ms. At n = 1,000,000 it is 1,000 s — seventeen minutes — against 190 ms.',
    svg: alg11MachineRaceSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 2. The laptops raced',
    steps: [
      'Take the fast laptop with the quadratic method at $n = 10{,}000$: the bill is $100{,}000{,}000$ steps at $10^{9}$ steps per second, so the run lasts $100{,}000{,}000 / 10^{9} = 0.1$ s.',
      'So, the same method on the slow laptop costs ten times the time: the same $100{,}000{,}000$ steps at $10^{8}$ per second run for $1.0$ s.',
      'Now, hand the slow laptop the better method: at $n = 10{,}000$ the $n \\lg n$ bill is $130{,}000$ steps, and $130{,}000 / 10^{8}$ s works out to $1.30$ ms.',
      'Check the big input: at $n = 1{,}000{,}000$ the quadratic bill is $1{,}000{,}000{,}000{,}000$ steps — $1{,}000$ s, seventeen minutes, on the fast laptop — while the $n \\lg n$ bill is $19{,}000{,}000$ steps, $190$ ms on the slow laptop.',
      'Hence the census line: the method beats the machine by four orders of magnitude, and the gap widens as the inputs grow.',
    ],
    answer: 'n = 10,000: 0.1 s (fast, quadratic) against 1.30 ms (slow, n lg n). n = 1,000,000: 1,000 s (fast, quadratic) against 190 ms (slow, n lg n).',
  },
  {
    kind: 'para',
    text: 'Why does the better method win so rudely? Both step counts are products, but of different factors. The quadratic bill carries a factor of $n$. The $n \\lg n$ bill carries a factor of $\\lg n$. And while $n$ grows in step with the input, $\\lg n$ crawls: roughly 13 when $n$ is 10,000, still only about 19 when $n$ is a million. Constants do run the other way. For small inputs the quadratic method can honestly win, because its constant factor is typically the smaller of the two. But constants buy a head start, not a different finish line. Past a crossover point the growth rate decides. Nothing rescues $n^2$ once $n$ is large. Chapter 2 turns this hand-waved “grows like” into precise asymptotics. The shelf and the table have already told the story.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why the method beats the machine',
    text: 'Four numbers do all the arguing. At $n = 10{,}000$: $100{,}000{,}000$ steps against $130{,}000$. At $n = 1{,}000{,}000$: $1{,}000{,}000{,}000{,}000$ against $19{,}000{,}000$. The hardware gap between the laptops is one factor of ten. The method gap is four orders of magnitude, and widening. The machine is a multiplier on the bill — the method is the bill.',
  },
  {
    kind: 'para',
    text: 'The argument generalises far past sorting. Total system performance depends on choosing efficient methods as much as on choosing fast hardware. That is what it means to call algorithms a technology. Take any contemporary service that maps a route across a city. Fast processors matter. So do a graphical interface and wide-area networking. And so do the shortest-path calculations underneath them, the map rendering, the address interpolation. Strip the algorithms out and the hardware becomes a very fast box waiting for instructions. Even software that looks algorithm-free rides on them: compilers, network routing and the hardware’s own design are algorithms at work. The technology stack has many layers, and this one is load-bearing.',
  },
  {
    kind: 'para',
    text: 'The argument priced time because time is the easiest resource to count. But the census is not time-only. Memory is the second bounded resource. A method that must hold an entire second copy of its input pays in space the way the quadratic method pays in steps. At a million keys, the second copy is a real, budgetable cost. When an examination asks for measures of efficiency other than speed, the honest answer is the resource list — time, space, even the programmer’s own effort. Time and space are the two that chapter 2’s machinery is built to price. A method is not efficient in the abstract. It is efficient, or not, against a named resource.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The priced race on the examinations',
    text: 'This census prices directly on the examinations. GATE CSE and UGC NET ask you to compute a running time from a step count and a rate. That is one division. Then compare methods by growth rather than by constants. Cambridge 9618 asks the same counting in pseudocode terms, tallying the operations a loop performs. The drill is short. Count the steps. Divide by the rate. Compare the growth. Every number in the two-laptop table is that drill, worked.',
  },
  {
    kind: 'heading',
    text: 'The running problem: sorting',
  },
  {
    kind: 'para',
    text: 'The book now names its running problem. You already know the move from school: lining up from shortest to tallest. The grown-up name is **sorting**. The choice is honest industry rather than laziness. Many programs use sorting as an intermediate step. A great many algorithms consume their input only after it has been put in order. The halving hunt of this very lesson is one of them — it exists only because a shelf somewhere was sorted first. A problem statement in this book’s format has two lines, and the sorting problem’s read: Input — a sequence of $n$ keys $\\langle a_1, a_2, \\dots, a_n \\rangle$. Output — a permutation $\\langle a^{\\prime}_1, a^{\\prime}_2, \\dots, a^{\\prime}_n \\rangle$ of the input sequence such that $a^{\\prime}_1 \\le a^{\\prime}_2 \\le \\dots \\le a^{\\prime}_n$.',
  },
  {
    kind: 'para',
    text: 'Two words in that statement earn their keep. **Nondecreasing** — the chain $a^{\\prime}_1 \\le a^{\\prime}_2 \\le \\dots \\le a^{\\prime}_n$ with equals allowed — is the honest order for sorting. In five-year-old words: never going down — it may stay level, but it may not dip. Equal keys occur, and they must survive sorting. **Permutation** says the output is a reordering of exactly the input keys, with nothing added, dropped or duplicated. A method that loses one of the input keys has not sorted; it has mislaid. An instance of the sorting problem is one particular sequence — a class register, a list of readings, a row of call numbers. And this book’s instances are always its own: the arrays, rosters and readings of later lessons carry every walk, never a borrowed table.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The sorting problem',
    text: 'Input: a sequence of $n$ keys $\\langle a_1, a_2, \\dots, a_n \\rangle$. Output: a permutation $\\langle a^{\\prime}_1, a^{\\prime}_2, \\dots, a^{\\prime}_n \\rangle$ of the input sequence such that $a^{\\prime}_1 \\le a^{\\prime}_2 \\le \\dots \\le a^{\\prime}_n$ — the keys in nondecreasing order, equals allowed, nothing lost. In five-year-old words: take the keys you were given, line them up from smallest to biggest, lose nothing, add nothing.',
  },
  {
    kind: 'para',
    text: 'Where do the walks happen? Lesson 1.2 walks **insertion sort** — a slow-but-sure member of the quadratic family — key by key over an array of our own choosing. It proves the sort correct with a loop invariant. Chapter 4 owns the full sorting census, quadratic against $n \\lg n$, and prices every member of both families properly. This lesson has priced only the two growth rates, and that was deliberate. The census matters only once you believe the rates, and the two-laptop table is the belief machine. At $n = 1{,}000{,}000$ the family you choose is worth more than the laptop you buy. That sentence is why the chapter exists.',
  },
  {
    kind: 'para',
    text: 'The sorting problem also makes the problem-versus-instance census concrete enough to examine. “Sort the register” is not an instance. The register itself — the names in today’s order — is. The problem is the standing contract. Each instance is one delivery under that contract. A method earns the name algorithm only by honouring every delivery. That is why correctness statements in this book always quantify over instances. And it is why an exam answer that verifies one example has verified nothing: an example is a witness, not a proof. Lesson 1.2 turns that observation into the chapter’s proof discipline — counterexamples, induction and invariants. It is the natural next stop after this one.',
  },
  {
    kind: 'para',
    text: 'Notice, before the lesson closes, how much pattern recognition has already been spent. The halving hunt on 16 titles and the $n \\lg n$ method on a million keys are the same shape wearing different clothes. Both win by repeatedly halving the problem. The ladder 16 → 8 → 4 → 2 → 1 is the shelf-sized shadow of the factor $\\lg n$ in the big table. Lesson 1.3 names this craft — decomposition, pattern recognition, abstraction, algorithm design. Chapter 3 generalises the halving shape into divide-and-conquer. From here on, one of the first questions this book will ask of a new problem is: which known shape is this wearing?',
  },
  {
    kind: 'para',
    text: 'Correctness for sorting deserves the last word of the section. It completes the section-two census on live data. A sorting method is correct if every input sequence — every instance, however awkward — returns as a permutation of itself in nondecreasing order. Not the sequences you tested: every sequence. That includes the one already sorted, the one standing in reverse, and the one where every key equals every other. That “every” is precisely what the invariant proofs of lesson 1.2 exist to deliver. It is why this book refuses to write “it works” without appending “on every instance”. The debts were three. All three now have numbers, names and a ledger.',
  },
]

// ---------------------------------------------------------------------------
// seat 11 part part-alg11-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 65 · algorithms ch.1 · seat 1.1 ‘What an Algorithm Owes’    */
/*  part C — the property-gallery and halving-ladder SVG builders     */
/*  (DLD slate palette) + the last third of the lesson blocks: the    */
/*  close, the terms census, the quiz (key 0, 2, 4, 0, 1) and the    */
/*  exercises with their solution figures.                            */
/* ------------------------------------------------------------------ */

/* Solution figure — the property-failure gallery: three refusal
   panels (a non-finite loop, a vague step, an ineffective step). */
function alg11PropertyGallerySvg(): string {
  const panels = [
    {
      x: 20,
      s1: '“keep looking until',
      s2: 'you feel lucky”',
      verdict: 'fails FINITENESS',
      g1: 'the hunt can run forever —',
      g2: 'no last step is ever reached',
    },
    {
      x: 328,
      s1: '“check roughly whether',
      s2: 'the shelf is in order”',
      verdict: 'fails DEFINITENESS',
      g1: '“roughly” is not a precise',
      g2: 'instruction anyone can follow',
    },
    {
      x: 636,
      s1: '“hold the whole catalogue',
      s2: 'in your head”',
      verdict: 'fails EFFECTIVENESS',
      g1: 'the step is not basic enough',
      g2: 'to carry out in finite time',
    },
  ]
  let gallery = ''
  for (let i = 0; i < panels.length; i++) {
    const p = panels[i]
    const cx = p.x + 142
    gallery += `<rect x="${p.x}" y="44" width="284" height="270" rx="10" fill="none" stroke="#dc2626" stroke-width="1.5"/>`
    gallery += `<rect x="${p.x + 100}" y="50" width="84" height="22" rx="11" fill="#dc2626"/>`
    gallery += `<text x="${cx}" y="65" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">REFUSED</text>`
    if (i === 0) {
      gallery += `<circle cx="${cx}" cy="118" r="24" fill="none" stroke="#334155" stroke-width="2"/>`
      gallery += `<path d="M ${cx + 24} 112 L ${cx + 24} 124 L ${cx + 14} 118 Z" fill="#334155"/>`
    } else if (i === 1) {
      gallery += `<rect x="${cx - 50}" y="94" width="100" height="48" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="6 4"/>`
      gallery += `<text x="${cx}" y="124" text-anchor="middle" font-size="14" font-weight="700" fill="#94a3b8">?</text>`
    } else {
      gallery += `<rect x="${cx - 50}" y="94" width="100" height="48" rx="8" fill="none" stroke="#334155" stroke-width="1.5"/>`
      gallery += `<line x1="${cx - 50}" y1="94" x2="${cx + 50}" y2="142" stroke="#dc2626" stroke-width="2"/>`
    }
    gallery += `<text x="${cx}" y="178" text-anchor="middle" font-size="12" font-style="italic" fill="#64748b">${p.s1}</text>`
    gallery += `<text x="${cx}" y="196" text-anchor="middle" font-size="12" font-style="italic" fill="#64748b">${p.s2}</text>`
    gallery += `<text x="${cx}" y="228" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">${p.verdict}</text>`
    gallery += `<text x="${cx}" y="250" text-anchor="middle" font-size="12" fill="#334155">${p.g1}</text>`
    gallery += `<text x="${cx}" y="266" text-anchor="middle" font-size="12" fill="#334155">${p.g2}</text>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 330" role="img" aria-label="The refusal gallery: three procedures refused the name algorithm — a loop that never halts fails finiteness, a step written in fog fails definiteness, and an undoable step fails effectiveness.">
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">The refusal gallery — three procedures that are not yet algorithms</text>
    ${gallery}
  </g>
</svg>`
}

/* Solution figure — the halving ladder: one row per look, the live
   range halving 16 → 8 → 4 → 2 → 1, with the 8-title ladder noted. */
function alg11HalvingLadderSvg(): string {
  const rows = [
    { y: 48, w: 704, count: '16 titles', dia: 522, glossAnchor: 'end', glossX: 848, gloss: 'one look: 16 → 8' },
    { y: 84, w: 352, count: '8 titles', dia: 346, glossAnchor: 'start', glossX: 530, gloss: 'one look: 8 → 4' },
    { y: 120, w: 176, count: '4 titles', dia: 258, glossAnchor: 'start', glossX: 354, gloss: 'one look: 4 → 2' },
    { y: 156, w: 88, count: '2 titles', dia: 214, glossAnchor: 'start', glossX: 266, gloss: 'one look: 2 → 1' },
    { y: 192, w: 44, count: '1 title', dia: 192, glossAnchor: 'start', glossX: 222, gloss: 'the fifth look examines the last title' },
  ]
  let ladder = ''
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i]
    const cy = r.y + 8
    ladder += `<rect x="170" y="${r.y}" width="${r.w}" height="16" rx="3" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
    ladder += `<text x="44" y="${r.y + 12}" text-anchor="start" font-size="12" fill="#64748b">look ${i + 1}</text>`
    ladder += `<text x="84" y="${r.y + 12}" text-anchor="start" font-size="12" fill="#1e293b">${r.count}</text>`
    ladder += `<path d="M ${r.dia} ${cy - 5} L ${r.dia + 5} ${cy} L ${r.dia} ${cy + 5} L ${r.dia - 5} ${cy} Z" fill="#d97706"/>`
    ladder += `<text x="${r.glossX}" y="${r.y + 12}" text-anchor="${r.glossAnchor}" font-size="12" fill="#64748b">${r.gloss}</text>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 250" role="img" aria-label="The halving ladder on a 16-title shelf: five rows, one per look, the live range halving 16 to 8 to 4 to 2 to 1 — at most five looks; the note adds the 8-title ladder, at most four looks.">
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="470" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">The halving ladder — every look cuts the live range in half</text>
    ${ladder}
    <rect x="724" y="192" width="156" height="22" rx="11" fill="#059669"/>
    <text x="802" y="207" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">at most 5 looks</text>
    <text x="470" y="238" text-anchor="middle" font-size="12" fill="#64748b">on an 8-title shelf the same ladder reads 8 → 4 → 2 → 1 — at most 4 looks</text>
  </g>
</svg>`
}

export const blocks11c: Block[] = [
  {
    kind: 'heading',
    text: 'What an algorithm owes',
  },
  {
    kind: 'para',
    text: 'The ledger can now be closed in one sentence. It is the sentence this chapter exists to teach: an algorithm owes finite, definite, effective steps, a correct answer on every instance, and a defensible price. Every clause was paid somewhere on the shelf. Finiteness, definiteness and effectiveness were the tollgates both hunts cleared. The input was a wanted call number against 16 sorted titles. The output was a position or an honest absence. Correctness meant every instance, including the worst ones. And the price was 16 looks against 5, then 0.1 s against 1.30 ms, then 1,000 s against 190 ms. Three sections, three debts, one shelf.',
  },
  {
    kind: 'para',
    text: 'The debts are separate, and keeping them separate is the discipline. A procedure can be perfectly defined and still never halt. It can halt every time and still be wrong on the one instance nobody tried. It can be finite, definite, correct and effective — and still be a hundred times too expensive to run. Definition answers “what is it?”. Correctness answers “can I trust it?”. Price answers “can I afford it?”. No clause substitutes for another. The rest of the book takes the three clauses in strict order: trust first, then cost, then scale.',
  },
  {
    kind: 'para',
    text: 'The road map follows the debts. Lesson 1.2 teaches the correctness clause — induction, loop invariants, contradiction and counterexamples — with insertion sort walked key by key. Lessons 1.3 to 1.5 build the working craft: computational thinking, modelling from story to structure, and the expression layer of pseudocode, flowcharts and trace tables. Chapter 2 then turns this lesson’s hand counts into asymptotics. $n^2$ and $n \\lg n$ become $\\Theta(n^2)$ and $\\Theta(n \\lg n)$, and the two-laptop table becomes a theorem. Chapter 3 returns the halving hunt under its proper name, binary search. Chapter 4 runs the full sorting census. And further out, chapter 8’s greedy proofs, the Data Structures book and the theory of computation each cash a debt first named right here.',
  },
  {
    kind: 'para',
    text: 'What you should carry out of the lesson is small, sharp and permanent. The word algorithm is a contract with five clauses and a bill. The clauses are the five properties. The bill is a correctness claim over every instance, plus a step count you can defend. When you meet a procedure — yours or anyone’s — ask the six questions. Does it halt? Is every step precise? What goes in? What comes out? Can each step actually be carried out? How many steps does the worst case cost? A procedure that answers all six is an algorithm. One that answers five is a bug wearing a badge. One that answers the price question badly is not a typo but a technology decision — the kind this chapter has just priced.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The direct-answer marks',
    text: 'For the examinations, two censuses from this lesson are repeat marks with direct answers. The five-property census — finiteness, definiteness, input, output, effectiveness, in that order. And the correctness definition — halts with the correct output on every input instance. GATE CSE and UGC NET ask both outright. Cambridge 9618 asks them inside computational thinking and pseudocode questions. Learn the five in order. Keep the “every” inside correctness. And never write “correct” when you mean “it passed the tests I tried”.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'algorithm', def: 'A well-defined computational procedure that takes some value, or set of values, as input and produces some value, or set of values, as output — a sequence of computational steps transforming the input into the output. In five-year-old words: a list of steps so clear that anyone can follow it, turning what you hand over into what you want back.' },
      { term: 'computational problem', def: 'A statement, in general terms, of the desired relationship between input and output. In five-year-old words: the standing request — what should come out for anything that goes in.' },
      { term: 'instance', def: 'One particular input, satisfying the problem’s constraints, for which a solution is to be computed. In five-year-old words: one real job that arrives under the standing request.' },
      { term: 'correct algorithm', def: 'An algorithm that halts with the correct output for every input instance. In five-year-old words: it answers every job right, and then stops.' },
      { term: 'incorrect algorithm', def: 'A procedure that may fail to halt, or may halt with a wrong answer — sometimes still useful when its error rate is controlled. In five-year-old words: on some jobs it runs forever, or it answers wrong.' },
      { term: 'finiteness', def: 'The property that the procedure terminates after finitely many steps. In five-year-old words: it must finish; it cannot run on forever.' },
      { term: 'definiteness', def: 'The property that each step is precisely defined. In five-year-old words: every step says exactly what to do; nobody guesses.' },
      { term: 'input', def: 'The zero or more values the procedure is given initially. In five-year-old words: what you hand it before it starts — maybe nothing at all.' },
      { term: 'output', def: 'The one or more values the procedure produces. In five-year-old words: the answer, or answers, it hands back.' },
      { term: 'effectiveness', def: 'The property that each step is basic enough to be carried out exactly, and in finite time. In five-year-old words: each step is small enough to really do.' },
      { term: 'efficiency as a technology', def: 'The argument that computing time and memory are bounded resources, so choosing methods wisely matters as much to system performance as choosing hardware. In five-year-old words: the smart way to do a job can beat a faster machine doing it the slow way.' },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Which statement comes closest to the working definition of an algorithm?',
        options: [
          'A well-defined computational procedure that transforms input values into output values through a sequence of computational steps.',
          'Any program written in a high-level language, whatever it computes.',
          'A machine that stores data and executes programs at high speed.',
          'A recipe whose steps may stay vague, as long as the answer is usually right.',
          'A mathematical formula that must be written in formal notation before it can run.',
        ],
        answer: 0,
        explain: 'Option A carries all three load-bearing phrases of the census definition: a well-defined computational procedure, input values becoming output values, and a sequence of computational steps. B fails because the definition is not tied to a programming language. An algorithm may be specified in English, as a program, or as a hardware design. And a program that never halts is not an algorithm at all. C fails because hardware is a medium that executes procedures — it is not a procedure itself. D fails two tollgates at once. Vague steps break definiteness. And “usually right” breaks the every-instance correctness census. E fails because no particular notation is required. A precise English description is a legitimate specification.',
      },
      {
        q: 'A clerk’s instruction reads: compare the two call numbers and write down the smaller. It is a step you can carry out exactly, in finite time. Which of the five properties does that doability describe?',
        options: ['Finiteness.', 'Definiteness.', 'Effectiveness.', 'Input.', 'Output.'],
        answer: 2,
        explain: 'Effectiveness is the doability tollgate: each step must be basic enough to be carried out exactly, and in finite time — option C. A is the whole-procedure property: the procedure terminates after finitely many steps. It is not a claim about any single step’s basicness. B is the precision property — each step precisely defined. This instruction also happens to satisfy B, but precision is not what the question prices. D names the zero or more values given initially. E names the one or more values produced. Both are boundary properties of the procedure, not properties of a step’s doability.',
      },
      {
        q: 'A second shelf holds 8 sorted titles. In the worst case, how many looks does the halving hunt need on it?',
        options: ['2 looks.', '8 looks.', '16 looks.', '5 looks.', '4 looks.'],
        answer: 4,
        explain: 'The halving ladder on 8 titles reads 8 → 4 → 2 → 1. Look 1 leaves 4 candidates. Look 2 leaves 2. Look 3 leaves 1. Look 4 examines that survivor — at most 4 looks, option E. B is the linear scan’s worst case on this same shelf, not the halving hunt’s. D is the halving worst case on the 16-title shelf. C is the linear worst case on the original 16-title shelf — the wrong hunt on the wrong shelf. A stops the ladder a rung early: after only 2 looks, 2 candidates can still remain, so the hunt is not yet guaranteed to be done.',
      },
      {
        q: 'The slow laptop runs 10⁸ steps per second. At n = 10,000 the quadratic method costs 100,000,000 steps. How long does that run last?',
        options: ['1.0 s.', '0.1 s.', '1.30 ms.', '10,000 s.', '190 ms.'],
        answer: 0,
        explain: 'Time is steps divided by rate. So 100,000,000 steps at 100,000,000 steps per second is 1.0 s — option A. B is the same step count on the fast laptop, which runs 10⁹ steps per second. C is what the n lg n method costs on this same slow laptop — 130,000 steps at 10⁸ per second. D is what the quadratic method’s trillion-step bill at n = 1,000,000 would cost on this laptop. E is what the n lg n method’s 19,000,000 steps cost on this laptop. Only A divides the given count by the given rate.',
      },
      {
        q: 'Suppose computers were infinitely fast and memory were free. What survives as a reason to study algorithms?',
        options: [
          'Nothing — with speed and memory free, any method would serve and the study would end.',
          'You would still want to demonstrate that your method terminates and returns the correct answer.',
          'Memory would still cost money, so space analysis alone would remain.',
          'Hardware design would become the only real algorithmic content left.',
          'Sorting would become instant, so the correctness census could be retired.',
        ],
        answer: 1,
        explain: 'The banked answer is the demonstration clause — option B. Even on infinitely fast machines you would still need algorithms. You would still want to show that your method terminates with the correct answer. A inverts the census. It is true that any correct method would do. But showing the method correct is exactly the algorithmist’s remaining job, so the study does not end. C contradicts the premise, which grants free memory. D overclaims: hardware design is one expression medium for algorithms, not the only surviving content. E fails twice. Infinite speed does not make wrong methods right. And even a genuinely instant method would still owe a correctness proof — the every-instance census never retires.',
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
            q: 'The wanted call number is not on our 16-title shelf at all — the slip names a book the library does not hold. Price the worst case of both hunts on this shelf. Then write the halving ladder that proves your count.',
            solution: [
              'Take the hardest case for the linear hunt: an absent title gives the clerk no reason to stop early. So the scan reads every spine it has.',
              'So, the linear worst case is $16$ looks — one per spine — and only then can the clerk report “not on this shelf”.',
              'Now, price the halving hunt: each look halves the live range — $16 \\to 8 \\to 4 \\to 2 \\to 1$ — and the fifth look examines the one surviving title. It finds the title is not the wanted one.',
              'Check the ladder rung by rung. After look 1 there are 8 candidates. After look 2 there are 4. After look 3 there are 2. After look 4 there is 1. And look 5 closes the case.',
              'Hence the worst-case census on this shelf reads 16 versus 5. The ladder — drawn below — is the proof that 5 always suffices.',
            ],
            answer: 'Linear: 16 looks; halving: 5 looks — the ladder 16 → 8 → 4 → 2 → 1.',
            figures: [
              {
                caption: 'The halving ladder on 16 titles: one row per look. The live range halves from 16 titles down to 1 across five looks. The note below gives the 8-title ladder, at most 4 looks.',
                svg: alg11HalvingLadderSvg(),
              },
            ],
          },
          {
            q: 'A second shelf holds 8 sorted titles. Price both hunts’ worst cases on it. Then set the two censuses side by side — the 16-title shelf and the 8-title shelf — and say what halving the shelf did to each hunt’s bill.',
            solution: [
              'Take the 8-title shelf in its worst case — the wanted title last, or absent — so the linear scan touches all $8$ spines.',
              'So, the linear worst case on the small shelf is $8$ looks, exactly as the big shelf’s answer was $16$.',
              'Now, halve: the ladder reads $8 \\to 4 \\to 2 \\to 1$ — look 1 leaves 4 candidates, look 2 leaves 2, look 3 leaves 1, and look 4 examines that survivor.',
              'Check both censuses together: the 16-title shelf reads 16 versus 5, and the 8-title shelf reads 8 versus 4.',
              'Hence halving the shelf halved the linear bill but cost the halving hunt only a single look. The two hunts grow at different rates — that is the whole direction of chapter 2.',
            ],
            answer: 'On 8 titles: linear 8 looks, halving 4. Censuses: 16 vs 5 on the full shelf, 8 vs 4 on the half-size shelf.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'At n = 10,000 the quadratic method costs 100,000,000 steps. The n lg n method costs 130,000 steps. The fast laptop runs 10⁹ steps per second; the slow laptop runs 10⁸. Compute the four run times these numbers pin down. Then name the pairing that should surprise nobody by now.',
            solution: [
              'Take the fast laptop with the quadratic method first: $100{,}000{,}000$ steps at $10^{9}$ steps per second is $100{,}000{,}000 / 10^{9} = 0.1$ s.',
              'So, the same method on the slow laptop costs ten times the time: the same $100{,}000{,}000$ steps at $10^{8}$ per second run for $1.0$ s.',
              'Now, price the better method on the slow laptop: $130{,}000$ steps at $10^{8}$ per second is $1.30$ ms — the pinned slow-machine figure.',
              'Check the fourth pairing with one division: $130{,}000$ steps on the fast laptop at $10^{9}$ per second is $0.13$ ms.',
              'Hence the four times are 0.1 s, 1.0 s, 1.30 ms and 0.13 ms. And the pairing that should surprise nobody: the ten-times-slower laptop, running the better method, finishes in 1.30 ms while the fast laptop needs 0.1 s on the quadratic one.',
            ],
            answer: 'fast + quadratic 0.1 s · slow + quadratic 1.0 s · slow + n lg n 1.30 ms · fast + n lg n 0.13 ms.',
          },
          {
            q: 'Three clerk procedures are proposed. (i) “Keep looking until you feel lucky.” (ii) “Check roughly whether the shelf is in order.” (iii) “Hold every call number on the floor in your head at once.” Name the property each fails. Then make the charge exact: say why the remaining properties are not the culprit.',
            solution: [
              'Take (i) first: “until you feel lucky” names no last step, so the hunt can run forever — it fails FINITENESS, the halts-after-finitely-many-steps tollgate.',
              'So, (ii) fails DEFINITENESS: “roughly” leaves the step undefined — two clerks following it faithfully could do different things, which precision forbids.',
              'Now, (iii) fails EFFECTIVENESS: holding an entire catalogue in working memory is not a basic step; it cannot be carried out exactly, and certainly not in finite time.',
              'Check the two remaining properties so the charge is exact. Each procedure still has its input (the shelf and the slip). Each would produce an output if it ever finished. So INPUT and OUTPUT are not the refusals here.',
              'Hence the gallery refuses (i) on finiteness, (ii) on definiteness and (iii) on effectiveness — three tollgates, three refusals, drawn below.',
            ],
            answer: '(i) fails finiteness; (ii) fails definiteness; (iii) fails effectiveness.',
            figures: [
              {
                caption: 'The refusal gallery: a loop that never ends fails finiteness. A step written in fog fails definiteness. An undoable step fails effectiveness.',
                svg: alg11PropertyGallerySvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'At n = 1,000,000 the quadratic method costs 1,000,000,000,000 steps. The n lg n method costs 19,000,000 steps. The fast laptop (10⁹ steps/s) runs the quadratic method; the slow laptop (10⁸ steps/s) runs the better one. Compute both finishing times. State the seventeen-minutes reading. Derive what the quadratic method would cost on the slow laptop. And explain the four-orders-of-magnitude claim.',
            solution: [
              'Take the fast laptop first: $1{,}000{,}000{,}000{,}000$ steps at $10^{9}$ per second is $1{,}000$ s — seventeen minutes of sorting.',
              'So, the slow laptop with the $n \\lg n$ method runs $19{,}000{,}000$ steps at $10^{8}$ per second: $190$ ms.',
              'Now, set the finishes side by side: $1{,}000$ s against $0.19$ s — the method beats the machine by four orders of magnitude, exactly the census line.',
              'Check the losing side on the slow laptop too: the same trillion steps at $10^{8}$ per second would run $10{,}000$ s. The wrong method is hopeless on either machine at this input size.',
              'Hence no ten-fold hardware upgrade rescues the quadratic method at $n = 1{,}000{,}000$: growth, not gigahertz, decides — which is the technology argument in one worked number.',
            ],
            answer: 'fast + quadratic 1,000 s (seventeen minutes); slow + n lg n 190 ms; quadratic on the slow laptop would be 10,000 s.',
          },
          {
            q: 'Define what it means for an algorithm to be correct. Then test the halving hunt’s claim on an unsorted 16-title shelf. There the wanted title stands at position 2, while the title at position 8 sorts before it. Trace the hunt. Report its verdict. And state exactly which condition the correctness claim must carry.',
            solution: [
              'Take the census definition: an algorithm is correct if, for every input instance, it halts with the correct output. The quantifier runs over all instances, not over the convenient ones.',
              'So, ask what the halving hunt assumes. The discard step only kills half the shelf legitimately when the titles stand in call-number order. Sortedness is part of the input contract.',
              'Now, trace the unsorted shelf: the live range is positions 1 to 16, so the first look opens position 8. The title there sorts before the wanted one. So the hunt keeps positions 9 to 16 and discards positions 1 to 8 — yet the wanted title stands at position 2, inside the discarded half.',
              'Check the verdict. Every later look examines only the right half, and the range empties. The hunt reports “not on this shelf” — a wrong answer on a shelf that holds the title.',
              'Hence the halving hunt’s correctness claim must read “for every SORTED shelf instance”. With the condition stated, the claim is honest. And the linear scan, which never needed order, stands as the contrast the census deserves.',
            ],
            answer: 'Correct means halting with the right output on every instance; the halving hunt is correct only under the sorted-input condition, and on this unsorted instance it reports a false absence.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 12 part part-alg12-a.ts
// ---------------------------------------------------------------------------

export function alg12InvariantWalkSvg(): string {
  const rows = [
    { label: 'start', cells: [47, 33, 91, 28, 55, 12], run: 1, ring: -1, note: 'the trivial basis' },
    { label: 'key 33', cells: [33, 47, 91, 28, 55, 12], run: 2, ring: 0, note: '1 comparison · 1 shift' },
    { label: 'key 91', cells: [33, 47, 91, 28, 55, 12], run: 3, ring: 2, note: '1 comparison · 0 shifts' },
    { label: 'key 28', cells: [28, 33, 47, 91, 55, 12], run: 4, ring: 0, note: '3 comparisons · 3 shifts' },
    { label: 'key 55', cells: [28, 33, 47, 55, 91, 12], run: 5, ring: 3, note: '2 comparisons · 1 shift' },
    { label: 'key 12', cells: [12, 28, 33, 47, 55, 91], run: 6, ring: 0, note: '5 comparisons · 5 shifts' },
  ]
  const cellX = (i: number) => 78 + i * 50
  const rowY = (r: number) => 48 + r * 52
  let body = ''
  rows.forEach((row, r) => {
    body += `<text x="10" y="${rowY(r) + 23}" font-size="12" font-weight="600" fill="#334155">${row.label}</text>`
    row.cells.forEach((v, i) => {
      const inRun = i < row.run
      const fill = inRun ? '#059669' : '#e2e8f0'
      const stroke = inRun ? '#059669' : '#94a3b8'
      const textColor = inRun ? '#ffffff' : '#1e293b'
      body += `<rect x="${cellX(i)}" y="${rowY(r)}" width="46" height="36" rx="4" fill="${fill}" stroke="${stroke}" stroke-width="1"/>`
      body += `<text x="${cellX(i) + 23}" y="${rowY(r) + 23}" font-size="13" text-anchor="middle" fill="${textColor}">${v}</text>`
    })
    if (row.ring >= 0) {
      body += `<rect x="${cellX(row.ring) - 2}" y="${rowY(r) - 2}" width="50" height="40" rx="6" fill="none" stroke="#d97706" stroke-width="2"/>`
    }
    body += `<text x="392" y="${rowY(r) + 23}" font-size="12" fill="#64748b">${row.note}</text>`
  })
  return `<svg viewBox="0 0 580 426" role="img" aria-label="Six array states of insertion sort on 47 33 91 28 55 12, the sorted run growing from one element to six, with per-key comparison and shift counts and a total of 12 comparisons and 10 shifts">
  <text x="290" y="18" font-size="13" font-weight="600" text-anchor="middle" fill="#1e293b">The invariant walk on [47, 33, 91, 28, 55, 12] — the sorted run grows</text>
  <text x="78" y="36" font-size="12" fill="#64748b">array state</text>
  <text x="392" y="36" font-size="12" fill="#64748b">per-key census</text>
  ${body}
  <rect x="78" y="356" width="14" height="14" rx="3" fill="#059669"/>
  <text x="98" y="368" font-size="12" fill="#334155">sorted run</text>
  <rect x="190" y="356" width="14" height="14" rx="3" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
  <text x="210" y="368" font-size="12" fill="#334155">waiting keys</text>
  <rect x="310" y="356" width="14" height="14" rx="3" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/>
  <text x="330" y="368" font-size="12" fill="#334155">key just placed</text>
  <rect x="78" y="388" width="470" height="30" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
  <text x="313" y="408" font-size="13" font-weight="600" text-anchor="middle" fill="#1e293b">engine census for the whole walk — 12 comparisons · 10 element shifts</text>
</svg>`
}

export function alg12ProofAnatomySvg(): string {
  const boxes = [
    { n: '1', label: 'STATEMENT', desc: 'a precise claim: every input comes back sorted', dark: false },
    { n: '2', label: 'ASSUMPTIONS', desc: 'the facts taken as true — the input rules, the step semantics', dark: false },
    { n: '3', label: 'CHAIN OF REASONING', desc: 'initialization · maintenance · termination, step by honest step', dark: false },
    { n: '4', label: 'THE QED MARKER', desc: 'the tombstone: thus it is demonstrated', dark: true },
  ]
  let body = ''
  boxes.forEach((b, i) => {
    const y = 40 + i * 78
    const fill = b.dark ? '#059669' : '#e2e8f0'
    const stroke = b.dark ? '#059669' : '#94a3b8'
    const labelColor = b.dark ? '#ffffff' : '#1e293b'
    const descColor = b.dark ? '#ffffff' : '#334155'
    body += `<rect x="70" y="${y}" width="434" height="52" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="1"/>`
    body += `<circle cx="46" cy="${y + 26}" r="11" fill="#e2e8f0" stroke="#64748b" stroke-width="1"/>`
    body += `<text x="46" y="${y + 30}" font-size="12" font-weight="600" text-anchor="middle" fill="#1e293b">${b.n}</text>`
    body += `<text x="88" y="${y + 22}" font-size="13" font-weight="700" fill="${labelColor}">${b.label}</text>`
    body += `<text x="88" y="${y + 41}" font-size="12" fill="${descColor}">${b.desc}</text>`
    if (i < 3) {
      const gy = y + 52
      body += `<line x1="280" y1="${gy + 5}" x2="280" y2="${gy + 17}" stroke="#64748b" stroke-width="1.5"/>`
      body += `<polygon points="280,${gy + 23} 275,${gy + 14} 285,${gy + 14}" fill="#64748b"/>`
    }
  })
  return `<svg viewBox="0 0 560 350" role="img" aria-label="A vertical flow of the four parts of a proof: the precise statement, the assumptions taken as true, the chain of reasoning from assumptions to statement, and the QED marker">
  <text x="280" y="20" font-size="13" font-weight="600" text-anchor="middle" fill="#1e293b">The anatomy of a proof — four slots on one receipt</text>
  ${body}
</svg>`
}

export const blocks12a: Block[] = [
  {
    kind: 'heading',
    text: 'The Receipt an Algorithm Owes',
  },
  {
    kind: 'para',
    text: 'The last lesson asked a big question. What does an algorithm owe you? The answer came in two halves. First, it must halt — on every input, with the correct output. Second, it must cost something worth paying. Lesson 1.1 priced that cost with its technology argument: a fast machine turns a hundred million steps into a tenth of a second, so the method you pick matters more than the machine you own. Are the two halves equal partners? No. A fast wrong answer is still a wrong answer. An algorithm that hangs on some inputs is a liability, not a tool. This lesson writes the receipt for the first half. That receipt is called the **proof**.',
  },
  {
    kind: 'para',
    text: 'Try a tiny game. A friend says: the sum of the first eight positive integers is 36. You check it — 1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 = 36. Done. Now a bigger claim: this sorting recipe works on every array, ever. You cannot check that with one try. You need a **proof**. A proof is a demonstration that a claim follows from facts you have agreed to accept. The claim may be small — the sum of the first eight positive integers is 36 — or large — insertion sort returns a sorted array on every input — but the receipt has the same slots every time. First, a precise statement of what is being proven: a vague claim cannot be proven, only felt. Second, a set of assumptions taken as true, which the argument may use freely. Third, a chain of reasoning that carries the assumptions to the statement, one justified step at a time. Fourth, a completion marker that tells the reader the demonstration is finished and the debt is paid.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'What a proper proof contains',
    text: 'Four parts, always: (1) a precise statement of what is being proven; (2) a set of assumptions taken as true; (3) a chain of reasoning from the assumptions to the statement; and (4) the tombstone or QED marker that closes the argument. A proof is useful only when it is an honest, crisp argument — and correctness is a property that must be carefully demonstrated, because reasonable-looking algorithms can easily be incorrect. In five-year-old words: a proof is a receipt with four boxes. Box one: write exactly what you promise. Box two: list what you may borrow. Box three: show every little step from the borrowings to the promise. Box four: stamp it done.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'The statement — the claim you must prove, written down first: what exactly is being proven, and over which inputs.',
      'The assumptions — the facts taken as true: the problem’s input rules and the meaning of each step.',
      'The chain of reasoning — small, justified moves, one after another, carrying the assumptions to the statement.',
      'The QED marker — the tombstone that says: the demonstration is complete, and the claim is discharged.',
    ],
  },
  {
    kind: 'para',
    text: 'Now be equally clear about what a proof is NOT. A hundred passing tests are not a proof — the next input may be the one that breaks the method. A trace table, the audit tool of seat 1.5, records one run of one instance. A proof must cover every instance at once. Confident prose is not a proof either. An argument that cannot say which fact it used at each step is a hope, not a receipt. Lesson 1.1 made one honest exception explicit — an incorrect algorithm with a controlled error rate can still be useful, as the primality preview there conceded. But you must first KNOW that the algorithm is incorrect. Knowing is exactly what this lesson’s tools deliver.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The tombstone',
    text: 'The little square at the end of a proof is called the tombstone, and the initials QED stand for the Latin quod erat demonstrandum — ‘thus it is demonstrated’. Both mark the same quiet fact: the writer claims the chain of reasoning is complete, and the reader may now check every link of it, from assumption to statement. In five-year-old words: QED is the sticker at the bottom of the receipt. It says: I am done. Now you may check my work.',
  },
  {
    kind: 'figure',
    caption: 'The anatomy of a proof — four slots on one receipt: the precise statement, the assumptions taken as true, the chain of reasoning that connects them, and the QED marker. Watch the insertion-sort claim of the next section fill each slot in turn.',
    svg: alg12ProofAnatomySvg(),
  },
  {
    kind: 'terms',
    items: [
      { term: 'proof', def: 'a written demonstration that a precise statement follows from agreed assumptions, closed by the QED marker.' },
      { term: 'statement', def: 'the precise claim being proven — the inputs it covers and the output behaviour it promises.' },
      { term: 'assumption', def: 'a fact taken as true for the purposes of the proof, such as the problem’s input rules.' },
      { term: 'QED marker', def: 'the tombstone that declares the chain of reasoning complete — quod erat demonstrandum, thus it is demonstrated.' },
      { term: 'insertion sort', def: 'the algorithm that builds a sorted array key by key, sliding each new key left into the sorted run at the front.' },
      { term: 'key', def: 'one of the values being sorted — the six keys of this lesson’s witness array.' },
      { term: 'loop invariant', def: 'a property that holds at the start of every iteration of a loop, proved by initialization, maintenance and termination.' },
      { term: 'initialization', def: 'the first property of the invariant discipline: the invariant holds before the very first iteration.' },
      { term: 'maintenance', def: 'the second property of the discipline: if the invariant holds before an iteration, it holds before the next one.' },
      { term: 'termination', def: 'the third property of the discipline: when the loop ends, the invariant plus the stopping condition yield the correctness claim.' },
      { term: 'induction', def: 'proving a property for every count by a basis case and an inductive step.' },
      { term: 'counterexample', def: 'a small input instance on which a pretender algorithm gives a demonstrably wrong answer.' },
    ],
  },
  {
    kind: 'heading',
    text: 'The Loop Invariant Walk',
  },
  {
    kind: 'para',
    text: 'Sorting is this book’s running example. Many programs sort things first, so the skill pays rent everywhere. The full sorting census belongs to chapter 4; here we need only its gentlest member. Insertion sort works the way a librarian shelves a cart of returns. The front of the shelf already holds a sorted run. Each new return is compared with the run from right to left. Larger titles slide one slot over. Then the return drops into its place. Our own witness array is the six-key shelf [47, 33, 91, 28, 55, 12]. The values being sorted are called keys. Every number printed in this lesson’s walk comes from this exact array.',
  },
  {
    kind: 'algorithm',
    title: 'INSERTION-SORT(A) — the front run grows key by key',
    lines: [
      { code: 'for j = 2 to A.length', note: 'visit every key after the first; A[1 .. j-1] is the sorted run' },
      { code: '  key = A[j]', note: 'lift the next return off the cart' },
      { code: '  // Insert A[j] into the sorted run A[1 .. j-1].' },
      { code: '  i = j - 1', note: 'start comparing from the run’s right end' },
      { code: '  while i > 0 and A[i] > key', note: 'one comparison per test — slide while the run element is larger' },
      { code: '    A[i + 1] = A[i]', note: 'one shift: the larger element moves one slot right' },
      { code: '    i = i - 1' },
      { code: '  A[i + 1] = key', note: 'drop the key into the gap the shifts opened' },
    ],
    note: 'The correctness argument rides the for loop: at the top of every iteration the front run is sorted — the invariant stated below. The engine’s census for this exact array on this exact code: 12 comparisons, 10 element shifts.',
  },
  {
    kind: 'para',
    text: 'Read the loop the way the machine does. The for header visits the keys $j = 2, 3, 4, 5, 6$ of our six-key array. At the top of each pass, A[1 .. j−1] is the sorted run. A[j .. 6] is the unsorted cart. The while loop compares the key with the run’s right end. Every larger element shifts one slot to the right, in place — no second array is ever needed. When the while stops — it met a run element no larger than the key, or the index ran off the run’s left edge — line 8 drops the key into the gap the shifts opened.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The loop invariant of insertion sort',
    text: 'At the start of each iteration of the for loop, the subarray A[1 .. j−1] consists of the elements originally in A[1 .. j−1], but in sorted order. The sentence carries two claims at once: the run holds exactly the original front elements — a permutation, nothing lost, nothing duplicated — and those elements are in sorted order. Prove that both claims survive every iteration, and correctness follows the moment the loop ends. In five-year-old words: at the top of every pass, the front of the shelf is a neatly sorted little row — the very same books that started there — and we prove it stays true after every single pass.',
  },
  {
    kind: 'para',
    text: 'Why write such a sentence at all? Because a loop has no memory. It runs the same lines with different values. The program’s text alone cannot tell you what is true ‘so far’. The invariant is the honest answer — a property true at one fixed point of EVERY iteration, the top of the for loop. It is the bridge between testing and proving. A test run says: the run was sorted on Thursday’s input. The invariant, once proved, says: the run is sorted on every input, every day. The discipline for proving it has exactly three steps, and the GATE examination asks for them by name.',
  },
  {
    kind: 'para',
    text: '**Initialization — the invariant holds before the first iteration.** The first pass begins with $j = 2$, so the run A[1 .. 1] holds a single element, the original 47. A one-element array is sorted — trivially. There is no pair inside it that could be out of order. And it certainly consists of the original first element. So the invariant is true before the loop ever runs. This tiny step is the foundation of the whole argument. Skipping it is how incorrect proofs begin.',
  },
  {
    kind: 'para',
    text: '**Maintenance — each iteration preserves the invariant.** Suppose the invariant holds at the top of a pass: the front run is the original front elements, sorted. The pass lifts the key A[j]. The while loop slides every run element larger than the key one slot to the right. Those shifts move run elements within A[1 .. j] only — nothing is lost. When line 8 drops the key into the gap, the enlarged run A[1 .. j] is sorted: the key sits after every smaller element and before every larger one. Incrementing $j$ for the next pass restores the invariant’s exact wording.',
  },
  {
    kind: 'para',
    text: '**Termination — the loop ends, and the invariant becomes the claim.** The for header runs $j = 2$ to A.length, so when the loop ends, $j = n + 1$ — for our six keys, $j = 7$. Substitute $n + 1$ for $j$ in the invariant. It reads: the subarray A[1 .. n] consists of the elements originally in A[1 .. n], in sorted order. That subarray is the ENTIRE array. A fully sorted permutation of the input is exactly what the sorting problem asked for. The invariant plus the termination condition yields correctness. This is the step that turns a loop-time fact into an output-time guarantee.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The while loop has its own fine print',
    text: 'A fully formal proof would state and prove a second invariant for the while loop of lines 5–7 — something like: the elements above position i are the key’s larger run-mates, already shifted right, and everything below position i is untouched. At this stage the book argues that inner loop informally, but the honest bookkeeping is worth stating now. Each iteration of the while loop costs one comparison and one shift together. An insertion that stops in the interior of the run ends on one failing comparison with no shift. An insertion that runs off the left edge of the run adds no failing comparison at all. The census table below prices the whole walk with exactly this rule.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The invariant walked on our own shelf',
    steps: [
      'Take the witness array [47, 33, 91, 28, 55, 12], and check initialization first: before the first pass $j = 2$, and the run [47] is a one-element array — trivially sorted, so the invariant holds.',
      'So, insert the key 33: the while test compares 47 > 33 — true — and shifts 47 one slot right; the index then runs off the run’s left edge, and 33 drops at the front: [33, 47, 91, 28, 55, 12].',
      'So, insert the key 91: the while test compares 47 > 91 — false on the very first try — so nothing shifts and the key drops where it stood: [33, 47, 91, 28, 55, 12], unchanged, but the run has grown to three keys.',
      'Now, insert the key 28: it beats 91, 47 and 33 in turn — three comparisons, three shifts — and falls off the left edge: [28, 33, 47, 91, 55, 12].',
      'Now, insert the key 55: the test 91 > 55 is true — one shift — but the test 47 > 55 is false, so the while stops in the interior of the run on a failing comparison: [28, 33, 47, 55, 91, 12].',
      'Now, insert the key 12: it beats 91, 55, 47, 33 and 28 in turn — five comparisons, five shifts — and lands at the front: [12, 28, 33, 47, 55, 91].',
      'Check the invariant at every top-of-loop moment: before each pass, the front run holds exactly the original front elements in sorted order — every state drawn in the diagram satisfies the sentence.',
      'Hence, by termination: the loop ends at $j = n + 1 = 7$, the invariant then reads ‘A[1 .. 6] is sorted’, and A[1 .. 6] is the entire array — the walk’s receipt is complete, QED.',
    ],
    answer: 'Final array [12, 28, 33, 47, 55, 91] — the invariant held at every pass and was cashed out at termination.',
    figures: [
      {
        caption: 'The six states of the witness shelf as the sorted run grows from one key to six, with the engine’s per-key census of comparisons and shifts riding each row.',
        svg: alg12InvariantWalkSvg(),
      },
    ],
  },
  {
    kind: 'para',
    text: 'The engine that generated this lesson’s pins also counted the walk’s costs, and the honest totals are 12 comparisons and 10 element shifts. The bookkeeping is worth learning by heart — it is the seed of chapter 2’s analysis. Each while-loop iteration costs one comparison and one shift together, and there were exactly 10 such iterations. Two insertions stopped in the interior of the run — the key 91 on its very first test, the key 55 on its second. Each interior stop ends on one failing comparison with no accompanying shift. Those two failing tests are the missing comparisons that bring the count to 12. The other three insertions — the keys 33, 28 and 12 — ran the index off the left edge and stopped on the edge itself, adding no failing comparison.',
  },
  {
    kind: 'table',
    caption: 'The engine’s honest census of the insertion walk on [47, 33, 91, 28, 55, 12]',
    head: ['Key', 'Comparisons', 'Shifts', 'How the insertion stopped', 'Array after the pass'],
    rows: [
      ['33', '1', '1', 'ran off the run’s left edge', '[33, 47, 91, 28, 55, 12]'],
      ['91', '1', '0', 'stopped interior — one failing comparison', '[33, 47, 91, 28, 55, 12] (unchanged)'],
      ['28', '3', '3', 'ran off the run’s left edge', '[28, 33, 47, 91, 55, 12]'],
      ['55', '2', '1', 'stopped interior — one failing comparison', '[28, 33, 47, 55, 91, 12]'],
      ['12', '5', '5', 'ran off the run’s left edge', '[12, 28, 33, 47, 55, 91]'],
      ['total', '12', '10', '—', 'sorted: [12, 28, 33, 47, 55, 91]'],
    ],
  },
  {
    kind: 'para',
    text: 'Two lessons ride this table. The first looks forward. Chapter 2 will grow such counted steps into full running-time analysis. Chapter 4 returns to this very algorithm with the whole sorting census. And the trace tables of seat 1.5 record exactly such per-pass numbers by hand — which is why that seat calls its audit trail the food of invariant proofs. The second lesson is structural. The argument that produced the table has a shape: a trivial start, a step that repeats with a justification, and a close that cashes the accumulation out. That shape is older than computers by centuries. It has a name. It is the subject of the next section.',
  },
]

// ---------------------------------------------------------------------------
// seat 12 part part-alg12-b.ts
// ---------------------------------------------------------------------------

export function alg12InductionLadderSvg(): string {
  let stair = ''
  for (let r = 1; r <= 8; r++) {
    for (let c = 0; c < r; c++) {
      stair += `<rect x="${26 + c * 20}" y="${52 + (r - 1) * 21}" width="17" height="17" rx="2" fill="#2563eb"/>`
    }
  }
  const rungY = (k: number) => 50 + (8 - k) * 27
  let rungs = ''
  for (let k = 1; k <= 8; k++) {
    const strong = k === 1 || k === 8
    const fill = strong ? '#059669' : '#e2e8f0'
    const stroke = strong ? '#059669' : '#94a3b8'
    rungs += `<rect x="380" y="${rungY(k) - 3.5}" width="130" height="7" rx="3.5" fill="${fill}" stroke="${stroke}" stroke-width="1"/>`
  }
  let arrows = ''
  for (let k = 2; k <= 8; k++) {
    const y = rungY(k)
    arrows += `<line x1="445" y1="${y - 6}" x2="445" y2="${y - 12}" stroke="#7c3aed" stroke-width="1.5"/>`
    arrows += `<polygon points="445,${y - 17} 441,${y - 10} 449,${y - 10}" fill="#7c3aed"/>`
  }
  let midLabels = ''
  for (let k = 2; k <= 7; k++) {
    midLabels += `<text x="368" y="${rungY(k) + 4}" font-size="12" text-anchor="end" fill="#64748b">k = ${k}</text>`
  }
  return `<svg viewBox="0 0 640 310" role="img" aria-label="The sum 1 + 2 up to 8 drawn as a staircase of 36 blue cells, beside an induction ladder: the basis rung k = 1 and the destination rung k = 8 are green, and one purple arrow between each pair of rungs marks the single proved inductive step">
  <text x="320" y="20" font-size="13" font-weight="600" text-anchor="middle" fill="#1e293b">The sum formula as a staircase — and the induction ladder that climbs it</text>
  ${stair}
  <text x="105" y="240" font-size="12" text-anchor="middle" fill="#64748b">the staircase — 36 cells in all</text>
  <line x1="380" y1="40" x2="380" y2="248" stroke="#94a3b8" stroke-width="1.5"/>
  <line x1="510" y1="40" x2="510" y2="248" stroke="#94a3b8" stroke-width="1.5"/>
  ${rungs}
  ${arrows}
  <text x="368" y="243" font-size="12" font-weight="600" text-anchor="end" fill="#1e293b">k = 1 — the basis: 1 = 1 × 2 / 2</text>
  <text x="368" y="54" font-size="12" font-weight="600" text-anchor="end" fill="#1e293b">k = 8 — 1 + 2 + … + 8 = 36 = 8 × 9 / 2</text>
  ${midLabels}
  <text x="445" y="268" font-size="12" text-anchor="middle" fill="#334155">every arrow is the same step — proved once for all k</text>
  <text x="320" y="294" font-size="12.5" font-weight="600" text-anchor="middle" fill="#1e293b">basis holds rung 1 · the step lifts every rung · so the formula holds on every rung up to k = 8</text>
</svg>`
}

export function alg12EuclidPanelSvg(): string {
  const primes = ['2', '3', '5', '7', '11', '13']
  let chips = ''
  primes.forEach((p, i) => {
    const x = 22 + i * 103
    chips += `<rect x="${x}" y="58" width="58" height="26" rx="13" fill="#2563eb"/>`
    chips += `<text x="${x + 29}" y="76" font-size="13" font-weight="600" text-anchor="middle" fill="#ffffff">${p}</text>`
    chips += `<text x="${x + 29}" y="100" font-size="12" font-weight="600" text-anchor="middle" fill="#1e293b">remainder 1</text>`
  })
  return `<svg viewBox="0 0 640 306" role="img" aria-label="The 30,031 audit: six prime chips 2, 3, 5, 7, 11 and 13, each leaving remainder 1 against 30,031; the composite factorisation 30,031 = 59 × 509 in a green bar; and the honest conclusion in an amber bar — a prime factor lies outside the list, never the claim that N + 1 is itself prime">
  <text x="320" y="20" font-size="13" font-weight="600" text-anchor="middle" fill="#1e293b">The 30,031 audit — six primes, six remainders, one honest wording</text>
  <text x="320" y="44" font-size="12.5" text-anchor="middle" fill="#64748b">N = 2 × 3 × 5 × 7 × 11 × 13 = 30,030, so N + 1 = 30,031</text>
  ${chips}
  <text x="320" y="126" font-size="12.5" text-anchor="middle" fill="#334155">every remainder is 1 — none of the six listed primes divides 30,031</text>
  <rect x="60" y="146" width="520" height="42" rx="8" fill="#059669"/>
  <text x="320" y="172" font-size="13" font-weight="600" text-anchor="middle" fill="#ffffff">30,031 = 59 × 509 — composite, and both 59 and 509 lie outside the list</text>
  <rect x="60" y="202" width="520" height="58" rx="8" fill="#d97706"/>
  <text x="320" y="226" font-size="13" font-weight="600" text-anchor="middle" fill="#ffffff">the honest conclusion: N + 1 has a prime factor outside the list</text>
  <text x="320" y="248" font-size="12.5" text-anchor="middle" fill="#ffffff">never the careless claim that N + 1 is itself prime</text>
  <text x="320" y="286" font-size="12" text-anchor="middle" fill="#64748b">assume the six primes are all of them → 30,031 breaks the assumption → QED</text>
  <rect x="560" y="276" width="11" height="11" fill="#1e293b"/>
</svg>`
}

export const blocks12b: Block[] = [
  {
    kind: 'heading',
    text: 'Induction — the Walk Turned into Mathematics',
  },
  {
    kind: 'para',
    text: 'Strip the labels off the three-step discipline and a very old shape appears. Initialization proved the invariant for the smallest case — the very first iteration. Maintenance proved that any one case implies the next. Termination observed that the loop stops, so the accumulated cases cover the whole computation. That is precisely mathematical induction on the iteration count. The basis case is initialization. The inductive step is maintenance. The loop bound is what stops the climbing. Once you see the identity, you can read every invariant proof as an induction proof wearing work clothes — and every induction proof as an invariant argument at rest.',
  },
  {
    kind: 'para',
    text: 'Stated for a property P of the positive integers, induction asks exactly two things. First, the basis case: P holds at 1, or wherever the counting honestly starts. Second, the inductive step: for every $k$, if P holds at $k$, then P holds at $k + 1$. The ‘if’ clause is called the inductive hypothesis. You are granted it — you did not earn it. Your only job is to convert one rung into the next. Nobody proves the infinite directly. You prove the first rung and the shape of every hop. The infinite follows as a consequence.',
  },
  {
    kind: 'derivation',
    title: 'The staircase sum by induction',
    statement: 'For every positive integer k, the sum $1 + 2 + \\cdots + k$ equals $k(k+1)/2$ — in particular $1 + 2 + \\cdots + 8 = 36$.',
    steps: [
      {
        label: 'Basis — k = 1',
        formula: '1 = \\frac{1 \\times 2}{2}',
        explanation: 'The sum over one integer is that integer, and the closed form at $k = 1$ also gives 1 — the first rung holds.',
      },
      {
        label: 'Inductive hypothesis',
        formula: '1 + 2 + \\cdots + k = \\frac{k(k+1)}{2}',
        explanation: 'For some $k \\geq 1$, assume the formula — this is the rung we stand on, granted rather than earned.',
      },
      {
        label: 'Inductive step',
        formula: '\\frac{k(k+1)}{2} + (k+1) = \\frac{(k+1)(k+2)}{2}',
        explanation: 'Add the next integer to both sides; the algebra closes on the same shape at $k + 1$ — the hop to the next rung.',
      },
      {
        label: 'Check at k = 8',
        formula: '1 + 2 + \\cdots + 8 = 36 = \\frac{8 \\times 9}{2}',
        explanation: 'Climb rung by rung from the basis and the pinned total appears — the staircase of this lesson holds exactly 36 cells.',
      },
    ],
    result: 'The formula holds for every positive integer $k$, by basis plus step; at $k = 8$ the sum is $36 = 8 \\times 9 / 2$.',
  },
  {
    kind: 'figure',
    caption: 'The sum formula as a staircase — row r carries r cells, 36 cells in all — and the induction ladder beside it: the basis holds rung k = 1, and the step, proved once, lifts every rung to the next, so the formula holds on every rung up to k = 8.',
    svg: alg12InductionLadderSvg(),
  },
  {
    kind: 'formula',
    name: 'The staircase sum',
    latex: '1 + 2 + \\cdots + n = \\frac{n(n+1)}{2}',
    note: 'Proved by induction — the basis checks 1 = 1 × 2 / 2, and the step closes (k + 1)(k + 2) / 2; at n = 8 the sum is 36 = 8 × 9 / 2.',
  },
  {
    kind: 'para',
    text: 'The same closed form prices the worst-case scan of n items. An insertion key may have to compare its way down the entire sorted run before it. The run grows by one on every pass. So a worst-case insertion walk climbs exactly this staircase — one rung per key. Chapter 2 grows such counted steps into full asymptotic pricing. Chapter 3 meets the counting pattern again from the halving side of divide-and-conquer. Chapter 4 audits the complete sorting census with the walk of this lesson as its warm-up. Keep the staircase in mind as a reflex. Whenever a cost grows by 1, then 2, then 3, the closed form $n(n+1)/2$ is the receipt to reach for.',
  },
  {
    kind: 'para',
    text: '**Recursion** is induction turned inward — the same skeleton with the direction reversed. A recursive algorithm solves a large instance by calling itself on smaller instances of the same problem. It needs exactly two ingredients. Decomposition rules: they break a big case into strictly smaller cases. Basis cases: they are answered outright, because they are too small to decompose. The general condition shrinks the problem. The boundary condition stops the world from spinning for ever. An induction proof climbs UP from the small to the large. A recursive program climbs DOWN from the large to the small. Both stand on the same two legs. Understand either one, and you unlock the other.',
  },
  {
    kind: 'para',
    text: 'Every recursive description you will meet in this book — and in the Data Structures book that rides alongside it — carries its own smallest cases. The census is worth memorizing once:',
  },
  {
    kind: 'list',
    items: [
      'permutations and subsets of zero things: the empty set — there is exactly one way to arrange nothing, and one way to choose nothing;',
      'the smallest interesting tree or graph: a single vertex;',
      'the smallest genuine simple polygon: a triangle;',
      'the empty string: zero characters.',
    ],
  },
  {
    kind: 'para',
    text: 'Miss a basis case and the decomposition rules chase their own tail for ever. That violates the finiteness property of 1.1’s five-property census — a procedure that never halts is not an algorithm at all, only an ambition. This is why experienced designers write the basis cases FIRST, before the elegant recursion that consumes them. The stopping conditions are the load-bearing walls of the whole structure.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Two ways inductive proofs go wrong',
    text: 'Boundary errors: an insertion-sort argument that boldly says ‘the key has a unique spot between two neighbours’ has quietly forgotten the single-element basis, where inserting a new minimum or maximum has no left or right neighbour at all — the edges need their own care. Cavalier extension claims: adding one more item to an instance can change the entire optimal solution, not merely extend it, so ‘the optimum for k items easily becomes the optimum for k + 1 items’ is a claim that must be proved, never assumed. Chapter 8 lives on exactly this cliff.',
  },
  {
    kind: 'heading',
    text: 'Contradiction — Euclid’s Engine and the 30,031 Honesty',
  },
  {
    kind: 'para',
    text: '**Induction** proves that something is true everywhere. **Contradiction** proves that something is false somewhere, by assuming the opposite and wrecking it. The scheme has three moves. Move one: assume the hypothesis — the statement you actually want — is FALSE. Move two: derive consequences of that assumption. Move three: exhibit one consequence that is demonstrably false. The assumption cannot stand, so the hypothesis holds. Two conditions make a contradiction argument convincing: the final consequence must be clearly, ridiculously false — muddy outcomes persuade nobody — and it must genuinely follow from the assumption, not from some side remark smuggled in along the way.',
  },
  {
    kind: 'para',
    text: 'The classic engine is Euclid’s proof that the primes are unbounded. A **prime** is an integer greater than 1 whose only factors are 1 and itself — 2, 3, 5, 7, 11, 13, and so on. Suppose, for contradiction, that the primes are bounded: there are exactly $m$ of them, completely listed as $p_1, p_2, \ldots, p_m$. Build the integer N as the product of the entire list. N is divisible by every listed prime — that is how it was built. Now consider $N + 1$. Dividing $N + 1$ by any listed prime leaves remainder 1. Why? Its predecessor N already took that prime out exactly. So no prime on the list divides $N + 1$.',
  },
  {
    kind: 'para',
    text: 'Here is where generations of students overreach. The careless sentence says: ‘so $N + 1$ is itself prime’ — nothing on the list divides it, so it must have no factors at all. The engine was built to audit exactly that sentence. The audit says: false in general. The integer $N + 1$ certainly has some prime factor — every integer greater than 1 does. And that factor cannot be on the list. Whether $N + 1$ itself is prime or composite depends on the example. The honest conclusion promises only: a prime factor outside the list. Our own six-prime list makes the lesson concrete enough to check by hand.',
  },
  {
    kind: 'table',
    caption: 'The engine’s audit of N + 1 = 30,031 against the six listed primes',
    head: ['Listed prime', 'Division identity', 'Remainder'],
    rows: [
      ['2', '30,031 = 2 × 15,015 + 1', '1'],
      ['3', '30,031 = 3 × 10,010 + 1', '1'],
      ['5', '30,031 = 5 × 6,006 + 1', '1'],
      ['7', '30,031 = 7 × 4,290 + 1', '1'],
      ['11', '30,031 = 11 × 2,730 + 1', '1'],
      ['13', '30,031 = 13 × 2,310 + 1', '1'],
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 2. The 30,031 audit, run by hand',
    steps: [
      'Take the six primes 2, 3, 5, 7, 11 and 13 as the assumed-complete list.',
      'So, build N as their product: 2 × 3 = 6, then × 5 = 30, then × 7 = 210, then × 11 = 2,310, then × 13 = 30,030.',
      'Now, $N + 1 = 30{,}031$; subtracting 1 gives N again — divisible by every prime on the list — so dividing 30,031 by any of the six leaves remainder 1, exactly as the table and the panel record.',
      'Check the careless sentence directly: 30,031 = 59 × 509, a composite — so $N + 1$ is not prime here, and both 59 and 509 sit well outside the list.',
      'Hence the honest conclusion: $N + 1$ has a prime factor outside the list — 59 and 509 both qualify — so the assumed-complete list was never complete, and the primes are unbounded.',
    ],
    answer: 'N = 30,030 and N + 1 = 30,031 = 59 × 509; every remainder is 1; the honest wording is a prime factor outside the list.',
    figures: [
      {
        caption: 'The 30,031 panel — the six listed primes, the remainder-1 audit against each, the 59 × 509 factorisation, and the honest wording the engine demands.',
        svg: alg12EuclidPanelSvg(),
      },
    ],
  },
  {
    kind: 'para',
    text: 'Both branches of the fork break the assumption. If $N + 1$ were prime, it would itself be a prime missing from the supposedly complete list. As things actually stand here, 30,031 = 59 × 509, and both factors are primes missing from the list. Either way the list was incomplete. The assumption that produced it is demolished. And the negation — the primes are unbounded — follows: contradiction, QED. Notice what the proof never needed: no bound on where the next prime hides, no search for it, no factorization of a general $N + 1$. Only the one-step observation that a remainder of 1 forbids division.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens on this seat',
    text: 'Two repeat marks, each with a direct answer. The three properties of a loop invariant: initialization — the invariant holds before the first iteration, the one-element subarray being trivially sorted; maintenance — if it holds before an iteration, it holds before the next, each key being sorted into the run; termination — the loop ends with j = n + 1, so the sorted subarray is the entire array. Euclid’s argument: assume a finite complete list, form the product N, observe that N + 1 leaves remainder 1 against every listed prime, and conclude that a prime factor lies outside the list — stated carefully, because N + 1 need not itself be prime. UGC NET and the Cambridge 9618 line ask the same census in prose.',
  },
]

// ---------------------------------------------------------------------------
// seat 12 part part-alg12-c.ts
// ---------------------------------------------------------------------------

export function alg12CounterexampleMapSvg(): string {
  const node = (x: number, y: number, name: string, badge: number, depot: boolean): string => {
    const fill = depot ? '#7c3aed' : '#1e293b'
    const badgeCy = y === 98 ? 64 : 248
    return `<circle cx="${x}" cy="${y}" r="13" fill="${fill}"/>
<text x="${x}" y="${y + 4}" font-size="12.5" font-weight="600" text-anchor="middle" fill="#ffffff">${name}</text>
<circle cx="${x}" cy="${badgeCy}" r="11" fill="#e2e8f0" stroke="#64748b" stroke-width="1"/>
<text x="${x}" y="${badgeCy + 4}" font-size="12" font-weight="600" text-anchor="middle" fill="#1e293b">${badge}</text>`
  }
  const R = 13
  const edge = (x1: number, y1: number, x2: number, y2: number, color: string): string => {
    const d = Math.hypot(x2 - x1, y2 - y1)
    const ux = (x2 - x1) / d
    const uy = (y2 - y1) / d
    return `<line x1="${x1 + ux * R}" y1="${y1 + uy * R}" x2="${x2 - ux * R}" y2="${y2 - uy * R}" stroke="${color}" stroke-width="2"/>`
  }
  const hop = (x: number, y: number, label: string, color: string): string =>
    `<text x="${x}" y="${y}" font-size="12" font-weight="600" text-anchor="middle" fill="${color}">${label}</text>`
  const green = '#059669'
  const amber = '#d97706'
  const leftEdges =
    edge(30, 98, 134, 98, green) +
    edge(134, 98, 238, 98, green) +
    edge(238, 98, 290, 218, green) +
    edge(290, 218, 186, 218, green) +
    edge(186, 218, 82, 218, green) +
    edge(82, 218, 30, 98, green)
  const leftHops =
    hop(82, 88, '8', green) + hop(186, 88, '8', green) + hop(274, 148, '7', green) + hop(238, 234, '8', green) + hop(134, 234, '8', green) + hop(40, 158, '7', green)
  const rightEdges =
    edge(390, 98, 442, 218, amber) +
    edge(442, 218, 494, 98, amber) +
    edge(494, 98, 546, 218, amber) +
    edge(546, 218, 598, 98, amber) +
    edge(598, 98, 650, 218, amber) +
    edge(650, 218, 390, 98, amber)
  const rightHops =
    hop(398, 146, '7', amber) + hop(484, 152, '7', amber) + hop(528, 124, '7', amber) + hop(578, 168, '7', amber) + hop(632, 146, '7', amber) + hop(598, 204, '23', amber)
  const leftNodes =
    node(30, 98, 'T1', 1, true) + node(134, 98, 'T2', 2, false) + node(238, 98, 'T3', 3, false) + node(82, 218, 'B1', 6, false) + node(186, 218, 'B2', 5, false) + node(290, 218, 'B3', 4, false)
  const rightNodes =
    node(390, 98, 'T1', 1, true) + node(442, 218, 'B1', 2, false) + node(494, 98, 'T2', 3, false) + node(546, 218, 'B2', 4, false) + node(598, 98, 'T3', 5, false) + node(650, 218, 'B3', 6, false)
  return `<svg viewBox="0 0 700 326" role="img" aria-label="Two grid-city courier maps side by side: the optimal 46-block tour T1 T2 T3 B3 B2 B1 T1 in green, and the 58-block nearest-neighbour tour T1 B1 T2 B2 T3 B3 T1 in orange, whose five 7-block diagonals strand the van at B3 and force a 23-block return edge">
  <text x="350" y="20" font-size="13" font-weight="600" text-anchor="middle" fill="#1e293b">The grid-city courier map — both tours priced in Manhattan blocks</text>
  <text x="160" y="42" font-size="13" font-weight="600" text-anchor="middle" fill="#059669">Optimal tour — 46 blocks</text>
  <text x="520" y="42" font-size="13" font-weight="600" text-anchor="middle" fill="#d97706">Nearest neighbour — 58 blocks</text>
  <line x1="360" y1="56" x2="360" y2="262" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 4"/>
  ${leftEdges}
  ${leftHops}
  ${leftNodes}
  ${rightEdges}
  ${rightHops}
  ${rightNodes}
  <text x="160" y="282" font-size="12" text-anchor="middle" fill="#334155">T1 → T2 → T3 → B3 → B2 → B1 → T1</text>
  <text x="520" y="282" font-size="12" text-anchor="middle" fill="#334155">T1 → B1 → T2 → B2 → T3 → B3 → T1</text>
  <text x="350" y="308" font-size="12" text-anchor="middle" fill="#64748b">the zigzag’s five 7-block diagonals strand the van at B3 — the return to the depot costs 23 blocks</text>
</svg>`
}

export const blocks12c: Block[] = [
  {
    kind: 'heading',
    text: 'The Counterexample Craft — the Grid-City Map',
  },
  {
    kind: 'para',
    text: 'Proofs build correctness up. Counterexamples knock pretenders down — and knocking is often faster. A **counterexample** is a single input instance on which the algorithm in question gives a demonstrably wrong answer. It is the best tool there is for proving an algorithm incorrect: no rational person defends a method after one has been exhibited. The craft pairs two properties. **Verifiability**: you must be able to compute what the pretender returns on your instance and display a better answer — the failure is checkable, not asserted. **Simplicity**: every detail that does not force the failure is stripped away. The witness has to sit in the reader’s head at a single glance.',
  },
  {
    kind: 'para',
    text: 'Hunting counterexamples is a skill with named moves. The moves are worth rehearsing before you need them under examination pressure:',
  },
  {
    kind: 'list',
    items: [
      'Think small — pretender algorithms usually fail on tiny instances; six stops will break the tour rule below.',
      'Think exhaustively — for the first non-trivial size, enumerate the possible instance shapes by hand.',
      'Hunt for the weakness — an ‘always take the biggest’ rule dies where the big things collide.',
      'Go for a tie — equal sizes leave the rule nothing to base its decision on.',
      'Seek extremes — huge beside tiny, near beside far, exposes rules that quietly lean on averages.',
    ],
  },
  {
    kind: 'para',
    text: 'Here is the pretender. A courier van leaves its depot, must visit five stops around a grid city and return home. The city charges Manhattan road distance — the blocks travelled east or west plus the blocks travelled north or south. That is what a vehicle can actually drive. The proposed rule sounds thrifty: always drive to the nearest unvisited stop. Our own map pins the depot T1 at (0, 0); the top row holds T2 at (8, 0) and T3 at (16, 0); the bottom row holds B1 at (4, 3), B2 at (12, 3) and B3 at (20, 3). Six stops in all — small enough to hold in the head, which is exactly the point.',
  },
  {
    kind: 'figure',
    caption: 'The grid-city courier map: the optimal 46-block tour T1 → T2 → T3 → B3 → B2 → B1 → T1 against the nearest-neighbour 58-block tour T1 → B1 → T2 → B2 → T3 → B3 → T1. The five 7-block diagonals strand the van at B3, forcing the 23-block return.',
    svg: alg12CounterexampleMapSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 3. The counterexample drawn and priced',
    steps: [
      'Take the rule at its word and drive: from the depot T1(0, 0) the nearest unvisited stop is B1(4, 3), at $|0 - 4| + |0 - 3| = 7$ blocks — genuinely nearer than T2 at 8.',
      'So, from B1 the nearest unvisited stop is T2 at 7 blocks; from T2 it is B2 at 7; from B2 it is T3 at 7; from T3 it is B3 at 7.',
      'Now, every stop is visited and the van sits at B3(20, 3) with only the depot left: $|20 - 0| + |3 - 0| = 23$ blocks home.',
      'Check the pretender’s total: five diagonals of 7 blocks plus the return, $5 \\times 7 + 23 = 35 + 23 = 58$ blocks for T1 → B1 → T2 → B2 → T3 → B3 → T1.',
      'So, price the engine’s tour: the brute force walked all 120 orderings of the five stops — $5! = 120$ from the fixed depot — and the cheapest is T1 → T2 → T3 → B3 → B2 → B1 → T1 at $8 + 8 + 7 + 8 + 8 + 7 = 46$ blocks.',
      'Hence the rule overpays by $58 - 46 = 12$ blocks on a six-stop map: the counterexample is decisive, verifiable by Manhattan addition, and small enough to carry in your head.',
    ],
    answer: 'Nearest neighbour 58 blocks versus optimal 46 — the 23-block return is the decisive witness.',
  },
  {
    kind: 'para',
    text: 'Why does the plausible rule fail here, exactly? Hop by hop, the zigzag feels thrifty: every diagonal costs 7 blocks, a bargain next to any 8-block run along a row. But five bargains in a row leave the van at the far corner B3. The city charges 23 blocks to come home — more than three diagonals’ worth of thrift. The optimal tour spends only two diagonals, at the two ends where the rows must be exchanged. In between it runs the cheap 8-block horizontal edges: sweep the top row, drop down once, sweep the bottom row home. Local thrift assembled a global disaster. No amount of per-hop prudence repairs it after the fact. That is the signature of a **greedy** pretender. It is why chapter 8 proves its honest greedy cousins with exchange arguments instead of trusting them.',
  },
  {
    kind: 'para',
    text: 'The map also previews the modelling seat. Six stops from a fixed depot give $5! = 120$ orderings. The engine walked every one of them to certify the 46-block optimum. But the count of orderings grows violently with the number of stops, and at fifty stops no brute force will save you. Lesson 1.4 prices such answer spaces before any algorithm is chosen, and names this one the travelling-salesman problem. Its full census belongs to later books. The counterexample lesson survives the scale-up untouched. Whatever algorithm you eventually trust on such a map, you will want either a proof like this seat’s or a decisive witness like the 23-block return.',
  },
  {
    kind: 'heading',
    text: 'The Four Tools, and Where the Book Takes Them',
  },
  {
    kind: 'para',
    text: 'This seat earned four tools, each on our own pinned data. **Induction**: the staircase sum closed by basis plus step, $1 + 2 + \cdots + 8 = 36 = 8 \times 9 / 2$. The **invariant**: insertion sort’s front run stayed sorted through every pass over [47, 33, 91, 28, 55, 12] and was cashed out at $j = n + 1$ into a fully sorted array — an honest census of 12 comparisons and 10 shifts. **Contradiction**: Euclid’s product-plus-one demolished the complete-list assumption, with the 30,031 = 59 × 509 audit policing the wording. The **counterexample**: the grid-city map broke the nearest-stop rule by 12 blocks — 58 against 46.',
  },
  {
    kind: 'para',
    text: 'Every later chapter assumes you can wield all four. Chapter 2 grows counted steps into asymptotics — the 12-and-10 census becomes a whole pricing theory. Chapter 3’s divide-and-conquer algorithms are the decomposition rules of this lesson running in earnest, with the basis cases doing the stopping. Chapter 4 returns to this very walk with the full sorting census. Chapter 8 proves greedy algorithms correct with exchange arguments — the nearest-neighbour failure you just priced is exactly why that chapter refuses to trust thrift without proof. The Data Structures book proves its structure theorems with these same four tools. And the Theory of Computation book will turn contradiction loose on the limits of computation itself.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The examination lens, one last time',
    text: 'The repeat marks of this seat, each with a direct answer pattern. The loop-invariant discipline — initialization, maintenance, termination — asked by name, with the three answers rehearsed above. Euclid’s contradiction, with the careful ‘prime factor outside the list’ wording. And counterexample questions of the form ‘exhibit an instance that breaks this algorithm’, where a six-stop map and a one-line cost comparison is a full-mark answer. The trace-table line of seat 1.5 feeds this seat’s audits, and the decomposition vocabulary of seat 1.3 names what the three-step discipline does to a loop.',
  },
  {
    kind: 'para',
    text: 'Keep the receipts. When you meet a new algorithm, ask the four questions this lesson has taught you to ask. What exactly is claimed, over which inputs? What sentence is true at the top of every iteration? What would the opposite of correctness assume — and where does that assumption crack? And what is the smallest instance on which the plausible version fails? An algorithm you can defend with those four answers is an algorithm you own. And an algorithm you own is one you can safely hand to a machine.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'In the three-step discipline for proving a loop invariant, what exactly does the MAINTENANCE property establish?',
        options: [
          'That the invariant holds before the very first iteration of the loop',
          'That if the invariant holds before an iteration, it still holds before the next iteration',
          'That the loop terminates after finitely many iterations with a useful property',
          'That the problem decomposes into smaller subproblems of the same kind',
          'That a trace table records the variable values of one run correctly',
        ],
        answer: 1,
        explain:
          'Maintenance is the second property: assuming the invariant at the top of an iteration, the body’s work — for insertion sort, sliding the larger run elements right and dropping the key into the gap — leaves the enlarged run sorted, so the invariant holds again once $j$ is incremented. Option 0 names initialization, the first property, whose whole job is the trivial one-element case before the first pass. Option 2 names termination, the third property, which combines the invariant with the loop’s stopping condition $j = n + 1$. Option 3 describes decomposition, the computational-thinking move of seat 1.3, not a part of the proof discipline. Option 4 describes the audit tool of seat 1.5, which checks one run of one instance — evidence, never proof.',
      },
      {
        q: 'The witness array [47, 33, 91, 28, 55, 12] is being walked key by key. What does the array read immediately after the key 28 is inserted?',
        options: [
          '[28, 33, 47, 91, 55, 12]',
          '[28, 33, 47, 55, 91, 12]',
          '[33, 28, 47, 91, 55, 12]',
          '[12, 28, 33, 47, 55, 91]',
          '[28, 33, 91, 47, 55, 12]',
        ],
        answer: 0,
        explain:
          'Before the pass the run is [33, 47, 91] and the key 28 loses every comparison: 91, 47 and 33 each shift one slot right, the index falls off the run’s left edge, and 28 lands at the front, giving [28, 33, 47, 91, 55, 12]. Option 1 is the state one pass later, after the key 55 is inserted between 47 and 91. Option 2 merely swaps 33 and 28 without shifting the whole run — a state the algorithm never produces, since the sorted run must move as a block when every element is larger than the key. Option 3 is the final sorted array, three passes later. Option 4 moves 91 without moving 47, which shifting one slot at a time cannot do.',
      },
      {
        q: 'The engine’s honest census of the complete insertion-sort walk on [47, 33, 91, 28, 55, 12] reads:',
        options: [
          '6 comparisons and 5 shifts',
          '10 comparisons and 12 shifts',
          '12 comparisons and 10 shifts',
          '15 comparisons and 15 shifts',
          '12 comparisons and 12 shifts',
        ],
        answer: 2,
        explain:
          'Count by the while loop’s bookkeeping: its ten executed iterations cost ten comparisons and ten shifts together — one of each per iteration — and the two insertions that stopped in the interior of the run (the keys 91 and 55) each ended on one extra failing comparison, for 12 comparisons against 10 shifts. Option 0 guesses roughly one comparison and one shift per key. Option 1 swaps the true totals. Option 3 charges every key the full depth of its run — the worst case for an array of this size, which this particular witness does not exercise, since the keys 33 and 91 stop early. Option 4 forgets that a failing comparison stops the while loop without shifting anything, so the two interior stops add comparisons but no shifts.',
      },
      {
        q: 'For the six primes 2, 3, 5, 7, 11 and 13, N is their product and N + 1 = 30,031. What is the honest conclusion the engine’s audit forces?',
        options: [
          'N + 1 must itself be prime, since no listed prime divides it',
          'Every listed prime divides N + 1 exactly once',
          'N + 1 leaves remainder 0 against each listed prime',
          'Euclid’s argument fails on this list, because N + 1 turns out to be composite',
          'N + 1 is composite — 30,031 = 59 × 509 — so the conclusion is that a prime factor lies outside the list',
        ],
        answer: 4,
        explain:
          'The audit shows 30,031 leaves remainder 1 against all six listed primes, so none of them divides it; yet 30,031 = 59 × 509 is composite, and both 59 and 509 are primes missing from the list — which is all Euclid’s engine ever needs. Option 0 is the classic overreach this lesson exists to police: ‘no listed prime divides N + 1’ does not mean ‘no prime divides N + 1’. Option 1 contradicts the remainder-1 audit outright. Option 2 confuses $N + 1$ with N — it is N = 30,030 that every listed prime divides. Option 3 misreads the lesson: the argument does not fail, only the careless wording does — the list still cannot have been complete, since a prime factor lies outside it.',
      },
      {
        q: 'On the grid-city courier map, what does the always-drive-to-the-nearest-unvisited-stop rule actually produce?',
        options: [
          'The zigzag T1 → B1 → T2 → B2 → T3 → B3 → T1, costing 58 blocks — 12 more than the optimal 46',
          'The optimal 46-block tour, because every hop it takes is the cheapest available',
          'A tour costing more than 58 blocks, because the rule also fails to visit B3',
          'A tour costing exactly 23 blocks, the price of the return hop',
          'No tour at all — the van oscillates between T1 and B1 for ever',
        ],
        answer: 0,
        explain:
          'From the depot the nearest stop is B1 at 7 blocks, and every later choice is another 7-block diagonal, until the van is stranded at B3 and pays 23 blocks to return: $5 \\times 7 + 23 = 58$, against the engine’s 46-block optimum — an overpayment of 12 blocks. Option 1 is the pretender’s seduction: every hop is locally cheapest, yet the whole is 12 blocks worse — local thrift, global disaster. Option 2 invents a further failure; the rule does visit every stop, since it always moves to an unvisited one. Option 3 mistakes the single return hop for the tour total. Option 4 invents non-termination; the rule never revisits a stop on this map and does halt.',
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
            q: 'Walk a single key. The array [28, 33, 47, 91, 55, 12] holds the sorted run [28, 33, 47, 91] with the key 55 next in line. Insert 55 by hand: count the comparisons and the shifts, say how the while loop stopped, and give the array after the pass.',
            solution: [
              'Take the key 55 and set the index to the run’s right end: the first test is 91 > 55 — true — so 91 shifts one slot right, and the index steps left.',
              'So, the second test is 47 > 55 — false — and the while loop stops in the interior of the run on a failing comparison, with no shift for this test.',
              'Now, the key drops into the gap the single shift opened: the array reads [28, 33, 47, 55, 91, 12].',
              'Check the invariant’s wording: the front run now holds the original first five elements — 28, 33, 47, 55, 91 — in sorted order, and the key 12 waits untouched.',
              'Hence this single pass cost 2 comparisons and 1 shift, and the invariant is preserved for the next key.',
            ],
            answer: '2 comparisons · 1 shift — the array becomes [28, 33, 47, 55, 91, 12]',
          },
          {
            q: 'Climb the ladder. Prove by induction that $1 + 2 + \\cdots + k = k(k + 1)/2$ for every positive integer k, then evaluate the sum at $k = 8$ and say why the same closed form is the receipt for a worst-case insertion walk.',
            solution: [
              'Take the basis $k = 1$: the sum is 1 and the closed form gives $1 \\times 2 / 2 = 1$ — the first rung holds.',
              'So, assume the inductive hypothesis for some $k \\geq 1$: $1 + 2 + \\cdots + k = k(k + 1)/2$.',
              'Now, add the next integer: $k(k + 1)/2 + (k + 1) = (k + 1)(k/2 + 1) = (k + 1)(k + 2)/2$ — the same shape at $k + 1$, so the step lifts every rung to the next.',
              'Check the destination: at $k = 8$ the sum is $1 + 2 + \\cdots + 8 = 36 = 8 \\times 9 / 2$.',
              'Hence basis plus step prove the formula for every $k$; a worst-case insertion walk climbs exactly this staircase, because each new key may have to compare its way down its entire sorted run before landing.',
            ],
            answer: '$1 + 2 + \\cdots + 8 = 36 = 8 \\times 9 / 2$',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Run the 30,031 audit yourself. For the six primes 2, 3, 5, 7, 11 and 13, compute N, verify the remainder behaviour of N + 1 against every listed prime, factor N + 1, and state the honest conclusion in the exact wording this lesson demands.',
            solution: [
              'Take the product stepwise: 2 × 3 = 6, then 6 × 5 = 30, then 30 × 7 = 210, then 210 × 11 = 2,310, then 2,310 × 13 = 30,030 — so N = 30,030 and $N + 1 = 30{,}031$.',
              'So, test the first listed prime: 30,031 = 2 × 15,015 + 1, so the remainder is 1, not 0.',
              'Now, the same subtract-one argument runs against all six: 30,031 = 3 × 10,010 + 1 = 5 × 6,006 + 1 = 7 × 4,290 + 1 = 11 × 2,730 + 1 = 13 × 2,310 + 1 — every remainder is 1.',
              'Check the factorisation the engine pinned: 30,031 = 59 × 509, a composite, with both 59 and 509 absent from the list.',
              'Hence no listed prime divides $N + 1$, and $N + 1$ is not itself prime either — the honest conclusion is that $N + 1$ has a prime factor outside the list, never the careless claim that $N + 1$ is prime.',
            ],
            answer: 'N = 30,030; N + 1 = 30,031 = 59 × 509; every remainder is 1 — a prime factor outside the list',
          },
          {
            q: 'Price the pretender. On the grid-city map — depot T1(0, 0), top row T2(8, 0) and T3(16, 0), bottom row B1(4, 3), B2(12, 3) and B3(20, 3), Manhattan distances — compute the nearest-neighbour tour hop by hop and its total, then compare it with the engine’s optimal tour.',
            solution: [
              'Take the depot T1(0, 0): the distances to the unvisited stops are 7 to B1, 8 to T2, 15 to B2, 16 to T3 and 23 to B3 — the nearest is B1 at 7 blocks.',
              'So, from B1(4, 3): T2 is 7 away, B2 is 8, T3 is 15 and B3 is 16 — the nearest is T2 at 7; from T2 the nearest is B2 at 7; from B2 it is T3 at 7; from T3 it is B3 at 7.',
              'Now, every stop is visited and the van sits at B3(20, 3): the return to T1(0, 0) costs $|20 - 0| + |3 - 0| = 23$ blocks.',
              'Check the total: 7 + 7 + 7 + 7 + 7 + 23 = 35 + 23 = 58 blocks for T1 → B1 → T2 → B2 → T3 → B3 → T1.',
              'Hence the pretender costs 58 blocks while the engine’s optimal T1 → T2 → T3 → B3 → B2 → B1 → T1 costs $8 + 8 + 7 + 8 + 8 + 7 = 46$ — the rule overpays by 12.',
            ],
            answer: 'Nearest neighbour: 58 blocks, versus the optimal 46 — 12 blocks wasted',
            figures: [
              {
                caption: 'The grid-city map with both tours priced: the optimal 46-block sweep in green, the nearest-neighbour 58-block zigzag in orange with its five 7-block diagonals and the 23-block return.',
                svg: alg12CounterexampleMapSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Assemble the discipline. State the loop invariant of insertion sort precisely, then prove all three properties on an array of n keys — and say exactly what $j$ equals when the for loop ends, and why that finishes the correctness argument.',
            solution: [
              'Take the invariant: at the start of each iteration of the for loop, the subarray A[1 .. j−1] consists of the elements originally in A[1 .. j−1], but in sorted order.',
              'So, initialization: before the first pass $j = 2$, and A[1 .. 1] is a one-element subarray — trivially sorted, and trivially the original element — so the invariant holds.',
              'Now, maintenance: assume the invariant at the top of a pass; the while loop shifts every run element larger than the key one slot right, and line 8 drops the key into the gap, so A[1 .. j] is the original first $j$ elements in sorted order — and incrementing $j$ restores the invariant’s wording.',
              'Check termination: the for header runs $j = 2$ to A.length, so the loop ends with $j = n + 1$ — for the six-key witness, $j = 7$.',
              'Hence, substituting $n + 1$ for $j$: A[1 .. n] is the entire original array in sorted order — the invariant plus the termination condition is the correctness proof, QED.',
            ],
            answer: 'j = n + 1 at the end — the invariant then reads: the entire array is sorted',
          },
          {
            q: 'Craft the witness. A colleague proposes the rule ‘on any courier map, always drive to the nearest unvisited stop — it must be optimal, since every hop is the cheapest available.’ Break the claim on the grid-city map: name both tours with their costs, expose the structural reason the rule fails, and check the two properties a good counterexample must have.',
            solution: [
              'Take the pinned map: depot T1(0, 0), top row T2(8, 0) and T3(16, 0), bottom row B1(4, 3), B2(12, 3) and B3(20, 3), every hop priced in Manhattan blocks.',
              'So, run the rule: it yields the zigzag T1 → B1 → T2 → B2 → T3 → B3 → T1 at $5 \\times 7 + 23 = 58$ blocks, while the engine’s brute force over all 120 orderings certifies T1 → T2 → T3 → B3 → B2 → B1 → T1 at 46 blocks.',
              'Now, expose the structure: the five 7-block diagonals feel thrifty hop by hop, but they consume the whole city and strand the van at B3 — and the forced return costs 23 blocks, more than three diagonals’ worth — a 12-block overpayment assembled entirely from bargains.',
              'Check the two properties: verifiability — both totals are Manhattan additions any reader can confirm; simplicity — six stops, one grid, one decisive 23-block edge, all visible at a single glance on the map.',
              'Hence the pretender is broken by a small, decisive, drawable witness — the exact craft this lesson recommends, and the reason chapter 8 proves its greedy rules instead of trusting them.',
            ],
            answer: '58 versus 46 — the 23-block return is the decisive witness, and the rule is not optimal',
            figures: [
              {
                caption: 'The decisive witness drawn: the optimal 46-block tour against the nearest-neighbour 58-block zigzag, with the 23-block return edge exposed.',
                svg: alg12CounterexampleMapSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 13 part part-alg13-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* SVG builders — seat 1.3 · DLD slate palette only · computed strings */
/* ------------------------------------------------------------------ */

export function alg13FourApproachesSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const xs = [20, 265, 510, 755]
  const heads = ['1 · DECOMPOSE', '2 · RECOGNISE', '3 · ABSTRACT', '4 · DESIGN']
  const chipLabels = [
    'read the five marks',
    'total the five marks',
    'keep a running best',
    'compare and update',
  ]
  const caps = [
    'four subproblems, one seam',
    'steps 1–3 repeat per student',
    '',
    'the ordered steps at last',
  ]
  const steps4 = [
    'read the five marks',
    'total them',
    'keep the running best',
    'compare and update',
  ]
  const pairChips = ['Meera · 438', 'Arjun · 433', 'Sara · 439']

  const pill = (cx: number, label: string): string => {
    const w = label.length * 8.8 + 16
    return (
      `<rect x="${cx - w / 2}" y="108" width="${w}" height="24" rx="12" fill="#1e293b"/>` +
      `<text x="${cx}" y="124" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="700" fill="#ffffff">${label}</text>`
    )
  }
  const chip = (cx: number, y: number, label: string, filled: boolean): string => {
    const w = label.length * 6.5 + 18
    const rect = filled
      ? `<rect x="${cx - w / 2}" y="${y}" width="${w}" height="24" rx="6" fill="#059669"/>`
      : `<rect x="${cx - w / 2}" y="${y}" width="${w}" height="24" rx="6" fill="none" stroke="#334155" stroke-width="1.3"/>`
    const fill = filled ? '#ffffff' : '#1e293b'
    return (
      rect +
      `<text x="${cx}" y="${y + 16.5}" text-anchor="middle" font-family="${font}" font-size="12.5" fill="${fill}">${label}</text>`
    )
  }
  const hArrow = (x1: number, x2: number, y: number): string =>
    `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="#1e293b" stroke-width="1.5"/>` +
    `<polygon points="${x2 - 7},${y - 4} ${x2 - 7},${y + 4} ${x2},${y}" fill="#1e293b"/>`
  const vArrow = (x: number, y1: number, y2: number): string =>
    `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="#1e293b" stroke-width="1.5"/>` +
    `<polygon points="${x - 4},${y2 - 7} ${x + 4},${y2 - 7} ${x},${y2}" fill="#1e293b"/>`

  let s =
    `<svg viewBox="0 0 980 330" role="img" aria-label="The four approaches of computational thinking as a pipeline on the topper story: decompose into four subproblems, recognise the repeating block, abstract the roster to name and total pairs, and design the ordered steps." font-family="${font}">`
  s += `<rect x="20" y="18" width="940" height="44" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
  s += `<text x="490" y="45" text-anchor="middle" font-size="13" fill="#1e293b">THE STORY — name the class topper among 40 students, each scored in 5 subjects</text>`
  s += vArrow(490, 62, 92)
  for (let i = 0; i < 4; i++) {
    const x = xs[i]
    const cx = x + 105
    s += `<rect x="${x}" y="100" width="210" height="175" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
    s += pill(cx, heads[i])
    if (i === 0) {
      for (let j = 0; j < 4; j++) s += chip(cx, 140 + j * 28, chipLabels[j], false)
    } else if (i === 1) {
      for (let j = 0; j < 4; j++) s += chip(cx, 140 + j * 28, chipLabels[j], j < 3)
    } else if (i === 2) {
      s += `<rect x="530" y="138" width="170" height="22" rx="6" fill="none" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="5 4"/>`
      s += `<text x="615" y="153" text-anchor="middle" font-size="12" fill="#64748b">five marks per student</text>`
      s += vArrow(615, 162, 184)
      for (let j = 0; j < 3; j++) s += chip(615, 188 + j * 24, pairChips[j], j === 2)
    } else {
      s += `<text x="860" y="150" text-anchor="middle" font-size="12" fill="#64748b">for each of the 40 students</text>`
      for (let j = 0; j < 4; j++) {
        const cy = 170 + j * 24
        s += `<circle cx="783" cy="${cy}" r="10" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.4"/>`
        s += `<text x="783" y="${cy + 4}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">${j + 1}</text>`
        s += `<text x="797" y="${cy + 4}" font-size="12" fill="#1e293b">${steps4[j]}</text>`
      }
    }
    if (caps[i] !== '') {
      const capX = i === 3 ? cx + 12 : cx
      s += `<text x="${capX}" y="262" text-anchor="middle" font-size="12" fill="#64748b">${caps[i]}</text>`
    }
  }
  s += hArrow(234, 259, 187)
  s += hArrow(479, 504, 187)
  s += hArrow(724, 749, 187)
  s += `<text x="490" y="310" text-anchor="middle" font-size="12" fill="#64748b">the first three approaches prepare the work · algorithm design is the destination</text>`
  s += '</svg>'
  return s
}

/* ------------------------------------------------------------------ */
/* First third — the opening and the four-approach spine               */
/* ------------------------------------------------------------------ */

export const blocks13a: Block[] = [
  { kind: 'heading', text: 'Before the algorithm: turning a story into machine steps' },

  {
    kind: 'para',
    text: 'Seat 1.1 opened this book with a census definition: an algorithm is any well-defined computational procedure that takes some value, or set of values, as input and produces some value, or set of values, as output — a sequence of computational steps that transforms the input into the output. That definition is honest. But it hides a quiet assumption: the problem has already been phrased in the machine’s terms, with input, output and the relationship between them made precise. Real problems do not arrive that way. They arrive as stories. A teacher wants a topper named. A librarian wants a title found. An office wants a mark sheet put in order. And no story, as told, is computable — spelled out enough for a machine to actually do. Have you ever been told to “clean your whole room”? Where would you even start? A machine faces exactly that feeling. This lesson hands it the first bite.',
  },
  {
    kind: 'para',
    text: 'This seat owns the work that stands between the story and the algorithm. The work has a name: **computational thinking** — thinking a problem through so carefully that a machine could carry out the plan. Before a single step can be designed, let alone proved correct in the style of seat 1.2, the story must be made computable: material, goal and success condition all explicit. What do we have? What do we want? How would we know we had won? The exam boards name this discipline directly. Cambridge International 9618 and the IB Diploma Programme both list the same four approaches at the head of their computational-thinking strands. GATE and UGC NET ask the same census — the same official list — under the same banner. The four approaches are not decoration around the real work. They are the first mark of the chapter. And this lesson is their home.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Computational thinking — the four-approach census',
    text: 'Computational thinking is the discipline of formulating a problem and its solution so that both can be carried out by a machine. Its census, as the syllabi list it: DECOMPOSITION — break the problem into smaller subproblems; PATTERN RECOGNITION — spot similarities among the subproblems and with problems already solved; ABSTRACTION — strip detail to keep only what matters; ALGORITHM DESIGN — the ordered steps that solve it. The fourth approach is the destination of the other three — what the first three prepare, and what seat 1.5 will express. In five-year-old words: a giant job is really a pile of little jobs. Notice which little jobs keep coming back. Keep only what your question needs, and say out loud what you threw away. Then write the little jobs in order — first this, then that — like a recipe card you can follow to the end.',
  },
  {
    kind: 'para',
    text: 'A piece of seat 1.1’s census will anchor everything that follows. Here it is in small words. A **computational problem** states the desired input–output relationship in general terms — what goes in, what must come out, for any fitting case. An **instance** is one concrete input satisfying the constraints — one real case that fits. “Name the class topper among 40 students, each scored in 5 subjects” is our problem. It holds for any class of that shape. A particular roster of particular marks is an instance. Like one actual cake baked from the recipe book. The four approaches run on the problem. They are audited on instances, and the worked roster of this lesson is an instance small enough to total by hand.',
  },
  {
    kind: 'para',
    text: 'The chapter has already performed this discipline twice without naming it. Seat 1.1’s shelf hunt began as a story — find this call number on the shelf. It became computable only when the shelf was seen as a sorted row of 16 titles. A row like that can legally be cut in half, again and again, until the title is found. Seat 1.2’s sort walk began as an instruction — arrange these marks in order. It became computable when it was seen as an array walked key by key, each key inserted into the sorted run beside it. An array is a row of boxes in a line; the sorted run is the front part already in order. In both cases the story did not change. What changed was the seeing. This lesson makes that seeing explicit, so that it can be done on purpose rather than by accident.',
  },
  {
    kind: 'para',
    text: 'Two witnesses carry the seat, both our own. The first is a **decomposition** witness: the topper story will be broken into four **subproblems** — little pieces of the problem, each one its own job. The repetition inside that split will turn out to be the very pattern the machine exploits. The second is an **abstraction** witness: a worked roster of three students — Meera, Arjun and Sara, each carrying five subject marks — will collapse to a list of **(name, total)** pairs. A roster is the class’s list of names and marks; a (name, total) pair keeps just the name and one total number. And what the collapse throws away will matter as much as what it keeps. The lesson then closes the movement with a census of the chapter’s three recurring shapes, the recognition craft that seat 1.4 inherits.',
  },
  {
    kind: 'para',
    text: 'What does it mean to see a problem the machine’s way? Three commitments mark the difference. The material must be named. A roster is not the mood of a classroom. It is a list of rows, each row a name and five numbers. The success condition must be exact. “The topper” must become “the student whose total of five marks is largest”. And the work must be sized. 40 students at 5 subjects each is 200 marks to read. A design that rereads the roster for every comparison pays for the rereading. Computational thinking is the translation discipline between the story’s register and the machine’s.',
  },

  { kind: 'heading', text: 'The four approaches, one at a time' },

  {
    kind: 'para',
    text: '**Decomposition** means breaking a problem into smaller subproblems, each small enough to solve on its own and to check on its own. Think of eating a giant sandwich one bite at a time. The point is not administrative tidiness; it is tractability — the job becoming doable. A lump of a problem cannot be stepped through, because no single step can address the whole lump at once. And it cannot be checked, because a failure anywhere in the lump hides everywhere else. The topper story is exactly such a lump: 40 students, 5 subjects each, 200 marks in total, one name wanted. Decomposed, it becomes four subproblems so small that each fits in a sentence. Read one student’s five marks. Total them. Keep a **running best** — the biggest total seen so far, carried along like your highest jump of the day. Compare and update. The next section walks this decomposition in full.',
  },
  {
    kind: 'para',
    text: '**Pattern recognition** means spotting similarities — and it looks in two directions. Inward, it reads your own decomposition. If subproblems repeat, the repetition itself is a discovery, because a solution written once can serve every repeat. The topper decomposition repeats its first three subproblems once per student, and that repetition is the pattern. Outward, it reads the world’s back catalogue. A shape met in a solved problem can be worn again by a fresh story. Seat 1.1’s halving hunt — 16 titles cut to 8, 4, 2 and 1 in at most 5 looks — is a shape. Seat 1.4’s stories will be recognised, in part, by asking which of the chapter’s three shapes each one wears. Recognition, in both directions, is reuse.',
  },
  {
    kind: 'para',
    text: '**Abstraction** means stripping detail to keep only what matters. And “what matters” is decided by the question, not by the data. The roster of a class carries a great deal: names, roll numbers, seating positions, five subject marks per student, subject names on every column. The topper question reads exactly two things. Each name. And the total of that student’s five marks. Everything else is cargo. Abstraction keeps the (name, total) pair and throws the rest away. A later section will insist that the thrown-away list be named aloud, because what you discard is as much a design decision as what you keep. An abstraction that cannot state what it discarded is not an abstraction. It is a guess.',
  },
  {
    kind: 'para',
    text: '**Algorithm design** is the fourth approach and the destination of the other three: the ordered steps that solve the problem. Think of a recipe card. First this, then this, then this — until dinner appears. Decomposition has made the pieces solvable. Pattern recognition has made the repetition visible. Abstraction has trimmed the data to exactly what the steps read. What remains is to order the work — this step, then this step, then this step — until the answer falls out. The expression of those ordered steps is seat 1.5’s whole concern: pseudocode under working conventions, flowcharts for the eye, trace tables for the audit. This lesson will write only skeletons, and it will say so each time. A skeleton is all the fourth approach demands before expression takes over.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Computational thinking',
        def: 'The discipline of formulating a problem and its solution so that both can be carried out by a machine. In small words: turn the story into material, goal and ordered steps a machine could follow. Its census is the four approaches — decompose, recognise patterns, abstract, design the steps.',
      },
      {
        term: 'Decomposition',
        def: 'Break the problem into smaller subproblems, each small enough to solve on its own and to check on its own. Like clearing a huge toy pile by making small piles first. The topper story splits along the student seam into four such pieces.',
      },
      {
        term: 'Pattern recognition',
        def: 'Spot similarities among the subproblems of one decomposition — repetition — and between a new problem and problems already solved — reuse. Like noticing your bedtime steps are the same every night.',
      },
      {
        term: 'Abstraction',
        def: 'Strip detail to keep only what the question needs — like a map home that shows only the turns. The kept core is chosen relative to the question, and the discarded list must be nameable.',
      },
      {
        term: 'Algorithm design',
        def: 'The ordered steps that solve the problem — a recipe card for the machine. The destination of the other three approaches, carried onward by seat 1.5’s expression layer.',
      },
    ],
  },
  {
    kind: 'figure',
    caption:
      'The four approaches as one pipeline on the topper thread. The story — name the class topper among 40 students, each scored in 5 subjects — decomposes into four subproblems. The first three are recognised as the block repeating once per student. The roster abstracts to (name, total) pairs, previewing the totals 438, 433 and 439 of Illustration 2. And the ordered steps close the movement as its destination.',
    svg: alg13FourApproachesSvg(),
  },
  {
    kind: 'para',
    text: 'Read the figure left to right, but not as a one-way street. The panels show the census order — decompose, recognise, abstract, design. Real work iterates. A coarse abstraction forces a re-decomposition. A failed match forces a second look at the seam. What the pipeline guarantees is a direction of travel: every approach feeds the last one, and nothing is designed before it is prepared. The same topper thread runs through all four panels — the subproblems, the repeated block, the pair list, the ordered steps. And it runs through the rest of the lesson: the grid of the next section, the funnel after it, and the pattern census that closes.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Decomposition hands pattern recognition its raw material: the repeated block is only visible because the split was clean.',
      'Pattern recognition hands abstraction its target: the shape the design will wear tells you which data the steps actually read.',
      'Abstraction hands algorithm design exactly the values the ordered steps consume — for the topper, the (name, total) pairs.',
      'Algorithm design hands seat 1.5’s expression layer the ordered skeleton, ready to be written as pseudocode, drawn as a flowchart and audited as a trace table.',
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The exam line: the census is a direct mark',
    text: 'Cambridge 9618 and IB DP CS ask candidates to name the four approaches of computational thinking and to identify which approach a described step performs. GATE and UGC NET ask the same classification as a one-line answer. Learn the census wording itself — decomposition breaks the problem into smaller subproblems; pattern recognition spots similarities among subproblems and with solved problems; abstraction strips detail to keep only what matters; algorithm design is the ordered steps — because the mark schemes reward exactly these distinctions. Say it the way the syllabus says it, and the mark is yours.',
  },
  {
    kind: 'para',
    text: 'One honesty note before the witnesses. The four approaches are a discipline, not a ritual. A two-line problem takes all four in a single breath. A system that takes a team a year runs the loop many times, at many scales, with abstraction layers stacking between subsystems. The census is constant. The ceremony scales with the problem. The witnesses in this lesson sit deliberately at the small end, where every move can be checked by hand. And that is where the exam lines live too.',
  },
]

// ---------------------------------------------------------------------------
// seat 13 part part-alg13-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* SVG builders — seat 1.3 · DLD slate palette only · computed strings */
/* ------------------------------------------------------------------ */

export function alg13DecomposeGridSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const cards = [
    { x: 55, n: '1', t: 'read', d: ['one student’s', 'five marks'] },
    { x: 240, n: '2', t: 'total', d: ['add the five', 'marks together'] },
    { x: 425, n: '3', t: 'keep a running best', d: ['the best total', 'seen so far'] },
    { x: 625, n: '4', t: 'compare and update', d: ['new total vs the best;', 'swap in when larger'] },
  ]

  let s =
    `<svg viewBox="0 0 800 340" role="img" aria-label="The topper problem decomposed into four subproblem cards — read one student’s five marks, total them, keep a running best, compare and update — with an amber band marking the first three as the block repeating once per student." font-family="${font}">`
  s += `<rect x="20" y="20" width="760" height="44" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
  s += `<text x="400" y="47" text-anchor="middle" font-size="13" fill="#1e293b">DECOMPOSE — name the class topper among 40 students, each scored in 5 subjects</text>`
  s += `<line x1="400" y1="66" x2="400" y2="88" stroke="#1e293b" stroke-width="1.5"/>`
  s += `<polygon points="396,86 404,86 400,94" fill="#1e293b"/>`
  s += `<rect x="30" y="112" width="570" height="168" rx="12" fill="none" stroke="#d97706" stroke-width="1.8" stroke-dasharray="7 5"/>`
  const bl = 'repeats · once per student · ×40'
  const bw = bl.length * 6.6 + 18
  s += `<rect x="${400 - bw / 2}" y="115" width="${bw}" height="22" rx="11" fill="#d97706"/>`
  s += `<text x="400" y="131" text-anchor="middle" font-size="12" fill="#ffffff">${bl}</text>`
  for (const c of cards) {
    s += `<rect x="${c.x}" y="140" width="160" height="110" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
    s += `<circle cx="${c.x + 80}" cy="163" r="11" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.4"/>`
    s += `<text x="${c.x + 80}" y="167.5" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">${c.n}</text>`
    s += `<text x="${c.x + 80}" y="193" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">${c.t}</text>`
    s += `<text x="${c.x + 80}" y="213" text-anchor="middle" font-size="12" fill="#64748b">${c.d[0]}</text>`
    s += `<text x="${c.x + 80}" y="230" text-anchor="middle" font-size="12" fill="#64748b">${c.d[1]}</text>`
  }
  s += `<text x="705" y="272" text-anchor="middle" font-size="12" fill="#d97706">the decision step</text>`
  s += `<text x="400" y="318" text-anchor="middle" font-size="12" fill="#64748b">the repetition of subproblems 1–3 across the 40 students is the pattern</text>`
  s += '</svg>'
  return s
}

export function alg13AbstractionFunnelSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const rows = [
    { name: 'Meera', marks: [88, 92, 79, 95, 84] },
    { name: 'Arjun', marks: [91, 85, 88, 79, 90] },
    { name: 'Sara', marks: [84, 88, 92, 86, 89] },
  ]
  const total = (m: number[]) => m.reduce((a, b) => a + b, 0)

  let s =
    `<svg viewBox="0 0 780 240" role="img" aria-label="The roster table with five subject columns per student collapses through an abstraction arrow into three name and total pairs — Meera 438, Arjun 433, Sara 439 — with Sara the topper at 439 out of 500." font-family="${font}">`
  s += `<rect x="20" y="24" width="346" height="176" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
  const lt = 'THE ROSTER · five marks per student'
  const lw = lt.length * 8.2 + 16
  s += `<rect x="${193 - lw / 2}" y="34" width="${lw}" height="24" rx="12" fill="#1e293b"/>`
  s += `<text x="193" y="50" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">${lt}</text>`
  s += `<rect x="28" y="64" width="330" height="24" fill="#64748b"/>`
  s += `<text x="73" y="80" text-anchor="middle" font-size="12" fill="#ffffff">student</text>`
  const hcx = [142, 190, 238, 286, 334]
  for (let j = 0; j < 5; j++) {
    s += `<text x="${hcx[j]}" y="80" text-anchor="middle" font-size="12" fill="#ffffff">${j + 1}</text>`
  }
  for (const sx of [118, 166, 214, 262, 310]) {
    s += `<line x1="${sx}" y1="88" x2="${sx}" y2="184" stroke="#94a3b8" stroke-width="1"/>`
  }
  for (const sy of [120, 152]) {
    s += `<line x1="28" y1="${sy}" x2="358" y2="${sy}" stroke="#94a3b8" stroke-width="1"/>`
  }
  rows.forEach((r, i) => {
    const y = 109 + i * 32
    s += `<text x="73" y="${y}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">${r.name}</text>`
    r.marks.forEach((m, j) => {
      s += `<text x="${hcx[j]}" y="${y}" text-anchor="middle" font-size="12.5" fill="#1e293b">${m}</text>`
    })
  })
  s += `<polygon points="372,98 400,98 428,112 400,126 372,126" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
  s += `<rect x="430" y="24" width="330" height="176" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
  const rt = 'THE ABSTRACTION · (name, total) pairs'
  const rw = rt.length * 8.2 + 16
  s += `<rect x="${595 - rw / 2}" y="34" width="${rw}" height="24" rx="12" fill="#1e293b"/>`
  s += `<text x="595" y="50" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">${rt}</text>`
  rows.forEach((r, i) => {
    const lbl = `(${r.name}, ${total(r.marks)})`
    const w = lbl.length * 6.5 + 18
    const y = 68 + i * 34
    const last = i === 2
    s += last
      ? `<rect x="${595 - w / 2}" y="${y}" width="${w}" height="26" rx="6" fill="#059669"/>`
      : `<rect x="${595 - w / 2}" y="${y}" width="${w}" height="26" rx="6" fill="none" stroke="#334155" stroke-width="1.4"/>`
    s += `<text x="595" y="${y + 17.5}" text-anchor="middle" font-size="12.5" fill="${last ? '#ffffff' : '#1e293b'}">${lbl}</text>`
  })
  const topper = rows.reduce((a, b) => (total(b.marks) > total(a.marks) ? b : a))
  s += `<text x="595" y="186" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">the topper — ${topper.name} · ${total(topper.marks)} out of 500</text>`
  s += `<text x="390" y="224" text-anchor="middle" font-size="12" fill="#64748b">abstraction keeps the (name, total) pair — subject names, roll numbers and seating are thrown away</text>`
  s += '</svg>'
  return s
}

/* ------------------------------------------------------------------ */
/* Middle third — the decomposition witness and the abstraction witness */
/* ------------------------------------------------------------------ */

export const blocks13b: Block[] = [
  { kind: 'heading', text: 'Decomposition in action: the topper problem in four pieces' },

  {
    kind: 'para',
    text: 'Here is the story, exactly as it arrives. A class of 40 students has finished its examinations. Each student carries a mark in each of 5 subjects, so 200 marks stand behind the sentence (40 × 5). The teacher asks the question: name the class topper. As told, nothing in the question is computable. “Topper” is a social word. The class is a crowd. And the marks live in as many notebooks as there are subjects. The first act of computational thinking is to refuse the question as told and rebuild it. The topper is the student whose total of five marks is largest. The class is a list of 40 rows. Each row is a name and five marks. See what happened? The big fuzzy question became three small clear ones.',
  },
  {
    kind: 'para',
    text: 'Now decompose, and decompose along the natural seam — the student. Imagine pulling the class apart along the lines between students. Each student takes away their own little job. The problem splits into four subproblems, each small enough to state in a sentence: (1) read one student’s five marks; (2) total them; (3) keep a running best; (4) compare and update. Subproblems (1)–(3) repeat once per student, and that repetition is the pattern — the sentence this section will keep repeating until it becomes obvious. The fourth subproblem is the decision the repetition feeds. Each fresh total is compared against the running best. The best is updated whenever the fresh total is larger. Four pieces, one seam, and the whole story is accounted for.',
  },
  {
    kind: 'para',
    text: 'It is worth pausing on how small “small enough” is here. Subproblem 1 — read one student’s five marks — is one fetch of five numbers. Subproblem 2 — total them — is a sum of five numbers, four additions long. Subproblem 3 — keep a running best — is not even an action. It is a carried variable, a box that survives from student to student. Subproblem 4 — compare and update — is one comparison and, at most, one replacement. When a piece still feels heavy, the discipline says split again. Decomposition is recursive by temperament, and it stops when every piece is boring.',
  },
  {
    kind: 'para',
    text: 'Why four, and why this seam? Because the question ranks students, not subjects. A decomposition per subject — five columns, each hunted for its own topper — would answer a different question, namely who topped each subject. A decomposition per mark — 200 individual marks — would destroy the grouping the total needs. The seam is a design decision. Like every design decision, it is judged by the question it serves. A good decomposition has three marks of its own. Every piece is solvable alone. Every piece is checkable alone. And the hand-offs between pieces are named — subproblem 2 hands its total to the compare-and-update decision, and nothing else travels.',
  },
  {
    kind: 'figure',
    caption:
      'The decomposition grid for the topper problem. Subproblems 1–3 — read one student’s five marks, total them, keep a running best — stand inside the amber band because they repeat once per student across the class of 40. The compare-and-update decision stands outside the band as the step each pass feeds.',
    svg: alg13DecomposeGridSvg(),
  },
  {
    kind: 'para',
    text: 'The band in the figure is the section’s payoff. A decomposition that ends with four unrelated pieces has only tidied the problem. A decomposition that exposes a repeating block has found the machine’s leverage. Once subproblems (1)–(3) are known to repeat once per student, the design no longer needs 40 separate plans. It needs one plan, written once, served in turn — one bedtime routine instead of 40 special bedtimes. Pattern recognition will formalise this in the closing census; the point here is the order of events. The repetition is visible because the decomposition was clean — decomposition hands pattern recognition its raw material.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Name the class topper — four pieces',
    steps: [
      'Take the story exactly as it arrives: a class of 40 students, each scored in 5 subjects, and one question — name the topper.',
      'So, refuse to design anything yet. While the job is one undivided lump, no ordered step can be written. Decompose first along the natural seam, the student.',
      'Now, split it into the four pinned subproblems: (1) read one student’s five marks; (2) total them; (3) keep a running best; (4) compare and update.',
      'Check the split against the story. Every one of the 200 marks is read exactly once. Every total belongs to exactly one student. The running best is carried from student to student. Nothing in the story is left over, and nothing is counted twice.',
      'Hence subproblems (1)–(3) repeat once per student across the class. That repetition is the pattern — the design will be one block written once, served 40 times.',
    ],
    answer:
      'Four subproblems — read one student’s five marks, total them, keep a running best, compare and update — with (1)–(3) repeating once per student.',
  },
  {
    kind: 'para',
    text: 'The four subproblems, taken in order, assemble into a **skeleton** — the bare outline of the steps, with the details still to come. This is the first glimpse of algorithm design, the fourth approach, arriving exactly on schedule. The skeleton below is deliberately loose: it names the subproblems and their order, and borrows no conventions. Seat 1.5 owns the expression layer and will re-write this walk in full form. What matters here is that the order exists, that every line names its subproblem, and that the repetition lives inside a single for-line rather than in 40 copies of the same idea.',
  },
  {
    kind: 'algorithm',
    title: 'The topper skeleton — the four subproblems in order',
    note: 'A skeleton only — seat 1.5 owns the pseudocode conventions and will write this walk in full form.',
    lines: [
      { code: 'bestTotal = 0', note: 'subproblem 3 opens — the best-so-far box starts empty and travels from student to student' },
      { code: 'topper = none', note: 'the name that rides in the box with the best' },
      { code: 'for each student s among the 40', note: 'the seam — subproblems 1–3 repeat inside this line, once per student' },
      { code: '    read the five marks of s', note: 'subproblem 1' },
      { code: '    total = sum of the five marks', note: 'subproblem 2' },
      { code: '    if total > bestTotal then', note: 'subproblem 4 — compare' },
      { code: '        bestTotal = total', note: 'subproblem 4 — update' },
      { code: '        topper = s', note: 'the name changes when the best does' },
      { code: 'return topper', note: 'the answer comes out — the ordered steps exist' },
    ],
  },
  {
    kind: 'para',
    text: 'What did decomposition buy? Three things, and they compound. First, solvability: each subproblem is trivial enough to solve without further splitting. Reading five marks is one action. Totalling them is a five-add sum. The comparison is one decision. Second, checkability: subproblem 2 can be audited on its own. Does $88 + 92 + 79 + 95 + 84$ really make $438$? A wrong total is caught where it is made, not after it has poisoned the topper. Third, leverage: the repeating block is now a named object. Everything the chapter knows about repeating blocks can be aimed at it.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Decomposition is where correctness arguments attach',
    text: 'Seat 1.2’s loop-invariant discipline will live on the repeated block of this very decomposition. An **invariant** is a statement that stays true every time the loop takes a turn. Here it reads: at the start of each pass, the running best is the largest total among the students already read. Initialization, maintenance, termination — the three-step proof — will ride the repetition that the decomposition exposed. The invariant cannot even be stated until the repeating block exists.',
  },

  { kind: 'heading', text: 'Abstraction in action: the roster that became (name, total)' },

  {
    kind: 'para',
    text: 'Abstraction, the third approach, strips detail to keep only what matters — and the arbiter of “matters” is the question. The topper question reads each student’s total. It never reads a subject name, never a roll number, never a seat. So the abstraction is chosen: keep, for every student, the (name, total) pair, and throw the rest away. The operation sounds destructive, and it is — deliberately, and with the destruction named. The raw roster is not deleted. What abstraction deletes is the design’s obligation to carry detail the question never reads. The leaner the view, the less the steps must touch. And what the steps never touch, they never get wrong.',
  },
  {
    kind: 'para',
    text: 'The engine holds the worked roster — three rows of the class, small enough to total by hand. Meera with marks 88, 92, 79, 95 and 84. Arjun with 91, 85, 88, 79 and 90. Sara with 84, 88, 92, 86 and 89. The full class of 40 is the problem’s size. This roster is the instance the page can carry. The table below is the raw material — exactly what a mark sheet looks like before any thinking has been done to it. Names, five subject columns, and everything else implied.',
  },
  {
    kind: 'table',
    caption: 'The worked roster before abstraction — three students, five marks each, exactly as the engine holds the instance.',
    head: ['student', 'subject 1', 'subject 2', 'subject 3', 'subject 4', 'subject 5'],
    rows: [
      ['Meera', '88', '92', '79', '95', '84'],
      ['Arjun', '91', '85', '88', '79', '90'],
      ['Sara', '84', '88', '92', '86', '89'],
    ],
  },
  {
    kind: 'para',
    text: 'Notice what the table’s shape already suggests. Each row is one student’s five marks. And the topper question — once made precise — is a question about rows. Not about the table as a whole, and not about columns. Any design that scrambles the rows, sorting the whole table by a single subject say, breaks the grouping before the totals can exist. The structure the story arrived with is the first abstraction, made for free by whoever kept the mark sheet. Computational thinking begins by asking whether that free view is the right one for the question.',
  },
  {
    kind: 'para',
    text: 'Now collapse it. Five subject columns per row become one number per row — the total of the five marks. The roster becomes a list of (name, total) pairs: Meera 438, Arjun 433, Sara 439. The topper question, asked over this list, is now a running-best hunt over three values. And the answer is Sara at 439 out of 500 — the five-subject ceiling, each subject marked out of 100. The full roster has not been destroyed — the class can still be asked other questions. Abstraction is a view chosen for a question, not a demolition of the data.',
  },
  {
    kind: 'figure',
    caption:
      'The roster abstraction as a funnel. Each student’s row — a name plus five subject marks — collapses to a single (name, total) pair: Meera 438, Arjun 433, Sara 439, with Sara the topper at 439 out of 500. Subject names, roll numbers and seating are thrown away.',
    svg: alg13AbstractionFunnelSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 2. The roster abstracts to (name, total) pairs',
    steps: [
      'Take the roster exactly as the engine holds it: Meera [88, 92, 79, 95, 84], Arjun [91, 85, 88, 79, 90] and Sara [84, 88, 92, 86, 89].',
      'So, ask what the topper question reads — each name and the total of its five marks. Resolve to keep exactly that pair per student, nothing more.',
      'Now, total each row. Meera $88 + 92 + 79 + 95 + 84 = 438$. Arjun $91 + 85 + 88 + 79 + 90 = 433$. Sara $84 + 88 + 92 + 86 + 89 = 439$.',
      'Check the totals against the ceiling: each row is out of 500. The three totals — 438, 433, 439 — span just six marks, with a single mark separating the top two.',
      'Hence the abstraction is the pair list — (Meera, 438), (Arjun, 433), (Sara, 439) — and the topper over it is Sara at 439 out of 500.',
    ],
    answer: 'The roster abstracts to three (name, total) pairs; Sara tops at 439/500.',
  },
  {
    kind: 'para',
    text: 'Read the funnel right to left once, as an audit. The pairs (Meera, 438), (Arjun, 433) and (Sara, 439) must each be reconstructible from the raw table. And they are: the totals are the row sums of the pinned marks. The view is a derived, checkable object. This checkability separates abstraction from distortion. Every abstraction worth keeping can be recomputed from what it threw away. If you cannot rebuild the view from the source, you never had a view. You had a hunch.',
  },
  {
    kind: 'para',
    text: 'Two honesty notes ride the totals. First, the margin. Sara tops at 439 and Meera follows at 438 — a single mark decides the topper. So the abstraction must keep enough precision to separate 438 from 439. Round both totals to the nearest ten and both read 440. Then the topper question over the rounded view has no answer. An abstraction that keeps too little is as broken as one that keeps too much. Second, the provenance. The totals were computed from the raw marks, not stored. Abstraction chose which arithmetic to perform; it did not perform it.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Abstraction is question-relative — the classic trap',
    text: 'Ask “who topped the class?” and the (name, total) view is exactly right. Ask “who scored highest in the third subject?” and the same view is useless. The third column was thrown away. The question must go back to the raw roster for a different view — (name, third mark). A view is never “the abstraction” of a data set. It is an abstraction for a question. Change the question and the view is invalid — and the exam boards test exactly this turn.',
  },
  {
    kind: 'para',
    text: 'The same roster, then, wears several abstractions, and the choice among them is the modelling decision seat 1.4 will own in full. For the topper: (name, total). For a report card: (name, five marks). For a seating plan: (name, seat). None is more truthful than another. Each is more or less useful for a question. The craft is to pick the least view that still answers. “Keep only what matters” is a demand for parsimony with a purpose, not a licence to forget. And the moment the question changes, the discard list must be rewritten.',
  },
  {
    kind: 'para',
    text: 'With the decomposition in hand and the abstraction chosen, look back at the decomposition’s band. Subproblems (1)–(3) repeat once per student. And the abstracted data — a name and a total per student — is exactly what the repeated block reads. The stage is set for pattern recognition to do its outward-facing work: naming which of the chapter’s shapes the topper hunt wears. That census is the next section’s whole business, and the bridge seat 1.4 crosses daily.',
  },
]

// ---------------------------------------------------------------------------
// seat 13 part part-alg13-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* SVG builder — seat 1.3 · DLD slate palette only · computed strings  */
/* ------------------------------------------------------------------ */

export function alg13PatternGallerySvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const panels = [20, 265, 510]
  const titles = [
    'HALVING PATTERN',
    'RUNNING-BEST PATTERN',
    'SORTED-RUN PATTERN',
  ]
  const readings = [23, 71, 45, 9, 88, 56, 34]
  const cells = [28, 33, 47, 91, 55, 12]

  let s =
    `<svg viewBox="0 0 760 300" role="img" aria-label="A gallery of the chapter’s three patterns: halving rows of 16, 8, 4, 2 and 1 squares; a running best over seven bars closing at 88; and a next key of 55 sliding into a sorted run." font-family="${font}">`
  for (let i = 0; i < 3; i++) {
    const x = panels[i]
    s += `<rect x="${x}" y="20" width="225" height="252" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
    const tw = titles[i].length * 8.8 + 16
    s += `<rect x="${x + 112.5 - tw / 2}" y="28" width="${tw}" height="24" rx="12" fill="#1e293b"/>`
    s += `<text x="${x + 112.5}" y="44" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">${titles[i]}</text>`
  }
  const counts = [16, 8, 4, 2, 1]
  counts.forEach((n, r) => {
    const y = 58 + r * 28
    const w = n * 11 + (n - 1) * 2
    for (let k = 0; k < n; k++) {
      s += `<rect x="${132.5 - w / 2 + k * 13}" y="${y}" width="11" height="11" fill="#2563eb"/>`
    }
  })
  s += `<text x="132.5" y="204" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">16 → 8 → 4 → 2 → 1</text>`
  s += `<text x="132.5" y="226" text-anchor="middle" font-size="12" fill="#64748b">at most 5 looks on 16 titles</text>`
  s += `<text x="132.5" y="248" text-anchor="middle" font-size="12" fill="#64748b">1.1 · the shelf hunt</text>`
  const bestVal = Math.max(...readings)
  const bestIdx = readings.indexOf(bestVal)
  const bestTop = 214 - Math.round(bestVal * 1.05)
  s += `<line x1="273" y1="${bestTop}" x2="482" y2="${bestTop}" stroke="#059669" stroke-width="1.4" stroke-dasharray="6 4"/>`
  readings.forEach((v, i) => {
    const h = Math.round(v * 1.05)
    const x = 290.5 + i * 26
    s +=
      i === bestIdx
        ? `<rect x="${x}" y="${214 - h}" width="18" height="${h}" fill="#059669"/>`
        : `<rect x="${x}" y="${214 - h}" width="18" height="${h}" fill="none" stroke="#334155" stroke-width="1.4"/>`
    s += `<text x="${x + 9}" y="230" text-anchor="middle" font-size="12" ${i === bestIdx ? 'font-weight="700" fill="#059669"' : 'fill="#64748b"'}>${v}</text>`
  })
  s += `<text x="377.5" y="252" text-anchor="middle" font-size="12" fill="#64748b">keep the largest seen so far</text>`
  cells.forEach((v, i) => {
    const x = 522.5 + i * 34
    s +=
      i < 4
        ? `<rect x="${x}" y="164" width="30" height="30" fill="none" stroke="#1e293b" stroke-width="1.6"/>`
        : `<rect x="${x}" y="164" width="30" height="30" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>`
    s += `<text x="${x + 15}" y="184" text-anchor="middle" font-size="12.5" fill="#1e293b">${v}</text>`
  })
  const kl = 'the next key · 55'
  const kw = kl.length * 6.6 + 18
  s += `<rect x="${656.5 - kw / 2}" y="100" width="${kw}" height="22" rx="11" fill="#d97706"/>`
  s += `<text x="656.5" y="115" text-anchor="middle" font-size="12" fill="#ffffff">${kl}</text>`
  s += `<line x1="656.5" y1="122" x2="656.5" y2="147" stroke="#1e293b" stroke-width="1.5"/>`
  s += `<polygon points="652.5,145 660.5,145 656.5,153" fill="#1e293b"/>`
  s += `<text x="588.5" y="212" text-anchor="middle" font-size="12" fill="#2563eb">the sorted run</text>`
  s += `<text x="690.5" y="212" text-anchor="middle" font-size="12" fill="#64748b">not yet placed</text>`
  s += `<text x="622.5" y="238" text-anchor="middle" font-size="12" fill="#64748b">each new key slides into the run</text>`
  s += `<text x="622.5" y="260" text-anchor="middle" font-size="12" fill="#64748b">1.2 · 12 comparisons, 10 shifts</text>`
  s += '</svg>'
  return s
}

/* ------------------------------------------------------------------ */
/* Last third — the pattern census, the close, quiz and exercises      */
/* ------------------------------------------------------------------ */

export const blocks13c: Block[] = [
  { kind: 'heading', text: 'Pattern recognition: the chapter’s three shapes' },

  {
    kind: 'para',
    text: 'Pattern recognition, the second approach, spots similarities in two directions — and both are now loaded. Inward: the topper decomposition repeats subproblems (1)–(3) once per student, so the design is one block written once and served 40 times. Outward: a shape met in a solved problem can be worn by a fresh story, and the recognition is reuse. The chapter has already paid for three shapes — walked them, traced them, counted their steps. This section names them as a census. The table states them in words. And the gallery inside the exercises below draws all three silhouettes.',
  },
  {
    kind: 'para',
    text: 'The census, then. The chapter’s three recurring shapes are the **halving pattern**, the **running-best pattern** and the **insert-into-sorted-run pattern**. Each has a silhouette to see at a glance, a place where this book first walked it, and a rule about what one pass keeps. The recognising question — which shape does this story wear? — is the whole of seat 1.4’s modelling craft. And this table is the bridge between the two seats.',
  },
  {
    kind: 'table',
    caption: 'The pattern census — the chapter’s three recurring shapes.',
    head: ['shape', 'silhouette', 'where the chapter met it', 'what one pass keeps'],
    rows: [
      ['the halving pattern', '16 → 8 → 4 → 2 → 1', '1.1 — the shelf hunt on 16 sorted titles, at most 5 looks', 'one middle cut per look'],
      ['the running-best pattern', 'one crown rides the whole pass', 'the topper hunt; 1.5’s trace walks the same shape to best = 88 at position 5', 'the largest value seen so far'],
      ['the insert-into-sorted-run pattern', 'each new key slides into the run', '1.2 — the sort walk: 12 comparisons, 10 shifts', 'a sorted run beside the current key'],
    ],
  },
  {
    kind: 'para',
    text: 'The halving pattern is seat 1.1’s shelf hunt. The shelf of 16 sorted titles is cut in half at every look — 16 to 8 to 4 to 2 to 1 — so the hunt needs at most 5 looks. The 8-title shelf needs at most 4. The shape’s price is its assumption. Halving is only legal because the shelf is sorted, so each cut can discard a whole half on the strength of a single comparison. Chapter 3 will grow this shape into binary search and the divide-and-conquer family. The recognition lesson here is that the shape is invisible until the sortedness is seen. A story that hides its order cannot wear this pattern honestly.',
  },
  {
    kind: 'para',
    text: 'The running-best pattern is the topper hunt’s shape — the same shape seat 1.5’s trace table will walk over its seven readings, closing at best = 88 at position 5. One pass. One carried variable. Every value meets the best exactly once. The best only grows. The shape assumes nothing about order — that is both its virtue and its price. Where halving discards half the field per look, the running-best discards nothing. All 40 totals must meet the best, because no structure says any of them can be skipped. So the census carries a cost preview that chapter 2 will make exact: shapes are chosen partly because of what they must touch.',
  },
  {
    kind: 'para',
    text: 'The insert-into-sorted-run pattern is seat 1.2’s sort walk. The array [47, 33, 91, 28, 55, 12] was sorted key by key. Each new key slid into the sorted run beside it. The walk closed at 12 comparisons and 10 shifts with the array [12, 28, 33, 47, 55, 91]. The shape’s heartbeat is the growing run — sorted work that earlier passes already paid for. Chapter 4’s sorting census will price the whole family. The recognition here: a story that arrives as “grow an ordered thing one item at a time” wears this shape. The run is the structure to keep your eye on. A roster being built in rank order, a hand of cards being sorted as it is dealt — the clothes change, the run does not.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Recognition is reuse — and reuse is the chapter’s economy',
    text: 'The halving shape, solved once on the shelf, is picked up again by every divide-and-conquer design of chapter 3. The running-best shape, solved once on the topper, is picked up by every maximum, minimum and extreme-value question the syllabi ask. The sorted-run shape, walked once in seat 1.2, is picked up by chapter 4’s sorting census. Chapter 2 will attach the prices. The prices are why the census is worth memorising rather than merely reading.',
  },
  {
    kind: 'para',
    text: 'Misreading a shape is a real failure mode, and it is examinable. Wear halving on unsorted data and the discarded half may hold the answer — the cut is illegal. Wear the running-best where halving was legal, and the design still answers, but it touches everything. Correct, and needlessly blind to structure. Wear the sorted-run shape on a question that never asked for order, and the design pays for an order nobody reads. So the census is read with a question in front of it. What does this story assume? What does each shape demand? Recognition without the assumption check is pattern-guessing.',
  },

  { kind: 'heading', text: 'Seeing problems the machine’s way' },

  {
    kind: 'para',
    text: 'The movement is now complete. The story arrived as a sentence. Decomposition broke it into four subproblems along the student seam. Pattern recognition read the repetition — subproblems (1)–(3), once per student — and named the running-best shape. Abstraction collapsed the roster to (name, total) pairs. Algorithm design ordered the block into a skeleton. Four approaches, one thread, one answer: Sara, 439 out of 500. That is computational thinking — not a bundle of vocabulary, but a repeatable act of seeing that turns a social sentence into a machine’s plan.',
  },
  {
    kind: 'para',
    text: 'The chapter now hands the discipline on. Seat 1.4 applies it to stories in earnest — films with start and end hours, exam clashes between subjects, a courier’s grid of stops. The modelling decisions there are exactly this seat’s abstractions grown to size: choosing the object, keeping the least view, naming what is thrown away. Seat 1.5 writes the results down in the three expressions — pseudocode, flowcharts, trace tables. And the topper skeleton of this lesson becomes the trace table’s walking example.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Seat 1.4 modelling picks up the pattern census: recognising which shape a story wears is the modelling decision itself.',
      'Seat 1.5 expression picks up the skeleton: the ordered steps of this lesson become pseudocode, a flowchart and a trace table.',
      'Chapter 2 analysis picks up the prices: what each shape must touch becomes the step counts of asymptotics — the counted cost of an algorithm.',
      'Chapter 3 divide-and-conquer picks up the halving preview: binary search is the shelf hunt grown formal.',
      'Chapter 4 sorting picks up the sorted-run walk: the insertion walk of seat 1.2 is its warm-up.',
    ],
  },
  {
    kind: 'para',
    text: 'The exam lens, last. GATE and UGC NET ask the four-approach census as classification questions. Cambridge 9618 and IB DP CS ask candidates to perform the approaches on a scenario — decompose a described system, name the pattern in a repeated process, choose an abstraction for a stated query. The topper roster of this lesson is exam-style in exactly that sense. A small scenario. A decomposition to name. An abstraction to justify. A pattern to recognise. Answer with the census wording, and answer the question that was asked. The question, not the data, decides the abstraction.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'How the marks land',
    text: 'The four-approach definition is worth a direct mark: decomposition — break the problem into smaller subproblems; pattern recognition — spot similarities among subproblems and with solved problems; abstraction — strip detail to keep only what matters; algorithm design — the ordered steps. Scenario marks follow. Given a described repetition, name the pattern. Given a table and a query, choose the abstraction and name what is discarded. Given a lump, propose the decomposition. The topper thread of this lesson answers each shape of question in miniature.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Which of the four approaches of computational thinking is the destination of the other three?',
        options: [
          'Decomposition',
          'Pattern recognition',
          'Abstraction',
          'Modelling',
          'Algorithm design',
        ],
        answer: 4,
        explain:
          'Algorithm design is the destination. The ordered steps are what the other three prepare. Decomposition supplies subproblems small enough to step through. Pattern recognition supplies shapes already solved. Abstraction supplies exactly the data the steps read. Seat 1.5 then expresses those steps. Decomposition is the opening move, not the destination — it breaks the problem apart but orders nothing. Pattern recognition feeds the design reusable shapes, but a shape is not a step sequence. Abstraction trims the data — preparation, not procedure. Modelling is not one of the four approaches at all. It is seat 1.4’s craft of applying this census to stories.',
      },
      {
        q: 'Which statement is the correct definition of decomposition in the four-approach census?',
        options: [
          'Strip detail from the problem so that only what matters remains.',
          'Break the problem into smaller subproblems.',
          'Spot similarities among the subproblems and with problems already solved.',
          'Write the ordered steps that solve the problem.',
          'Prove that the steps halt with the correct output for every instance.',
        ],
        answer: 1,
        explain:
          'Decomposition is the breaking of a problem into smaller subproblems. The topper story splits along the student seam into read one student’s five marks, total them, keep a running best, and compare and update. Option A is abstraction — stripping detail is the third approach, operating on the data rather than the problem’s structure. Option C is pattern recognition, the second approach. Option D is algorithm design, the fourth approach and the destination — it consumes decompositions rather than producing them. Option E is not one of the four approaches at all. It is the correctness demand of seat 1.2 — a proof discipline that audits whatever the four approaches produce.',
      },
      {
        q: 'In the decomposition of “name the class topper among 40 students, each scored in 5 subjects”, which subproblems repeat once per student?',
        options: [
          'Only the comparison — reading and totalling happen once for the whole class',
          'All four subproblems run exactly once, over the whole roster at a time',
          'Reading one student’s five marks, totalling them, and keeping the running best — the repetition is the pattern',
          'None — each subproblem is solved exactly once',
          'Only the totalling, once per subject',
        ],
        answer: 2,
        explain:
          'The pinned decomposition marks subproblems (1)–(3) — read one student’s five marks, total them, keep a running best — as the block that repeats once per student. And that repetition is the pattern: one block, written once, serving 40 students in turn. Option A inverts the census — the reading and totalling are precisely the repeated work. Option B describes a batch design over the whole roster, a decomposition the story did not choose. Option D denies the repetition, and with it the very thing pattern recognition reads. Option E misreads the seam. The totalling runs per student over five marks, not once per subject. A per-subject split would answer who topped each subject.',
      },
      {
        q: 'The worked roster is Meera [88, 92, 79, 95, 84], Arjun [91, 85, 88, 79, 90] and Sara [84, 88, 92, 86, 89]. For the question “name the class topper”, which list is the right abstraction?',
        options: [
          'The 15 subject marks, flattened into one sorted list',
          'Roll numbers paired with seating positions',
          'Each student’s five subject marks, relabelled with subject names',
          '(name, total) pairs — Meera 438, Arjun 433, Sara 439',
          'The class average over all 200 marks',
        ],
        answer: 3,
        explain:
          'The topper question reads each name and the total of its five marks. So the right view is the pair list — Meera 438, Arjun 433, Sara 439 — with Sara on top at 439 out of 500. Option A destroys the grouping: a flat sorted list of 15 marks cannot name anyone. The largest single mark (95, Meera’s) does not make Meera the topper. Option B keeps exactly the discarded detail — roll numbers and seating are thrown away because the question never reads them. Option C keeps everything and abstracts nothing — the raw roster with new labels. Option D answers a different question. An average over the 200 marks of the full class is a class-level statistic, and it names nobody.',
      },
      {
        q: 'A fresh story arrives: pick the largest single reading from a log of seven sensor values. Which of the chapter’s three shapes does the story wear?',
        options: [
          'The halving pattern — cut the log in half at every look',
          'The running-best pattern — the same shape as the topper hunt',
          'The insert-into-sorted-run pattern — the same shape as the sort walk',
          'None of the three — a genuinely new shape is required',
          'All three at once — every problem wears every pattern',
        ],
        answer: 1,
        explain:
          'One pass that keeps the largest value seen so far is the running-best pattern — the topper hunt’s shape. It is the same shape seat 1.5’s trace table walks over its seven readings, closing at best = 88 at position 5. Option A is the misread the census warns about. Halving is legal only on ordered structure — seat 1.1’s shelf was sorted — and a raw log offers no half to discard. Option C over-engineers. Sorting the log first would find the largest, but it pays for a full order the question never reads. The sorted-run shape belongs to sorting stories like seat 1.2’s walk. Option D underrates the census: the three shapes cover this story exactly as worn. Option E is careless — a story wears one shape at a time, and recognition is choosing it.',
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
            q: 'State the four-approach census in order, and give the topper story’s move at each stage in one line.',
            solution: [
              'Take the census in its syllabus order: decomposition, pattern recognition, abstraction, algorithm design.',
              'So, decomposition: the topper story splits along the student seam into four subproblems — read one student’s five marks, total them, keep a running best, compare and update.',
              'Now, pattern recognition: subproblems (1)–(3) are seen to repeat once per student. The repetition is named as the running-best shape.',
              'Check abstraction: the roster collapses to (name, total) pairs. Subject names, roll numbers and seating are thrown away.',
              'Hence algorithm design: the ordered skeleton — for each student, read, total, compare, update — closes the movement as the destination of the other three.',
            ],
            answer:
              'Decomposition → pattern recognition → abstraction → algorithm design, with the topper thread supplying each stage’s move.',
          },
          {
            q: 'Name the shape each of these stories wears, with one line of justification: (a) hunting one call number on a shelf of 16 sorted titles; (b) naming the class topper among 40 students from their totals; (c) walking the array [47, 33, 91, 28, 55, 12] into sorted order key by key.',
            solution: [
              'Take the three stories one at a time, asking each the census question: what does the story assume, and what does one pass keep?',
              'So, story (a): the shelf is sorted, and the hunt cuts the field at every look — 16 → 8 → 4 → 2 → 1, at most 5 looks. That is the halving pattern.',
              'Now, story (b): the topper is the largest total, kept across one pass in which every student’s total meets the running best exactly once. That is the running-best pattern.',
              'Check story (c): each new key slides into the sorted run beside it — after the key 28, the run is [28, 33, 47, 91] with [55, 12] still waiting. That is the insert-into-sorted-run pattern.',
              'Hence the census reading: the gallery’s three silhouettes are the chapter’s three shapes, and each story wore exactly one.',
            ],
            answer:
              '(a) the halving pattern; (b) the running-best pattern; (c) the insert-into-sorted-run pattern.',
            figures: [
              {
                caption:
                  'The three-pattern gallery: halving rows of 16, 8, 4, 2, 1; a running best crowned at 88 over seven readings; a next key of 55 sliding into a sorted run.',
                svg: alg13PatternGallerySvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The worked roster is Meera [88, 92, 79, 95, 84], Arjun [91, 85, 88, 79, 90] and Sara [84, 88, 92, 86, 89]. Choose the abstraction for each question and say what it throws away: (i) name the class topper; (ii) name the student who scored highest in the third subject.',
            solution: [
              'Take the roster raw, and let each question pick its own view — abstraction is question-relative.',
              'So, for (i) the topper question reads totals: keep (name, total) — Meera 438, Arjun 433, Sara 439 — and throw away the five subject columns, the subject names, the roll numbers and the seating.',
              'Now, for (ii) the (name, total) view is useless — the third column is gone; re-abstract to (name, third mark): Meera 79, Arjun 88, Sara 92.',
              'Check both answers against the raw roster. The totals are the row sums. The third marks are the third column. Sara leads both views — at 439 out of 500, and at 92.',
              'Hence the lesson: what one question throws away is another question’s kept core. The view is chosen, never inherited.',
            ],
            answer:
              '(i) (name, total) with totals 438, 433, 439 — topper Sara at 439/500; (ii) (name, third mark) with marks 79, 88, 92 — leader Sara at 92.',
          },
          {
            q: 'A classmate says the topper hunt among 40 students is “just the halving hunt wearing 40 steps”. Correct the claim by naming each hunt’s shape and what each shape assumes.',
            solution: [
              'Take the two shapes side by side from the census: halving and running-best.',
              'So, the halving hunt of seat 1.1 needs a sorted field — the shelf of 16 sorted titles — and each look discards a whole half: 16 → 8 → 4 → 2 → 1, at most 5 looks.',
              'Now, the topper hunt has no sorted order to exploit: the totals arrive in roster order, so no comparison can discard half the class at once.',
              'Check the decomposition: subproblems (1)–(3) repeat once per student — the pass lets every one of the 40 totals meet the running best exactly once.',
              'Hence the claim fails in both halves. The topper hunt wears the running-best pattern, not halving. And it is a single full pass, not a halving chain, because its data carries no order.',
            ],
            answer:
              'The topper hunt wears the running-best pattern — one pass over 40 totals; halving is illegal without sorted structure.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Walk the running-best pattern over the abstracted roster in roster order — Meera 438, then Arjun 433, then Sara 439 — showing the running best after each student, and name the subproblem each step serves.',
            solution: [
              'Take the abstracted pairs in roster order, with the running best carried from student to student — subproblem 3.',
              'So, Meera first: read her row and total it — subproblems 1 and 2 — and her 438 sets the running best: best = Meera, 438.',
              'Now, Arjun: his total 433 is compared against 438 — subproblem 4 — and 433 is smaller, so no update: the best stays Meera, 438.',
              'Check Sara: her total 439 is compared against 438, and it is larger, so the update fires: best = Sara, 439.',
              'Hence the pass ends with Sara at 439 out of 500 — one crown, three meetings, the same shape seat 1.5’s trace table walks to close at best = 88 at position 5.',
            ],
            answer: 'The running best moves 438 → 438 → 439; the topper is Sara at 439/500.',
            figures: [
              {
                caption:
                  'The gallery’s middle silhouette is this walk’s shape: one pass, one carried best, every value met once.',
                svg: alg13PatternGallerySvg(),
              },
            ],
          },
          {
            q: 'A rival design for the topper question: sort all 40 students by total, then read the first name. Decompose that route, then argue which abstraction each route keeps and which view the question actually needs.',
            solution: [
              'Take the rival seriously — sorting does name the topper, so the argument must be about views, not about correctness.',
              'So, decompose the rival: (1) read and total each student’s five marks — the same subproblems 1 and 2 as before; (2) sort the 40 (name, total) pairs by total; (3) read the first name.',
              'Now, check what each route keeps. The rival keeps an ordered list of all 40 pairs. The running-best route keeps one pair — the current best — and lets each fresh total meet it.',
              'Check the question’s needs: it reads exactly one name, so the ordered list carries 39 positions the question never opens.',
              'Hence the running-best abstraction is the leaner keep for this question. The sort pays for a full order of which only the first element is read — a price chapter 4’s census will make exact.',
            ],
            answer:
              'The rival keeps a sorted list of 40 pairs; the question reads one name — the running best is the least view that answers.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 14 part part-alg14-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* SVG builder — seat 1.4 · DLD slate palette only · computed strings  */
/* ------------------------------------------------------------------ */

export function alg14ObjectsShelfSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const panels = [
    { x: 20, y: 56, title: 'PERMUTATION', trigger: 'arrangement · tour · ordering' },
    { x: 262, y: 56, title: 'SUBSET', trigger: 'cluster · committee · selection' },
    { x: 504, y: 56, title: 'TREE', trigger: 'hierarchy · taxonomy · dominance' },
    { x: 746, y: 56, title: 'GRAPH', trigger: 'network · web · relationship' },
    { x: 20, y: 252, title: 'POINTS', trigger: 'site · position · location' },
    { x: 262, y: 252, title: 'POLYGON', trigger: 'region · shape · boundary' },
    { x: 504, y: 252, title: 'STRING', trigger: 'text · characters · pattern' },
    { x: 746, y: 252, title: 'SET', trigger: 'members · unordered · distinct' },
  ]

  let s =
    `<svg viewBox="0 0 984 472" role="img" aria-label="The modeller’s shelf: eight labelled silhouettes. A permutation is two rows of ordered squares reading 1, 4, 3, 2 and 4, 3, 2, 1 — the same four integers in two different orders; a subset selects chips 1, 3 and 4 of four candidates; a tree descends from one root; a graph joins four vertices pairwise; points scatter; a polygon bounds a region; a string sequences the characters f, i, l, m; and a set holds the unordered members 3, 1 and 2." font-family="${font}">`
  s += `<rect x="20" y="14" width="944" height="30" rx="8" fill="#1e293b"/>`
  s += `<text x="492" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">THE MODELLER’S SHELF — EIGHT COMBINATORIAL OBJECTS</text>`
  for (const p of panels) {
    const cx = p.x + 109
    s += `<rect x="${p.x}" y="${p.y}" width="218" height="180" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
    const tw = p.title.length * 9.2 + 18
    s += `<rect x="${cx - tw / 2}" y="${p.y + 8}" width="${tw}" height="22" rx="11" fill="#1e293b"/>`
    s += `<text x="${cx}" y="${p.y + 23.5}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">${p.title}</text>`
    s += `<text x="${cx}" y="${p.y + 166}" text-anchor="middle" font-size="12" fill="#64748b">${p.trigger}</text>`
  }
  const permRows = [
    { y: 96, cells: ['1', '4', '3', '2'] },
    { y: 148, cells: ['4', '3', '2', '1'] },
  ]
  for (const row of permRows) {
    for (let i = 0; i < 4; i++) {
      const x = 76 + i * 28
      s += `<rect x="${x}" y="${row.y}" width="22" height="22" rx="3" fill="#2563eb"/>`
      s += `<text x="${x + 11}" y="${row.y + 16}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">${row.cells[i]}</text>`
    }
  }
  s += `<text x="129" y="140" text-anchor="middle" font-size="12" fill="#334155">same integers — different order</text>`
  const chipVals = ['1', '2', '3', '4']
  s += `<text x="371" y="102" text-anchor="middle" font-size="12" fill="#64748b">four candidates</text>`
  for (let i = 0; i < 4; i++) {
    const x = 318 + i * 28
    const on = i !== 1
    s += on
      ? `<rect x="${x}" y="112" width="22" height="22" rx="3" fill="#059669"/>`
      : `<rect x="${x}" y="112" width="22" height="22" rx="3" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>`
    s += `<text x="${x + 11}" y="128" text-anchor="middle" font-size="12.5" font-weight="700" fill="${on ? '#ffffff' : '#1e293b'}">${chipVals[i]}</text>`
  }
  s += `<text x="371" y="166" text-anchor="middle" font-size="12" fill="#334155">the selection {1, 3, 4}</text>`
  const treeLines = [
    [613, 100, 571, 144],
    [613, 100, 655, 144],
    [571, 144, 549, 188],
    [571, 144, 591, 188],
    [655, 144, 637, 188],
    [655, 144, 679, 188],
  ]
  for (const l of treeLines) {
    s += `<line x1="${l[0]}" y1="${l[1]}" x2="${l[2]}" y2="${l[3]}" stroke="#7c3aed" stroke-width="1.5"/>`
  }
  s += `<circle cx="613" cy="100" r="9" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.4"/>`
  const treeNodes = [
    [571, 144, 8],
    [655, 144, 8],
    [549, 188, 7],
    [591, 188, 7],
    [637, 188, 7],
    [679, 188, 7],
  ]
  for (const c of treeNodes) {
    s += `<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.4"/>`
  }
  const graphEdges = [
    [792, 108, 918, 108],
    [792, 108, 818, 186],
    [918, 108, 894, 186],
    [818, 186, 894, 186],
    [792, 108, 894, 186],
  ]
  for (const l of graphEdges) {
    s += `<line x1="${l[0]}" y1="${l[1]}" x2="${l[2]}" y2="${l[3]}" stroke="#334155" stroke-width="1.5"/>`
  }
  const graphNodes = [
    [792, 108],
    [918, 108],
    [818, 186],
    [894, 186],
  ]
  for (const c of graphNodes) {
    s += `<circle cx="${c[0]}" cy="${c[1]}" r="8" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.4"/>`
  }
  const pointCloud = [
    [80, 306],
    [142, 296],
    [112, 338],
    [172, 326],
    [90, 370],
    [152, 382],
    [178, 364],
  ]
  for (const c of pointCloud) {
    s += `<circle cx="${c[0]}" cy="${c[1]}" r="4" fill="#2563eb"/>`
  }
  s += `<path d="M 371 298 L 416 331 L 399 385 L 343 385 L 326 331 Z" fill="none" stroke="#059669" stroke-width="1.8" stroke-linejoin="round"/>`
  const polyDots = [
    [371, 298],
    [416, 331],
    [399, 385],
    [343, 385],
    [326, 331],
  ]
  for (const c of polyDots) {
    s += `<circle cx="${c[0]}" cy="${c[1]}" r="3.5" fill="#059669"/>`
  }
  const chars = ['f', 'i', 'l', 'm']
  for (let i = 0; i < 4; i++) {
    const x = 553 + i * 32
    s += `<rect x="${x}" y="316" width="24" height="24" rx="3" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>`
    s += `<text x="${x + 12}" y="333" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">${chars[i]}</text>`
  }
  s += `<text x="613" y="368" text-anchor="middle" font-size="12" fill="#334155">a sequence of characters</text>`
  s += `<rect x="783" y="300" width="144" height="90" rx="20" fill="none" stroke="#334155" stroke-width="1.6"/>`
  s += `<text x="820" y="342" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">3</text>`
  s += `<text x="890" y="334" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">1</text>`
  s += `<text x="852" y="378" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">2</text>`
  s += `<rect x="20" y="238" width="944" height="6" rx="3" fill="#334155"/>`
  s += `<rect x="20" y="438" width="944" height="6" rx="3" fill="#334155"/>`
  s += `<text x="492" y="462" text-anchor="middle" font-size="12.5" fill="#64748b">choosing the object is the modelling decision — each panel’s footnote words are the story signals</text>`
  s += '</svg>'
  return s
}

/* ------------------------------------------------------------------ */
/* First third — the modelling discipline and the objects census       */
/* ------------------------------------------------------------------ */

export const blocks14a: Block[] = [
  { kind: 'heading', text: 'The algorithm is the easy part' },

  {
    kind: 'para',
    text: 'Picture a Saturday morning at home. You want pancakes. The recipe book does not file your wish under “Saturday”. It files it under pancakes — because that is what the wish really is. This chapter has been assembling its tools in public view. Seat 1.1 defined the algorithm — a well-defined computational procedure that takes input and produces output — and priced two shelf hunts against each other. Seat 1.2 disciplined the designer: loop invariants, induction, contradiction, and the small counterexample that humbles a plausible rule. Seat 1.3 made stories computable with the four approaches of computational thinking — decompose, recognise patterns, abstract, design the steps. Every one of those lessons leaned on the same quiet assumption. The problem had already been phrased in the machine’s terms. This seat owns the moment before that assumption. Before an algorithm can be designed, let alone proved correct, a story must be turned into a structure. And that turn is a craft with a name, a shelf and a method. Keep that little pancake scene in your pocket. This whole seat is about it.',
  },
  {
    kind: 'para',
    text: 'That name is **modelling** — saying your story in the words of problems that are already solved. Its classic statement belongs to Steven Skiena’s Algorithm Design Manual. Modelling, so stated, is the art of formulating an application in terms of precisely described, well-understood problems. The payoff can be total. A model built well enough can eliminate the need to design or even implement an algorithm, because relating your application to what has been done before is itself most of the solution. Why does the claim hold? Thousands of problems have already been formulated, analysed and solved by the community. The algorithms literature is a vast catalogue of answered questions. But the catalogue is not organised by costume. It is organised by structure — and your application arrives in costume.',
  },
  {
    kind: 'para',
    text: 'Real applications involve real-world objects. You might be routing traffic through a network, scheduling classrooms across a college week, or searching for patterns in a corporate database. Three honest jobs — and not one of them appears in any index. The algorithms themselves are written against rigorously defined abstract structures: **permutations** (orderings), **subsets** (selections), **graphs** (things joined by links), **sets** (plain memberships), and their kin. Skiena’s dry example is the **widget problem** — a made-up product nobody else sells. No catalogue carries a widget chapter, because nobody else’s widget farm ever phrased its optimisation the way yours did. To learn what is already known, you must first reformulate your widget question as a question about common structures. That reformulation is the modelling. This lesson is its drill.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Modelling — the definition',
    text: 'Modelling is the craft of formulating an application in terms of precisely described, well-understood problems — choosing the abstract structure whose known algorithms answer your story. In five-year-old words: it is matching your story to a problem that has already been solved, the way you match a puzzle piece to the shape printed on the box lid — right shape, right rules, done. The banked verdict from Skiena: modelling your application in terms of well-defined structures and algorithms is the most important single step towards a solution. The algorithm, very often, is the easy part. The model is the work.',
  },
  {
    kind: 'para',
    text: 'Seat 1.3 is the harness this seat wears. Pattern recognition, you will recall, looks in two directions. It looks inward at the repetition among your own subproblems. And it looks outward at problems already solved — which is modelling in miniature, because a shape met on a solved problem can be worn again only if someone sees that the fresh story wears it. Abstraction is the modelling move’s instrument: it strips a story down to the data the question actually reads. What seat 1.3 performed on one roster, this lesson performs on three whole stories — films, enrollments and a delivery round. Each will be carried from a planner’s sentence to a shelf structure, and the carrying is the visible, checkable work.',
  },
  {
    kind: 'para',
    text: 'The craft has small print too. Modelling reduces an application to one of a small number of existing problems, which is an inherently constraining act. The classic failure is not a wrong object. It is a premature claim that “our scheduling is special”. That print is read in full at this lesson’s close. The shelf comes first.',
  },

  { kind: 'heading', text: 'The modeller’s shelf: eight combinatorial objects' },

  {
    kind: 'para',
    text: 'Someone has very likely met your problem already. Odds are very good that someone has already stumbled upon your algorithmic problem — perhaps in a costume so different that neither of you noticed. The film festival below is a college projector on a hostel evening. The same object rules a broadcasting schedule, a printer’s job queue and a factory’s cutting plan. So the modeller keeps a shelf. How do you spot which object a story wears? You listen for its words. The shelf is the short list of standard structures about which the literature already knows the problems, the rules and the prices. Eight objects fill it. Each is a **combinatorial object** — one of a few standard shapes that any story can be pressed into. Each has a one-line essence. And each announces itself in stories by its own words — the **trigger words** a sentence uses when it is secretly wearing that object. Learn the objects with their triggers, and a problem statement begins to sound like a structure. Tour fires permutation. Committee fires subset. Clash fires graph. The examination boards drill exactly this detector — a described scenario, a named object, one mark. A mis-fire buries every later hour of design. The wrong object selects the wrong family of rules. And the wrong rules answer a question nobody asked.',
  },
  {
    kind: 'table',
    caption: 'The combinatorial-objects census — the modeller’s shelf.',
    head: ['object', 'what it is', 'story words that signal it'],
    rows: [
      ['permutation', 'an arrangement — an ordering of items', 'arrangement · tour · ordering · sequence'],
      ['subset', 'a selection — order does not matter', 'cluster · committee · group · selection'],
      ['tree', 'a hierarchy between items', 'hierarchy · dominance · ancestor · taxonomy'],
      ['graph', 'relations between arbitrary pairs of items', 'network · circuit · web · relationship'],
      ['points', 'positions in some geometric space', 'site · position · location · record'],
      ['polygon', 'a region bounded by straight sides', 'shape · region · configuration · boundary'],
      ['string', 'a sequence of characters', 'text · characters · pattern · label'],
      ['set', 'members — unordered, all distinct', 'members · distinct · unordered'],
    ],
  },
  {
    kind: 'para',
    text: 'Permutations and subsets sit at the shelf’s front, because they answer the two questions every selection story asks. A permutation is an arrangement — an ordering of items in which the order is the object. {1,4,3,2} and {4,3,2,1} are two distinct permutations of the same four integers. Swap any two positions, and you have written a new answer. A subset is a selection in which order does not matter. {1,3,4} and {4,3,1} are one and the same subset. But {1,3,4} and {2} are two different subsets of the same four integers. When the story wants an arrangement, a tour, an ordering or a sequence — the courier’s day, below — it wears a permutation. When it wants a cluster, a committee, a group or a selection — the film slate, below — it wears a subset.',
  },
  {
    kind: 'para',
    text: 'Graphs and trees model how things relate, and they are not interchangeable. A graph is a set of **vertices** — the things — together with a set of **edges**, each edge joining a pair of vertices. That is the structure of pairwise relations. A road network is the canonical picture: towns as vertices, roads as edges. The courier city of seat 1.2 wore exactly that shape. When a story speaks of a network, a circuit, a web or a relationship, the graph is the object. This lesson’s exam timetable is the canonical case, because a clash is precisely a pairwise fact: two subjects, one shared student, one edge. A **tree** is the graph’s disciplined cousin — connected, with no cycles, one root. It captures hierarchy: ancestors above descendants, a family tree, a file system. Dominance, taxonomy, ancestor and descendant are its words.',
  },
  {
    kind: 'para',
    text: 'The geometric pair and the textual pair close the shelf. **Points** fix positions in some geometric space — like dots on a map, each sitting in its own place. Every stop on the courier’s grid is a point: the depot T1 sits at (0,0) and the first bottom-row stop B1 at (4,3). Sites, positions, locations and records are its words. A **polygon** is a region bounded by straight sides — think of a cardboard fort’s flat wall. Shapes, regions, configurations and boundaries are its words. The census below will pin its smallest genuine case as the triangle. A **string** is a sequence of characters — letters lined up in a row, like beads on a thread. Every film title in the festival — Ashfall, Blue Umbrella, Crimson Tide — is a string. Text, characters, patterns and labels are its words. A set, last, is the members-only object — unordered, all distinct, no arrangement implied. The four subjects of the exam story form a set before any student forces a single edge between them.',
  },
  {
    kind: 'figure',
    caption:
      'The modeller’s shelf, drawn: eight labelled silhouettes. A permutation is its order — the two rows read {1,4,3,2} and {4,3,2,1}, the same four integers in two different arrangements. A subset selects — chips 1, 3 and 4 are in, and the order is immaterial. A tree descends from a single root. A graph joins four vertices pairwise. Points scatter. A polygon bounds a region. A string sequences its characters. A set holds its members, unordered. Each panel’s footnote words are the trigger words that announce the object in a story.',
    svg: alg14ObjectsShelfSvg(),
  },
  {
    kind: 'para',
    text: 'How does the shelf turn into a decision? You read it twice. Read the shelf once, left to right and top to bottom. Then read it again as a decision — because choosing the object is the modelling decision. Each object arrives with a family of known problems and known rules. So the choice decides three things at once: which rules you may lawfully use, which facts become visible, and how large the search itself must be. The same story often admits several objects. The craft is to ask which one the question actually reads. The courier’s day is a permutation of stops and, at the same time, a cloud of points with road distances. The festival is a set of **intervals** on a line — start-to-end stretches — and, if you insist on suffering, a sequence of titles. Skiena’s caution is the shelf’s small print: certain problems can be modelled in several different ways, some much better than others.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The shelf decides the price before the algorithm is chosen',
    text: 'In five-year-old words: picking the shelf box is picking the price. A subset of intervals on a line admits a one-sweep rule. A permutation of fifty stops prices the answer space beyond any machine. The modeller who names the object correctly has, in that single act, learned how hard the problem is — before a line of pseudocode exists. That is the sense of the banked verdict: modelling your application in terms of well-defined structures and algorithms is the most important single step towards a solution. Every later step inherits its difficulty from the model, not from the code.',
  },
  {
    kind: 'para',
    text: 'One property turns this shelf from a list into a working tool. Every object on it is **recursive** — a big one is built from smaller things of exactly the same type. A house is a set of rooms; take one room away, and what is left is still a house. Seat 1.2 met recursion as induction turned inward — a function that calls itself on a smaller instance. And it named the law that matters here. Every recursive description needs both **decomposition rules**, which say how a big object breaks into smaller same-type objects, and **basis cases**, the smallest objects at which the breaking stops. The shelf supplies both, for all eight objects, and the supply is short enough to see whole:',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Permutation — delete the first element. {1,4,3,2} loses its 1 and, renumbered to stay consecutive, {3,2,1} remains — a permutation of the surviving three integers.',
      'Subset — delete the largest member if present. {1,3,4} drops its 4 and becomes {1,3}, a subset of the smaller base.',
      'Tree — delete the root, and a collection of smaller trees remains. Delete a leaf, and a slightly smaller tree remains.',
      'Graph — delete any vertex, and a smaller graph remains. Or split the vertices into two groups and cut the edges that span them: two smaller graphs and a handful of broken edges.',
      'Points — draw a line that separates the cloud into two smaller clouds.',
      'Polygon — insert a chord between two non-adjacent vertices, and the region splits into two smaller polygons.',
      'String — delete the first character, and a shorter string remains.',
      'Set — delete a member, and a smaller set remains.',
    ],
  },
  {
    kind: 'para',
    text: 'The census pins the basis cases. Permutations and subsets of zero things look like the empty set — there is exactly one way to arrange nothing, and one way to select nothing. The smallest interesting tree or graph is a single vertex. The smallest point cloud is a single point. Polygons are the tricky ones: the smallest genuine simple polygon is a triangle, because two sides cannot enclose a region. And the empty string has zero characters. Whether a basis case holds zero objects or one is a question of taste and convenience, not principle. What is never optional is having one — and knowing precisely where the decomposition stops.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'No basis case, no description',
    text: 'A recursive description without a basis case is not a description. It is an infinite regress — a story that never lands. In five-year-old words: every breaking game needs a smallest piece, or it never stops. Every decomposition rule on the shelf must be paired with the smallest object it cannot shrink. Otherwise the recursion never stops falling. Seat 1.2’s law, furnished by the census: permutations and subsets of nothing are the empty set; a single vertex is the smallest tree or graph; a triangle is the smallest polygon; the empty string has zero characters.',
  },
  {
    kind: 'para',
    text: 'The recursive view earns its place twice over. First, it makes the objects material rather than vocabulary — things you can hold, split and count. That is exactly how chapter 3’s divide-and-conquer designs will treat them: a decomposition rule executed as an algorithm. Second, it has one immediate job here. The count that closes this lesson’s third story — the courier’s — is a recursive fact about the permutation object, the same multiplication chain whose basis sits at the empty set. That is the quiet trick of this shelf: big things are little things, arranged. Three stories now arrive, each told twice — first as the teller tells it, then as the modeller re-tells it. Each closes by naming its object and reading what the naming forced: a four-film afternoon, a three-slot exam week, a 120-ordering delivery day.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Modelling',
        def: 'The craft of formulating an application in terms of precisely described, well-understood problems. It is the turn from a story to a shelf structure whose known algorithms answer it.',
      },
      {
        term: 'Combinatorial object',
        def: 'One of the eight standard structures on the modeller’s shelf — permutation, subset, tree, graph, points, polygon, string, set. The literature already knows these objects’ problems and their rules.',
      },
      {
        term: 'Trigger words',
        def: 'The story words that signal an object: arrangement and tour fire permutation; committee and selection fire subset; network and relationship fire graph; hierarchy fires tree; text and characters fire string.',
      },
      {
        term: 'Decomposition rule',
        def: 'The recursive move that shrinks an object to a smaller object of the same type: delete a permutation’s first element, a graph’s vertex, a string’s first character, or a subset’s largest member.',
      },
      {
        term: 'Basis case',
        def: 'The smallest object at which decomposition stops — the empty set for permutations and subsets of nothing, a single vertex for tree and graph, a triangle for polygon, the empty string for text.',
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 14 part part-alg14-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* SVG builders — seat 1.4 · DLD slate palette only · computed strings */
/* ------------------------------------------------------------------ */

export function alg14TimelineStripSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const films = [
    { name: 'Ashfall (1–4)', s: 1, e: 4, pick: 0 },
    { name: 'Blue Umbrella (3–5)', s: 3, e: 5, pick: 2 },
    { name: 'Crimson Tide (0–2)', s: 0, e: 2, pick: 1 },
    { name: 'Dune Sea (5–7)', s: 5, e: 7, pick: 3 },
    { name: 'Echo Park (4–6)', s: 4, e: 6, pick: 0 },
    { name: 'Frost Line (6–9)', s: 6, e: 9, pick: 0 },
    { name: 'Granite Peak (2–8)', s: 2, e: 8, pick: 0 },
    { name: 'High Tide (8–10)', s: 8, e: 10, pick: 4 },
  ]
  const x = (h: number) => 170 + h * 68

  let s =
    `<svg viewBox="0 0 940 456" role="img" aria-label="The film timeline: eight films as bars on the 0-to-10 hour line — Ashfall 1 to 4, Blue Umbrella 3 to 5, Crimson Tide 0 to 2, Dune Sea 5 to 7, Echo Park 4 to 6, Frost Line 6 to 9, Granite Peak 2 to 8, High Tide 8 to 10 — with the four picks filled and numbered: Crimson Tide, Blue Umbrella, Dune Sea and High Tide." font-family="${font}">`
  s += `<rect x="20" y="14" width="900" height="30" rx="8" fill="#1e293b"/>`
  s += `<text x="470" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">THE FESTIVAL TIMELINE — eight films on the 0-to-10 hour line</text>`
  for (let h = 0; h <= 10; h++) {
    s += `<line x1="${x(h)}" y1="64" x2="${x(h)}" y2="360" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2 4"/>`
  }
  films.forEach((f, i) => {
    const y = 72 + i * 38
    s += `<text x="36" y="${y + 13.5}" font-size="12.5" font-weight="${f.pick ? '700' : '400'}" fill="#1e293b">${f.name}</text>`
    s += f.pick
      ? `<rect x="${x(f.s)}" y="${y}" width="${(f.e - f.s) * 68}" height="18" rx="3" fill="#059669"/>`
      : `<rect x="${x(f.s)}" y="${y}" width="${(f.e - f.s) * 68}" height="18" rx="3" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>`
    if (f.pick) {
      s += `<rect x="856" y="${y}" width="52" height="18" rx="9" fill="#059669"/>`
      s += `<text x="882" y="${y + 13}" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">PICK ${f.pick}</text>`
    }
  })
  s += `<line x1="${x(0)}" y1="372" x2="${x(10)}" y2="372" stroke="#1e293b" stroke-width="1.6"/>`
  for (let h = 0; h <= 10; h++) {
    s += `<line x1="${x(h)}" y1="372" x2="${x(h)}" y2="378" stroke="#1e293b" stroke-width="1.2"/>`
    s += `<text x="${x(h)}" y="394" text-anchor="middle" font-size="12" fill="#64748b">${h}</text>`
  }
  s += `<text x="876" y="394" font-size="12" fill="#64748b">hour</text>`
  s += `<text x="470" y="416" text-anchor="middle" font-size="12" fill="#64748b">the picks chain along the line — each starts at or after the last end: the screen frees at 2, then 5, then 7, then 10</text>`
  s += `<text x="470" y="438" text-anchor="middle" font-size="12" fill="#64748b">Blue Umbrella ends at 5 exactly as Dune Sea begins — back-to-back is legal; Granite Peak, 6 hours, blocks four films at once</text>`
  s += '</svg>'
  return s
}

export function alg14ClashGraphSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const B: [number, number] = [250, 140]
  const C: [number, number] = [510, 140]
  const M: [number, number] = [250, 330]
  const P: [number, number] = [510, 330]
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const VR = 38
  const seg = (A: [number, number], Z: [number, number], stroke: string, sw: number, dash = false): string => {
    const d = Math.hypot(Z[0] - A[0], Z[1] - A[1])
    const ux = (Z[0] - A[0]) / d
    const uy = (Z[1] - A[1]) / d
    return `<line x1="${A[0] + ux * VR}" y1="${A[1] + uy * VR}" x2="${Z[0] - ux * VR}" y2="${Z[1] - uy * VR}" stroke="${stroke}" stroke-width="${sw}"${dash ? ' stroke-dasharray="6 5"' : ''}/>`
  }
  const pull = (V: [number, number], G: [number, number]): string => {
    const d = Math.hypot(G[0] - V[0], G[1] - V[1])
    const ux = (G[0] - V[0]) / d
    const uy = (G[1] - V[1]) / d
    return `${V[0] + ux * VR},${V[1] + uy * VR}`
  }
  const G1: [number, number] = [(B[0] + C[0] + M[0]) / 3, (B[1] + C[1] + M[1]) / 3]
  const G2: [number, number] = [(B[0] + C[0] + P[0]) / 3, (B[1] + C[1] + P[1]) / 3]

  let s =
    `<svg viewBox="0 0 760 424" role="img" aria-label="The exam-clash graph: four subject vertices — Biology, Chemistry, Maths, Physics — joined by five student edges: Ada on Biology-Chemistry, Ben on Biology-Maths, Chen on Biology-Physics, Devi on Chemistry-Maths and Eshwar on Chemistry-Physics. Two shaded triangles — Biology-Chemistry-Maths and Biology-Chemistry-Physics — force three colours, so the graph is not 2-colourable; the missing Maths-Physics edge is dashed, and the slot chips read Biology slot 1, Chemistry slot 2, Maths and Physics slot 3." font-family="${font}">`
  s += `<rect x="20" y="14" width="720" height="30" rx="8" fill="#1e293b"/>`
  s += `<text x="380" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">THE CLASH GRAPH — four subjects, five students as edges</text>`
  s += `<polygon points="${pull(B, G1)} ${pull(C, G1)} ${pull(M, G1)}" fill="#059669" fill-opacity="0.12"/>`
  s += `<polygon points="${pull(B, G2)} ${pull(C, G2)} ${pull(P, G2)}" fill="#7c3aed" fill-opacity="0.12"/>`
  s += seg(B, M, '#059669', 1.8)
  s += seg(C, M, '#059669', 1.8)
  s += seg(B, P, '#7c3aed', 1.8)
  s += seg(C, P, '#7c3aed', 1.8)
  s += seg(M, P, '#94a3b8', 1.4, true)
  s += seg(B, C, '#1e293b', 2)
  s += `<text x="380" y="130" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b" ${halo}>Ada</text>`
  s += `<text x="238" y="239" text-anchor="end" font-size="12" font-weight="700" fill="#059669" ${halo}>Ben</text>`
  s += `<text x="416" y="264" text-anchor="start" font-size="12" font-weight="700" fill="#7c3aed" ${halo}>Chen</text>`
  s += `<text x="344" y="264" text-anchor="end" font-size="12" font-weight="700" fill="#059669" ${halo}>Devi</text>`
  s += `<text x="522" y="239" text-anchor="start" font-size="12" font-weight="700" fill="#7c3aed" ${halo}>Eshwar</text>`
  s += `<text x="310" y="212" text-anchor="middle" font-size="12" font-weight="700" fill="#059669" ${halo}>triangle 1</text>`
  s += `<text x="450" y="212" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed" ${halo}>triangle 2</text>`
  const vertices = [
    { c: B, t: 'Biology' },
    { c: C, t: 'Chemistry' },
    { c: M, t: 'Maths' },
    { c: P, t: 'Physics' },
  ]
  for (const v of vertices) {
    s += `<circle cx="${v.c[0]}" cy="${v.c[1]}" r="38" fill="#e2e8f0" stroke="#334155" stroke-width="1.6"/>`
    s += `<text x="${v.c[0]}" y="${v.c[1] + 4.5}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">${v.t}</text>`
  }
  s += `<text x="380" y="356" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>no edge — no student takes both</text>`
  const chips = [
    { x: 250, y: 72, t: 'SLOT 1' },
    { x: 510, y: 72, t: 'SLOT 2' },
    { x: 250, y: 374, t: 'SLOT 3' },
    { x: 510, y: 374, t: 'SLOT 3' },
  ]
  for (const ch of chips) {
    s += `<rect x="${ch.x - 30}" y="${ch.y}" width="60" height="19" rx="9.5" fill="#2563eb"/>`
    s += `<text x="${ch.x}" y="${ch.y + 13.5}" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">${ch.t}</text>`
  }
  s += `<text x="380" y="410" text-anchor="middle" font-size="12.5" fill="#1e293b">a triangle cannot wear two colours — three slots forced; the missing edge lets Maths and Physics share slot 3</text>`
  s += '</svg>'
  return s
}

/* ------------------------------------------------------------------ */
/* Middle third — the film festival and the exam timetable             */
/* ------------------------------------------------------------------ */

export const blocks14b: Block[] = [
  { kind: 'heading', text: 'Story one — the film festival: intervals on a line' },

  {
    kind: 'para',
    text: 'The first story arrives the way real ones do: over tea, in the teller’s own words, with no object in sight. Here is the scene. A hostel is running a one-day festival on its single projector screen. The screen is open from hour 0 to hour 10. Eight films are shortlisted. Each is fixed on the clock — it starts on a whole hour and ends on a whole hour. The programmer’s friend wants to watch as many of the eight as she can. She may not watch two at once: the moment one film is still running, the next is a clash. Here is the shortlist, exactly as she reads it out. Ashfall from 1 to 4. Blue Umbrella from 3 to 5. Crimson Tide from 0 to 2. Dune Sea from 5 to 7. Echo Park from 4 to 6. Frost Line from 6 to 9. Granite Peak from 2 to 8. High Tide from 8 to 10. Her question, verbatim: “what is the biggest set of films I can watch?”',
  },
  {
    kind: 'table',
    caption: 'The festival as the programmer listed it — eight films on the 0-to-10 hour line. The length column is the end hour minus the start.',
    head: ['film', 'start', 'end', 'hours long'],
    rows: [
      ['Ashfall', '1', '4', '3'],
      ['Blue Umbrella', '3', '5', '2'],
      ['Crimson Tide', '0', '2', '2'],
      ['Dune Sea', '5', '7', '2'],
      ['Echo Park', '4', '6', '2'],
      ['Frost Line', '6', '9', '3'],
      ['Granite Peak', '2', '8', '6'],
      ['High Tide', '8', '10', '2'],
    ],
  },
  {
    kind: 'para',
    text: 'Watch the seat 1.3 pass run on this story, because every part of it will be visible. You already own every tool it uses. What does the question read? Each film’s start and each film’s end — the two numbers that decide every clash — and nothing else. Not the director. Not the language. Not which friend has already seen half the list. Abstraction strips each film to a pair of hours. And a pair of hours on the day’s clock is an interval on a line — a start, an end, and the stretch between. What does the question ask for? “The biggest set” — a selection in which order does not matter, and the trigger word set fires on the shelf. The festival, modelled: choose the largest subset of non-overlapping intervals from the eight. The literature knows this object as **interval scheduling**. A story about a projector has become a question about a shelf object — and shelf objects come with rules.',
  },
  {
    kind: 'para',
    text: 'Because the object is known, a first rule is cheap to guess at — and the cheap guess here is a classic trap. The reasoning runs: the longest films are the centrepieces. Book the epic first, and fit the rest around it. Call it **longest-film-first**, stated as a sweep: sort the films by length, longest first, and take each film that can follow the last one taken. The sweep opens with Granite Peak — 6 hours, hour 2 to hour 8, the longest film by a factor of two. From that moment the screen is promised until hour 8. A sweep that has committed never looks back: every later film that starts before hour 8 is refused. Ashfall, Blue Umbrella, Crimson Tide, Dune Sea, Echo Park and Frost Line fall in a row — six refusals. High Tide, which starts exactly at 8, alone closes the day. The tally: 2 films of 8. The 6-hour epic ate the afternoon whole, and the trap rule has no way to notice. Seat 1.2’s discipline applies verbatim: a plausible rule deserves a small counterexample before it deserves your afternoon. This festival is one.',
  },
  {
    kind: 'para',
    text: 'The disciplined rule for this object is **earliest-end-first**: sort the films by the hour they end, sweep down that order, and take a film exactly when it starts at or after the end of the last film taken. Back-to-back is legal, because the projector needs no gap. The rule looks almost too weak to work. It never reads a film’s length at all. On this festival it picks 4 of the 8 films — double the trap’s count. Give the weak rule a chance; it will surprise you. And chapter 8 will prove, by the exchange argument, that no rule can do better on any festival of this shape. That proof is a named debt, not an unpaid one. This lesson’s job is the walk and the audit, which Illustration 1 now performs on the real eight films.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The festival picked — the earliest-end sweep',
    steps: [
      'Take the eight films sorted by end hour: Crimson Tide (0,2), Ashfall (1,4), Blue Umbrella (3,5), Echo Park (4,6), Dune Sea (5,7), Granite Peak (2,8), Frost Line (6,9), High Tide (8,10).',
      'So, open the slate with Crimson Tide — it ends first, at hour 2 — and the screen is next free at hour 2.',
      'Now, Ashfall starts at 1, before 2 — refused. Blue Umbrella starts at 3, at or after 2 — taken, and the screen frees at hour 5.',
      'Check the middle: Echo Park starts at 4, before 5 — refused. Dune Sea starts exactly at 5, and back-to-back is legal — taken, freeing the screen at 7.',
      'Check the long tail: Granite Peak starts at 2 and Frost Line at 6, both before 7 — refused. High Tide starts at 8, at or after 7 — taken.',
      'Hence the slate closes at four films — Crimson Tide, Blue Umbrella, Dune Sea and High Tide — 4 of 8, double the trap’s 2.',
    ],
    answer: 'The earliest-end-first rule picks Crimson Tide, Blue Umbrella, Dune Sea and High Tide — 4 of the 8 films.',
  },
  {
    kind: 'algorithm',
    title: 'The earliest-end sweep — the interval object’s rule',
    lines: [
      { code: 'EARLIEST-END-FIRST(F)', note: 'F holds the eight films, each a pair (start, end) of hours.' },
      { code: 'sort F by end hour, earliest first', note: 'the sweep’s order: the film that frees the screen soonest is considered first.' },
      { code: 'slate = the empty list' },
      { code: 'lastEnd = 0', note: 'the screen opens at hour 0.' },
      { code: 'for each film f in the sorted F', note: 'the sweep — one pass, never looking back.' },
      { code: '    if f.start ≥ lastEnd then', note: 'back-to-back is legal: starting exactly at lastEnd passes.' },
      { code: '        append f to slate', note: 'the take.' },
      { code: '        lastEnd = f.end', note: 'the screen is next free at f.end.' },
      { code: 'return slate', note: 'the engine’s census on this festival: 4 of 8 — Crimson Tide, Blue Umbrella, Dune Sea, High Tide.' },
    ],
    note: 'A skeleton in the chapter’s working style. Seat 1.5 owns the full pseudocode conventions. Chapter 8’s exchange argument proves no rule beats it; this seat walks and audits only.',
  },
  {
    kind: 'figure',
    caption:
      'The eight films as bars on the 0-to-10 hour line. The four picks — Crimson Tide (0,2), Blue Umbrella (3,5), Dune Sea (5,7), High Tide (8,10) — are filled and numbered in sweep order; the four refused films are hollow. The picks chain along the line, each starting at or after the previous end: 2, then 5, then 7, then 10 — the screen never idles inside a gap twice. Granite Peak, the 6-hour epic, spans the whole midday and blocks four films at once.',
    svg: alg14TimelineStripSvg(),
  },
  {
    kind: 'para',
    text: 'Read the figure for structure, not for taste in films. The four picked bars chain along the line. Crimson Tide runs 0 to 2, and Blue Umbrella begins at 3. Blue Umbrella ends at 5, and Dune Sea begins at exactly 5 — back-to-back, legal, seamless. Dune Sea ends at 7, and High Tide begins at 8. Can you see the chain? Follow the filled bars, one join at a time. Every refused bar overlaps that chain somewhere. Ashfall straddles the first join. Echo Park straddles the second. Granite Peak straddles all three at once. And that is why the trap failed structurally, not mechanically: longest-first optimised length, a number the question never asked to maximise. The question asks for count. Count rewards the film that frees the screen earliest, because an early end blocks the least of the afternoon. That last sentence is the seed of chapter 8’s proof.',
  },
  {
    kind: 'para',
    text: 'Recap the move itself, because it is this seat’s thesis in one pass. The story arrived as a friend’s sentence. Decomposition read it as eight films with two numbers each. Abstraction stripped each film to an interval. Pattern recognition matched the shape to the shelf — a subset of non-overlapping intervals. Algorithm design then chose among the object’s known rules, and the audit of the two candidate rules was the story’s answer. Nothing in it was about films. The examination boards rehearse exactly this recognition. A GATE or UGC NET item will describe talks, appointments or broadcasts on a timeline and ask either the object or the rule. The object is a subset of intervals on a line. The rule is earliest end first. And the trap they set is the longest-first booking, which on a day like this strands the whole afternoon behind a single epic.',
  },

  { kind: 'heading', text: 'Story two — the exam timetable: a clash graph' },

  {
    kind: 'para',
    text: 'Now the second story. It belongs to the examinations office, and it arrives as a list. Five students — Ada, Ben, Chen, Devi and Eshwar — are each enrolled in exactly two of the college’s four science subjects: Biology, Chemistry, Maths and Physics. Exam week must assign each subject a slot, one subject’s paper per slot. One iron constraint rules the week: no student may be made to sit two papers in the same slot. That means the two subjects a student studies must land in different slots. The office asks the question it asks every term: how few slots does this college need? The list, exactly as the office holds it:',
  },
  {
    kind: 'table',
    caption: 'The enrollment — five students, each in exactly two of the four subjects.',
    head: ['student', 'the two subjects'],
    rows: [
      ['Ada', 'Biology, Chemistry'],
      ['Ben', 'Biology, Maths'],
      ['Chen', 'Biology, Physics'],
      ['Devi', 'Chemistry, Maths'],
      ['Eshwar', 'Chemistry, Physics'],
    ],
  },
  {
    kind: 'para',
    text: 'Run the 1.3 pass again, and watch it fire on a different shelf. What does the question read? Pairwise facts, and only those. Ada forces Biology and Chemistry apart. Ben forces Biology and Maths apart. Chen, Devi and Eshwar each force their pair apart too. Nothing else is read — not the dates, not the rooms, not the paper lengths, not even the students’ names once their forcing is recorded. The trigger word is relationship, and the object is a graph. Build it from the office’s nouns. One vertex per subject — four vertices in all. One edge per student, joining the two subjects that student studies — five edges in all. Biology-Chemistry for Ada. Biology-Maths for Ben. Biology-Physics for Chen. Chemistry-Maths for Devi. Chemistry-Physics for Eshwar. The timetable story is now a structure — four vertices, five edges. And the office’s question has become the graph’s question: how few colours?',
  },
  {
    kind: 'para',
    text: 'The census reads straight off the graph, with almost no computing at all. Biology is the busiest vertex. Its **adjacency** — the list of the vertices it touches — is Chemistry, Maths and Physics, every other vertex in the graph. Maths and Physics, by contrast, share no edge: no student studies both, and the structure records that mercy. Hidden in the five edges are two **triangles** — three vertices pairwise joined. Biology-Chemistry-Maths is one: Ada, Ben and Devi supply its three edges. Biology-Chemistry-Physics is the other: Ada, Chen and Eshwar. Now translate the slots. Assigning each subject a slot is **colouring** the graph — one colour per vertex, adjacent vertices differently coloured, each colour a slot. A triangle can never wear two colours, because its three vertices are pairwise adjacent and pairwise different: three colours are forced on the triangle’s own three vertices alone. The clash graph is not 2-colourable — no two-colour assignment exists — so three exam slots are forced. Three also suffice: Maths and Physics, sharing no edge, may share a slot. The office has its answer, and the answer was read, not computed.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The clash graph coloured — three slots forced',
    steps: [
      'Take the four subjects as vertices and add one edge per student: Biology-Chemistry, Biology-Maths, Biology-Physics, Chemistry-Maths, Chemistry-Physics — five edges on four vertices.',
      'So, colour Biology with slot 1. Its adjacency is Chemistry, Maths and Physics, so none of those three may take slot 1.',
      'Now, colour Chemistry with slot 2. Maths touches both Biology and Chemistry, so both colours used so far are forbidden to it — Maths takes slot 3.',
      'Check Physics: it touches Biology and Chemistry but not Maths — no edge joins Maths and Physics — so Physics may reuse slot 3.',
      'Hence the timetable: Biology slot 1, Chemistry slot 2, Maths and Physics slot 3. And the two triangles prove two slots impossible, since a triangle demands three colours on its own three vertices.',
    ],
    answer: 'Three exam slots: Biology in slot 1, Chemistry in slot 2, Maths and Physics together in slot 3.',
  },
  {
    kind: 'figure',
    caption:
      'The exam-clash graph: four subject vertices, five student edges. Biology’s adjacency is Chemistry, Maths and Physics. The two triangles — Biology-Chemistry-Maths and Biology-Chemistry-Physics — are shaded, and each demands three colours, so the graph is not 2-colourable. The missing Maths-Physics edge is the modelled mercy: no student takes both, so they share slot 3. Each edge carries its student’s name — the enrollment table, worn as a graph.',
    svg: alg14ClashGraphSvg(),
  },
  {
    kind: 'para',
    text: 'Recap the move on this story, because the recap is where the object-choice shows its power. The enrollment table was honest — five students, four subjects, nothing hidden. But a table does not display triangles; you cannot see one in a table. The graph does. The adjacency of Biology, the two triangles, the missing Maths-Physics edge and the three slots it permits are all read off the drawing at a glance. That is what choosing the object does: it chooses what becomes visible. The machinery this story touched belongs onward. Graph colouring and the bipartite test — 2-colourability by another name — are chapter 6’s ground. The adjacency structures belong to the Data Structures book. The modelling seat’s job ends at the naming and the reading; the graph chapters begin there.',
  },
  {
    kind: 'para',
    text: 'One honesty note before the courier — about the models that were refused. As a sequence or a permutation the timetable is unread. The iron rule is pairwise, and nothing in an ordering records that Biology clashes with Chemistry while Maths does not clash with Physics. A tree fails because no hierarchy is present — the subjects clash among equals. Only the graph wears a pairwise constraint comfortably, and the trigger word relationship is what tells you so. When a model is forced by the shape of the constraint rather than suggested by the nouns, the modelling is at its most secure — and its census, like the two triangles, is immediate.',
  },
]

// ---------------------------------------------------------------------------
// seat 14 part part-alg14-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* SVG builders — seat 1.4 · DLD slate palette only · computed strings */
/* ------------------------------------------------------------------ */

export function alg14TrapWalkSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const rows = [
    { name: 'Granite Peak · 6 h', s: 2, e: 8, taken: true },
    { name: 'Ashfall · 3 h', s: 1, e: 4, taken: false },
    { name: 'Frost Line · 3 h', s: 6, e: 9, taken: false },
    { name: 'Blue Umbrella · 2 h', s: 3, e: 5, taken: false },
    { name: 'Crimson Tide · 2 h', s: 0, e: 2, taken: false },
    { name: 'Dune Sea · 2 h', s: 5, e: 7, taken: false },
    { name: 'Echo Park · 2 h', s: 4, e: 6, taken: false },
    { name: 'High Tide · 2 h', s: 8, e: 10, taken: true },
  ]
  const x = (h: number) => 190 + h * 64

  let s =
    `<svg viewBox="0 0 904 436" role="img" aria-label="The longest-film-first trap walk: the eight films in rule order — Granite Peak taken first, then Ashfall, Frost Line, Blue Umbrella, Crimson Tide, Dune Sea and Echo Park refused in a row before the hour-8 gate, and High Tide alone taken at the end — closing at 2 of 8 films." font-family="${font}">`
  s += `<rect x="20" y="14" width="864" height="30" rx="8" fill="#1e293b"/>`
  s += `<text x="452" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">THE TRAP WALK — longest-film-first on the eight films</text>`
  for (let h = 0; h <= 10; h++) {
    s += `<line x1="${x(h)}" y1="66" x2="${x(h)}" y2="368" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2 4"/>`
  }
  s += `<line x1="${x(8)}" y1="60" x2="${x(8)}" y2="368" stroke="#d97706" stroke-width="1.8" stroke-dasharray="6 4"/>`
  s += `<text x="${x(8) + 10}" y="58" font-size="12" fill="#d97706">the hour-8 gate</text>`
  rows.forEach((r, i) => {
    const y = 78 + i * 38
    s += `<circle cx="30" cy="${y + 8}" r="10" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.4"/>`
    s += `<text x="30" y="${y + 12}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">${i + 1}</text>`
    s += `<text x="44" y="${y + 13}" font-size="12.5" font-weight="${r.taken ? '700' : '400'}" fill="#1e293b">${r.name}</text>`
    s += r.taken
      ? `<rect x="${x(r.s)}" y="${y}" width="${(r.e - r.s) * 64}" height="16" rx="3" fill="#059669"/>`
      : `<rect x="${x(r.s)}" y="${y}" width="${(r.e - r.s) * 64}" height="16" rx="3" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>`
    s += `<rect x="832" y="${y - 1}" width="70" height="18" rx="9" fill="${r.taken ? '#059669' : '#dc2626'}"/>`
    s += `<text x="867" y="${y + 12}" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">${r.taken ? 'TAKEN' : 'REFUSED'}</text>`
  })
  s += `<line x1="${x(0)}" y1="374" x2="${x(10)}" y2="374" stroke="#1e293b" stroke-width="1.6"/>`
  for (let h = 0; h <= 10; h++) {
    s += `<line x1="${x(h)}" y1="374" x2="${x(h)}" y2="380" stroke="#1e293b" stroke-width="1.2"/>`
    s += `<text x="${x(h)}" y="394" text-anchor="middle" font-size="12" fill="#64748b">${h}</text>`
  }
  s += `<text x="850" y="394" font-size="12" fill="#64748b">hour</text>`
  s += `<text x="452" y="420" text-anchor="middle" font-size="12" fill="#64748b">the 6-hour epic eats the afternoon whole — only a film starting at or after hour 8 can follow</text>`
  s += '</svg>'
  return s
}

export function alg14OrderingExplosionSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  let dots = ''
  for (let c = 0; c < 12; c++) {
    for (let r = 0; r < 10; r++) {
      dots += `<circle cx="${59 + c * 22}" cy="${100 + r * 22}" r="3.5" fill="#059669"/>`
    }
  }
  const pill = (cx: number, label: string): string => {
    const w = label.length * 8.8 + 18
    return (
      `<rect x="${cx - w / 2}" y="56" width="${w}" height="24" rx="12" fill="#1e293b"/>` +
      `<text x="${cx}" y="72.5" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">${label}</text>`
    )
  }

  let s =
    `<svg viewBox="0 0 920 344" role="img" aria-label="The ordering explosion: at six places with the depot fixed, the 120 orderings are drawn as one dot each; at fifty stops the answer space is already 254,251,200 orderings — a solid block no page can draw dot by dot, hopeless before any algorithm is chosen." font-family="${font}">`
  s += `<rect x="20" y="10" width="880" height="30" rx="8" fill="#1e293b"/>`
  s += `<text x="460" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">THE ORDERING EXPLOSION — the courier’s answer space, priced at the naming</text>`
  s += `<rect x="28" y="48" width="340" height="288" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
  s += pill(198, 'SIX PLACES · 120 ORDERINGS')
  s += dots
  s += `<text x="198" y="324" text-anchor="middle" font-size="12" fill="#64748b">5 × 4 × 3 × 2 × 1 = 120 — every one walked</text>`
  s += `<line x1="388" y1="200" x2="532" y2="200" stroke="#d97706" stroke-width="2"/>`
  s += `<polygon points="524,194 524,206 536,200" fill="#d97706"/>`
  s += `<text x="460" y="186" text-anchor="middle" font-size="12.5" font-weight="700" fill="#d97706">grow the day</text>`
  s += `<text x="460" y="222" text-anchor="middle" font-size="12" fill="#64748b">six stops → fifty stops</text>`
  s += `<rect x="552" y="48" width="356" height="288" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
  s += pill(730, 'AT FIFTY STOPS')
  s += `<rect x="566" y="100" width="328" height="130" rx="8" fill="#2563eb"/>`
  s += `<text x="730" y="158" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">254,251,200</text>`
  s += `<text x="730" y="182" text-anchor="middle" font-size="13" fill="#ffffff">orderings already</text>`
  s += `<text x="730" y="256" text-anchor="middle" font-size="12" fill="#64748b">no page draws this dot by dot</text>`
  s += `<text x="730" y="278" text-anchor="middle" font-size="12" fill="#64748b">no machine walks it in time</text>`
  s += `<text x="730" y="308" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626">hopeless — priced at the naming, not the algorithm</text>`
  s += '</svg>'
  return s
}

/* ------------------------------------------------------------------ */
/* Last third — the courier story, the close, quiz and exercises        */
/* ------------------------------------------------------------------ */

export const blocks14c: Block[] = [
  { kind: 'heading', text: 'Story three — the courier: pricing a permutation space' },

  {
    kind: 'para',
    text: 'Now the third story. It is an old friend wearing a new question. Seat 1.2 met the grid city as a counterexample machine. Picture it: a courier van at the depot T1, stops T2 and T3 along the top row at (8,0) and (16,0), B1, B2 and B3 along the bottom at (4,3), (12,3) and (20,3), every distance measured in road blocks. The engine walked every tour that city allows and priced the best at 46 blocks — T1, T2, T3, B3, B2, B1, home. The plausible nearest-neighbour rule zigzagged its way to 58. That seat asked the rule-honesty question: does the pretender break? This seat asks the prior one: what, exactly, is the thing being searched? It answers by naming the object.',
  },
  {
    kind: 'para',
    text: 'A tour is an ordering. The depot stands first, always — the van starts there. The tour closes at home, always — the van ends there. Between those two fixed points, the five remaining stops may be visited in any order. Each order is, in general, a different tour with a different total. An ordering of distinct items is a permutation, and this story fires every one of its trigger words at once: tour, ordering, arrangement, sequence. The modelling move is a single sentence. A delivery day is a permutation of the stops, read from the fixed depot and priced by road distance. The sentence computes nothing. It does not need to: the story’s difficulty has already been decided by it, as the count will now show.',
  },
  {
    kind: 'equation',
    latex: '5 \\times 4 \\times 3 \\times 2 \\times 1 = 5! = 120',
    note: 'The orderings of the five non-depot stops, read from the fixed depot: five choices for the first stop, then four, then three, then two, then one. This is the courier census, engine-verified.',
  },
  {
    kind: 'para',
    text: 'Count the orderings the way a shelf-counter does. Five candidates for the first stop, four for the second, then three, two, one — 120 tours. At six places, **brute force** — the method that simply tries everything — is honest work: the engine walked all 120 tours in seat 1.2’s audit. Now grow the story to the courier firm’s real day: 50 stops. The answer space prices at 254,251,200 orderings already — past a quarter of a billion. No machine walks it before the parcels go stale. The price of the search was decided the moment the story was modelled as a permutation — before any algorithm was chosen. And that is the modelling seat’s deepest lesson: the object carries the difficulty.',
  },
  {
    kind: 'para',
    text: 'The least-cost tour problem wears a famous name: the **travelling-salesman problem** — visit every stop once, return to the start, minimise the road walked. It is one of the most studied questions in the field. Its full census — exact methods, heuristics, and the hardness that makes fifty stops hopeless for brute force — belongs to later chapters and later books in this library. This chapter names it and moves on. What stays in this seat is the pricing move itself. Name the object. Count the object. Only then ask what algorithm could possibly afford it. One grid city has thus served the chapter twice — as seat 1.2’s counterexample machine and as this seat’s modelling witness. One map, two lessons, both honest.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. The courier priced — 120 walks, then none',
    steps: [
      'Take the delivery day as the object wears it: a permutation read from the fixed depot — T1 first, then the five remaining stops in some order, then the return home.',
      'So, count the orderings: five choices for the first stop, then four, then three, then two, then one — $5 \\times 4 \\times 3 \\times 2 \\times 1 = 120$ tours.',
      'Check the price against the machine: at 120, brute force is honest. The engine walked every tour in seat 1.2 and priced the best at 46 blocks against nearest-neighbour’s 58.',
      'Now, grow the day to 50 stops: the answer space prices at 254,251,200 orderings already — beyond any machine’s patience, and the delivery date will not wait.',
      'Hence the modelling verdict: the difficulty was priced by the object, at the naming, before any algorithm was chosen. The permutation counted the work before the work was designed.',
    ],
    answer: 'The six-place tour is a permutation question with 120 orderings — brute-forceable; at 50 stops the space is already 254,251,200 orderings, and brute force is hopeless.',
  },
  {
    kind: 'formula',
    name: 'The permutation count',
    latex: 'n! = n \\times (n-1) \\times (n-2) \\times \\cdots \\times 2 \\times 1',
    note: 'The orderings of n distinct items — at n = 5, the courier’s 120 tours. The same multiplication makes fifty stops hopeless.',
  },

  { kind: 'heading', text: 'The whole move: from story to structure' },

  {
    kind: 'para',
    text: 'Three stories, one move. The festival arrived as a friend’s wish and left as a subset of intervals on a line. Its answer: a four-film chain picked by the earliest-end sweep — 4 of 8 against the trap’s 2 of 8. The timetable arrived as an enrollment list and left as a graph of four vertices and five edges. Its answer: a colouring forced to three slots by two triangles. The courier’s day arrived as a delivery round and left as a permutation of stops read from a fixed depot. Its answer: a price — 120 orderings at six places, 254,251,200 already at fifty. The stories never changed. Only their names did. In each case the story named no object, and the modeller chose one. The choice did three things at once. It selected the family of known rules. It decided which facts became visible. And it priced the difficulty before a single algorithm was written.',
  },
  {
    kind: 'para',
    text: 'The move’s small print, once more, together. Modelling reduces an application to one of a small number of existing problems, and that is inherently constraining. Details that matter in the office — film titles a real programmer would fight for — may not fit the interval object at all. Certain problems model several ways, some much better than others. The courier’s day is both a permutation and a point cloud, and only one of those readings counts the tours. And the classic failure is not a wrong object but a premature uniqueness claim. “Our scheduling is special” is the sentence that keeps a team from the shelf item that would have solved them on Tuesday. Temporarily ignoring a detail that will not fit remains the honest experiment. And the festival’s answer — the titles were never read — is what a clean result looks like.',
  },
  {
    kind: 'para',
    text: 'This seat is the hinge of the whole book. Everything before it made computation honest: the definition, the proofs, the four approaches. Everything after it is the structure → algorithm walk this lesson set up. The sorted-run walk of seat 1.2 grows into chapter 4’s sorting census — and sorting, remember, outputs a permutation. The shelf’s decomposition rules become chapter 3’s divide-and-conquer designs. The clash graph becomes chapter 6’s graph algorithms. And the earliest-end rule becomes chapter 8’s greedy family with its exchange-argument proof — the debt this lesson named and did not pay. A reader who can perform the move of this lesson — story in, structure out, census read — is ready for the rest of the book.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Chapter 2 prices these walks: the festival sweep and the courier’s 120 tours become step counts, then asymptotics.',
      'Chapter 3 turns the shelf’s decomposition rules into divide-and-conquer designs — split, solve smaller, combine.',
      'Chapter 4’s sorting census is the permutation object’s own festival — seat 1.2’s sorted-run walk was its warm-up.',
      'Chapter 6 owns the graph algorithms — the colouring and bipartite machinery the clash story touched by name.',
      'Chapter 8 proves the earliest-end rule optimal by the exchange argument — the debt this lesson named.',
      'The Data Structures book owns the objects’ storage — the shelves, lists and adjacency carpentry the structures live on.',
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'How the marks land',
    text: 'GATE CSE and UGC NET ask the recognition census directly. Given a described story — a tour to plan, a committee to pick, clashes to resolve — name the combinatorial object: permutation, subset, graph, tree, string, set. They ask the interval rule (earliest end first) and set its trap (the longest-first booking, which on our festival strands the afternoon behind a 6-hour epic). They ask why a triangle forces three colours — a triangle is not 2-colourable. And they know the travelling-salesman name for the least-cost tour, with 120 orderings at the courier’s six places and 254,251,200 already at fifty. Answer with the census wording — object, trigger words, rule — and the mark is a direct one.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Skiena’s banked verdict names which step as “the most important single step towards a solution”?',
        options: [
          'Writing fast, clean code for the algorithm',
          'Choosing the fastest available machine',
          'Proving the algorithm correct by induction',
          'Modelling the application in terms of well-defined structures and algorithms',
          'Drawing the flowchart before writing any pseudocode',
        ],
        answer: 3,
        explain:
          'Skiena’s banked verdict reads: modelling your application in terms of well-defined structures and algorithms is the most important single step towards a solution. Why? The choice of object selects the rules. It decides what becomes visible. It prices the difficulty before any algorithm exists. Option A is the step the verdict demotes: once the object is named, the algorithm is often the easy part. Option B mistakes hardware for method — seat 1.1 already showed the method beating the machine by orders of magnitude. Option C audits the algorithm after it exists. That is seat 1.2’s work, and it is wasted if the model itself is wrong. Option D is seat 1.5’s expression layer — a way to write steps down, not a way to find the structure behind them.',
      },
      {
        q: 'A programmer must pick the largest set of films that can screen on one projector without overlaps. Which combinatorial object does the story wear?',
        options: [
          'A permutation — the films need an ordering',
          'A string — the titles are text',
          'A tree — the films form a hierarchy',
          'A graph — the films are pairwise related',
          'A subset — a selection of non-overlapping intervals',
        ],
        answer: 4,
        explain:
          'The question asks for the biggest set of films — a selection in which order does not matter. So the object is a subset, and each film abstracts to an interval on the hour line. This is exactly this lesson’s festival, where the earliest-end sweep picks 4 of 8. Option A fires the wrong trigger: “ordering” belongs to the courier’s tour, and a slate’s size does not depend on the order its films are listed in. Option B mistakes cargo for structure — the titles are indeed strings, but the question never reads the characters. Option C invents a hierarchy nobody described: no film stands above another. Option D has the right instinct but the wrong shelf item. No relation between arbitrary pairs is being stored — each film is an interval on a line. When the pairwise fact is the constraint’s whole content, as in the exam clashes, then the graph fires.',
      },
      {
        q: 'On the courier’s 6-stop grid map, how many orderings must a brute-force walk read, starting and ending at the fixed depot T1?',
        options: [
          '120',
          '720',
          '24',
          '6',
          '254,251,200',
        ],
        answer: 0,
        explain:
          'The depot is fixed at both ends. So a tour orders only the remaining five stops: 5 × 4 × 3 × 2 × 1 = 5! = 120 orderings — the census the engine walked in seat 1.2. Option B (720 = 6!) counts as if the depot itself could be shuffled into the middle. It cannot: the van starts and ends at home. Option C (24 = 4!) drops one stop too many. Option D counts the places on the map, not the orderings of the places. Option E (254,251,200) is the fifty-stop pricing — hopeless there; at six places the walk is honest work.',
      },
      {
        q: 'The festival’s longest-film-first trap books Granite Peak first. How many films does that rule’s slate hold when the day closes?',
        options: [
          '4 of 8 — it matches the earliest-end sweep',
          '3 of 8 — the epic plus two',
          '2 of 8 — Granite Peak and High Tide only',
          '1 of 8 — the epic alone',
          '8 of 8 — every film fits somehow',
        ],
        answer: 2,
        explain:
          'Granite Peak runs from hour 2 to hour 8 — the 6-hour epic, longest by a factor of two. A sweep that has committed to it only adds films starting at or after hour 8. So six films are refused in a row, and High Tide (8,10) alone closes the day at 2 of 8. Option A is the earliest-end sweep’s count — Crimson Tide, Blue Umbrella, Dune Sea, High Tide — earned by a rule that ignores lengths entirely. Option B overcounts by one: no third film escapes the epic’s shadow on this timetable. Option D forgets High Tide, which starts exactly at the epic’s end. Option E is impossible on any rule: the eight films overlap so heavily that no projector screens them all inside ten hours.',
      },
      {
        q: 'The exam-clash graph has four subject vertices and five student edges, including the two triangles Biology-Chemistry-Maths and Biology-Chemistry-Physics. What is the fewest exam slots the story allows?',
        options: [
          'Two slots — the graph is 2-colourable',
          'One slot — no two subjects share a student',
          'Four slots — one per subject, always safest',
          'Three slots — a triangle demands three colours',
          'Five slots — one per student',
        ],
        answer: 3,
        explain:
          'A slot assignment is a colouring. And a triangle — three vertices pairwise joined — can never wear two colours: every pair is adjacent, so three distinct colours are forced on the triangle’s own three vertices. With two triangles present, the clash graph is not 2-colourable, so three slots are forced. Three also suffice: Maths and Physics share no edge, so they may sit together in slot 3. Option A falls to either triangle. Option B falls to any edge at all — Ada studies both Biology and Chemistry, so they cannot share a slot. Option D pays for a slot nobody needs: the missing Maths-Physics edge lets four subjects fit in three. Option E confuses the students — who are the edges — with the subjects, which are the vertices being coloured.',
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
            q: 'Name the combinatorial object each story wears, and quote the trigger word that fired. (a) A courier must plan a delivery round that visits every stop once and returns to the depot. (b) A hostel programmer picks the biggest set of non-overlapping films for one screen. (c) The examinations office must give subjects slots so that no student faces two papers at once.',
            solution: [
              'Take each story to the shelf. Listen for its trigger words before touching any rule.',
              'So, story (a): a delivery round is an ordering of the stops — the words tour and ordering fire — and the courier’s day is a permutation read from the fixed depot.',
              'Now, story (b): the biggest set of films is a selection — the words set and selection fire — and each film is an interval on the hour line. The object is a subset of non-overlapping intervals.',
              'Check story (c): the rule is pairwise — no two subjects sharing a student may clash. The word clash fires; subjects are vertices and students are edges: a graph.',
              'Hence the census reading: permutation, subset, graph — three objects off one shelf, and every story’s noun found its structure.',
            ],
            answer: '(a) permutation; (b) subset — of intervals on a line; (c) graph — vertices are subjects, edges are shared students.',
          },
          {
            q: 'State the decomposition rule and the basis case for: (a) permutations; (b) strings; (c) simple polygons.',
            solution: [
              'Take each object as the recursive view sees it: a big one made of smaller things of exactly the same type.',
              'So, permutations: delete the first element. {1,4,3,2} loses its 1 and, renumbered to stay consecutive, {3,2,1} — and the basis case is the empty set: permutations of zero things.',
              'Now, strings: delete the first character and a shorter string remains, down to the basis case — the empty string, with zero characters.',
              'Check polygons: insert an internal chord between two non-adjacent vertices and the region splits into two smaller polygons, down to the smallest genuine simple polygon — the triangle.',
              'Hence the census closes: every recursive description needs both the decomposition rule and the basis case, and the shelf pins both for all eight objects.',
            ],
            answer: 'Permutations: delete the first element, renumbering; basis the empty set. Strings: delete the first character; basis the empty string. Polygons: split by an internal chord; basis the triangle.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Walk the longest-film-first trap on the festival’s eight films. Sort by length, longest first, and take each film that can follow the last one taken. Name every refusal and close with the count.',
            solution: [
              'Take the films sorted by length, longest first: Granite Peak (2,8) at 6 hours, then Ashfall (1,4) and Frost Line (6,9) at 3, then the five 2-hour films — Blue Umbrella (3,5), Crimson Tide (0,2), Dune Sea (5,7), Echo Park (4,6), High Tide (8,10).',
              'So, the sweep opens with Granite Peak: taken, and the screen is next free at hour 8.',
              'Now, the refusals: Ashfall starts at 1, Blue Umbrella at 3, Crimson Tide at 0, Dune Sea at 5, Echo Park at 4 and Frost Line at 6 — every one before hour 8. Six films refused in a row.',
              'Check the close: High Tide starts exactly at 8, at or after the epic’s end — taken, and the day is over at hour 10.',
              'Hence the trap’s slate: Granite Peak and High Tide — 2 of 8, against the earliest-end sweep’s 4 of 8 on the same eight films.',
            ],
            answer: 'The longest-first slate is Granite Peak and High Tide — 2 of 8 films.',
            figures: [
              {
                caption:
                  'The trap walk: the eight films in longest-first order — Granite Peak taken first, six films refused in a row before the hour-8 gate, and High Tide alone closing the day at 2 of 8.',
                svg: alg14TrapWalkSvg(),
              },
            ],
          },
          {
            q: 'Walk the earliest-end sweep on the same eight films, naming every pick and every refusal with the hour that decided it.',
            solution: [
              'Take the films sorted by end hour: Crimson Tide (0,2), Ashfall (1,4), Blue Umbrella (3,5), Echo Park (4,6), Dune Sea (5,7), Granite Peak (2,8), Frost Line (6,9), High Tide (8,10).',
              'So, Crimson Tide ends first — taken at hour 0, and the screen is next free at hour 2.',
              'Now, Ashfall starts at 1, before 2 — refused. Blue Umbrella starts at 3, at or after 2 — taken, and the screen frees at 5.',
              'Check the middle: Echo Park starts at 4, before 5 — refused. Dune Sea starts exactly at 5, and back-to-back is legal — taken, freeing the screen at 7.',
              'Check again: Granite Peak starts at 2 and Frost Line at 6, both before 7 — refused. High Tide starts at 8, at or after 7 — taken.',
              'Hence the slate: Crimson Tide, Blue Umbrella, Dune Sea and High Tide — 4 of 8, double the trap’s count on the same eight films.',
            ],
            answer: 'The earliest-end slate: Crimson Tide, Blue Umbrella, Dune Sea, High Tide — 4 of 8.',
          },
          {
            q: 'Build the exam-clash graph from the enrollment: Ada (Biology, Chemistry), Ben (Biology, Maths), Chen (Biology, Physics), Devi (Chemistry, Maths), Eshwar (Chemistry, Physics). Then read off Biology’s adjacency, both triangles, and the forced slot count.',
            solution: [
              'Take the four subjects as vertices: Biology, Chemistry, Maths, Physics.',
              'So, add one edge per student: Biology-Chemistry, Biology-Maths, Biology-Physics, Chemistry-Maths, Chemistry-Physics — five edges on four vertices.',
              'Now, read the adjacency: Biology’s neighbours are Chemistry, Maths and Physics — the largest adjacency in the graph — while Maths and Physics alone share no edge.',
              'Check the triangles: Biology-Chemistry-Maths — Ada’s, Ben’s and Devi’s edges — and Biology-Chemistry-Physics — Ada’s, Chen’s and Eshwar’s. Each is three vertices pairwise joined.',
              'Hence the slots: a triangle cannot wear two colours, so the graph is not 2-colourable and three slots are forced. And three suffice: Biology in slot 1, Chemistry in slot 2, and Maths and Physics together in slot 3.',
            ],
            answer: 'Five edges; Biology’s adjacency is Chemistry, Maths, Physics; triangles Biology-Chemistry-Maths and Biology-Chemistry-Physics; three slots forced and sufficient.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Price the courier’s answer space at six places and at fifty. Then state exactly when the difficulty was decided.',
            solution: [
              'Take the delivery day as the object wears it: a permutation of the five non-depot stops, read from the fixed depot T1 and closed with the return home.',
              'So, count at six places: five choices for the first stop, then four, three, two, one — $5 \\times 4 \\times 3 \\times 2 \\times 1 = 120$ orderings. The engine walked every one in seat 1.2, pricing the best tour at 46 blocks.',
              'Now, grow the day to 50 stops: the answer space prices at 254,251,200 orderings already — beyond any machine’s patience before the parcels go stale.',
              'Check when the price was set: at the naming, not at the algorithm. The moment the story was modelled as a permutation, its search space was counted in principle, and no later rule choice changes it.',
              'Hence the modelling verdict: the object carries the difficulty — 120 is walked, 254,251,200 is not — and the travelling-salesman name owns the census that follows.',
            ],
            answer: '120 orderings at six places — brute-forceable; 254,251,200 already at fifty — hopeless; the difficulty was fixed by the object at the naming.',
            figures: [
              {
                caption:
                  'The ordering explosion: the 120 six-place orderings drawn as one dot each, and the 50-stop answer space as the solid block no page can draw — 254,251,200 orderings already.',
                svg: alg14OrderingExplosionSvg(),
              },
            ],
          },
          {
            q: 'The examinations office first proposed modelling the clash story as a permutation of the four subjects. Argue the object down. Why does the permutation model fail? And what does the graph model make visible that the enrollment table does not?',
            solution: [
              'Take the proposal seriously before refusing it: a permutation of Biology, Chemistry, Maths and Physics is a well-defined object, so the refusal must be about fit, not about existence.',
              'So, test it against the constraint. The office’s iron rule is pairwise — no two subjects sharing a student may share a slot. A permutation expresses one global order, not pairwise facts; nothing in an ordering records that Biology clashes with Chemistry while Maths does not clash with Physics.',
              'Now, build the graph: vertices are subjects, edges are students — five edges — and the constraint becomes the colouring question directly.',
              'Check what became visible: Biology’s adjacency, the missing Maths-Physics edge, and above all the two triangles — Biology-Chemistry-Maths and Biology-Chemistry-Physics — none of which the enrollment table displays at a glance.',
              'Hence the triangles force three slots on the spot: the graph model does not merely store the story, it exhibits the census that answers it.',
            ],
            answer: 'A permutation carries no pairwise clash facts; the graph carries exactly those facts — and exhibits the two triangles that force three slots.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 15 part part-alg15-a.ts
// ---------------------------------------------------------------------------

// ── Figure builder ─────────────────────────────────────────────────────────
// The flowchart census: the maximum hunt over the seven pinned readings,
// drawn with the census symbols — rounded terminals, the input/output
// parallelogram, process rectangles, two decision diamonds, and labelled
// flow lines with the loop-back lane.
function alg15FlowchartCensusSvg(): string {
  return `<svg viewBox="0 0 560 716" role="img" aria-label="Flowchart of the maximum-finding algorithm over seven readings, drawn with the census symbols" font-family="ui-sans-serif, system-ui, sans-serif">
<defs><marker id="a15fcArrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#64748b"/></marker></defs>
<rect x="140" y="24" width="120" height="36" rx="18" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<text x="200" y="47" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">START</text>
<text x="272" y="47" font-size="12" fill="#94a3b8">terminal</text>
<line x1="200" y1="60" x2="200" y2="82" stroke="#64748b" stroke-width="1.5" marker-end="url(#a15fcArrow)"/>
<text x="212" y="76" font-size="12" fill="#94a3b8">flow line</text>
<polygon points="80,84 340,84 320,132 60,132" fill="#e2e8f0" stroke="#7c3aed" stroke-width="2"/>
<text x="200" y="113" text-anchor="middle" font-size="12" fill="#1e293b">READ R[1..7] = [23,71,45,9,88,56,34]</text>
<text x="352" y="111" font-size="12" fill="#94a3b8">input / output</text>
<line x1="200" y1="132" x2="200" y2="154" stroke="#64748b" stroke-width="1.5" marker-end="url(#a15fcArrow)"/>
<rect x="95" y="156" width="210" height="36" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>
<text x="200" y="178" text-anchor="middle" font-size="12" fill="#1e293b">best = R[1] · bestPos = 1</text>
<text x="315" y="178" font-size="12" fill="#94a3b8">process</text>
<line x1="200" y1="192" x2="200" y2="214" stroke="#64748b" stroke-width="1.5" marker-end="url(#a15fcArrow)"/>
<rect x="145" y="216" width="110" height="34" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>
<text x="200" y="237" text-anchor="middle" font-size="12" fill="#1e293b">i = 2</text>
<line x1="200" y1="250" x2="200" y2="270" stroke="#64748b" stroke-width="1.5" marker-end="url(#a15fcArrow)"/>
<polygon points="200,272 292,322 200,372 108,322" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/>
<text x="200" y="326" text-anchor="middle" font-size="13" fill="#1e293b">i ≤ 7 ?</text>
<text x="96" y="306" text-anchor="end" font-size="12" fill="#94a3b8">decision</text>
<text x="352" y="312" font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">no</text>
<polyline points="292,322 420,322 420,557" fill="none" stroke="#64748b" stroke-width="1.5" marker-end="url(#a15fcArrow)"/>
<line x1="200" y1="372" x2="200" y2="394" stroke="#64748b" stroke-width="1.5" marker-end="url(#a15fcArrow)"/>
<text x="210" y="388" font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">yes</text>
<polygon points="200,398 288,446 200,494 112,446" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/>
<text x="200" y="450" text-anchor="middle" font-size="12" fill="#1e293b">R[i] &gt; best ?</text>
<text x="296" y="436" font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">no</text>
<polyline points="288,446 300,446 300,553" fill="none" stroke="#64748b" stroke-width="1.5" marker-end="url(#a15fcArrow)"/>
<line x1="200" y1="494" x2="200" y2="516" stroke="#64748b" stroke-width="1.5" marker-end="url(#a15fcArrow)"/>
<text x="210" y="510" font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">yes</text>
<rect x="105" y="518" width="190" height="36" fill="#e2e8f0" stroke="#059669" stroke-width="2"/>
<text x="200" y="540" text-anchor="middle" font-size="12" fill="#1e293b">best = R[i] · bestPos = i</text>
<polyline points="200,554 200,574 213,574" fill="none" stroke="#64748b" stroke-width="1.5" marker-end="url(#a15fcArrow)"/>
<rect x="215" y="556" width="100" height="36" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>
<text x="265" y="578" text-anchor="middle" font-size="12" fill="#1e293b">i = i + 1</text>
<polyline points="265,592 265,614 48,614 48,322 106,322" fill="none" stroke="#64748b" stroke-width="1.5" marker-end="url(#a15fcArrow)"/>
<text x="177" y="632" text-anchor="middle" font-size="12" fill="#94a3b8">next pass</text>
<polygon points="347,560 517,560 493,608 323,608" fill="#e2e8f0" stroke="#7c3aed" stroke-width="2"/>
<text x="420" y="589" text-anchor="middle" font-size="12" fill="#1e293b">OUTPUT best, bestPos</text>
<line x1="420" y1="608" x2="420" y2="630" stroke="#64748b" stroke-width="1.5" marker-end="url(#a15fcArrow)"/>
<rect x="360" y="632" width="120" height="36" rx="18" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<text x="420" y="655" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">STOP</text>
<text x="280" y="700" text-anchor="middle" font-size="12.5" fill="#059669">the run closes at best = 88, position 5</text>
</svg>`
}

export const blocks15a: Block[] = [
  { kind: 'heading', text: 'The expression layer: one hunt, three ways to write it down' },
  {
    kind: 'para',
    text: 'An algorithm can be correct in the head and useless in the world. Here is a home truth. If you know a trick but never write it down, the trick stays yours alone. A friend cannot follow it. A machine certainly cannot. Seats 1.1 and 1.2 designed and proved procedures. One was the halving shelf hunt: at most 5 looks, where the linear scan needed up to 16. Another was the insertion walk: the engine counted its 12 comparisons and 10 shifts one by one. Seats 1.3 and 1.4 then turned stories into structures — rosters, intervals, tours. But none of that machinery helps until the procedure is WRITTEN. Written so a machine can run it without guessing. Written so another human, with no access to your reasoning, can run it too. That writing is the **expression layer** — the layer where an algorithm gets written down — and it is what this seat owns.',
  },
  {
    kind: 'para',
    text: 'The witness for the whole seat is small and deliberate. Picture a flood-watch station on Monsoon Hill. Over one week it logs seven midday gauge readings, in centimetres: [23, 71, 45, 9, 88, 56, 34]. The station’s report needs two numbers — the peak reading and the day it occurred. Which day had the tallest water? And how tall, exactly? The engine closes the hunt at best = 88 at position 5, and that answer will not change again in this lesson. So the interesting question is no longer what the answer is. It is how the finding procedure gets written down. Written so that any reader — an examiner, a colleague, a compiler-writer — can reproduce the run. Can audit it row by row. And can prove it correct.',
  },
  {
    kind: 'para',
    text: 'Three notations do that writing, and this seat walks all three. English prose states the idea for humans, in plain everyday words. **Pseudocode** is “pretend code”. It looks like a program, but it drops the fussy ceremony. A precise reader can check it line by line. The **flowchart** draws the control flow for the eye — one shape per kind of step, arrows for the order. And one tool audits whichever notation you choose: the **trace table**. A trace table runs the procedure by hand, one row per pass — like walking through it with a pencil. Its rows are exactly the evidence the invariant proofs of seat 1.2 feed on. By the end of the seat you will have expressed one algorithm in all three notations and audited all three with a single table.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Why this seat carries marks',
    text: 'GATE CSE and UGC NET questions routinely hand you a pseudocode fragment. They ask what it computes, or how many times its loop runs. Cambridge 9618 and the IB DP ask for pseudocode conventions, flowchart symbols and trace tables — by name. The conventions census, the data-type census, the symbol census and the trace-table discipline in this seat are direct answers to those repeat questions. So learn each census as a list you can write out cold. You can do this. It is only a list — and you will meet every item one at a time.',
  },
  {
    kind: 'para',
    text: 'The triad is not a modern invention. It is the classic set of ways an algorithm gets expressed. Every course of study meets all of them. English is the language of explanation — the design argument, the comment, the whiteboard talk. Pseudocode is the language of specification — precise enough to price, to translate, to hand to a colleague in another city. The flowchart is the language of demonstration — the version you draw when the reader must SEE the control flow. It works the way a supervisor sees a plant’s piping. The trace table stands apart from the triad. It is not a way to express an algorithm at all. It is a way to RUN one on paper. And it does not care which of the three expressions you feed it.',
  },
  { kind: 'heading', text: 'Pseudocode: our working language, and its few rules' },
  {
    kind: 'para',
    text: 'Pseudocode is a hybrid language: the structure of a programming language with the freedom of prose. Think of a recipe that says “stir until creamy” instead of listing every wrist movement. It names variables, tests conditions and repeats steps exactly as a program must. But it skips the ceremony real languages demand — declarations, semicolons, memory detail. So the algorithm’s logic stays naked on the page. This book’s working language is one fixed pseudocode dialect, the CLRS convention set. Every algorithm from the next page to the last chapter is written in it. The conventions are few, and every one of them is examinable. Here is the whole hunt in that dialect.',
  },
  {
    kind: 'algorithm',
    title: 'FLOOD-PEAK — the maximum hunt in the book’s pseudocode',
    lines: [
      { code: 'FLOOD-PEAK(R)', note: 'the procedure takes the whole list of readings and will hand back a pair' },
      { code: '1  best = R[1]', note: 'the first reading is crowned champion before any comparing starts' },
      { code: '2  bestPos = 1', note: 'its position is remembered next to it' },
      { code: '3  for i = 2 to R.length', note: 'both ends count — with seven readings, i runs 2 through 7' },
      { code: '4      if R[i] > best', note: 'a question: beat the champion, or hold?' },
      { code: '5          best = R[i]', note: 'a new reading wins — crown it' },
      { code: '6          bestPos = i', note: 'and remember where the winner stood' },
      { code: '7  return (best, bestPos)', note: 'hand the pair back to whoever asked' },
    ],
    note: 'The loop’s core is the test on line 4 and the updates on lines 5 and 6. Count the header, the test, the two updates and the return: the whole hunt is five lines.',
  },
  {
    kind: 'para',
    text: 'Read the listing slowly, because each line exercises a convention. Lines 1 and 2 set things up. The first reading is crowned champion before any comparison happens, and its position is remembered beside it. Line 3 is the loop header, and its bound is inclusive. With R.length = 7, for i = 2 to R.length runs i through 2, 3, 4, 5, 6 and 7. That is six passes — matching the six traced rows of the engine’s table exactly. Lines 4 to 6 are the question and the update. If the new reading beats the champion, both the value and the position are rewritten. Otherwise nothing happens at all. Line 7 hands the pair back to the caller, and the procedure ends.',
  },
  {
    kind: 'para',
    text: 'The conventions the listing rides are worth stating as a census. First, **indentation** — how far a line sits from the left edge — marks block structure all by itself. Lines 4 to 6 belong to the if because they sit indented under it. There are no begin and end words, and no braces. The keyword downto runs a counted loop backwards. while tests before the body, and repeat–until tests after it. The form x = y = expression chains a **multiple assignment** — several loads in one stroke. **Variables** are local to their procedure: best and bestPos belong to FLOOD-PEAK and vanish when it returns. Arrays index as A[i], with the length riding along as the dot-attribute A.length; ours are R[i] and R.length. Compound data uses the same dot form, object.attribute. Parameters pass by value: the called procedure works on its own copy — and for objects the copy is a reference to the attributes. The return statement hands control back — here, the pair (best, bestPos). Two honest admissions complete the census. The index is not checked against the bound, so a caller that forces an out-of-range access owns the error. And AND, OR are short-circuiting, so the second operand is examined only when the first leaves the result undecided.',
  },
  {
    kind: 'list',
    items: [
      'indentation marks block structure all by itself — no begin/end words, no braces',
      'for i = 2 to A.length — both ends count; downto runs the count backwards',
      'while tests before the body; repeat–until tests after it',
      'x = y = expression — multiple assignment, several loads in one stroke',
      'variables live only inside the procedure that declares them',
      'A[i] indexes an array; A.length is the dot-attribute form',
      'object.attribute names compound data',
      'parameters pass by value — the procedure works on its own copy',
      'return hands control, and any answer, back to the caller',
      'the index is not checked against the bound — the caller is responsible',
      'AND, OR are short-circuiting — a decided first operand stops the test',
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'One glyph, two jobs',
    text: 'In this book’s dialect the equals sign assigns: best = R[1] loads a value into a variable. In the 9618 census the equals sign compares, and assignment takes the arrow instead: best ← R[1]. The glyph itself never warns you — the dialect does. So when an exam asks you to translate between dialects, swap the assignment symbol first. And watch the classic trap: an equals sign doing the arrow’s job. That is the most common lost mark in this whole census.',
  },
  {
    kind: 'para',
    text: 'Why choose pseudocode as the working language at all? English is rich but loose. The sentence “look at every later reading” never says whether the final day is included. And the hunt’s whole correctness hangs on that inclusion! A real programming language is precise but heavy. The same five-line loop arrives wrapped in declarations, imports and syntax that hide the algorithm’s shape. Pseudocode sits exactly between. Every bound is explicit. Every test is written out. Nothing else is on the page. That is also why pseudocode is the analysis language of the whole book. When chapter 2 prices a procedure step by step, it prices pseudocode lines.',
  },
  { kind: 'heading', text: 'The 9618 census: identifiers, assignment and the data types' },
  {
    kind: 'para',
    text: 'The Cambridge 9618 syllabus — and the IB DP’s pseudocode paper — examines a fixed census of command terms. This section states each one cold. A store needs a name, like the label on your lunchbox. That name is the **identifier**: a name given to a store or a procedure. The census’s rules for identifiers are mechanical. They are case-sensitive. They are built from letters, digits and the underscore. They never start with a digit. And they should be self-documenting, so the hunt says bestPos rather than bp. **Assignment** is the act of loading a value into a variable — like sliding a letter into a mailbox slot. It is written with the left arrow ← or the pair :=, and never with the equals sign, which belongs to comparison. A **constant** is a value named once and never rewritten while the run lives — like the number of days in a week. A **variable** is named storage whose value may change as the run proceeds — like a scoreboard that gets updated play by play. The hunt’s best is a variable, and a named day-count of 7 could ride beside it as a constant.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'identifier', def: 'a name for a store or a procedure — case-sensitive, built from letters, digits and underscores, never starting with a digit. Spell it to be read: bestPos, not bp.' },
      { term: 'assignment', def: 'loading a value into a variable — written ← or := in exam pseudocode. The equals sign is saved for comparison, not for loading.' },
      { term: 'constant', def: 'a value named once and never changed during the run — a fixed day-count, for instance. Think: set it and leave it.' },
      { term: 'variable', def: 'named storage whose value may change as the run goes on — best, bestPos and i in the hunt.' },
    ],
  },
  {
    kind: 'para',
    text: 'Every value in a 9618 program carries one of five data types, and the census expects you to read and write all five. Here they are, in one breath: **INTEGER** (whole numbers), **REAL** (numbers with a fractional part), **CHAR** (a single character), **STRING** (a run of characters — text) and **BOOLEAN** (exactly one of TRUE and FALSE). The table below states each type and points at where it lives in our flood-watch hunt. Notice the one deliberate absence. No REAL value appears anywhere in the hunt — because the gauge logs whole centimetres. Choosing the type is part of writing the algorithm, not an afterthought bolted on afterwards.',
  },
  {
    kind: 'table',
    caption: 'The five-type census, with the hunt’s own identifiers as its witnesses.',
    head: ['type', 'what it holds', 'where it lives in the hunt'],
    rows: [
      ['INTEGER', 'whole numbers', 'the readings 23, 71, 45, 9, 88, 56, 34; best = 88; bestPos = 5; the counter i'],
      ['REAL', 'numbers with a fractional part', 'nowhere — the gauge logs whole centimetres, so the hunt needs no REAL'],
      ['CHAR', 'a single character', 'not used by the hunt — a station code would be spelled from single characters'],
      ['STRING', 'a run of characters — text', 'the station’s own name — ‘Monsoon Hill’ — would be a STRING'],
      ['BOOLEAN', 'exactly one of TRUE and FALSE', 'the update flag — True exactly on the two update rows, i = 2 and i = 5'],
    ],
  },
  {
    kind: 'para',
    text: 'The census closes with the three control structures — the only three shapes a flow of control can take. **SEQUENCE** is “do this, then that, then that”: one step after the next, in order. Lines 1 and 2 of FLOOD-PEAK, then line 3, are sequence. **SELECTION** is a fork in the road: the flow picks a path. IF–THEN–ELSE picks between two paths, and CASE picks among many. Line 4’s guard is a selection. **ITERATION** is the do-it-again shape: a body repeats. while–endwhile tests before each pass, repeat–until tests after, and the counted for–to–next runs a body once per value of its counter — line 3’s header is the counted form. Every algorithm in this book, and every program you will ever write, is built from these three shapes and nothing else. The proof of that completeness belongs to later courses, but the census itself is examinable now.',
  },
  {
    kind: 'para',
    text: 'Two census details reward a second look. IF–THEN–ELSE and CASE are both selections, but they earn their keep differently. A two-way question — was the reading beaten? — is an IF. A many-way question — which month is this? — is a CASE, one branch per named value. And the census’s insistence on self-documenting identifiers is not style-point scoring; it is correctness engineering. Why? An identifier is the one part of a program a reader meets before any comment. The hunt could have been written with single letters, and the engine would close at the same 88 at position 5. But the reader would have to reconstruct what every letter meant — and exams time exactly that reconstruction. So choose names that make the trace table’s header self-explaining, and half the documentation writes itself.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The mark scheme’s own words',
    text: '9618 mark schemes reward the census’s exact vocabulary. A question asking you to state the data type of a variable expects one of the five names above. Write the name, not a paraphrase. A question asking you to complete a trace table expects columns headed by identifiers, one row per iteration, values carried per row. The IB DP’s pseudocode paper leans on the same three control structures. So write the census names, not paraphrases. ‘Decision diamond’, not ‘the pointy box’. ‘BOOLEAN’, not ‘true-or-false type’. Exact words earn marks.',
  },
  { kind: 'heading', text: 'The flowchart census: the control flow, drawn for your eyes' },
  {
    kind: 'para',
    text: 'A flowchart draws an algorithm instead of writing it. Each kind of step gets its own shape, and arrows carry the order of execution. Think of a treasure map with one special shape per kind of move. The census is six symbols, and mark schemes expect all six by name. The TERMINAL is the rounded rectangle, and it starts and stops the flow — START and STOP. The PROCESS is the plain rectangle: assignment and computation live here. INPUT/OUTPUT is the parallelogram, the only slanted shape in the set — data crossing the boundary of the procedure. The DECISION is the diamond: one flow in, exactly two flows out, with the question written inside and the exits labelled. FLOW LINES are the arrows themselves, drawn downward or rightward by convention. The CONNECTOR is a small circle: when a chart breaks across pages or walls, the flow enters a labelled circle and continues from its twin.',
  },
  {
    kind: 'para',
    text: 'The hunt flowcharted uses five of the six — the connector only earns its keep when a chart must break, and ours fits one page. Follow the walk in the figure below. The READ parallelogram takes the seven readings. The first process crowns R[1]. The guard diamond asks whether passes remain. The comparison diamond asks whether the new reading beats the champion. The update process rewrites it when the answer is yes. The loop-back lane returns the flow to the guard. And when the passes are exhausted, the exit lane falls to the OUTPUT parallelogram and the STOP terminal. Every symbol maps onto a pseudocode construct. The diamonds are the selection and the loop’s test. The rectangles are the assignment lines. The vertical run is the sequence. That is precisely why the two notations translate so cleanly, as the next sections show.',
  },
  {
    kind: 'para',
    text: 'Two drawing conventions keep a chart honest. Flow lines run downward or rightward by default — the reading order of the page. So a leftward or upward run must be a deliberate loop-back, as ours is, and never an accident of layout. And the connector exists for a real physical reason. A chart that outgrows its page breaks its flow lines. The small labelled circles record where the broken flow continues — enter circle a on one page, resume from circle a on the next. Our one-page hunt needs no connector, and that is itself the honest lesson. Symbols earn their place by doing work, not by filling a census checklist.',
  },
  {
    kind: 'figure',
    caption: 'The maximum hunt flowcharted with the census symbols: START and STOP terminals (rounded), the READ parallelogram carrying the seven readings, process rectangles for the initialisation, the counter and the update, two decision diamonds — the loop guard i ≤ 7 and the comparison R[i] > best — labelled flow lines with the loop-back lane, and the OUTPUT parallelogram. Walk it with your finger: the run closes at best = 88, position 5.',
    svg: alg15FlowchartCensusSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. One pass of the hunt, walked on foot',
    steps: [
      'Take: execution begins at the START terminal and reaches the READ parallelogram. There the run receives the seven readings R = [23, 71, 45, 9, 88, 56, 34].',
      'So, the first process rectangle crowns the champion: best = R[1] = 23 and bestPos = 1. The second process sets the counter i = 2.',
      'Now, the guard diamond asks: is i ≤ 7? With i = 2 the answer is yes. So the flow drops into the comparison diamond, which asks: does R[2] beat the champion? That is: is 71 > 23?',
      'Check: yes again. The flow takes the yes branch into the update process: best = 71 and bestPos = 2 — the first of the walk’s two updates.',
      'Hence: the increment process sets i = 3, and the loop-back lane returns the flow to the guard. One whole pass is now on paper, and five readings remain. Repeat the walk five more times, and the run closes at best = 88 at position 5.',
    ],
    answer: 'after one pass: best = 71, bestPos = 2, i = 3 — and the flow is back at the guard.',
  },
]

// ---------------------------------------------------------------------------
// seat 15 part part-alg15-b.ts
// ---------------------------------------------------------------------------

// ── Figure builders ────────────────────────────────────────────────────────

// The trace table census: the engine's six rows drawn as a grid, with the
// two update rows (i = 2 and i = 5) shaded emerald and the closing pair
// best = 88 at position 5.
function alg15TraceTableSvg(): string {
  const rows: Array<[string, string, string, string, boolean]> = [
    ['2', '71', '23', 'True', true],
    ['3', '45', '71', 'False', false],
    ['4', '9', '71', 'False', false],
    ['5', '88', '71', 'True', true],
    ['6', '56', '88', 'False', false],
    ['7', '34', '88', 'False', false],
  ]
  let g = ''
  let y = 100
  for (const r of rows) {
    if (r[4]) {
      g += `<rect x="70" y="${y}" width="500" height="36" fill="#059669" fill-opacity="0.12"/>`
    }
    const flagFill = r[4] ? '#059669' : '#64748b'
    const flagWeight = r[4] ? ' font-weight="600"' : ''
    const cy = y + 23
    g += `<text x="120" y="${cy}" text-anchor="middle" font-size="12.5" fill="#1e293b">${r[0]}</text>`
    g += `<text x="235" y="${cy}" text-anchor="middle" font-size="12.5" fill="#1e293b">${r[1]}</text>`
    g += `<text x="370" y="${cy}" text-anchor="middle" font-size="12.5" fill="#1e293b">${r[2]}</text>`
    g += `<text x="505" y="${cy}" text-anchor="middle" font-size="12.5" fill="${flagFill}"${flagWeight}>${r[3]}</text>`
    y += 36
  }
  let grid = ''
  const ys = [64, 100, 136, 172, 208, 244, 280, 316]
  for (const yy of ys) grid += `<line x1="70" y1="${yy}" x2="570" y2="${yy}" stroke="#94a3b8" stroke-width="1"/>`
  for (const xx of [70, 170, 300, 440, 570]) grid += `<line x1="${xx}" y1="64" x2="${xx}" y2="316" stroke="#94a3b8" stroke-width="1"/>`
  return `<svg viewBox="0 0 640 384" role="img" aria-label="The trace table for the maximum hunt, six rows with the two update rows shaded" font-family="ui-sans-serif, system-ui, sans-serif">
<text x="320" y="32" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">FLOOD-PEAK — trace over [23, 71, 45, 9, 88, 56, 34]</text>
<text x="320" y="52" text-anchor="middle" font-size="12" fill="#64748b">before any row: best = R[1] = 23 at position 1</text>
${g}${grid}
<rect x="70" y="64" width="500" height="36" fill="#e2e8f0" fill-opacity="0.85"/>
<text x="120" y="87" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">i</text>
<text x="235" y="87" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">R[i]</text>
<text x="370" y="87" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">best at the test</text>
<text x="505" y="87" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">update?</text>
<text x="320" y="352" text-anchor="middle" font-size="12.5" fill="#059669">six rows, one per pass — the two shaded updates close the walk at best = 88, position 5</text>
</svg>`
}

// The symbol gallery: the six-symbol flowchart census collected, each symbol
// in its census shape with its name and its one-line job.
function alg15SymbolGallerySvg(): string {
  return `<svg viewBox="0 0 660 440" role="img" aria-label="The six flowchart census symbols with their names and jobs" font-family="ui-sans-serif, system-ui, sans-serif">
<line x1="35" y1="154" x2="625" y2="154" stroke="#94a3b8" stroke-width="1" opacity="0.5"/>
<line x1="35" y1="294" x2="625" y2="294" stroke="#94a3b8" stroke-width="1" opacity="0.5"/>
<line x1="330" y1="24" x2="330" y2="424" stroke="#94a3b8" stroke-width="1" opacity="0.5"/>
<rect x="125" y="38" width="110" height="34" rx="17" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<text x="180" y="59" text-anchor="middle" font-size="12" fill="#1e293b">START / STOP</text>
<text x="180" y="110" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">TERMINAL · rounded rectangle</text>
<text x="180" y="128" text-anchor="middle" font-size="12" fill="#64748b">starts and stops the flow</text>
<rect x="410" y="38" width="140" height="40" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>
<text x="480" y="62" text-anchor="middle" font-size="12" fill="#1e293b">best = R[i]</text>
<text x="480" y="110" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">PROCESS · rectangle</text>
<text x="480" y="128" text-anchor="middle" font-size="12" fill="#64748b">assignment and computation</text>
<polygon points="95,178 265,178 245,218 75,218" fill="#e2e8f0" stroke="#7c3aed" stroke-width="2"/>
<text x="170" y="202" text-anchor="middle" font-size="12" fill="#1e293b">READ / OUTPUT</text>
<text x="180" y="250" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">INPUT / OUTPUT · parallelogram</text>
<text x="180" y="268" text-anchor="middle" font-size="12" fill="#64748b">data crossing the boundary</text>
<polygon points="480,174 565,204 480,234 395,204" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/>
<text x="480" y="208" text-anchor="middle" font-size="12" fill="#1e293b">R[i] &gt; best ?</text>
<text x="480" y="250" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">DECISION · diamond</text>
<text x="480" y="268" text-anchor="middle" font-size="12" fill="#64748b">one flow in, two flows out</text>
<line x1="110" y1="318" x2="110" y2="362" stroke="#64748b" stroke-width="2"/>
<polygon points="110,370 106,360 114,360" fill="#64748b"/>
<line x1="150" y1="340" x2="216" y2="340" stroke="#64748b" stroke-width="2"/>
<polygon points="224,340 214,336 214,344" fill="#64748b"/>
<text x="180" y="390" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">FLOW LINES · arrows</text>
<text x="180" y="408" text-anchor="middle" font-size="12" fill="#64748b">carry execution downward or rightward</text>
<circle cx="450" cy="336" r="16" fill="#e2e8f0" stroke="#059669" stroke-width="2"/>
<text x="450" y="341" text-anchor="middle" font-size="13" fill="#1e293b">a</text>
<circle cx="510" cy="336" r="16" fill="#e2e8f0" stroke="#059669" stroke-width="2"/>
<text x="510" y="341" text-anchor="middle" font-size="13" fill="#1e293b">a</text>
<text x="480" y="390" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">CONNECTOR · small circle</text>
<text x="480" y="408" text-anchor="middle" font-size="12" fill="#64748b">continues a broken chart at its twin</text>
</svg>`
}

export const blocks15b: Block[] = [
  {
    kind: 'para',
    text: 'Before the hunt goes under the auditor’s lamp, collect the symbol census into one panel. The gallery below is the mark-scheme list, drawn out: each of the six symbols in its census shape, with its name and its one-line job. Keep it beside you for the rest of the seat. And on exam day? Reproduce it in the margin before a question can catch you mixing a rectangle with a terminal.',
  },
  {
    kind: 'figure',
    caption: 'The flowchart symbol census, collected: the rounded TERMINAL, the PROCESS rectangle, the INPUT/OUTPUT parallelogram, the DECISION diamond — one flow in, two flows out — the FLOW LINES drawn downward and rightward, and the small-circle CONNECTOR that continues a broken chart at its twin. Six shapes, six jobs — learn them as a set.',
    svg: alg15SymbolGallerySvg(),
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Drawing to the mark',
    text: 'Exam questions that ask you to draw a flowchart mark the shapes themselves. A decision drawn as a rectangle loses the mark, even if the question inside is right. A decision with three exit lines loses it too — the census says exactly one flow in and two out. Draw the parallelogram visibly slanted; a slumped rectangle reads as a process. And label the flow lines that leave a diamond, always with the question’s two possible answers — yes and no. Draw the shapes the census names, and the marks are yours.',
  },
  { kind: 'heading', text: 'The trace table: an audit that runs on paper' },
  {
    kind: 'para',
    text: 'The trace table is the seat’s engine, and it is almost embarrassingly simple. It is a table whose header row carries the identifiers. It writes one row per iteration of the loop. Its cells carry the variable VALUES at that step. No computer is involved — the table executes the algorithm with a pencil, the way you might play teacher with your own exercise book. That is exactly why examiners love it. A completed trace table proves you can EXECUTE a procedure, not merely read one. And it is why engineers love it too. The same table, kept beside real code, is the oldest debugging tool in the discipline.',
  },
  {
    kind: 'para',
    text: 'Here is the FLOOD-PEAK trace over the seven readings. The initialisation happens before any row: best = R[1] = 23 at position 1. Then six rows follow, one per pass of the loop, and the engine’s walk is pinned row by row below. Read each row as a moment. i names the pass. R[i] is the reading that pass examines. best is the champion carried INTO that test. The flag says whether the pass rewrites the champion. The flag column is the table’s heartbeat — it is BOOLEAN by the type census, True exactly when the comparison succeeds.',
  },
  {
    kind: 'table',
    caption: 'The engine’s trace table for FLOOD-PEAK: six rows, one per pass, closing at best = 88 at position 5.',
    head: ['i', 'R[i]', 'best at the test', 'update?'],
    rows: [
      ['2', '71', '23', 'True'],
      ['3', '45', '71', 'False'],
      ['4', '9', '71', 'False'],
      ['5', '88', '71', 'True'],
      ['6', '56', '88', 'False'],
      ['7', '34', '88', 'False'],
    ],
  },
  {
    kind: 'figure',
    caption: 'The trace table drawn as a grid: the header carries the identifiers (i, R[i], best, update); one row per pass of the loop; the best column shows the champion carried into each test. The two shaded update rows — i = 2 and i = 5 — are the only rows whose comparison succeeds. The walk closes at best = 88 at position 5.',
    svg: alg15TraceTableSvg(),
  },
  {
    kind: 'para',
    text: 'The same six rows come out whichever expression you execute — and that claim deserves a sentence of proof by demonstration. Trace the flowchart instead of the pseudocode. The guard diamond passes you to the comparison diamond six times. The yes branch is taken exactly twice. The champion changes on exactly those two visits. Now trace the English sentence with a finger on the readings. “Keep the largest seen so far” makes you write 23, then 71, then hold, hold, then 88, then hold, hold. The notation changed three times. The table never noticed. That indifference is the audit trail’s power, and it is why the closing section can compare the three expressions with one table rather than three.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The table traced, row by row',
    steps: [
      'Take: before any row, the initialisation gives best = R[1] = 23 and bestPos = 1. The counted loop opens at i = 2.',
      'So, row i = 2 tests R[2] = 71 against best = 23. 71 beats 23, the flag reads True, and the champion is rewritten to 71 at position 2.',
      'Now, rows i = 3 and i = 4 test 45 and 9 against the new champion 71. Both fail. Both flags read False, and the best column simply repeats 71.',
      'Check: row i = 5 tests R[5] = 88 against 71. 88 beats it. The flag reads True, and the champion becomes 88 at position 5 — the walk’s second and last update.',
      'Hence, rows i = 6 and i = 7 test 56 and 34 against 88. Both fail. The counted loop is exhausted after the pass for i = 7, and the table closes at best = 88 at position 5.',
    ],
    answer: 'best = 88 at position 5 — two updates (i = 2 and i = 5), four holds.',
  },
  {
    kind: 'para',
    text: 'The 9618 census rides the table in a type row — one line of annotation above or below the grid, stating each identifier’s data type. The hunt’s type row is short. The reading, the champion, the position and the counter are all INTEGER, and the flag alone is BOOLEAN. The type row is not decoration. It is a promise about what each column may legally contain. When an exercise later asks you to trace a variant, the type row speaks first. Before you write a single cell, it tells you whether a column holds counts, positions or flags.',
  },
  {
    kind: 'table',
    caption: 'The type row that rides the trace table — four INTEGER columns and one BOOLEAN flag.',
    head: ['identifier', 'R[i]', 'best', 'bestPos', 'i', 'update'],
    rows: [['type', 'INTEGER', 'INTEGER', 'INTEGER', 'INTEGER', 'BOOLEAN']],
  },
  {
    kind: 'para',
    text: 'Now the payoff that makes the trace table more than an exam trick: its rows are the evidence the invariant proofs of seat 1.2 feed on. Consider the invariant of this hunt. At the start of pass i, best is the largest of the readings examined so far — of R[1..i-1] in symbols. The initialisation makes the claim true before the first pass, because a one-reading table is trivially maximal — seat 1.2’s INITIALIZATION step. Every row of the table then checks the MAINTENANCE step. The champion either holds or is rewritten. Either way, the claim survives into the next pass with one more reading examined. And the TERMINATION step lands with the pass for i = 7 done, when the champion is the largest of all seven readings. So the trace table is a proof audit with the numbers left in. Six rows of maintenance checks, and a closing pair: best = 88 at position 5.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Four ways a trace table loses marks',
    text: 'One: heading the columns with values instead of identifiers — the header must carry names. Two: mixing moments — our table records the champion carried into the test. A table that sometimes records the value after the update cannot be audited. So pick the moment the header names, and stay there. Three: skipping the hold rows — the four False rows are not padding; they are the audit’s point. Four: forgetting the initialisation that precedes the rows. And a fifth discipline rides along: the type row annotates the grid. Leave it off, and a later reader cannot tell a position from a flag.',
  },
  {
    kind: 'para',
    text: 'A quick self-check belongs in your routine. Count the True rows. Ask whether each one actually rewrote the champion. Count the False rows. Ask whether the champion really held. Then close the loop on the evidence. The final champion must have arrived on the last True row. And its position must match the bestPos you report. Here 88 entered at i = 5, and nothing after it beat 88 — so the close is consistent. A table that closes inconsistently — a final champion no row explains — is telling you the walk was copied rather than executed. Examiners set exactly that trap. Do the check, and the trap stays shut.',
  },
  {
    kind: 'para',
    text: 'It is worth saying who keeps trace tables outside the exam hall. The code reviewer walks a changed loop through a handful of rows before approving it. The debugging engineer builds one the moment a loop misbehaves. The row where the flag reads the wrong way is usually the row that names the bug. And the algorithms student — which is you — uses the table to see the invariant move. Each row is the induction step of seat 1.2 wearing numbers. The table is the cheapest execution environment in computer science — pencil-priced. And it is the only one whose every intermediate state you can see at once.',
  },
]

// ---------------------------------------------------------------------------
// seat 15 part part-alg15-c.ts
// ---------------------------------------------------------------------------

// ── Figure builder ─────────────────────────────────────────────────────────
// The three expressions compared: the English sentence, the five pseudocode
// lines and the flowchart symbols in aligned rows — each pseudocode line
// beside the symbol that executes it, all audited by the same trace rows.
function alg15ThreeExpressionsSvg(): string {
  return `<svg viewBox="0 0 680 470" role="img" aria-label="The same maximum-finding algorithm expressed in English, pseudocode and flowchart symbols, in aligned rows" font-family="ui-sans-serif, system-ui, sans-serif">
<rect x="12" y="14" width="656" height="30" fill="#e2e8f0"/>
<text x="120" y="34" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">ENGLISH</text>
<text x="330" y="34" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">PSEUDOCODE</text>
<text x="550" y="34" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">FLOWCHART</text>
<line x1="228" y1="14" x2="228" y2="440" stroke="#94a3b8" stroke-width="1" opacity="0.5"/>
<line x1="432" y1="14" x2="432" y2="440" stroke="#94a3b8" stroke-width="1" opacity="0.5"/>
<line x1="12" y1="110" x2="668" y2="110" stroke="#94a3b8" stroke-width="1" opacity="0.5"/>
<line x1="12" y1="176" x2="668" y2="176" stroke="#94a3b8" stroke-width="1" opacity="0.5"/>
<line x1="12" y1="242" x2="668" y2="242" stroke="#94a3b8" stroke-width="1" opacity="0.5"/>
<line x1="12" y1="308" x2="668" y2="308" stroke="#94a3b8" stroke-width="1" opacity="0.5"/>
<line x1="12" y1="374" x2="668" y2="374" stroke="#94a3b8" stroke-width="1" opacity="0.5"/>
<text x="120" y="72" text-anchor="middle" font-size="12" fill="#64748b">before the loop: the first</text>
<text x="120" y="88" text-anchor="middle" font-size="12" fill="#64748b">reading is the champion</text>
<text x="246" y="81" font-size="12" fill="#64748b">best = R[1] · bestPos = 1</text>
<rect x="485" y="60" width="130" height="34" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>
<text x="550" y="81" text-anchor="middle" font-size="12" fill="#64748b">best = R[1]</text>
<text x="120" y="138" text-anchor="middle" font-size="12" fill="#1e293b">look at every later</text>
<text x="120" y="154" text-anchor="middle" font-size="12" fill="#1e293b">reading, one at a time</text>
<text x="246" y="147" font-size="12" fill="#94a3b8">1</text>
<text x="268" y="147" font-size="12" fill="#1e293b">for i = 2 to R.length</text>
<polygon points="550,112 660,143 550,174 440,143" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/>
<text x="550" y="147" text-anchor="middle" font-size="12" fill="#1e293b">i ≤ 7 ?</text>
<text x="120" y="204" text-anchor="middle" font-size="12" fill="#1e293b">ask: does this reading</text>
<text x="120" y="220" text-anchor="middle" font-size="12" fill="#1e293b">beat the champion?</text>
<text x="246" y="213" font-size="12" fill="#94a3b8">2</text>
<text x="268" y="213" font-size="12" fill="#1e293b">if R[i] &gt; best</text>
<polygon points="550,178 650,209 550,240 450,209" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/>
<text x="550" y="213" text-anchor="middle" font-size="12" fill="#1e293b">R[i] &gt; best ?</text>
<text x="120" y="279" text-anchor="middle" font-size="12" fill="#1e293b">if so, crown it</text>
<text x="246" y="279" font-size="12" fill="#94a3b8">3</text>
<text x="268" y="279" font-size="12" fill="#1e293b">best = R[i]</text>
<rect x="485" y="258" width="130" height="34" fill="#e2e8f0" stroke="#059669" stroke-width="2"/>
<text x="550" y="279" text-anchor="middle" font-size="12" fill="#1e293b">best = R[i]</text>
<text x="120" y="345" text-anchor="middle" font-size="12" fill="#1e293b">and remember where it stood</text>
<text x="246" y="345" font-size="12" fill="#94a3b8">4</text>
<text x="268" y="345" font-size="12" fill="#1e293b">bestPos = i</text>
<rect x="485" y="324" width="130" height="34" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>
<text x="550" y="345" text-anchor="middle" font-size="12" fill="#1e293b">bestPos = i</text>
<text x="120" y="402" text-anchor="middle" font-size="12" fill="#1e293b">at the end, report the</text>
<text x="120" y="418" text-anchor="middle" font-size="12" fill="#1e293b">champion and its position</text>
<text x="246" y="411" font-size="12" fill="#94a3b8">5</text>
<text x="268" y="411" font-size="12" fill="#1e293b">return (best, bestPos)</text>
<polygon points="475,390 625,390 605,424 455,424" fill="#e2e8f0" stroke="#7c3aed" stroke-width="2"/>
<text x="550" y="411" text-anchor="middle" font-size="12" fill="#1e293b">OUTPUT best</text>
<text x="340" y="462" text-anchor="middle" font-size="12" fill="#64748b">all three audited by the same six trace rows — closing at best = 88, position 5</text>
</svg>`
}

export const blocks15c: Block[] = [
  { kind: 'heading', text: 'Three expressions, one audit trail' },
  {
    kind: 'para',
    text: 'Line the three expressions of the one hunt up side by side. In English: keep the largest reading seen so far, and remember where it stood — a sentence any manager can check in one read. In pseudocode: the five-line loop — the header for i = 2 to R.length, the comparison if R[i] > best, the two updates best = R[i] and bestPos = i, and the return (best, bestPos). As a flowchart: the census symbols of the last section — terminals, a read, processes, two diamonds, a loop-back lane. Three notations, one computation. Whatever the notation, the engine’s trace rows come out identical.',
  },
  {
    kind: 'para',
    text: 'The three notations divide the labour honestly. English is the design language: it argues why the procedure works. The running-best pattern that seat 1.3 first met as the topper hunt wears its shape openly there. But English leaves bounds implicit, and it cannot be executed mechanically. Pseudocode is the working language: every bound explicit, every test written, no machine detail. This book states every algorithm from here forward in the conventions you met above, and chapter 2 will price these very lines step by step. The flowchart is the eye’s language: control flow leaps out — the loop, the branch. That is why small procedures and exam questions love it, and why big algorithms abandon it. A hundred-diamond chart is a wall, not a page.',
  },
  {
    kind: 'para',
    text: 'And the trace table audits all three, because the audit never reads the notation — it executes the procedure. Run the six rows against the English sentence: "keep the largest seen so far" updates exactly on rows i = 2 and i = 5. Run them against the pseudocode: the if fires exactly twice. Run them against the flowchart: the comparison diamond’s yes branch is taken exactly twice. One table, three audits. The same rows then feed the invariant proof of seat 1.2. That is the expression layer’s whole discipline: write precisely in whichever notation the audience reads, and audit always in the table.',
  },
  {
    kind: 'para',
    text: 'Which notation for which reader? The GATE candidate is handed fragments and must read them cold. So the conventions census, the inclusive bound and the short-circuit rule are the reading kit. The 9618 and IB candidate must produce, not just read. So identifiers, arrow assignment, the type row and the drawn census are the writing kit. The working programmer lives in pseudocode at the whiteboard and in trace tables at the desk. And a flowchart? Reach for it when a colleague needs to SEE the loop rather than be told about it. None of these readers is wrong. The notation is chosen for the audience, and the audit is chosen for the truth.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. The three expressions compared',
    steps: [
      'Take: the English expression is one sentence — keep the largest reading seen so far, and remember where it stood. The start and the end are left implicit.',
      'So, the pseudocode expression is the five-line loop: for i = 2 to R.length, if R[i] > best, best = R[i], bestPos = i, return (best, bestPos). The bounds are now pinned, and the updates are now explicit.',
      'Now, the flowchart expression is the symbol walk: the guard diamond i ≤ 7, the comparison diamond R[i] > best, the update process, the loop-back lane. The same control flow, drawn for the eye.',
      'Check: audit all three with the engine’s rows — (2, 71, 23, True), (3, 45, 71, False), (4, 9, 71, False), (5, 88, 71, True), (6, 56, 88, False), (7, 34, 88, False) — the comparison succeeds exactly on rows i = 2 and i = 5.',
      'Hence: whichever expression a reader is given, the audit is the same six rows closing at best = 88 at position 5. The notation changes; the computation does not.',
    ],
    answer: 'one algorithm, three expressions, one audit trail closing at best = 88 at position 5.',
    figures: [
      {
        caption: 'The correspondence panel: the English sentence, the five pseudocode lines and the flowchart symbols in aligned rows. Each pseudocode line sits beside the symbol that executes it, and one shared trace audit closes at best = 88, position 5.',
        svg: alg15ThreeExpressionsSvg(),
      },
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The bridge this seat builds',
    text: 'Backwards, the trace table hands seat 1.2 its evidence: initialisation, maintenance, termination, one row at a time. Forwards, the pseudocode conventions are the language of the rest of the book. Chapter 2 prices these very lines. Chapter 3’s divide-and-conquer will be written in them. Chapter 4’s sorting census and chapter 8’s greedy rules likewise. The GATE line: read a fragment, state what it computes, count its passes. The 9618 and IB line: write the census, draw the census, trace the table. Every one of those is a direct answer rehearsed in this seat.',
  },
  {
    kind: 'list',
    items: [
      'the pseudocode conventions — indentation, the inclusive for, while and repeat–until, multiple assignment, locality, A[i] and A.length, pass by value, return, the unchecked index, short-circuit AND and OR',
      'the 9618 census — identifiers, the assignment arrow, constants, variables, the five data types, the three control structures',
      'the flowchart census — terminal, process, input/output, decision, flow lines, connector',
      'the trace table — identifiers in the header, one row per pass, values at the step, the type row riding along',
      'the three expressions — English to design, pseudocode to specify, flowchart to show the eye — and one audit trail for all three',
    ],
  },
  {
    kind: 'para',
    text: 'The seat closes where the chapter began. An algorithm is a procedure precise enough to be executed without guessing. The expression layer is where that precision is manufactured. Seat 1.1 asked what an algorithm is. Seat 1.2 asked how to prove one correct. Seats 1.3 and 1.4 asked how to think about and model one. This seat wrote the answer down. The chapter review collects the whole toolkit. And the trace table you can now build by hand is the instrument every later proof quietly leans on. Pencil-priced. Notation-blind. Honest all the way down.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'In this book’s pseudocode, the header for i = 2 to R.length with R.length = 7 runs the body for which values of i?',
        options: [
          'i = 2, 3, 4, 5, 6 — the upper bound excluded',
          'i = 1, 2, 3, 4, 5, 6, 7 — every reading, including the first',
          'i = 2, 3, 4, 5, 6, 7 — both bounds inclusive',
          'i = 2, 3, 4, 5, 6, 7, 8 — one past the bound',
          'i = 7, 6, 5, 4, 3, 2 — the reverse order',
        ],
        answer: 2,
        explain: 'The convention counts both ends. For i = 2 to R.length with R.length = 7, the body runs for i = 2, 3, 4, 5, 6 and 7 — six passes, exactly the six rows of the engine’s trace table. Option 0 stops one short: it would never examine the seventh reading, 34, and a peak hiding on the last day would be missed. Option 1 starts too early: the initialisation has already crowned R[1] = 23, so the comparison loop begins at i = 2. Option 3 runs one past the end: R[8] does not exist. With the index unchecked, the error belongs to the caller — the honesty convention of the census. Option 4 quotes the downto direction. That is a real convention — but the keyword to counts upward.',
      },
      {
        q: 'In Cambridge 9618 pseudocode, which line assigns the reading to the champion?',
        options: [
          'best = R[i]',
          'R[i] ← best',
          'update ← TRUE',
          'best ← R[i] > best',
          'best ← R[i]',
        ],
        answer: 4,
        explain: '9618 assignment is the left arrow (or the := pair), so the last option loads the reading into the champion. The first option uses the equals sign, which the 9618 census reserves for comparison — in that dialect the line tests rather than loads. The second points the arrow backwards: it would overwrite the reading with the old champion and destroy the data. The third assigns to the update flag. It records that something happened, while leaving best untouched. The fourth would load the TRUE or FALSE result of the comparison into an INTEGER variable — the type row forbids the mixture.',
      },
      {
        q: 'The engine’s trace table row for i = 5 is (5, 88, 71, ?). What does the flag column read, and why?',
        options: [
          'False, because the champion 71 already beats 88',
          'True, because the flag is true on every row that reads a new value',
          'False, because the flag only fires on the first update of the walk',
          'True, because 88 > 71 rewrites the champion and its position',
          'it cannot be known without also tracing bestPos',
        ],
        answer: 3,
        explain: 'The row’s test is R[5] = 88 against the champion carried into the pass, 71. Since 88 beats 71, the flag reads True. The champion is rewritten to 88 at position 5 — one of exactly two True rows in the walk, alongside i = 2. The first option reverses the comparison. The second invents an every-new-reading rule: rows i = 3, 4, 6 and 7 also read new values, but their comparisons fail, so their flags read False. The third invents a first-update-only rule — the walk updates twice. The fifth asks for bestPos. But the flag depends only on the comparison, and bestPos merely records where the new champion stood.',
      },
      {
        q: 'Which flowchart symbol has exactly one flow in and two flows out?',
        options: [
          'the decision diamond',
          'the terminal',
          'the process rectangle',
          'the input/output parallelogram',
          'the connector',
        ],
        answer: 0,
        explain: 'The decision diamond is the census’s only branching symbol. One flow enters. The question written inside is asked. The two labelled exits — yes and no — carry the two possible answers away. The terminal starts and stops the flow: one line in or out, never two. The process rectangle is straight-line work — one flow in, one flow out. The parallelogram reads or writes data without branching. The connector is a small circle that re-joins a broken flow at its matching twin. It pairs; it does not branch.',
      },
      {
        q: 'The type row that rides the trace table annotates every identifier. Which entry is BOOLEAN?',
        options: [
          'best',
          'i',
          'the update flag',
          'the reading R[i]',
          'bestPos',
        ],
        answer: 2,
        explain: 'The flag column records exactly one of TRUE and FALSE — True on the two update rows i = 2 and i = 5, False on the other four. That two-valued behaviour is the BOOLEAN type’s whole census. The reading R[i], the champion best, the position bestPos and the counter i are all whole numbers. They run 23 through 88, and position 5 at the close. So the type row marks every one of them INTEGER.',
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
            q: 'Name the six-symbol flowchart census — each symbol’s shape and its job — the way a mark scheme expects it.',
            solution: [
              'Take: the TERMINAL is the rounded rectangle. It starts and stops the flow — START and STOP live in it.',
              'So, the PROCESS is the plain rectangle. It carries assignment and computation — best = R[i] lives here.',
              'Now, INPUT/OUTPUT is the parallelogram. Data crosses the procedure’s boundary there — like READ R and OUTPUT best.',
              'Check: the DECISION is the diamond — one flow in and two out, with the question written inside. R[i] > best? is a decision.',
              'Hence: FLOW LINES are the arrows, drawn downward or rightward. The CONNECTOR is the small circle that continues a broken chart at its twin. The six-symbol census is complete.',
            ],
            answer: 'terminal (rounded rectangle), process (rectangle), input/output (parallelogram), decision (diamond), flow lines (arrows), connector (small circle).',
          },
          {
            q: 'Give the 9618 data type of each identifier in the hunt’s type row — R[i], best, bestPos, i and the update flag. Use one value from the walk as evidence.',
            solution: [
              'Take: the readings are whole numbers — 23, 71, 45, 9, 88, 56, 34 — so R[i] is INTEGER.',
              'So, the champion is one of those readings — best = 88 by the close of the walk. INTEGER again.',
              'Now, bestPos is a position in the list — 5 at the close. And i counts the passes. Both are INTEGER too.',
              'Check: the flag is different in kind. It reads True exactly on the two update rows, i = 2 and i = 5, and False on the other four.',
              'Hence: the type row reads INTEGER for R[i], best, bestPos and i, and BOOLEAN for the update flag.',
            ],
            answer: 'INTEGER, INTEGER, INTEGER, INTEGER, BOOLEAN — with best = 88, bestPos = 5 and the flag True at i = 2 and i = 5.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Rewrite the hunt in 9618 style: self-documenting identifiers, arrow assignment, and the census’s counted loop form. Keep the same six passes.',
            solution: [
              'Take: 9618 assignment takes the arrow, so the initialisation becomes best ← R[1] and bestPos ← 1.',
              'So, the counted loop is the census’s for–to–next form: for i ← 2 to 7 … next i. Both bounds are inclusive, as before.',
              'Now, the selection is IF–THEN: if R[i] > best then best ← R[i] and bestPos ← i. No update line is needed when the test fails.',
              'Check: the passes are unchanged — i runs 2, 3, 4, 5, 6, 7. Six passes over the same seven readings.',
              'Hence: the dialect changed; the computation did not. The run still closes at best = 88 at position 5.',
            ],
            answer: 'best ← R[1]; bestPos ← 1; for i ← 2 to 7: if R[i] > best then best ← R[i]; bestPos ← i; next i — six passes, closing at best = 88 at position 5.',
          },
          {
            q: 'The summation variant: replace the comparison and the update with total ← total + R[i], and start total from the first reading. Trace the run over the same seven readings and give the closing total.',
            solution: [
              'Take: the initialisation gives total = R[1] = 23 before any pass. The loop opens at i = 2.',
              'So, pass i = 2 adds the reading 71: total = 23 + 71 = 94.',
              'Now, the middle passes climb: i = 3 gives 94 + 45 = 139. i = 4 gives 139 + 9 = 148. i = 5 gives 148 + 88 = 236.',
              'Check: the last two passes close the walk. i = 6 gives 236 + 56 = 292. i = 7 gives 292 + 34 = 326. Every reading was added exactly once.',
              'Hence: the variant closes at total = 326 — the same six rows, but now every row updates. A flag column would read True all the way down.',
            ],
            answer: 'total = 326, after the running totals 23, 94, 139, 148, 236 and 292.',
            figures: [
              {
                caption: 'The summation variant’s trace grid: the running total after each of the six passes — 23 before the loop, then 94, 139, 148, 236, 292, closing at 326. Every row is an update row.',
                svg: `<svg viewBox="0 0 560 344" role="img" aria-label="Trace grid of the summation variant with running totals 94, 139, 148, 236, 292 and 326" font-family="ui-sans-serif, system-ui, sans-serif">
<text x="280" y="30" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">the summation variant — one row per pass</text>
<text x="280" y="50" text-anchor="middle" font-size="12" fill="#64748b">before the loop: total = R[1] = 23</text>
<rect x="90" y="252" width="380" height="32" fill="#059669" fill-opacity="0.12"/>
<line x1="90" y1="60" x2="470" y2="60" stroke="#94a3b8" stroke-width="1"/>
<line x1="90" y1="92" x2="470" y2="92" stroke="#94a3b8" stroke-width="1"/>
<line x1="90" y1="124" x2="470" y2="124" stroke="#94a3b8" stroke-width="1"/>
<line x1="90" y1="156" x2="470" y2="156" stroke="#94a3b8" stroke-width="1"/>
<line x1="90" y1="188" x2="470" y2="188" stroke="#94a3b8" stroke-width="1"/>
<line x1="90" y1="220" x2="470" y2="220" stroke="#94a3b8" stroke-width="1"/>
<line x1="90" y1="284" x2="470" y2="284" stroke="#94a3b8" stroke-width="1"/>
<line x1="90" y1="60" x2="90" y2="284" stroke="#94a3b8" stroke-width="1"/>
<line x1="160" y1="60" x2="160" y2="284" stroke="#94a3b8" stroke-width="1"/>
<line x1="290" y1="60" x2="290" y2="284" stroke="#94a3b8" stroke-width="1"/>
<line x1="470" y1="60" x2="470" y2="284" stroke="#94a3b8" stroke-width="1"/>
<rect x="90" y="60" width="380" height="32" fill="#e2e8f0" fill-opacity="0.85"/>
<text x="125" y="81" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">i</text>
<text x="225" y="81" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">R[i]</text>
<text x="380" y="81" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">total after the pass</text>
<text x="125" y="112" text-anchor="middle" font-size="12.5" fill="#1e293b">2</text>
<text x="225" y="112" text-anchor="middle" font-size="12.5" fill="#1e293b">71</text>
<text x="380" y="112" text-anchor="middle" font-size="12.5" fill="#1e293b">94</text>
<text x="125" y="144" text-anchor="middle" font-size="12.5" fill="#1e293b">3</text>
<text x="225" y="144" text-anchor="middle" font-size="12.5" fill="#1e293b">45</text>
<text x="380" y="144" text-anchor="middle" font-size="12.5" fill="#1e293b">139</text>
<text x="125" y="176" text-anchor="middle" font-size="12.5" fill="#1e293b">4</text>
<text x="225" y="176" text-anchor="middle" font-size="12.5" fill="#1e293b">9</text>
<text x="380" y="176" text-anchor="middle" font-size="12.5" fill="#1e293b">148</text>
<text x="125" y="208" text-anchor="middle" font-size="12.5" fill="#1e293b">5</text>
<text x="225" y="208" text-anchor="middle" font-size="12.5" fill="#1e293b">88</text>
<text x="380" y="208" text-anchor="middle" font-size="12.5" fill="#1e293b">236</text>
<text x="125" y="240" text-anchor="middle" font-size="12.5" fill="#1e293b">6</text>
<text x="225" y="240" text-anchor="middle" font-size="12.5" fill="#1e293b">56</text>
<text x="380" y="240" text-anchor="middle" font-size="12.5" fill="#1e293b">292</text>
<text x="125" y="272" text-anchor="middle" font-size="12.5" fill="#1e293b">7</text>
<text x="225" y="272" text-anchor="middle" font-size="12.5" fill="#1e293b">34</text>
<text x="380" y="272" text-anchor="middle" font-size="12.5" font-weight="600" fill="#059669">326</text>
<text x="280" y="320" text-anchor="middle" font-size="12.5" fill="#059669">every row updates — the walk closes at total = 326</text>
</svg>`,
              },
            ],
          },
          {
            q: 'The minimum variant: flip the comparison to R[i] < best. Give the trace table’s rows for i = 2 through 7, and the closing (best, bestPos).',
            solution: [
              'Take: the initialisation is unchanged — best = 23 at position 1. Only the test flips to less-than.',
              'So, row i = 2 tests 71 against 23, and row i = 3 tests 45 against 23. Both fail. Both flags read False. The champion holds.',
              'Now, row i = 4 tests 9 against 23. 9 is smaller, the flag reads True, and the champion becomes 9 at position 4 — this walk’s single update.',
              'Check: rows i = 5, 6 and 7 test 88, 56 and 34 against the new champion 9. All fail. All flags False.',
              'Hence: the mirror walk closes at best = 9 at position 4 — one update where the maximum hunt had two.',
            ],
            answer: 'rows (2, 71, 23, False), (3, 45, 23, False), (4, 9, 23, True), (5, 88, 9, False), (6, 56, 9, False), (7, 34, 9, False) — closing at best = 9 at position 4.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Rewrite the hunt’s loop with repeat–until, with the test written after the body. What does the trace table say about the two versions? And why must the test be phrased as an exit condition?',
            solution: [
              'Take: the counted header becomes an explicit counter — i = 2 before the loop, and i = i + 1 inside the body. Why? repeat–until has no counter of its own.',
              'So, the body runs first: comparison, update if beaten, increment. Only then is the test asked — until i > 7.',
              'Now, the exit fires after the pass for i = 7, when i = 8 and 8 > 7 holds. That is exactly where the counted loop exhausted itself.',
              'Check: the trace rows are identical — (2, 71, 23, True), (3, 45, 71, False), (4, 9, 71, False), (5, 88, 71, True), (6, 56, 88, False), (7, 34, 88, False) — because the same body executed the same six times.',
              'Hence: one audit trail serves both notations. The test must be an exit condition. repeat–until leaves when the test turns true — the opposite sense of the while guard i ≤ 7.',
            ],
            answer: 'repeat the body (if R[i] > best then update; i = i + 1) until i > 7 — the same six rows, closing at best = 88 at position 5.',
            figures: [
              {
                caption: 'The repeat–until shape: the body processes run first, and the exit diamond i > 7 sits below them. The no lane loops back up — a post-test loop, the opposite sense of the while guard.',
                svg: `<svg viewBox="0 0 460 352" role="img" aria-label="Mini flowchart of a repeat-until loop with the test diamond after the body and a loop-back lane" font-family="ui-sans-serif, system-ui, sans-serif">
<defs><marker id="a15ruArrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#64748b"/></marker></defs>
<text x="230" y="26" text-anchor="middle" font-size="12" fill="#64748b">enter with best = R[1], bestPos = 1, i = 2</text>
<line x1="230" y1="32" x2="230" y2="50" stroke="#64748b" stroke-width="1.5" marker-end="url(#a15ruArrow)"/>
<rect x="120" y="52" width="220" height="48" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
<text x="230" y="72" text-anchor="middle" font-size="12" fill="#1e293b">if R[i] &gt; best</text>
<text x="230" y="90" text-anchor="middle" font-size="12" fill="#1e293b">update best and bestPos</text>
<line x1="230" y1="100" x2="230" y2="114" stroke="#64748b" stroke-width="1.5" marker-end="url(#a15ruArrow)"/>
<rect x="145" y="116" width="170" height="36" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>
<text x="230" y="138" text-anchor="middle" font-size="12" fill="#1e293b">i = i + 1</text>
<line x1="230" y1="152" x2="230" y2="166" stroke="#64748b" stroke-width="1.5" marker-end="url(#a15ruArrow)"/>
<polygon points="230,168 316,214 230,260 144,214" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/>
<text x="230" y="218" text-anchor="middle" font-size="12" fill="#1e293b">i &gt; 7 ?</text>
<text x="330" y="204" text-anchor="middle" font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">yes: exit</text>
<polyline points="316,214 400,214 400,296" fill="none" stroke="#64748b" stroke-width="1.5" marker-end="url(#a15ruArrow)"/>
<polyline points="230,260 230,282 70,282 70,76 118,76" fill="none" stroke="#64748b" stroke-width="1.5" marker-end="url(#a15ruArrow)"/>
<text x="150" y="302" text-anchor="middle" font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">no — run the body again</text>
<text x="230" y="338" text-anchor="middle" font-size="12" fill="#64748b">repeat–until: the test sits after the body</text>
</svg>`,
              },
            ],
          },
          {
            q: 'The conventions say AND is short-circuiting, and the index is not checked. For the guard i ≤ R.length AND R[i] > best with R.length = 7, explain what happens at i = 8. And what would change if the conjuncts were swapped?',
            solution: [
              'Take: at i = 8 the first conjunct reads 8 ≤ 7, which is false. And a false first conjunct already decides an AND.',
              'So, the short-circuit rule skips the second conjunct entirely. R[8] is never examined, and no out-of-range access happens.',
              'Now, had the conjuncts been swapped, R[i] > best would be asked first. That is an access to R[8] — one past the seven readings.',
              'Check: the conventions are honest about this. The index is not checked against the bound, and the caller owns the error the swapped guard would cause.',
              'Hence: the guard as written is safe by order. The cheap test that can fail first protects the access that must not. That is the standard shape of a loop guard in this book.',
            ],
            answer: 'the first conjunct is false at i = 8, so the short-circuit AND never examines R[8]; swapped, the out-of-range access would be the caller’s error.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 1R part part-alg1R-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 65 · algorithms ch.1 · seat 1.R ‘Unit 1 Completion Review’  */
/*  part A — the concept-map SVG builder (DLD slate palette) + the     */
/*  first third of the lesson blocks: the unit census, the concept    */
/*  map with Illustration 1, and the definition bloodline.             */
/* ------------------------------------------------------------------ */

/* Body figure — the unit concept map: five station cards (one per
   seat, each carrying its census and its flagship) joined by four
   named edges — each edge owned by its seat — plus the return edge
   from the trace table’s audit back to the invariant proofs. */
function alg1RConceptMapSvg(): string {
  const stations = [
    { tag: '1.1 · WHAT IT OWES', cargo: 'the definition census: finite · definite · input · output · effective', flagship: 'flagship: the shelf hunt — 16 looks vs 5' },
    { tag: '1.2 · WHY IT MUST BE PROVEN', cargo: 'induction · invariants · contradiction · counterexamples', flagship: 'flagship: the sort walk — 12 comparisons, 10 shifts' },
    { tag: '1.3 · MADE COMPUTABLE', cargo: 'decompose · pattern recognition · abstraction', flagship: 'flagship: the topper hunt — Sara, 439 of 500' },
    { tag: '1.4 · STORIES TO STRUCTURES', cargo: 'the objects shelf: permutations to strings', flagship: 'flagship: 4 films of 8 — against the 2-film trap' },
    { tag: '1.5 · WRITTEN DOWN', cargo: 'pseudocode · flowcharts · trace tables', flagship: 'flagship: the trace table closes at 88, position 5' },
  ]
  const edges = [
    { l1: 'the claim must be earned —', l2: 'seat 1.2 owns the proof' },
    { l1: 'shape the problem first —', l2: 'seat 1.3 owns the shaping' },
    { l1: 'the kept detail is an object —', l2: 'seat 1.4 owns the objects' },
    { l1: 'a structure wants a language —', l2: 'seat 1.5 owns the writing' },
  ]
  const y0 = 46
  const cardH = 72
  const gap = 44
  let cards = ''
  for (let i = 0; i < stations.length; i++) {
    const y = y0 + i * (cardH + gap)
    cards += `<rect x="40" y="${y}" width="560" height="${cardH}" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
    cards += `<text x="56" y="${y + 24}" font-size="13" font-weight="700" fill="#1e293b">${stations[i].tag}</text>`
    cards += `<text x="56" y="${y + 43}" font-size="12" fill="#64748b">${stations[i].cargo}</text>`
    cards += `<text x="56" y="${y + 61}" font-size="12" font-weight="700" fill="#059669">${stations[i].flagship}</text>`
  }
  let edgeArt = ''
  for (let i = 0; i < edges.length; i++) {
    const top = y0 + i * (cardH + gap) + cardH
    const bottom = y0 + (i + 1) * (cardH + gap)
    const mid = (top + bottom) / 2
    edgeArt += `<line x1="110" y1="${top + 2}" x2="110" y2="${bottom - 12}" stroke="#2563eb" stroke-width="1.8"/>`
    edgeArt += `<path d="M 105 ${bottom - 13} L 110 ${bottom - 3} L 115 ${bottom - 13} Z" fill="#2563eb"/>`
    edgeArt += `<text x="180" y="${mid - 2}" font-size="12" font-weight="700" fill="#7c3aed">${edges[i].l1}</text>`
    edgeArt += `<text x="180" y="${mid + 14}" font-size="12" fill="#7c3aed">${edges[i].l2}</text>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 600" role="img" aria-label="The unit as one map: five stations — what it owes, why it must be proven, made computable, stories to structures, and written down — joined by four named edges, each owned by its seat, with a return edge carrying the trace table’s audited rows back to the invariant proofs of the second station.">
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">The unit as one map — five stations, the named edges between them</text>
    ${cards}
    ${edgeArt}
    <path d="M 600 546 L 688 546 L 688 198 L 612 198" fill="none" stroke="#059669" stroke-width="1.8"/>
    <path d="M 622 193 L 608 198 L 622 203 Z" fill="#059669"/>
    <text x="698" y="330" font-size="12" font-weight="700" fill="#059669">the return edge, 1.5 to 1.2 —</text>
    <text x="698" y="348" font-size="12" fill="#059669">the trace table’s audited rows</text>
    <text x="698" y="366" font-size="12" fill="#059669">feed the invariant proofs</text>
    <text x="698" y="384" font-size="12" fill="#059669">of the second station</text>
  </g>
</svg>`
}

export const blocks1Ra: Block[] = [
  {
    kind: 'heading',
    text: 'The unit census: five seats, five flagships',
  },
  {
    kind: 'para',
    text: 'A unit closes here, and a closing owes you something an opening never could. It owes you the whole ground, seen at once. Five lessons ago, **algorithm** was a word with a good reputation. Now look behind you. Its definition census stands there. Its proof discipline stands there. Its thinking craft, its modelling shelf and its expression layer stand there too. This review walks that ground again. It does not repeat it. Every witness returns, and this time the entire toolkit sits on the table. So the shelf hunt can be read as a definition. The sort walk can be read as a proof. The festival can be read as a model. The trace table can be read as an audit. All at once — the way an examiner reads them.',
  },
  {
    kind: 'para',
    text: 'The census first, one line per seat. Picture the unit as five helpers, each asking one question. Seat 1.1 asked what an algorithm owes. It answered with the working definition, the five standing properties, and the first priced example: 16 looks against 5 on a sorted shelf. Seat 1.2 asked why a claim must be proven. It answered with the reasoning shelf. That shelf holds **induction** — “true for the first one, and each one pulls up the next”. It holds **loop invariants** — promises a loop keeps on every turn. It holds **contradiction** — a wrong idea tripping over its own feet. And it holds the **counterexample** craft — one small case that breaks a big boast. Seat 1.3 asked how a story is made computable. It answered with the four approaches of **computational thinking**, from decomposition to algorithm design. Seat 1.4 asked how a story becomes a structure. It answered with the modeller’s shelf of **combinatorial objects** — ready-made shapes a story can wear. Seat 1.5 asked how an algorithm is written down. It answered with the expression layer, the writing tools. The **pseudocode** writes steps like a recipe. The **flowchart** draws the same steps as boxes and arrows. The **trace table** audits the run row by row.',
  },
  {
    kind: 'para',
    text: 'Each seat closed on an engine-verified **flagship** — a worked witness whose every number was computed, not just asserted. A witness is like a receipt: it proves the trip really happened. These five flagships are the unit’s five verdicts. This lesson re-prices them as one census. Learn them as a matched set. Why? Because examinations draw from the set, not from the seats in isolation:',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'The shelf hunt — 16 sorted titles against one wanted call number. The linear scan costs up to 16 looks. The halving scan costs at most 5. Its live range falls $16 \\to 8 \\to 4 \\to 2 \\to 1$.',
      'The invariant walk — the array [47, 33, 91, 28, 55, 12] sorted key by key under the three-step discipline. The counted price: 12 comparisons and 10 shifts. The walk closes at [12, 28, 33, 47, 55, 91].',
      'The topper hunt — 40 students scored in five subjects each. The story decomposes into four subproblems. It abstracts to (name, total) pairs: Meera 438, Arjun 433, Sara 439. The topper is Sara with 439 out of 500.',
      'The film festival — 8 films modelled as intervals on a line. The earliest-end-first rule picks 4 of 8: Crimson Tide, Blue Umbrella, Dune Sea, High Tide. The plausible longest-film-first trap picks only 2.',
      'The trace table — the maximum hunt over the readings [23, 71, 45, 9, 88, 56, 34]. Six traced iterations, closing at best = 88 at position 5.',
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'What this review owes you',
    text: 'A review is not a rerun. A rerun walks each seat again, alone. A review re-prices the same witnesses with every tool on the table. And — more important — it names the edges between the seats. The edges were always the point. Watch them: the definition makes the claim. The proof earns it. The thinking shapes it. The model carries it. The expression writes it down. The audit feeds back into the proof. Every number printed here is pinned to the same engine table that verified the unit. So you may trust this census exactly as you trusted the lessons it closes.',
  },
  {
    kind: 'heading',
    text: 'The concept map: five stations, named edges',
  },
  {
    kind: 'para',
    text: 'Draw the unit as a map, and it reads as one sentence. Picture five stations on a bus route. The algorithm idea climbs aboard at the first station. The driver asks: what do you owe? Finiteness, definiteness, input, output and effectiveness — the **five tollgates**, five little gates every recipe must pass. Correctness is promised over every **instance** — one filled-in input, like one filled-in exam paper. The claim walks to the second station. The driver asks: why should I believe you? Induction, loop invariants, contradiction and counterexamples earn the belief. The earned method walks to the third station. The driver asks: how does a story become computable? Decomposition, pattern recognition and abstraction shape it. The shaped problem walks to the fourth station. The driver asks: what are you, exactly? One object from the modeller’s shelf. And the chosen object walks to the fifth station to be written: pseudocode, flowcharts and trace tables.',
  },
  {
    kind: 'figure',
    caption:
      'The unit as one map. Five stations: what it owes (1.1), why it must be proven (1.2), made computable (1.3), stories to structures (1.4), written down (1.5). Four named edges join them, each owned by its seat. The return edge carries the trace table’s audited rows back to the invariant proofs.',
    svg: alg1RConceptMapSvg(),
  },
  {
    kind: 'para',
    text: 'Why do the edges carry names? Because each edge is owned. From 1.1 to 1.2 runs the claim needing a proof. A definition that promises correctness on every instance has written a cheque. Only the reasoning shelf can cash it. From 1.2 to 1.3 runs the shaping edge. Proofs are easiest on problems already decomposed into repeating parts. From 1.3 to 1.4 runs the object edge. Abstraction’s throwaway list decides which combinatorial object the story becomes. From 1.4 to 1.5 runs the language edge. A structure wants to be expressed, audited and timed. And the map carries one return edge. The trace table hands its audited rows back to the invariant proofs. That is why the map is a cycle and not a line.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. One story walks the whole map',
    steps: [
      'Take the unit’s smallest story. Name the class topper among 40 students, each scored in five subjects.',
      'So, at station 1.1 it is a problem — the wish stated in general terms. One filled-in roster is an instance. A solution owes the right topper for every roster, not merely for the convenient ones.',
      'Now, at station 1.3 the story is shaped. It decomposes into four subproblems: read one student’s five marks, total them, keep a running best, compare and update. The per-student repetition is the pattern. Abstraction throws away subject names, roll numbers and seating. It keeps (name, total) pairs: Meera 438, Arjun 433, Sara 439.',
      'Now, at station 1.4 the kept detail is an object. It is a list of (name, total) pairs — the modelling decision itself. At station 1.5 the hunt is written as a five-line pseudocode loop. It is drawn as a flowchart and audited by a trace table. The same running-best walk closed at 88 at position 5 over [23, 71, 45, 9, 88, 56, 34].',
      'Check the return edge. The running-best claim is a loop invariant. The trace table’s rows — update True at 71, update True at 88, False elsewhere — are exactly the evidence the three-step discipline marshals.',
      'Hence one story rides the whole map. Sara tops at 439 out of 500. The trace closes at 88. Both answers are the same running-best pattern wearing two costumes.',
    ],
    answer:
      'One story, five stations. The topper hunt is defined (1.1), shaped (1.3), modelled (1.4), written and audited (1.5), and proven by the running-best invariant (1.2) — the return edge in action.',
  },
  {
    kind: 'para',
    text: 'Notice the two orders the map now wears. The teaching order is the spine, top to bottom: definition, proof, thinking, modelling, expression. Each lesson needed the vocabulary of the one before — that is why it runs this way. The working order is the story’s own. First a wish is stated. Then shaped. Then modelled. Then written. Only then does the audit hand its rows back to the proof. An examiner asks in the teaching order. A practitioner works in the working order.',
  },
  {
    kind: 'heading',
    text: 'The three bloodlines',
  },
  {
    kind: 'para',
    text: 'Maps show stations. Bloodlines show family descent. Here is the family picture of the unit. Its content descends from three ancestors, and every block you have met descends from exactly one. The **definition bloodline** runs from the five properties, through the correctness census, to the technology argument. It answers what an algorithm is and why the word is expensive. The **reasoning bloodline** runs from the invariant walk, through induction and recursion, to contradiction and the counterexample craft. It answers how a claim becomes a theorem. The **expression bloodline** runs from the four thinking approaches, through the objects shelf, to pseudocode, flowcharts and the trace table. It answers how a story becomes a running, auditable artefact. Read the unit by seat, and the bloodlines hide. Read it by bloodline, and the seats interleave. The examinations draw from that second order.',
  },
  {
    kind: 'para',
    text: 'The definition bloodline begins at the working definition itself. An algorithm is a well-defined computational procedure that takes some value, or set of values, as input and produces some value, or set of values, as output — a sequence of computational steps that transforms the input into the output. In five-year-old words: an algorithm is a recipe. You hand it something. It follows exact steps. It hands back the result — every time. The specification may live in English prose, in a program or in hardware. But it must be a precise description of the procedure, never a loose sketch of a hope. From that precision the five tollgates follow:',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The five tollgates, restated',
    text: 'Finiteness — terminates after finitely many steps. Definiteness — each step precisely defined. Input — zero or more values given initially. Output — one or more values produced. Effectiveness — each step basic enough to be carried out exactly, and in finite time. In five-year-old words: a tollgate is a little gate every recipe must pass. Does it end? Is every step clear? What goes in? What comes out? Can each step really be done? The census is Knuth’s, from the opening section of *The Art of Computer Programming*, and every syllabus asks it in this standing order.',
  },
  {
    kind: 'para',
    text: 'The second link is the **correctness census**. An algorithm is correct if, for every input instance, it halts with the correct output. Never merely on the instances that were tried. An incorrect algorithm might not halt at all. Or it might halt with a wrong answer. And the honest footnote stands: an incorrect algorithm can still be useful when its error rate is controlled. The randomized primality preview is the classic case. The third link is the **technology argument**. Computers may be fast, but they are not infinitely fast. Memory may be cheap, but it is not free. So time and space are bounded resources, and **efficiency** — doing the job at a price you can pay — is a technology in its own right. Even on infinitely fast machines you would still need algorithms — to show that your method terminates with the correct answer.',
  },
  {
    kind: 'para',
    text: 'The technology argument was priced on two laptops. The review re-quotes the bill, because chapter 2 will grow it into a theorem. The fast laptop runs 10⁹ steps per second. The slow one runs 10⁸ — a factor of ten. At n = 10,000 the quadratic method costs 100,000,000 steps. That is 0.1 s on the fast machine, 1.0 s on the slow one. The $n \\lg n$ method costs only 130,000 steps — 1.30 ms even on the slow machine. At n = 1,000,000 the gulf becomes a canyon. The quadratic method costs 1,000,000,000,000 steps. On the FAST laptop that is 1,000 s — seventeen minutes. The $n \\lg n$ method costs 19,000,000 steps, or 190 ms on the slow one. The method beats the machine by four orders of magnitude. The price is part of the definition, not an afterthought.',
  },
]

// ---------------------------------------------------------------------------
// seat 1R part part-alg1R-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 65 · algorithms ch.1 · seat 1.R ‘Unit 1 Completion Review’  */
/*  part B — the flagship-census SVG builder (DLD slate palette) + the  */
/*  middle third of the lesson blocks: the reasoning and expression    */
/*  bloodlines, the honest trades recap and Illustration 2.             */
/* ------------------------------------------------------------------ */

/* Body figure — the flagship census: one scored panel row per seat —
   the witness, the counted verdict and a green verdict chip. */
function alg1RFlagshipCensusSvg(): string {
  const rows = [
    { seat: '1.1', name: 'The shelf hunt', witness: 'witness: 16 sorted titles, one wanted call number', verdict: 'linear 16 looks vs halving 5 — the ladder 16 → 8 → 4 → 2 → 1', chip: 'PRICED' },
    { seat: '1.2', name: 'The invariant walk', witness: 'witness: the array [47, 33, 91, 28, 55, 12], key by key', verdict: '12 comparisons, 10 shifts — closing at [12, 28, 33, 47, 55, 91]', chip: 'PROVED' },
    { seat: '1.3', name: 'The topper hunt', witness: 'witness: 40 students, five subjects each', verdict: 'the four CT approaches end at Sara, 439 of 500', chip: 'DECOMPOSED' },
    { seat: '1.4', name: 'The film festival', witness: 'witness: 8 films modelled as intervals on a line', verdict: 'earliest-end picks 4 of 8 — the longest-first trap picks 2', chip: 'MODELLED' },
    { seat: '1.5', name: 'The trace table', witness: 'witness: readings [23, 71, 45, 9, 88, 56, 34]', verdict: 'six iterations close at best = 88, position 5', chip: 'TRACED' },
  ]
  let panels = ''
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i]
    const y = 52 + i * 80
    panels += `<rect x="20" y="${y}" width="900" height="70" rx="10" fill="none" stroke="#334155" stroke-width="1.5"/>`
    panels += `<rect x="32" y="${y + 23}" width="44" height="24" rx="6" fill="#2563eb"/>`
    panels += `<text x="54" y="${y + 39}" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">${r.seat}</text>`
    panels += `<text x="92" y="${y + 26}" font-size="13" font-weight="700" fill="#1e293b">${r.name}</text>`
    panels += `<text x="92" y="${y + 46}" font-size="12" fill="#64748b">${r.witness}</text>`
    panels += `<text x="92" y="${y + 62}" font-size="12" font-weight="700" fill="#d97706">${r.verdict}</text>`
    panels += `<rect x="800" y="${y + 23}" width="108" height="24" rx="12" fill="#059669"/>`
    panels += `<text x="854" y="${y + 39}" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">${r.chip}</text>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 480" role="img" aria-label="The flagship census as a scored panel: the shelf hunt priced at 16 looks versus 5, the invariant walk proved at 12 comparisons and 10 shifts, the topper hunt decomposed to Sara at 439 of 500, the film festival modelled at 4 of 8 films against the trap’s 2, and the trace table audited to a close of 88 at position 5.">
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">The flagship census — five engine-verified verdicts, one scored panel</text>
    ${panels}
    <text x="470" y="462" text-anchor="middle" font-size="12" fill="#64748b">every verdict engine-verified — the panel re-prices the unit in one look</text>
  </g>
</svg>`
}

export const blocks1Rb: Block[] = [
  {
    kind: 'para',
    text: 'The reasoning bloodline begins where a claim is made. It ends where a pretender is broken. Its spine runs invariant → induction → recursion → contradiction → counterexample, walked on live witnesses. The discipline it teaches is the proof census. A proper proof does four things. It states precisely what is being proven. It lists the assumptions taken as true. It chains reasoning from assumptions to statement. And it closes with the tombstone: proofs are useful only when they are honest, crisp arguments, and reasonable-looking algorithms can easily be incorrect.',
  },
  {
    kind: 'para',
    text: 'The spine’s first link is the insertion walk on [47, 33, 91, 28, 55, 12]. Walk it key by key. After 33 the array reads [33, 47, 91, 28, 55, 12]. Inserting 91 moves nothing. After 28 it reads [28, 33, 47, 91, 55, 12]. After 55 it reads [28, 33, 47, 55, 91, 12]. And after 12 it closes at [12, 28, 33, 47, 55, 91]. The engine counts 12 comparisons and 10 element shifts. How? Each while-iteration costs one comparison and one shift together. An insertion that stops interior ends on one failing comparison. One that falls off the left edge costs neither. This count is the seed of chapter 2’s arithmetic. And chapter 4’s sorting census grows from exactly this walk.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The invariant, and the three steps that prove it',
    text: 'At the start of each iteration of the for loop, the subarray A[1..j−1] consists of the elements originally in A[1..j−1] but in sorted order. Initialization — the one-element subarray is trivially sorted. Maintenance — each iteration sorts the new key into the subarray, preserving the invariant for the next iteration. Termination — the loop ends at j = n+1, so the sorted subarray is the entire array; the invariant plus termination yields correctness. In five-year-old words: the invariant is a promise the loop keeps. After every turn, the front part of the array is still sorted. Start sorted. Stay sorted. Finish sorted.',
  },
  {
    kind: 'para',
    text: 'The second link is induction. Picture a row of dominoes. Tip the first one, and each one knocks the next. Induction argues in that shape: true for the first case, and true for k means true for k+1, so true for all. The invariant walk is induction on the iteration count wearing a work uniform. The basis case is initialization. The inductive step is maintenance. Induction also prices the counting itself. The unit’s witness is the sum 1 + 2 + … + 8 = 36. Check it at the basis 1 = 1. The inductive step closes the formula at (k+1)(k+2)/2 — the same closed form that prices a worst-case scan of n items. **Recursion** is induction turned inward. The function calls itself on a smaller piece of the same job. Every recursive description needs its decomposition rules and its basis cases. The empty set for permutations and subsets of nothing. A single vertex for the smallest tree or graph. The triangle for the smallest genuine polygon. And the empty string.',
  },
  {
    kind: 'equation',
    latex: '1 + 2 + 3 + \\cdots + 8 = 36 = \\frac{8 \\times 9}{2}',
    note: 'The engine-computed sum witness. The basis 1 = 1 holds. The inductive step closes the formula at (k+1)(k+2)/2 — the closed form that also prices the worst-case scan of n items.',
  },
  {
    kind: 'para',
    text: 'The third link is contradiction. The game has three moves. Assume the hypothesis false. Derive consequences. Exhibit one consequence that is demonstrably false. Then the wrong idea trips over its own feet. Euclid’s proof that the primes are unbounded is the classic. Assume finitely many primes p1 through pm. Build N as their product. Observe that N + 1 leaves remainder 1 against every listed prime. The licensed conclusion is that N + 1 has a prime factor outside the list. The unit priced the wording on [2, 3, 5, 7, 11, 13]. Here N = 30,030 and N + 1 = 30,031. The engine factors 30,031 = 59 × 509. Composite. The careless reading — “so N + 1 is prime” — dies on exactly this witness. That is why the careful wording is the lesson.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The 30031 wording',
    text: 'For the six primes [2, 3, 5, 7, 11, 13], N = 30,030 and N + 1 = 30,031. Every remainder against the listed primes is 1, so none of them divides it. The licensed conclusion: 30,031 has a prime factor outside the list. The engine’s factorisation — 30,031 = 59 × 509 — shows the composite case is the norm. Any argument claiming more than “a prime factor outside the list” has overstated Euclid. Say only what the argument licenses. That is the whole discipline.',
  },
  {
    kind: 'para',
    text: 'The fourth link is the counterexample craft. When a plausible rule claims to work everywhere, hunt the small decisive instance that breaks it. Then draw it. The unit’s witness is the grid-city courier map. Depot T1 at (0,0). Stops T2(8,0) and T3(16,0) on the top row. B1(4,3), B2(12,3), B3(20,3) on the bottom. Road distances count block by block. The engine walked all 120 tours. The optimum costs 46 blocks along T1 → T2 → T3 → B3 → B2 → B1 → T1. The nearest-neighbour rule — always drive to the nearest unvisited stop — costs 58 blocks along T1 → B1 → T2 → B2 → T3 → B3 → T1. The zigzag rides five 7-block diagonals. It strands the van at B3 and forces a 23-block return. A rule that looks like thrift and prices like waste: that is what a counterexample is for.',
  },
  {
    kind: 'para',
    text: 'The expression bloodline carries a story from a wish to a running, auditable artefact, in four links. The first is the thinking. **Decomposition** breaks the problem into smaller subproblems. **Pattern recognition** spots similarities among the subproblems and with solved problems. **Abstraction** strips detail to keep only what matters. **Algorithm design** assembles the ordered steps that solve it. Three preparers, one destination. The class-topper story paid the toll. It split into four subproblems: read one student’s five marks, total them, keep a running best, compare and update. The first three repeat per student — that repetition is the pattern. And the roster abstracts to (name, total) pairs that close at Sara, 439 out of 500.',
  },
  {
    kind: 'para',
    text: 'The second link is the objects shelf: permutations, subsets, trees, graphs, points, polygons, strings and sets. Choosing the object IS the modelling decision — priced before any algorithm is chosen. The film festival modelled its 8 films with (start, end) hours as intervals on a line. The **earliest-end rule** — book the film that ends first, discard the clashes, repeat — picked Crimson Tide, Blue Umbrella, Dune Sea and High Tide — 4 of 8. The plausible longest-film-first trap managed only Granite Peak and High Tide. Two films, with the 6-hour epic eating the afternoon whole. The exam-clash story modelled 5 students, each enrolled in two of four subjects, as a **graph** — dots joined by lines. Subject vertices. One edge per shared student. Five edges — and the two triangles that force three exam slots. The courier’s day modelled as a **permutation** question — one ordering of things. 120 orderings at 6 stops, brute-forceable. At 50 stops the count is already 254,251,200.',
  },
  {
    kind: 'para',
    text: 'The third link is the writing, and the house pseudocode is the book’s working language. Here is its grammar. Indentation marks block structure. The loop header “for j = 2 to A.length” iterates inclusive of the bound, with downto as the reverse. while and repeat-until are named. x = y = expression is a legal multiple assignment. Variables are local to procedures. Arrays index as A[i], with dot-attributes as in A.length. Parameters are passed by value. return transfers control back. AND and OR short-circuit. And the index honesty stands: the index is not checked against A.length — the caller is responsible. The Cambridge 9618 census rides alongside. Identifiers self-document, are case-sensitive, and never start with a digit. Assignment takes := or the left arrow, never the comparison equals. Constants and variables are distinct. The data types are INTEGER, REAL, CHAR, STRING and BOOLEAN. And the three control structures: sequence, selection (IF-THEN-ELSE, CASE), iteration (while-endwhile, repeat-until, for-to-next).',
  },
  {
    kind: 'algorithm',
    title: 'The running-best hunt, in the house pseudocode',
    lines: [
      { code: 'BEST-OF(R)', note: 'R holds the readings. The hunt returns the largest.' },
      { code: 'best = R[1]', note: 'initialization — the first reading is the best so far.' },
      { code: 'for i = 2 to R.length', note: 'the for header iterates inclusive of the bound.' },
      { code: '    if R[i] > best', note: 'the comparison.' },
      { code: '        best = R[i]', note: 'the update — the two lines the trace table watches.' },
      { code: 'return best', note: 'over the unit’s readings the return is 88.' },
    ],
    note: 'Five lines — the unit’s smallest complete algorithm. It is the same walk the flowchart draws and the trace table audits. Six iterations, two updates, the close at 88, position 5.',
  },
  {
    kind: 'para',
    text: 'The fourth link is the audit. The flowchart census is six symbols. The terminal (rounded rectangle) for start and stop. The process (rectangle) for assignment and computation. Input/output as the parallelogram. The decision as a diamond with one flow in and two out. Flow lines drawn downward or rightward by convention. And the small circle connector for page breaks. The unit’s discipline was to express ONE algorithm three ways. The maximum hunt in English as “keep the largest seen so far”. In the five-line pseudocode above. And in a flowchart of terminal, loop-decision diamond and update process. Then run any of the three through the trace table. The trace census: identifiers in the header, one row per iteration, the columns carrying the variable values after the step. The unit’s table ran six iterations over [23, 71, 45, 9, 88, 56, 34]. It updated twice — at 71 and at 88. It closed with best = 88 at position 5. Reading, best and i are typed INTEGER. The update flag is BOOLEAN. The audit is the return edge. The table’s rows are the evidence the invariant proofs marshal.',
  },
  {
    kind: 'heading',
    text: 'The honest trades recap',
  },
  {
    kind: 'para',
    text: 'Every seat paid for something with something else. A completion review is where the bills are read aloud. Why? Because a trade you cannot name is a trade you will make again by accident. The unit priced four trades. The table states them at a glance. Then the paragraphs argue them one by one:',
  },
  {
    kind: 'table',
    caption: 'The unit’s four honest trades — the rule that sounds good, the honest answer, and the price each paid',
    head: ['The trade', 'The plausible rule', 'The honest answer', 'The price'],
    rows: [
      ['Scan or halve', 'always halve — it looks faster', 'the halving hunt demands a sorted shelf; the linear scan demands nothing', '16 looks vs 5 — on 8 titles, 8 vs 4'],
      ['Nearest neighbour', 'always drive to the nearest unvisited stop', 'the optimum walks the top row first and pays 46 blocks', 'the rule pays 58 — the 23-block return'],
      ['Longest film first', 'book the longest films to fill the day', 'the earliest-end rule keeps every ending early', '2 films vs 4 of 8 — the 6-hour epic eats the day'],
      ['Keep or discard', 'keep every detail, just in case', 'keep only (name, total) pairs — enough to find the topper', 'subject names, roll numbers and seating discarded'],
    ],
  },
  {
    kind: 'para',
    text: 'The first trade is simplicity against the ceiling. The linear scan is the cheaper method to own. No precondition. No maintenance. No order to verify. Point it at any shelf and it works. The halving scan buys its 5-look ceiling with a contract. The shelf must be sorted — and the claim must say so. Why? On an unsorted shelf, the discard step can throw away the very title it was asked to find. On the unit’s shelf the census read 16 versus 5. On the half-size shelf, 8 versus 4. Halving the shelf halved the linear bill. It cost the halving hunt only one look. Chapter 2 turns that asymmetry into a calculus. Chapter 3 names the pattern **binary search**, the halving hunt’s proper name. And the discipline stands: a claim with a condition carries the condition inside it.',
  },
  {
    kind: 'para',
    text: 'The second trade is greed against proof. Nearest-neighbour is one sentence long. On the grid city it is 12 blocks wrong — 58 paid against a 46-block optimum. Why? Five local thrifts compose into one global disaster: the 23-block return nobody scheduled. The third trade is the same lesson in a programmer’s costume. The longest-film-first trap books Granite Peak’s 6-hour epic first and strands the festival at 2 films. The earliest-end-first rule keeps every ending early and closes at 4 of 8. The proof that earliest-end is optimal is chapter 8’s exchange argument — previewed only. Until then, the honest line is that the rule wins on this instance census — a bet with a good record, not a theorem.',
  },
  {
    kind: 'para',
    text: 'The fourth trade is abstraction’s throwaway list. Modelling the roster discarded subject names, roll numbers and seating. It kept only (name, total) pairs. And the topper question survived the discard — which is the only reason the discard was honest. The trade cuts both ways. Keep too little, and the question can no longer be asked of the model. Keep too much, and the model bloats until the algorithm priced against it drowns. The objects shelf is the ledger of what each keep costs. A permutation of 6 stops is walkable at 120 orderings. But 50 stops already mean 254,251,200. So the courier story priced the object before any algorithm was chosen. The object is the decision. And the abstraction decides the object.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Where the examinations draw from this unit',
    text: 'GATE CSE and UGC NET draw the direct-answer marks from the definition census. The five properties in standing order. Problem versus instance. Correctness on every instance. And the reasoning census: the loop-invariant three steps, induction’s basis and step, contradiction’s shape, the counterexample discipline. Cambridge 9618 and the IB draw the expression census: the four computational-thinking approaches. The pseudocode conventions — identifiers, the := assignment, the data types, the three control structures. The six flowchart symbols. And trace tables read row by row. This is the one lesson where all of these live on one page. That is why it ends with a ladder.',
  },
  {
    kind: 'figure',
    caption:
      'The flagship census as a scored panel, one row per seat. The shelf hunt priced at 16 looks versus 5. The invariant walk proved at 12 comparisons and 10 shifts. The topper hunt decomposed to Sara at 439 of 500. The film festival modelled at 4 of 8 against the trap’s 2. The trace table audited to a close of 88 at position 5.',
    svg: alg1RFlagshipCensusSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 2. The census, priced in one pass',
    steps: [
      'Take the five flagship verdicts as claims to re-price in one pass. Every tool from every seat is available.',
      'So, price the shelf hunt. The linear worst case is 16 looks. The halving ladder $16 \\to 8 \\to 4 \\to 2 \\to 1$ costs at most 5. The sortedness condition rides inside the claim.',
      'Now, price the invariant walk. The engine counted 12 comparisons and 10 shifts over [47, 33, 91, 28, 55, 12]. The three-step discipline makes the final order [12, 28, 33, 47, 55, 91] a theorem, not just an observation.',
      'Check the topper hunt and the festival together. The four CT approaches carry 40 students to Sara at 439 out of 500. The earliest-end rule carries 8 films to 4 picks. The trap manages 2.',
      'Hence the census closes. The trace table’s six iterations end at best = 88, position 5. Five engine-verified verdicts, each affordable in one line. That is what knowing a subject means.',
    ],
    answer:
      'Priced: 16 looks vs 5 · 12 comparisons and 10 shifts · Sara 439 out of 500 · 4 of 8 films against 2 · best = 88 at position 5.',
  },
]

// ---------------------------------------------------------------------------
// seat 1R part part-alg1R-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 65 · algorithms ch.1 · seat 1.R ‘Unit 1 Completion Review’  */
/*  part C — the drill-ladder, doorstep-strip and clash-graph SVG       */
/*  builders (DLD slate palette) + the last third of the lesson: the   */
/*  self-test ladder, the drill week, the doorstep, the terms census,  */
/*  the quiz (key 1, 3, 0, 1, 4) and the exercises with their          */
/*  solution figures.                                                  */
/* ------------------------------------------------------------------ */

/* Solution figure — the drill-week ladder: two rails, three rungs
   (L1 at the bottom, L2 in the middle, L3 at the top), one card per
   rung naming what the rung drills, and the climbing arrow. */
function alg1RDrillLadderSvg(): string {
  const rungs = [
    { y: 340, tag: 'L1', gloss: 'recall', t: 'L1 · recall the censuses — days 1 and 2', l1: 'the five properties · the CT four · the objects shelf', l2: 'the definition roles — problem, instance, correctness' },
    { y: 236, tag: 'L2', gloss: 'combine', t: 'L2 · combine two seats — days 3 and 4', l1: 'the invariant three steps · the 30031 wording', l2: 'the trace-table row · the conventions census' },
    { y: 132, tag: 'L3', gloss: 'own', t: 'L3 · own the trades — day 5', l1: 'the honest trades · the clash-graph triangles', l2: 'the doorstep pricing — the counts handed to ch. 2' },
  ]
  let art = ''
  for (const r of rungs) {
    art += `<line x1="150" y1="${r.y}" x2="230" y2="${r.y}" stroke="#94a3b8" stroke-width="2"/>`
    art += `<rect x="168" y="${r.y - 10}" width="44" height="20" rx="10" fill="#2563eb"/>`
    art += `<text x="190" y="${r.y + 4}" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">${r.tag}</text>`
    art += `<text x="136" y="${r.y + 4}" text-anchor="end" font-size="12" fill="#64748b">${r.gloss}</text>`
    art += `<rect x="270" y="${r.y - 42}" width="640" height="84" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
    art += `<text x="286" y="${r.y - 18}" font-size="13" font-weight="700" fill="#1e293b">${r.t}</text>`
    art += `<text x="286" y="${r.y + 2}" font-size="12" fill="#64748b">${r.l1}</text>`
    art += `<text x="286" y="${r.y + 22}" font-size="12" fill="#64748b">${r.l2}</text>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 440" role="img" aria-label="The drill-week ladder: two rails and three rungs — the L1 recall rung at the bottom, the L2 combination rung in the middle, the L3 ownership rung at the top — with one card per rung naming what it drills and a green arrow marking the week’s climb.">
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">The drill-week ladder — one rung a day, the census stays warm</text>
    <line x1="150" y1="64" x2="150" y2="396" stroke="#334155" stroke-width="2"/>
    <line x1="230" y1="64" x2="230" y2="396" stroke="#334155" stroke-width="2"/>
    ${art}
    <line x1="100" y1="400" x2="100" y2="86" stroke="#059669" stroke-width="1.8"/>
    <path d="M 95 92 L 100 80 L 105 92 Z" fill="#059669"/>
    <text x="470" y="426" text-anchor="middle" font-size="12" fill="#64748b">the week climbs rung by rung — recall first, combination next, ownership last</text>
  </g>
</svg>`
}

/* Solution figure — the doorstep strip: the unit’s priced counts on
   the left, each with an amber arrow into what chapter 2 grows it
   into on the right. */
function alg1RDoorstepStripSvg(): string {
  const pairs = [
    { y: 130, left: '16 looks vs 5 — the shelf hunt', right: 'n vs lg n — binary search, ch. 3' },
    { y: 184, left: '12 comparisons, 10 shifts — the sort walk', right: 'Θ(n²) — the full sorting census, ch. 4' },
    { y: 238, left: 'two laptops: 0.1 s vs 1.30 ms at n = 10,000', right: 'the RAM model — every step priced alike' },
    { y: 292, left: '1,000 s vs 190 ms at n = 1,000,000', right: 'Big-Oh — the method beats the machine' },
  ]
  let rows = ''
  for (const p of pairs) {
    rows += `<text x="36" y="${p.y}" font-size="12" fill="#1e293b">${p.left}</text>`
    rows += `<text x="516" y="${p.y}" font-size="12" fill="#334155">${p.right}</text>`
    rows += `<line x1="446" y1="${p.y - 4}" x2="490" y2="${p.y - 4}" stroke="#d97706" stroke-width="1.8"/>`
    rows += `<path d="M 488 ${p.y - 9} L 498 ${p.y - 4} L 488 ${p.y + 1} Z" fill="#d97706"/>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 410" role="img" aria-label="The doorstep strip: the unit’s priced counts on the left — 16 versus 5 looks, the 12-comparison 10-shift walk, the two-laptop pricing at ten thousand and at one million — each growing, by a drawn arrow, into what chapter 2 makes of it: binary search, the sorting census, the RAM model and Big-Oh.">
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">The doorstep — the priced counts of unit 1 grow into the calculus of chapter 2</text>
    <rect x="20" y="52" width="420" height="316" rx="10" fill="none" stroke="#2563eb" stroke-width="1.5"/>
    <rect x="500" y="52" width="420" height="316" rx="10" fill="none" stroke="#7c3aed" stroke-width="1.5"/>
    <rect x="120" y="64" width="220" height="22" rx="11" fill="#2563eb"/>
    <text x="230" y="79" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">PRICED IN UNIT 1</text>
    <rect x="600" y="64" width="220" height="22" rx="11" fill="#7c3aed"/>
    <text x="710" y="79" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">GROWN IN CHAPTER 2</text>
    ${rows}
    <text x="470" y="392" text-anchor="middle" font-size="12" fill="#64748b">chapter 2, titled Analysis — the RAM model, Big-Oh and the growth census</text>
  </g>
</svg>`
}

/* Solution figure — the exam clash graph: four subject vertices, the
   five edges built from the five enrolments, and the two tinted
   triangles that force three exam slots. */
function alg1RClashTrianglesSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 400" role="img" aria-label="The exam clash graph: four subject vertices — Biology, Chemistry, Maths and Physics — joined by five edges built from five enrolments, with two lightly tinted triangles, Biology-Chemistry-Maths and Biology-Chemistry-Physics; a triangle cannot be 2-coloured, so three exam slots are forced.">
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">The clash graph — four subjects, five edges, two triangles</text>
    <polygon points="236.28,222.74 407.8,200.4 542.85,122.77" fill="#2563eb" opacity="0.12"/>
    <polygon points="236.28,237.26 407.8,259.6 542.85,337.23" fill="#7c3aed" opacity="0.12"/>
    <line x1="237" y1="230" x2="393" y2="230" stroke="#334155" stroke-width="1.5"/>
    <line x1="235.19" y1="218.59" x2="541.46" y2="119.26" stroke="#334155" stroke-width="1.5"/>
    <line x1="235.19" y1="241.41" x2="541.46" y2="340.74" stroke="#334155" stroke-width="1.5"/>
    <line x1="458.09" y1="205.92" x2="547.22" y2="129.52" stroke="#334155" stroke-width="1.5"/>
    <line x1="458.09" y1="254.08" x2="547.22" y2="330.48" stroke="#334155" stroke-width="1.5"/>
    <circle cx="200" cy="230" r="37" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>
    <text x="200" y="235" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">Biology</text>
    <circle cx="430" cy="230" r="37" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>
    <text x="430" y="235" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">Chemistry</text>
    <circle cx="570" cy="110" r="30" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>
    <text x="570" y="115" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">Maths</text>
    <circle cx="570" cy="350" r="30" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>
    <text x="570" y="355" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">Physics</text>
    <rect x="660" y="70" width="260" height="290" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>
    <text x="676" y="100" font-size="13" font-weight="700" fill="#1e293b">five students, five edges</text>
    <text x="676" y="126" font-size="12" fill="#64748b">Biology carries the largest</text>
    <text x="676" y="142" font-size="12" fill="#64748b">adjacency: Chem, Maths, Physics</text>
    <text x="676" y="174" font-size="12" font-weight="700" fill="#2563eb">triangle 1 — Bio · Chem · Maths</text>
    <text x="676" y="196" font-size="12" font-weight="700" fill="#7c3aed">triangle 2 — Bio · Chem · Physics</text>
    <text x="676" y="228" font-size="12" fill="#1e293b">a triangle cannot be 2-coloured</text>
    <text x="676" y="250" font-size="12" font-weight="700" fill="#d97706">so three exam slots are forced</text>
    <text x="676" y="282" font-size="12" fill="#64748b">bipartite proofs: ch. 6 and the</text>
    <text x="676" y="298" font-size="12" fill="#64748b">Data Structures book, named only</text>
    <text x="310" y="392" text-anchor="middle" font-size="12" fill="#64748b">an edge joins two subjects sharing a student — five enrolments build five edges</text>
  </g>
</svg>`
}

export const blocks1Rc: Block[] = [
  {
    kind: 'heading',
    text: 'The self-test ladder',
  },
  {
    kind: 'para',
    text: 'A review that ends in prose has not ended. It has only stopped. So the unit closes with a ladder — twelve worked questions in three sets. Each set is a rung, each rung a day of the drill week. The L1 rung drills recall: the censuses, exactly as the syllabi ask them. The L2 rung drills combination: two seats answering one question — which is how real problems arrive. The L3 rung drills ownership: the trades, the triangles and the doorstep. Here you must argue, not remember. Work every question with its solution covered. The chain is the answer. The number is only its last line.',
  },
  {
    kind: 'heading',
    text: 'The drill week and the doorstep to chapter 2',
  },
  {
    kind: 'para',
    text: 'A closing unit owes you a filing instruction: what to keep cold and what to let cool. Keep cold: the five properties in standing order. The three-step invariant discipline. The CT four. The eight objects with their recursive bases. The pseudocode conventions and the six flowchart symbols. The trace-table census. The honest wording of the 30031 lesson. Let cool: the costumes — which film ran which hours, which stop sat where on the grid. A detail you can re-derive in one step is a costume, not a load-bearing wall. The witnesses were chosen small — you can rebuild any of them on paper in a minute. The disciplines are not re-derivable. They are what the next chapter — and every examination — actually prices.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The repeat marks, one week',
    text: 'Spend the drill week the way the ladder orders it. Days 1 and 2: the L1 rung, writing the censuses out cold — five properties, CT four, objects shelf, flowchart symbols. Days 3 and 4: the L2 rung, pairing seats. An invariant walk with its trace. A wording with its engine check. Day 5: the L3 rung, arguing the trades aloud and pricing the doorstep. GATE CSE, UGC NET, Cambridge 9618 and the IB draw from these censuses as direct-answer marks. One honest week covers every repeat mark.',
  },
  {
    kind: 'para',
    text: 'And then the doorstep. Chapter 2 is titled Analysis. It takes exactly what this unit priced by hand and makes it a calculus. The **RAM model** prices every basic step alike — as this unit’s two laptops did at 10⁹ and 10⁸ steps per second. **Big-Oh** names growth classes. So the quadratic method’s trillion-step bill at n = 1,000,000 and the $n \\lg n$ method’s 19,000,000 steps stop being anecdotes. They become $\\Theta(n^2)$ versus $\\Theta(n \\lg n)$ — the two-laptop table becomes a theorem. The growth census will explain two puzzles. Why halving the shelf cost the linear hunt half its work but the halving hunt only one look. And why the method beats the machine by four orders of magnitude. Every count priced here is a deposit.',
  },
  {
    kind: 'para',
    text: 'Beyond chapter 2 the deposits keep earning. Chapter 3 returns the halving pattern under its proper name, binary search. Chapter 4 runs the full sorting census — this unit’s insertion walk was its warm-up. Chapter 8 proves the earliest-end rule with the exchange argument the festival previewed. The Data Structures book owns the structures this chapter rode. And the theory of computation owns the limits. Here is the unit’s one-sentence ledger, for the road. An algorithm is a finite, definite, effective procedure. It is correct on every instance, if it is correct at all. It is expressible in English or pseudocode or a flowchart. It is auditable by a trace table. It is provable by an invariant. And it is worth studying because time and memory are bounded. The idea, not the machine, is the technology.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'algorithm', def: 'A well-defined computational procedure that takes some value, or set of values, as input and produces some value, or set of values, as output — a sequence of computational steps transforming the input into the output. In five-year-old words: a recipe exact enough for a machine — in English, a program or hardware.' },
      { term: 'computational problem', def: 'A statement, in general terms, of the desired input/output relationship. The wish itself, stated for every possible input.' },
      { term: 'instance', def: 'One particular input, satisfying the problem’s constraints, for which a solution is to be computed. The wish filled in once — one shelf, one slip.' },
      { term: 'correct algorithm', def: 'One that halts with the correct output for every input instance. Every instance, never just the tried ones.' },
      { term: 'the five tollgates', def: 'Finiteness, definiteness, input, output, effectiveness — Knuth’s census, asked in that standing order. Five little gates every recipe must pass.' },
      { term: 'loop invariant', def: 'A property that holds at the start of each iteration of a loop; proved by initialization, maintenance and termination. A promise the loop keeps on every turn.' },
      { term: 'induction', def: 'Basis case plus inductive step — true for the first, and each case pulls up the next. The invariant walk is induction on the iteration count, and recursion is induction turned inward.' },
      { term: 'contradiction', def: 'Assume the hypothesis false, derive consequences, exhibit one that is demonstrably false. The wrong idea trips over its own feet. Euclid’s instrument for the unboundedness of the primes.' },
      { term: 'counterexample', def: 'A small, decisive instance that breaks a pretender algorithm. The 46-versus-58 courier map is the unit’s standing witness.' },
      { term: 'the four CT approaches', def: 'Decomposition, pattern recognition, abstraction, algorithm design — three preparers and their destination.' },
      { term: 'combinatorial objects', def: 'The modeller’s shelf: permutations, subsets, trees, graphs, points, polygons, strings, sets. The shape a story wears is the modelling decision.' },
      { term: 'the earliest-end rule', def: 'Book the interval that ends earliest, discard what it clashes with, repeat. The discipline that picked 4 of 8 films.' },
      { term: 'pseudocode', def: 'The book’s working language: indentation for blocks, for headers inclusive of the bound, pass-by-value parameters, short-circuit AND and OR. Steps like a recipe, halfway to real code.' },
      { term: 'flowchart', def: 'Six symbols: terminal (rounded rectangle), process (rectangle), input/output (parallelogram), decision (diamond), flow lines, connector (small circle). The same steps drawn as a picture.' },
      { term: 'trace table', def: 'The hand audit: identifiers in the header, one row per iteration, the columns carrying the variable values after the step. A row-by-row diary of the run.' },
      { term: 'efficiency as a technology', def: 'Computing time and memory are bounded resources, so the choice of method matters as much as the choice of machine. A good method is a technology of its own.' },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'In the unit’s definition census, what separates a computational problem from an instance of that problem?',
        options: [
          'A problem is one particular input; an instance is the general statement of the wish.',
          'The problem states the desired input/output relationship in general terms, and an instance is one particular input satisfying the problem’s constraints.',
          'A problem is a procedure that halts; an instance is a procedure that fails to halt.',
          'A problem is the output; an instance is the input.',
          'Problems live in hardware; instances live in programs.',
        ],
        answer: 1,
        explain:
          'Option B is the census. The problem states the desired input/output relationship in general terms. An instance is one particular input satisfying the problem’s constraints — the 16-title shelf with one slip is an instance of the shelf-hunt problem. A swaps the two roles exactly. C confuses the problem/instance census with the correctness census, which is about halting with the right output, not about classifying wishes. D flattens the relationship: a problem relates inputs to outputs in general, and an instance is a whole filled-in input, not merely the input side. E invents a medium distinction the definition never makes — an algorithm may be specified in English, as a program, or as a hardware design.',
      },
      {
        q: 'For the six primes [2, 3, 5, 7, 11, 13], the engine builds N = 30,030 and examines N + 1 = 30,031. What conclusion does Euclid’s argument actually license?',
        options: [
          '30,031 must itself be prime, since none of the six listed primes divides it.',
          'Every prime factor of 30,031 lies among the six listed primes.',
          'The argument fails here, because a composite N + 1 breaks Euclid’s proof.',
          '30,031 has a prime factor outside the list — here 59 × 509 — and that is all the argument needs.',
          '30,031 is divisible by 2, since N is even.',
        ],
        answer: 3,
        explain:
          'Every remainder of 30,031 against the listed primes is 1, so none of the six divides it. Since 30,031 is greater than 1 it must have some prime factor, and none can be on the list. That is option D — the engine’s factorisation 30,031 = 59 × 509 confirms the composite case. A overstates the licence. N + 1 need not be prime, and here it is exactly 59 × 509. B contradicts the remainders. If all prime factors were listed, some listed prime would divide 30,031 — and none does. C inverts the lesson. The composite case is precisely why the careful wording exists, not a failure of the proof. E is arithmetic nonsense. 30,030 is even, so 30,031 is odd, and 2 leaves remainder 1 like every other listed prime.',
      },
      {
        q: 'The roster of 40 students was stripped to a list of (name, total-of-five) pairs. Subject names, roll numbers and seating — thrown away. Which of the four computational-thinking approaches is that?',
        options: [
          'Abstraction.',
          'Decomposition.',
          'Pattern recognition.',
          'Algorithm design.',
          'Debugging.',
        ],
        answer: 0,
        explain:
          'Abstraction is the stripping approach. Remove detail until only what the question needs remains. The (name, total) pairs are exactly that residue — option A. B is the splitting approach. The story decomposed into four subproblems: read one student’s five marks, total them, keep a running best, compare and update. C is the similarity approach. The per-student repetition of the first three subproblems is the pattern. D is the destination — the ordered steps the other three prepare — not the discarding act. E is not one of the census’s four approaches at all.',
      },
      {
        q: 'Five students each study two of Biology, Chemistry, Maths and Physics. The clash graph carries five edges and two triangles. What scheduling verdict follows?',
        options: [
          'Two exam slots suffice, since the graph has only four vertices.',
          'The graph is not 2-colourable — a triangle demands three colours — so three exam slots are forced.',
          'One slot suffices, since no student takes all four subjects.',
          'The graph is a tree, so the number of slots equals the number of vertices.',
          'The number of slots equals the number of edges: five.',
        ],
        answer: 1,
        explain:
          'The two triangles — Biology–Chemistry–Maths and Biology–Chemistry–Physics — are odd cycles. No odd cycle can be 2-coloured. A triangle demands three colours. So two slots can never separate every clashing pair, and three slots are forced — with three colours also sufficing here. Option B. A counts vertices, but slots are colours, and the triangles live inside those four vertices. C fails because a student with only two subjects still forces those two apart, and the two triangles chain the four subjects together. D is doubly wrong. The graph has five edges on four vertices, and a tree can never contain a triangle — the two triangles are cycles. E confuses edges with colours. The five edges force the clashes, but the slot count is a colouring question, and here it is three.',
      },
      {
        q: 'The trace table audits the maximum hunt over the readings [23, 71, 45, 9, 88, 56, 34]. Where does it close?',
        options: [
          'best = 71, at position 2.',
          'best = 45, at position 3.',
          'best = 56, at position 6.',
          'best = 34, at position 7.',
          'best = 88, at position 5.',
        ],
        answer: 4,
        explain:
          'The running best starts at 23. It rises to 71 in the row (2, 71, 23, True). It rises again to 88 in the row (5, 88, 71, True) — the last True in the table. So it closes with best = 88 at position 5, option E. A is the interim best after the second reading: 88 later beats it. B fails on the row itself. 45 is less than 71, the update flag is False, and the best stays at 71. C and D read the readings but not the running best. 56 and 34 are each less than the standing 88, so both rows update False and the best never moves after position 5.',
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
            q: 'State the unit’s working definition of an algorithm. Then name and distinguish the three roles the definition quietly contains. Use the shelf hunt as your running example.',
            solution: [
              'Take the census definition: an algorithm is a well-defined computational procedure that takes some value, or set of values, as input and produces some value, or set of values, as output — a sequence of computational steps that transforms the input into the output.',
              'So, the first role: a computational problem states the desired input/output relationship in general terms. Given a sorted shelf and a wanted call number, report the position or the honest absence.',
              'Now, the second role: an instance is one particular input satisfying the constraints. Here it is the shelf of 16 sorted titles with one torn slip — exactly as one six-key array is an instance of the sorting problem.',
              'Check the third role: correctness is counted over every instance. The hunt is correct only if, for every sorted shelf and slip, it halts with the right position or the honest absence.',
              'Hence the three roles ride one sentence. The problem is the wish. The instance is the filled-in wish. The algorithm is the worker, correct on every wish filled in.',
            ],
            answer:
              'Problem = the general wish; instance = one particular input; correct = halts with the right output on every instance.',
          },
          {
            q: 'Price each of the five properties on the halving shelf hunt. Give one line per tollgate. Then name the condition the correctness claim must carry.',
            solution: [
              'Take the hunt as pinned. Open the middle of the live range. Compare once. Discard the half that cannot hold the wanted call number.',
              'So, finiteness: the live range halves every look — $16 \\to 8 \\to 4 \\to 2 \\to 1$ — so at most 5 looks, and the hunt halts. Definiteness: every step is an assignment, a comparison or a return, each precise.',
              'Now, input and output. Input: the wanted call number and the 16 sorted titles. Output: the position, or the honest report NOT-ON-SHELF. Effectiveness: comparing two call numbers and moving along a shelf are basic acts, performable exactly and in finite time.',
              'Check the condition: every discard is honest only because the shelf is sorted. So the claim must read “correct for every SORTED shelf instance”.',
              'Hence all five tollgates clear. The precondition rides inside the claim — the discipline the unit stamped in its warn.',
            ],
            answer:
              'All five clear: finiteness by the halving ladder (at most 5 looks), definiteness by exact steps, input the slip and shelf, output position or absence, effectiveness by basic acts — the claim carries the sortedness condition.',
          },
          {
            q: 'Name the four approaches of the computational-thinking census. Say which of them the roster’s throwaway list exemplifies. Then give the topper witness’s final numbers.',
            solution: [
              'Take the census. Decomposition breaks the problem into smaller subproblems. Pattern recognition spots similarities among them and with solved problems. Abstraction strips detail to keep only what matters. Algorithm design assembles the ordered steps that solve it — the destination of the other three.',
              'So, the throwaway list is abstraction. Subject names, roll numbers and seating stripped away. Only the (name, total) pairs kept.',
              'Now, the topper witness. 40 students, each scored in five subjects, decompose into four subproblems: read one student’s five marks, total them, keep a running best, compare and update. The first three repeat per student — that repetition is the pattern.',
              'Check the close on the roster. Meera 438, Arjun 433, Sara 439. The running best ends at Sara.',
              'Hence the four approaches end at one answer. The topper is Sara, 439 out of 500.',
            ],
            answer:
              'Decomposition, pattern recognition, abstraction, algorithm design; the throwaway list is abstraction; the topper is Sara with 439 out of 500.',
          },
          {
            q: 'The modeller’s shelf holds eight combinatorial objects. Name the census. Then match three unit stories to their objects — the film festival, the exam clashes, the courier’s day — with a reason for each.',
            solution: [
              'Take the shelf as pinned. Permutations, subsets, trees, graphs, points, polygons, strings and sets. And choosing the object is the modelling decision itself.',
              'So, the films. 8 films with (start, end) hours model as intervals on a line. Each is a positioned span of time.',
              'Now, the clashes. 5 students, each enrolled in two of four subjects, model as a graph. The vertices are subjects. An edge joins two that share a student. Five edges in all.',
              'Check the courier. 6 stops from a fixed depot model as a permutation question. 120 orderings — brute-forceable. At 50 stops the count is already 254,251,200.',
              'Hence three stories, three objects. And the roster was a list of (name, total) pairs. The objects shelf is the first decision, never the last.',
            ],
            answer:
              'The census: permutations, subsets, trees, graphs, points, polygons, strings, sets; films → intervals, clashes → a graph (4 vertices, 5 edges), courier → a permutation (120 orderings).',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Sorting is the book’s running example. State its formal shape. Name the unit’s witness instance. Say why sorting was chosen. Then give the two counted totals.',
            solution: [
              'Take the formal statement. Input: a sequence of numbers. Output: a permutation of the input in nondecreasing order.',
              'So, the unit’s witness instance is [47, 33, 91, 28, 55, 12]. Insertion sort walks it key by key, under the invariant discipline.',
              'Now, the honesty. So many programs use sorting as an intermediate step that the book keeps returning to it. But our own arrays walk every example. The full census is chapter 4’s ground, previewed only.',
              'Check the count. 12 comparisons and 10 element shifts across the walk. The walk closes at [12, 28, 33, 47, 55, 91].',
              'Hence problem and instance shake hands. The wish is the nondecreasing permutation. The filled-in wish is our six keys. One algorithm pays it off at a counted price.',
            ],
            answer:
              'Input a sequence, output a nondecreasing permutation; the witness is [47, 33, 91, 28, 55, 12]; the walk costs 12 comparisons and 10 shifts, closing at [12, 28, 33, 47, 55, 91].',
          },
          {
            q: 'State the insertion-sort loop invariant. Prove it with the three-step discipline. Then reconcile the two counts: why 12 comparisons but only 10 shifts on the unit’s array?',
            solution: [
              'Take the invariant: at the start of each iteration of the for loop, the subarray A[1..j−1] consists of the elements originally in A[1..j−1] but in sorted order.',
              'So, initialization: the one-element subarray is trivially sorted. Maintenance: each iteration sorts the new key in, preserving the invariant. Termination: the loop ends at j = n+1, so the sorted subarray is the entire array. Invariant plus termination yields correctness.',
              'Now, the counts. Each while-iteration costs one comparison AND one shift together. An insertion that stops interior ends on one failing comparison. One that falls off the left edge costs neither.',
              'Check the arithmetic. The keys 91 and 55 stop interior — each one failing comparison beyond its compare-and-shift iterations. The keys 33, 28 and 12 fall off the left edge. Hence 12 comparisons = 10 shifts + 2 failing stops.',
              'Hence the census reconciles, on a walk that closes at [12, 28, 33, 47, 55, 91].',
            ],
            answer:
              'Invariant: A[1..j−1] sorted, initially true, maintained per iteration, terminating at j = n+1; 12 = 10 + 2, the two failing interior stops being the keys 91 and 55.',
          },
          {
            q: 'Write the trace table for the maximum hunt over [23, 71, 45, 9, 88, 56, 34]. Put identifiers in the header, one row per iteration. Read off the close. Then name every column’s data type.',
            solution: [
              'Take the census. Identifiers in the header: i, reading, currentMax, update. One row per iteration. The columns carry the values after the step.',
              'So, the rows run: (2, 71, 23, True), (3, 45, 71, False), (4, 9, 71, False), (5, 88, 71, True), (6, 56, 88, False), (7, 34, 88, False) — six traced iterations.',
              'Now, read the updates. Only 71 and 88 raise the running best. It climbs from 23 to 71, then from 71 to 88 at i = 5.',
              'Check the close. The last update sits in the row (5, 88, 71, True). So the table closes with best = 88 at position 5.',
              'Hence the types ride along. Reading, best and i are INTEGER. The update flag is BOOLEAN. And the audit is the evidence the invariant proof marshals.',
            ],
            answer:
              'Six iterations; updates only at 71 and 88; the close is best = 88 at position 5; the columns are INTEGER, INTEGER, INTEGER, BOOLEAN.',
          },
          {
            q: 'Audit four expression claims against the house census. (i) The loop header “for j = 2 to A.length” skips the final index. (ii) In the 9618 census, assignment is written with the equals sign. (iii) A decision diamond has two flows in and one out. (iv) AND and OR short-circuit. Mark each TRUE or FALSE, and correct the false ones.',
            solution: [
              'Take claim (i). FALSE — the for header iterates inclusive of the bound. So j runs through A.length itself, with downto named as the reverse header.',
              'So, claim (ii). FALSE in the 9618 census. Assignment takes the left arrow or :=, never the equals sign of comparison.',
              'Now, claim (iii). FALSE — the decision diamond has ONE flow in and TWO out. The question is written inside it.',
              'Check claim (iv). TRUE — AND and OR short-circuit. The second operand is unevaluated when the first settles the answer.',
              'Hence the audit closes with three FALSE and one TRUE. And the corrections are exactly the census lines every mark scheme expects.',
            ],
            answer:
              '(i) FALSE — inclusive of the bound; (ii) FALSE — := or the left arrow; (iii) FALSE — one flow in, two out; (iv) TRUE — short-circuiting.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'State Euclid’s argument by contradiction that the primes are unbounded. Run it on the six primes [2, 3, 5, 7, 11, 13]. Give the exact wording of the licensed conclusion. Then say what the engine’s factorisation adds.',
            solution: [
              'Take the argument’s shape. Assume the hypothesis false: finitely many primes p1 through pm. Build N as their product. Then examine N + 1.',
              'So, run it. N = 2 × 3 × 5 × 7 × 11 × 13 = 30,030. And N + 1 = 30,031 leaves remainder 1 against every listed prime. None of the six divides it.',
              'Now, the licensed conclusion. N + 1 is either prime itself or has a prime factor OUTSIDE the list. Never the stronger claim.',
              'Check the engine’s addition. 30,031 = 59 × 509 — composite, both factors outside the list. The composite case is real. Only the careful wording survives it.',
              'Hence the contradiction closes. The assumption that the list held every prime cannot stand. The primes are unbounded — and the wording is the lesson.',
            ],
            answer:
              'N = 30,030, N + 1 = 30,031; the licensed conclusion is “a prime factor not on the list”; the engine adds 30,031 = 59 × 509 — composite.',
          },
          {
            q: 'Five students each enrol in two of Biology, Chemistry, Maths and Physics. Build the clash graph. Find its triangles. Then decide whether two exam slots can ever suffice — drawing the decisive structure.',
            solution: [
              'Take the modelling step. The vertices are the four subjects. An edge joins two that share a student. Five edges: Biology–Chemistry, Biology–Maths, Biology–Physics, Chemistry–Maths, Chemistry–Physics.',
              'So, read the adjacencies. Biology carries the largest: Chemistry, Maths and Physics. Every pair except Maths–Physics clashes.',
              'Now, find the triangles. Biology, Chemistry and Maths clash pairwise. Biology, Chemistry and Physics clash pairwise. Two triangles, drawn below.',
              'Check the colouring question. A triangle is an odd cycle. An odd cycle cannot be 2-coloured. So the graph is not 2-colourable, and two slots never suffice.',
              'Hence three exam slots are forced. A triangle demands three colours, and three suffice here. The bipartite machinery belongs to chapter 6 and the Data Structures book — named only.',
            ],
            answer:
              'Five edges, two triangles — Biology–Chemistry–Maths and Biology–Chemistry–Physics; not 2-colourable, so three exam slots are forced.',
            figures: [
              {
                caption:
                  'The clash graph for the five enrolments. Four subject vertices, five edges. The two tinted triangles force three exam slots.',
                svg: alg1RClashTrianglesSvg(),
              },
            ],
          },
          {
            q: 'Design your drill week for this unit. Assign the three ladder rungs to days. Name what each rung drills. Then justify the order with the map’s edges.',
            solution: [
              'Take the ladder as drawn. L1 drills recall. L2 combines two seats per question. L3 owns the trades and the doorstep. One rung at a time, lowest first.',
              'So, days 1 and 2 ride L1. Write the censuses cold: the five properties, the CT four, the objects shelf. Recall is the cheapest rung. Every higher rung stands on it.',
              'Now, days 3 and 4 ride L2. Pair the invariant three steps with the 12-and-10 census. Pair the 30031 wording with its engine check. Pair the trace row with the update flag. Combination walks the map’s edges.',
              'Check day 5 on L3. Argue the four trades aloud. Find the clash-graph triangles. Price the doorstep. Ownership runs the return edge from audit back to proof.',
              'Hence the week climbs bottom to top, one rung a day. The census stays warm — the whole point of a completion review.',
            ],
            answer:
              'Days 1–2 the L1 recall rung; days 3–4 the L2 combination rung; day 5 the L3 ownership rung — recall, combine, own.',
            figures: [
              {
                caption:
                  'The drill-week ladder. L1 recall at the bottom, L2 combination in the middle, L3 ownership at the top. One rung a day, lowest first.',
                svg: alg1RDrillLadderSvg(),
              },
            ],
          },
          {
            q: 'Stand on the doorstep. At n = 1,000,000 the quadratic method costs 1,000,000,000,000 steps. The $n \\lg n$ method costs 19,000,000. Price both methods on both laptops. Then hand the four numbers to chapter 2 as asymptotics-in-waiting.',
            solution: [
              'Take the rates. The fast laptop runs 10⁹ steps per second. The slow one runs 10⁸ — a factor of ten.',
              'So, the quadratic bill on the fast laptop. 1,000,000,000,000 steps at 10⁹ per second is 1,000 s — seventeen minutes.',
              'Now, the better method on the slow laptop. 19,000,000 steps at 10⁸ per second is 190 ms. The method beats the machine by four orders of magnitude.',
              'Check the losing corner. The same trillion steps at 10⁸ per second would run 10,000 s on the slow laptop. The wrong method is hopeless on either machine.',
              'Hence the doorstep. Chapter 2’s RAM model prices every step alike. Big-Oh names the growth classes. The counts become $\\Theta(n^2)$ versus $\\Theta(n \\lg n)$. Growth, not gigahertz, decides.',
            ],
            answer:
              'Fast + quadratic: 1,000 s (seventeen minutes); slow + n lg n: 190 ms; quadratic on the slow laptop 10,000 s — the counts grow into $\\Theta(n^2)$ versus $\\Theta(n \\lg n)$ in chapter 2.',
            figures: [
              {
                caption:
                  'The doorstep strip. The unit’s priced counts on the left, and what each grows into in chapter 2 — from binary search to Big-Oh.',
                svg: alg1RDoorstepStripSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson 1.1 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson11: Lesson = {
  id: 'alg-what-an-algorithm-owes',
  number: '1.1',
  title: 'What an Algorithm Owes',
  concepts: [
    'A procedure is not yet an algorithm — the shelf hunt as the opening scene',
    'The definition census: a well-defined computational procedure, input to output',
    'Problem versus instance versus correct — halts with the right output on EVERY instance',
    'The five-property census: finiteness, definiteness, input, output, effectiveness',
    'The first priced example: the linear scan 16 looks versus the halving scan 5',
    'Algorithms as a technology: the two-laptops pricing, the method beats the machine',
    'Sorting as the book\'s running problem',
  ],
  objectives: [
    'state the definition census and the five-property census, each priced on the shelf hunt',
    'distinguish problem, instance and correct with one example of each',
    'price the linear scan against the halving scan (16 versus 5 looks on 16 titles)',
    'recount the two-laptops technology argument at n = 10,000 and n = 1,000,000',
    'say what an algorithm owes: finite, definite, effective steps and a defensible price',
  ],
  prerequisites: [],
  sources: [
    'cs-alg-clrs3e-ch1-2',
    'cs-alg-skiena3e-ch1',
  ],
  blocks: [...blocks11a, ...blocks11b, ...blocks11c],
}

// ---------------------------------------------------------------------------
// Lesson 1.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson12: Lesson = {
  id: 'alg-correctness-induction-invariants',
  number: '1.2',
  title: 'Correctness Reasoning: Induction and Invariants',
  concepts: [
    'The proof census: precise statement, assumptions, chain of reasoning, QED',
    'The loop invariant walk: initialization, maintenance, termination',
    'The witness array walked state by state — 12 comparisons, 10 shifts',
    'Induction: the invariant walk is induction on the iteration count',
    'Recursion as induction turned inward — decomposition rules and basis cases',
    'Contradiction: Euclid\'s unbounded primes with the honest 30031 wording',
    'The counterexample craft: small decisive witnesses break pretenders',
  ],
  objectives: [
    'state the proof census and say why correctness is demonstrated, never assumed',
    'walk the insertion-sort invariant through its three steps on the witness array',
    'recognise the invariant walk as induction and recursion as induction turned inward',
    'run the contradiction craft on Euclid\'s primes with the honest 30031 wording',
    'break a pretender algorithm with a small decisive counterexample',
  ],
  prerequisites: [
    'alg-what-an-algorithm-owes',
  ],
  sources: [
    'cs-alg-clrs3e-ch1-2',
    'cs-alg-skiena3e-ch1',
  ],
  blocks: [...blocks12a, ...blocks12b, ...blocks12c],
}

// ---------------------------------------------------------------------------
// Lesson 1.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson13: Lesson = {
  id: 'alg-computational-thinking',
  number: '1.3',
  title: 'Computational Thinking: Decompose, Pattern, Abstract',
  concepts: [
    'The four approaches: decomposition, pattern recognition, abstraction, algorithm design',
    'Decomposition: the topper hunt broken into four subproblems',
    'Pattern recognition: the repetition IS the pattern',
    'Abstraction: the roster reduced to (name, total) pairs — totals 438, 433, 439',
    'What is thrown away matters as much as what is kept',
    'The chapter\'s three recurring shapes: halving, running-best, insert-into-sorted-run',
  ],
  objectives: [
    'name the four computational-thinking approaches and their order',
    'decompose the topper hunt into its four subproblems',
    'abstract the roster to (name, total) pairs and say what was thrown away',
    'recognise the three recurring shapes across chapter 1\'s examples',
    'bridge the four approaches to modeling (1.4) and expression (1.5)',
  ],
  prerequisites: [
    'alg-correctness-induction-invariants',
  ],
  sources: [
    'cs-alg-clrs3e-ch1-2',
    'cs-alg-skiena3e-ch1',
  ],
  blocks: [...blocks13a, ...blocks13b, ...blocks13c],
}

// ---------------------------------------------------------------------------
// Lesson 1.4 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson14: Lesson = {
  id: 'alg-modeling-story-to-structure',
  number: '1.4',
  title: 'Modeling: from Story to Structure',
  concepts: [
    'Skiena\'s discipline: the algorithm is the easy part — the modeling is the craft',
    'The combinatorial-objects census: permutations, subsets, trees, graphs, points, polygons, strings, sets',
    'Recursive descriptions need basis cases — the empty set, the single vertex, the triangle, the empty string',
    'The film festival modelled as intervals: earliest-end 4 of 8 against the longest-film trap 2 of 8',
    'The exam clash modelled as a graph: two triangles, three exam slots forced',
    'The courier story modelled as a permutation question — 120 orderings at 6 stops',
  ],
  objectives: [
    'recite the combinatorial-objects census with their basis cases',
    'model the film festival as intervals and beat the longest-film trap',
    'model the exam clash as a graph and show three slots are forced',
    'model the courier story as a permutation question',
    'price the object before any algorithm is chosen',
  ],
  prerequisites: [
    'alg-computational-thinking',
  ],
  sources: [
    'cs-alg-clrs3e-ch1-2',
    'cs-alg-skiena3e-ch1',
  ],
  blocks: [...blocks14a, ...blocks14b, ...blocks14c],
}

// ---------------------------------------------------------------------------
// Lesson 1.5 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson15: Lesson = {
  id: 'alg-expressing-algorithms',
  number: '1.5',
  title: 'Expressing Algorithms: Pseudocode, Flowcharts, Trace Tables',
  concepts: [
    'The pseudocode conventions: indentation as block structure, for/downto/while/repeat-until',
    'The 9618 census: identifiers, assignment, constants, variables, the data types',
    'The three control structures: sequence, selection, iteration',
    'The flowchart census: terminal, process, input/output, decision, flow lines, connector',
    'The trace table audit trail: row by row to best = 88 at position 5',
    'One hunt, three expressions: English, pseudocode, flowchart — audited by the table',
  ],
  objectives: [
    'apply the CLRS pseudocode conventions to a five-line loop',
    'recite the 9618 identifier, assignment, constant, variable and data-type census',
    'draw the flowchart census symbols with their shapes',
    'audit a maximum-finding walk with a full trace table',
    'write one hunt in English, pseudocode and a flowchart, then audit it',
  ],
  prerequisites: [
    'alg-modeling-story-to-structure',
  ],
  sources: [
    'cs-alg-clrs3e-ch1-2',
    'cs-alg-skiena3e-ch1',
  ],
  blocks: [...blocks15a, ...blocks15b, ...blocks15c],
}

// ---------------------------------------------------------------------------
// Lesson 1.R export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson1R: Lesson = {
  id: 'alg-unit-1-completion-review',
  number: '1.R',
  title: 'Unit 1 Completion Review',
  concepts: [
    'The unit census: five seats, five engine-verified flagships',
    'The concept map: each edge named with the seat that owns it',
    'The three bloodlines: definition, reasoning, expression',
    'The honest trades recap: simplicity against the 5-look ceiling, greed against the optimum, the traps against the rules',
    'The self-test ladder: 10+ worked questions across the unit',
    'The doorstep to ch.2 Analysis: the step counts become a calculus',
  ],
  objectives: [
    'recite the unit census with all five flagships cold',
    'walk the concept map edge by edge',
    'trace the three bloodlines through the unit',
    're-price the honest trades',
    'take the self-test ladder and name the ch.2 doorstep',
  ],
  prerequisites: [
    'alg-what-an-algorithm-owes',
    'alg-correctness-induction-invariants',
    'alg-computational-thinking',
    'alg-modeling-story-to-structure',
    'alg-expressing-algorithms',
  ],
  sources: [
    'cs-alg-clrs3e-ch1-2',
    'cs-alg-skiena3e-ch1',
  ],
  blocks: [...blocks1Ra, ...blocks1Rb, ...blocks1Rc],
}

// ---------------------------------------------------------------------------
// Chapter 1 export
// ---------------------------------------------------------------------------

export const chapter1: Chapter = {
  number: 1,
  slug: 'the-algorithm-idea',
  title: 'The Algorithm Idea',
  summary: 'What an algorithm owes its user — a finite, definite, effective procedure priced on a first example (16 versus 5 looks; the two-laptops technology argument), correctness reasoning as a first-class skill (the loop-invariant walk 12/10, induction, contradiction with the honest 30031 wording, the grid-city counterexample 46 vs 58), computational thinking (the four approaches, the 439/500 topper), modeling from story to structure (the objects census; the film festival 4-of-8; the exam clash\'s two triangles; the courier\'s 120 tours), and the expression layer (the pseudocode conventions, the 9618 census, the flowchart symbols, the trace table closing at 88).',
  status: 'complete',
  lessons: [
  lesson11,
  lesson12,
  lesson13,
  lesson14,
  lesson15,
  lesson1R
  ],
  plannedLessons: [],
}

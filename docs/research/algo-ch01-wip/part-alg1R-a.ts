import type { Block } from '../../../src/data/library/types'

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
    text: 'A unit closes here, and a closing owes you something an opening never could: the whole ground seen at once. Five lessons ago the algorithm was a word with a good reputation; behind you now stand its definition census, its proof discipline, its thinking craft, its modelling shelf and its expression layer. This review walks that ground again, but it does not repeat it: every witness returns with the entire toolkit available, so the shelf hunt can be read as a definition, the sort walk as a proof, the festival as a model and the trace table as an audit — all at once, the way an examiner reads them.',
  },
  {
    kind: 'para',
    text: 'The census first, one line per seat. Seat 1.1 asked what an algorithm owes and answered with the working definition, the five standing properties and the first priced example, 16 looks against 5 on a sorted shelf. Seat 1.2 asked why a claim must be proven and answered with the reasoning shelf: induction, loop invariants, contradiction and the counterexample craft that breaks pretenders. Seat 1.3 asked how a story is made computable and answered with the four approaches of computational thinking, from decomposition to algorithm design. Seat 1.4 asked how a story becomes a structure and answered with the modeller’s shelf of combinatorial objects. Seat 1.5 asked how an algorithm is written down and answered with the expression layer: pseudocode, flowcharts and trace tables.',
  },
  {
    kind: 'para',
    text: 'Each seat closed on an engine-verified flagship — a worked witness whose every number was computed, not asserted. They are the unit’s five verdicts, and this lesson re-prices them as one census. Learn them as a matched set, because examinations draw from the set, not from the seats in isolation:',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'The shelf hunt — 16 sorted titles against one wanted call number: the linear scan costs up to 16 looks, the halving scan at most 5, its live range falling $16 \\to 8 \\to 4 \\to 2 \\to 1$.',
      'The invariant walk — the array [47, 33, 91, 28, 55, 12] sorted key by key under the three-step discipline, at a counted price of 12 comparisons and 10 shifts, closing at [12, 28, 33, 47, 55, 91].',
      'The topper hunt — 40 students scored in five subjects each, decomposed into four subproblems and abstracted to (name, total) pairs: Meera 438, Arjun 433, Sara 439 — the topper is Sara with 439 out of 500.',
      'The film festival — 8 films modelled as intervals on a line: the earliest-end-first rule picks 4 of 8 (Crimson Tide, Blue Umbrella, Dune Sea, High Tide) while the plausible longest-film-first trap picks only 2.',
      'The trace table — the maximum hunt over the readings [23, 71, 45, 9, 88, 56, 34], six traced iterations closing at best = 88 at position 5.',
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'What a completion review owes',
    text: 'A review is not a rerun. A rerun would walk each seat again in isolation; a review re-prices the same witnesses with every tool on the table, and — more important — it names the edges between the seats, because the edges were always the point: the definition makes the claim, the proof earns it, the thinking shapes it, the model carries it, the expression writes it down, and the audit feeds back into the proof. Every number printed here is pinned to the same engine table that verified the unit, so you may trust this census exactly as you trusted the lessons it closes.',
  },
  {
    kind: 'heading',
    text: 'The concept map: five stations, named edges',
  },
  {
    kind: 'para',
    text: 'Draw the unit as a map and it reads as one sentence. The algorithm idea enters at the first station and is asked what it owes: finiteness, definiteness, input, output and effectiveness — the five tollgates, with correctness quantified over every instance. The claim walks to the second and is asked why it should be believed: induction, loop invariants, contradiction and counterexamples earn it. The earned method walks to the third and is asked how a story becomes computable: decomposition, pattern recognition and abstraction shape it. The shaped problem walks to the fourth station and is asked what it is: one object from the modeller’s shelf. And the chosen object walks to the fifth station to be written: pseudocode, flowcharts and trace tables.',
  },
  {
    kind: 'figure',
    caption:
      'The unit as one map: five stations — what it owes (1.1), why it must be proven (1.2), made computable (1.3), stories to structures (1.4) and written down (1.5) — joined by four named edges, each owned by its seat, with the return edge carrying the trace table’s audited rows back to the invariant proofs.',
    svg: alg1RConceptMapSvg(),
  },
  {
    kind: 'para',
    text: 'The edges carry names because each one is owned. From 1.1 to 1.2 runs the claim needing a proof: a definition that promises correctness on every instance has written a cheque only the reasoning shelf can cash. From 1.2 to 1.3 runs the shaping edge: proofs are easiest on problems already decomposed into repeating parts. From 1.3 to 1.4 runs the object edge: abstraction’s throwaway list decides which combinatorial object the story becomes. From 1.4 to 1.5 runs the language edge: a structure wants to be expressed, audited and timed. And the map carries one return edge — the trace table hands its audited rows back to the invariant proofs, which is why the map is a cycle and not a line.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The map walked',
    steps: [
      'Take the unit’s smallest story: name the class topper among 40 students, each scored in five subjects.',
      'So, at station 1.1 it is a problem — the wish stated in general terms — and one filled-in roster is an instance; a solution owes the right topper for every roster, not merely for the convenient ones.',
      'Now, at station 1.3 the story is shaped: it decomposes into four subproblems — read one student’s five marks, total them, keep a running best, compare and update — the per-student repetition being the pattern; abstraction throws away subject names, roll numbers and seating, keeping (name, total) pairs: Meera 438, Arjun 433, Sara 439.',
      'Now, at station 1.4 the kept detail is an object — a list of (name, total) pairs, the modelling decision itself; at station 1.5 the hunt is written as a five-line pseudocode loop, drawn as a flowchart, and audited by a trace table — the same running-best walk that closed at 88 at position 5 over [23, 71, 45, 9, 88, 56, 34].',
      'Check the return edge: the running-best claim is a loop invariant, and the trace table’s rows — update True at 71, update True at 88, False elsewhere — are exactly the evidence the three-step discipline marshals.',
      'Hence one story rides the whole map: Sara tops at 439 out of 500, the trace closes at 88, and both answers are the same running-best pattern wearing two costumes.',
    ],
    answer:
      'One story, five stations: the topper hunt is defined (1.1), shaped (1.3), modelled (1.4), written and audited (1.5), and proven by the running-best invariant (1.2) — the return edge in action.',
  },
  {
    kind: 'para',
    text: 'Notice the two orders the map now wears. The teaching order is the spine from top to bottom — definition, proof, thinking, modelling, expression — because each lesson needed the previous one’s vocabulary. The working order is the story’s own: a wish is stated, shaped, modelled and written, and only then does the audit hand its rows back to the proof. An examiner asks in the teaching order; a practitioner works in the working order.',
  },
  {
    kind: 'heading',
    text: 'The three bloodlines',
  },
  {
    kind: 'para',
    text: 'Maps show stations; bloodlines show descent. The unit’s content descends from three ancestors, and every block you have met descends from exactly one. The definition bloodline runs from the five properties through the correctness census to the technology argument — it answers what an algorithm is and why the word is expensive. The reasoning bloodline runs from the invariant walk through induction and recursion to contradiction and the counterexample craft — it answers how a claim becomes a theorem. The expression bloodline runs from the four thinking approaches through the objects shelf to pseudocode, flowcharts and the trace table — it answers how a story becomes a running, auditable artefact. Read the unit by seat and the bloodlines hide; read it by bloodline and the seats interleave, which is the order the examinations draw from.',
  },
  {
    kind: 'para',
    text: 'The definition bloodline begins at the working definition: an algorithm is a well-defined computational procedure that takes some value, or set of values, as input and produces some value, or set of values, as output — a sequence of computational steps that transforms the input into the output. The specification may live in English prose, in a program or in hardware, but it must be a precise description of the procedure, never a loose sketch of a hope. From that precision the five tollgates follow:',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The five tollgates, restated',
    text: 'Finiteness — terminates after finitely many steps. Definiteness — each step precisely defined. Input — zero or more values given initially. Output — one or more values produced. Effectiveness — each step basic enough to be carried out exactly, and in finite time. The census is Knuth’s, from the opening section of *The Art of Computer Programming*, and every syllabus asks it in this standing order.',
  },
  {
    kind: 'para',
    text: 'The second link is the correctness census: an algorithm is correct if, for every input instance, it halts with the correct output — never merely on the instances that were tried. An incorrect algorithm might not halt, or might halt with a wrong answer, and the honest footnote stands: an incorrect algorithm can still be useful when its error rate is controlled, the randomized primality preview being the classic case. The third link is the technology argument: computers may be fast but are not infinitely fast, and memory may be cheap but is not free, so time and space are bounded resources and efficiency is a technology in its own right. Even on infinitely fast machines you would still need algorithms to demonstrate that your method terminates with the correct answer.',
  },
  {
    kind: 'para',
    text: 'The technology argument was priced on two laptops, and the review re-quotes the bill because chapter 2 will grow it into a theorem. The fast laptop runs 10⁹ steps per second, the slow one 10⁸ — a factor of ten. At n = 10,000 the quadratic method costs 100,000,000 steps — 0.1 s on the fast machine, 1.0 s on the slow one — while the $n \\lg n$ method costs 130,000 steps, 1.30 ms even on the slow machine. At n = 1,000,000 the gulf becomes a canyon: the quadratic method costs 1,000,000,000,000 steps — 1,000 s, seventeen minutes, on the FAST laptop — while the $n \\lg n$ method costs 19,000,000 steps, 190 ms on the slow one. The method beats the machine by four orders of magnitude: the price is part of the definition, not an afterthought.',
  },
]

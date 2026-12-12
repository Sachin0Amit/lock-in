import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE PIPELINE BOARD: the source (the roster of 5 in   */
/* its ArrayList) feeding the lazy intermediates stacked one under    */
/* the other — the filter’s tier-G test, then the map to the annual    */
/* fee — down to the one terminal switch; the roster flows through     */
/* the filter and 2 of 5 survive.                                      */
/* ------------------------------------------------------------------ */

function jav62BoardSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 612" role="img" aria-label="The pipeline board. The source plate: the roster of 5 — the ArrayList of 6.1, walked by the stream method, insertion order Asha, Bala, Chetan, Divya, Esha. Five member chips flow down into the first intermediate: filter, the tier-G test per member, lazy — it does nothing until a terminal fires. The verdict row: Asha and Esha survive, 2 of 5; Bala, Chetan and Divya are refused. The second intermediate: map, each survivor to its annual fee, lazy — the fees 2,400 and 2,400 wait in the recipe. The terminal plate: collect, forEach, count — the switch that runs everything; the count terminal hands back 2, the fee sum hands back 4,800. The law strip: a pipeline is a recipe, not a computation — nothing moves until the terminal.">`)
  parts.push(`<defs><marker id="jav62bArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the pipeline board — one source, lazy middles, one switch</text>`)
  // the source plate
  parts.push(`<rect x="100" y="44" width="600" height="88" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="72" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">THE SOURCE — the roster of 5</text>`)
  parts.push(`<text x="400" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the ArrayList of 6.1, walked by the stream method</text>`)
  parts.push(`<text x="400" y="116" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">insertion order — Asha · Bala · Chetan · Divya · Esha</text>`)
  // the five member chips
  const members = [
    { name: 'Asha', detail: 'tier G · fee 2,400', pass: true },
    { name: 'Bala', detail: 'tier T · fee 1,800', pass: false },
    { name: 'Chetan', detail: 'tier M · fee 2,000', pass: false },
    { name: 'Divya', detail: 'tier T · fee 1,800', pass: false },
    { name: 'Esha', detail: 'tier G · fee 2,400', pass: true },
  ]
  for (let i = 0; i < members.length; i++) {
    const x = 24 + i * 152
    const cx = x + 71
    const edge = members[i].pass ? '#059669' : '#94a3b8'
    parts.push(`<rect x="${x}" y="148" width="142" height="46" rx="8" fill="#e2e8f0" stroke="${edge}" stroke-width="1.5"/>`)
    parts.push(`<text x="${cx}" y="167" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">${members[i].name}</text>`)
    parts.push(`<text x="${cx}" y="186" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${members[i].detail}</text>`)
  }
  // arrows from the chips into the filter
  for (let i = 0; i < members.length; i++) {
    const cx = 95 + i * 152
    parts.push(`<line x1="${cx}" y1="194" x2="${cx}" y2="214" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav62bArrow)"/>`)
  }
  // the filter plate
  parts.push(`<rect x="100" y="218" width="600" height="86" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="244" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">INTERMEDIATE — filter · the tier-G test per member</text>`)
  parts.push(`<text x="400" y="266" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the lambda — one boolean door per element, the 4.2 canLead shape</text>`)
  parts.push(`<text x="400" y="288" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#d97706">LAZY — this stage does nothing until a terminal fires</text>`)
  // the verdict row
  parts.push(`<rect x="100" y="318" width="180" height="38" rx="8" fill="#059669" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="190" y="342" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">Asha — survives</text>`)
  parts.push(`<rect x="300" y="318" width="180" height="38" rx="8" fill="#059669" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="390" y="342" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">Esha — survives</text>`)
  parts.push(`<rect x="510" y="318" width="250" height="38" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<text x="635" y="342" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">Bala · Chetan · Divya — refused</text>`)
  parts.push(`<text x="635" y="378" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">2 of 5 survive — count hands back 2</text>`)
  // arrows from the survivors into the map plate
  parts.push(`<line x1="190" y1="356" x2="190" y2="384" stroke="#059669" stroke-width="1.5" marker-end="url(#jav62bArrow)"/>`)
  parts.push(`<line x1="390" y1="356" x2="390" y2="384" stroke="#059669" stroke-width="1.5" marker-end="url(#jav62bArrow)"/>`)
  // the map plate
  parts.push(`<rect x="100" y="390" width="600" height="74" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="414" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">INTERMEDIATE — map · each survivor to its annual fee</text>`)
  parts.push(`<text x="400" y="436" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the fees 2,400 and 2,400 wait in the recipe — LAZY</text>`)
  // arrow from the map plate into the terminal
  parts.push(`<line x1="400" y1="464" x2="400" y2="476" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav62bArrow)"/>`)
  // the terminal plate
  parts.push(`<rect x="100" y="480" width="600" height="74" rx="10" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="504" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#d97706">TERMINAL — collect · forEach · count</text>`)
  parts.push(`<text x="400" y="526" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the switch that runs everything — count hands back 2 · the fee sum hands back 4,800</text>`)
  // the law strip
  parts.push(`<rect x="100" y="568" width="600" height="36" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="590" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">a pipeline is a recipe, not a computation — nothing moves until the terminal</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks62a: Block[] = [
  {
    kind: 'heading',
    text: 'The walk gets handed over',
  },
  {
    kind: 'para',
    text: 'Every census the Sahyadri Trek Club has run since chapter 2 has shared one skeleton. The fee collector of ch. 2 walked the roster with a loop, holding the accumulator in one hand and the test in the other; the object walks of ch. 3 repeated the shape, the file reads of 5.2 repeated it again, and 6.1 priced the very container the loop walks. In all of those programs the same three jobs belonged to US: we advanced from element to element, we decided which elements mattered, and we folded the answer by hand. The style has a name — external iteration, the program outside the container driving the walk — and it is honest, explicit and repetitive: honest because nothing runs that we did not type, explicit because the walk sits right there on the page, and repetitive because every new tool re-walks the same skeleton the last one did. This lesson hands the walk over to the library, and the whole streams API is that one move made systematic.',
  },
  {
    kind: 'para',
    text: 'The move needs three terms, all defined here and used all lesson. A stream is a sequence of elements carried from a source through a series of operations to a result — not a container, and not a copy of one: it holds nothing, and it hands elements over only as a pipeline pulls them. A stream pipeline is the assembled line: one source, zero or more intermediate operations, and exactly one terminal operation. The style is called declarative, because the program declares WHAT the census needs — filter on tier-G, map to the fee, sum — while the library supplies the HOW of the walk. In the loop era we wrote the walking; in the pipeline era, called internal iteration, the container’s own machinery drives from element to element, and our code shrinks to the decisions that actually differ between one census and the next.',
  },
  {
    kind: 'para',
    text: 'The census of a pipeline has exactly three stations, and every example in this lesson is an instance of it. The source is where the elements come from: the stream method on a collection — the roster of five, living in the ArrayList that 6.1 pinned — the array door that streams an array’s entries, or the Files.lines door of 5.2, which makes roster.txt itself a stream of lines. The intermediate operations transform the stream stage by stage: filter keeps the elements that pass a boolean test, map turns each element into another value, sorted arranges them — and every one of them is lazy, a word the next section prices precisely. The terminal operation is the pipeline’s one switch: collect gathers the survivors into a container, forEach reports each one, count answers how many there are. One source, zero or more lazy middles, exactly one switch: the pipeline census, the most predictable shape in the modern API.',
  },
  {
    kind: 'table',
    caption: 'The pipeline census — the three stations every stream walk assembles, and the job each station owns.',
    head: ['The station', 'Who lives there', 'The job'],
    rows: [
      ['the source', 'the stream method on a collection · the array door · the Files.lines door of 5.2', 'hands the elements over one at a time — the roster of 5, in insertion order'],
      ['the intermediates — LAZY', 'filter · map · sorted', 'transform the stream stage by stage — and do nothing until the terminal fires'],
      ['the terminal — the switch', 'collect · forEach · count', 'fires the walk, runs every stage above it, and produces the result'],
    ],
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Stream',
        def: 'A sequence of elements carried from a source through operations to a result. A stream is not a container — it holds nothing; it hands elements over as the pipeline pulls them.',
      },
      {
        term: 'Stream pipeline',
        def: 'The assembled line: one source, zero or more intermediate operations, exactly one terminal operation. The guides census — source, filter, map, sum — is a pipeline of four stations.',
      },
      {
        term: 'Source',
        def: 'Where a stream’s elements come from: a collection’s stream method, the array door, or the Files.lines door on roster.txt — lazy in every case.',
      },
      {
        term: 'Intermediate operation',
        def: 'A stage that transforms one stream into another — filter, map, sorted. Always lazy: it records the recipe and does no work until a terminal fires.',
      },
      {
        term: 'Terminal operation',
        def: 'The pipeline’s one switch — collect, forEach, count. It fires the walk, forces every lazy stage above it to run, and produces the pipeline’s result.',
      },
      {
        term: 'Laziness',
        def: 'The pinned verdict that intermediate operations do nothing until the terminal runs. The pipeline is a recipe, not a computation.',
      },
      {
        term: 'Declarative style',
        def: 'Saying WHAT a census needs — filter on tier-G, map to the fee, sum — while the library supplies the HOW of the walk. The loop’s opposite, station for station.',
      },
    ],
  },
  {
    kind: 'figure',
    caption: 'The pipeline board. The source — the roster of 5 in its ArrayList, walked by the stream method — feeds the two lazy intermediates stacked below it: the filter’s tier-G test and the map to the annual fee. Five members enter the filter and two survive, Asha and Esha; the terminal switch at the bottom runs everything — the count terminal hands back 2, and the fee sum hands back 4,800.',
    svg: jav62BoardSvg(),
  },
  {
    kind: 'para',
    text: 'Read the board top to bottom and every station of the census is on it. The five members enter the filter in the insertion order the ArrayList has kept since 6.1 — Asha, Bala, Chetan, Divya, Esha — and the tier-G test refuses three of them, leaving Asha and Esha, the club’s two guides, 2 of the 5. The map stage holds their two fees, 2,400 and 2,400, waiting inside the recipe; nothing has moved yet, because both middles are lazy. The terminal is the switch: one flip and the whole board runs — the count answers 2 and the fee sum answers 4,800, the two numbers the next section predicts cold.',
  },
  {
    kind: 'algorithm',
    title: 'Era one — the guides census the external-loop way',
    lines: [
      { code: '// the club’s ch. 2 skeleton — WE hold the walk', note: 'the same shape the fee collector, the object walks and the file reads all used' },
      { code: 'int guides = 0;', note: 'the accumulator, declared by hand' },
      { code: 'int guideFees = 0;', note: 'a second accumulator, for the money' },
      { code: 'for (Member m : roster) {', note: 'the for-each of ch. 2 — the iterator in disguise' },
      { code: "  if (m.tier() == 'G') {", note: 'the tier test, spelled by hand inside the walk' },
      { code: '    guides++;', note: 'we advance the count ourselves' },
      { code: '    guideFees += m.fee();', note: 'we fold the survivor’s fee ourselves' },
      { code: '  }', note: 'the braces close around the HOW' },
      { code: '}', note: 'the loop ends — the census lives in two variables' },
    ],
    note: 'Nothing here is wrong: the loop compiles, runs and lands on 2 guides with fees 4,800. The cost is only that the program carries three jobs at once — the walk, the test and the accumulation — and that every other census tool carries all three again.',
  },
  {
    kind: 'algorithm',
    title: 'Era two — the same census, the pipeline way',
    lines: [
      { code: 'long guides = roster.stream()', note: 'the source: the ArrayList of 5 hands its members over' },
      { code: "    .filter(m -> m.tier() == 'G')", note: 'the intermediate: the tier test declared, not walked' },
      { code: '    .count();', note: 'the terminal: the switch that runs everything — hands back 2' },
      { code: '', note: '' },
      { code: 'int guideFees = roster.stream()', note: 'a second recipe, rebuilt from the same source' },
      { code: "    .filter(m -> m.tier() == 'G')", note: 'the same lazy tier door, rebuilt in the recipe' },
      { code: '    .mapToInt(m -> m.fee())', note: 'each survivor to its annual fee — the primitive int door' },
      { code: '    .sum();', note: 'the terminal folds 2,400 and 2,400 — hands back 4,800' },
    ],
    note: 'Two pipelines, four stations each, and not one word about how to walk: the library holds the advance, the test’s scheduling and the fold. The count terminal hands back 2 and the sum terminal hands back 4,800 — the same numbers the loop earned, earned again by declaration.',
  },
  {
    kind: 'para',
    text: 'Set the two programs side by side and the trade is exact. The loop names the container, the index and two accumulators; the pipeline names the source, the test and the result. The loop’s HOW — advance, test, accumulate, repeat — is identical in every walking tool the club owns, and the pipeline moves it into the library, written once and written well. What stays in our source is the part that genuinely varies between censuses: which test, which mapping, which landing — and that is the declarative promise the whole API sells.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The disguise handed one level deeper',
    text: 'Chapter 2 taught the for-each loop; 6.1’s Iterable verdict cashed it as the iterator in disguise — hasNext and next under the hood. The stream is the same story one step further: the iterator itself disappears into the library, and with it the accumulator and the index. External iteration keeps the walk in our hands; internal iteration — the pipeline’s walk — keeps only the decisions in them. Three chapters, one direction of travel: less HOW in our source each time, and never less honesty about WHAT the program does.',
  },
  {
    kind: 'heading',
    text: 'The laziness verdict — a recipe, not a computation',
  },
  {
    kind: 'para',
    text: 'Here is the property that separates pipelines from every container walk this book has run: the intermediate operations do NOTHING until the terminal runs. Build the whole recipe — the stream of the roster, filtered on the tier-G door, mapped to the fee — and store it in a variable, and the program has done no work at all: no member tested, no fee read, no element moved. The pipeline is a recipe, not a computation, and that laziness verdict is the most examined sentence in the streams API. A pipeline that never receives a terminal is a silent no-op: it compiles, it runs, it does nothing, and the only evidence of the bug is the missing output.',
  },
  {
    kind: 'para',
    text: 'The library behaves this way because laziness is what lets a pipeline skip the work it does not need. A terminal that needs only the first match can stop the walk at the first survivor — the findFirst door, whose box lesson 6.3 prices in full — and on a lazy pipeline the unneeded elements are never tested at all. An eager pipeline would walk the entire roster first and throw most of the walk away. The same verdict governs files: a lazy line stream can answer a question about a huge log’s first lines without ever reading the rest, which is exactly why the Files.lines door of 5.2 streams instead of slurping.',
  },
  {
    kind: 'algorithm',
    title: 'The laziness probe — a print inside the filter',
    lines: [
      { code: 'Stream<Member> recipe = roster.stream()', note: 'a pipeline stored in a variable — no terminal yet' },
      { code: '    .filter(m -> {', note: 'the test, opened as a block so it can report' },
      { code: '      System.out.println(m.name());', note: 'the probe — one line per member TESTED' },
      { code: "      return m.tier() == 'G';", note: 'the test itself — the tier-G door' },
      { code: '    });', note: 'the recipe is now complete, sitting on the shelf' },
      { code: 'System.out.println("built");', note: 'prints built — and nothing else has run' },
      { code: 'long survivors = recipe.count();', note: 'the terminal fires — now all five names print, in order' },
    ],
    note: 'The build prints one line: built. The terminal prints five more — Asha, Bala, Chetan, Divya, Esha, in the insertion order the ArrayList keeps — because the count forces the filter to test every member, and the test prints as it runs. The count itself then hands back 2.',
  },
  {
    kind: 'table',
    caption: 'The laziness probe’s ledger — what has run after each statement, predicted cold before the program starts.',
    head: ['The statement', 'What has run when it completes'],
    rows: [
      ['the pipeline built and stored, no terminal', 'nothing — no test, no walk; a recipe on the shelf'],
      ['the print between the build and the terminal', 'one line, built — the recipe still has not moved'],
      ['the count terminal attached', 'the switch flips: all five members are tested in order, five probe lines print, the count lands on 2'],
      ['a second terminal on the same stream', 'refused at run time — the stream was consumed by the terminal that fired'],
    ],
  },
  {
    kind: 'para',
    text: 'Two housekeeping laws complete the verdict, and both return later in the chapter. First, a stream is single-use: the terminal that fires consumes it, and a second terminal on the same stream is refused at run time — the recipe is spent, not rewound, which is why the fee census in the next section rebuilds its pipeline from the source rather than reusing the first. Second, a stream that owns a resource must be closed: the Files.lines door opens a file, so it rides the 5.2 discipline — try-with-resources, the close guaranteed on every exit path. Laziness, single use, close management: three laws that cost nothing to keep and that the exams ask cold.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The silent no-op — a recipe never cooked',
    text: 'The laziness verdict has one trap that has caught every stream learner: the pipeline without a terminal. It compiles cleanly — the source call returns, the filter call returns, the program exits normally — and the census simply never happens. No exception names the missing switch; the output window is just quiet. The house rule: every pipeline ends in exactly one terminal, written on the same breath as the recipe; a pipeline stored without a terminal is a bug waiting for its review, not a program waiting for its data.',
  },
]

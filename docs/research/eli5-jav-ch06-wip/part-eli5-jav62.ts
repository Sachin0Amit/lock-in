import type { Block, Lesson } from '../../src/data/library/types'
export const blocks62a: Block[] = [
  {
    kind: 'heading',
    text: 'The walk gets handed to the library',
  },
  {
    kind: 'para',
    text: 'Every census the Sahyadri Trek Club has run since chapter 2 has had the same skeleton. Do you remember the fee collector of ch. 2? It walked the roster with a loop. One hand held the **accumulator** — the running total. The other hand held the test. The object walks of ch. 3 repeated that shape. The file reads of 5.2 repeated it again. And 6.1 priced the very container the loop walks. In every one of those programs, three jobs belonged to US. We stepped from element to element. We picked which elements mattered. We folded the answer by hand. All three jobs, every single time, were ours. That style has a name: **external iteration** — the program outside the container drives the walk. It is honest, because nothing runs that we did not type. It is explicit, because the walk sits right there on the page. And it is repetitive, because every new tool re-walks the same skeleton as the last one. This lesson hands the walk over to the library. The whole streams API is that one move, made systematic.',
  },
  {
    kind: 'para',
    text: 'The move needs three words, and we will use them all lesson long. First: a **stream** is a line of elements carried from a source, through some operations, to a result. It is not a container. It is not a copy of one either. It holds nothing. It hands elements over only when a pipeline pulls them. Second: a **stream pipeline** is the assembled line. It has one source. It has zero or more intermediate operations. And it has exactly one terminal operation. Third: the style is called **declarative**, because the program declares WHAT the census needs — filter on tier-G, map to the fee, sum — while the library supplies the HOW of the walk. In the loop era, we wrote the walking ourselves. In the pipeline era, the walk is called **internal iteration**: the container’s own machinery drives from element to element, and our code shrinks to the small decisions — the ones that truly differ from one census to the next.',
  },
  {
    kind: 'para',
    text: 'The census of a pipeline has exactly three stations. Every example in this lesson is one instance or another of them. Station one: the **source**. That is where the elements come from. The stream method on a collection is one — the roster of five, living in the ArrayList that 6.1 pinned. The array door is another; it streams an array’s entries. And the Files.lines door of 5.2 is a third; it makes roster.txt itself a stream of lines. Station two: the **intermediate operations**. They transform the stream stage by stage. The **filter** keeps the elements that pass a boolean test. The **map** turns each element into another value. And **sorted** arranges them. Every one of them is **lazy** — it waits, and does no work yet. The next section prices that word precisely. Station three: the **terminal operation**. It is the pipeline’s one switch. **collect** gathers the survivors into a container. **forEach** reports each one. **count** answers how many there are. So: one source, zero or more lazy middles, exactly one switch. That is the pipeline census — the most predictable shape in the modern API.',
  },
  {
    kind: 'table',
    caption: 'The pipeline census. Every stream walk assembles these three stations, and each station owns one job.',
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
        def: 'A line of elements carried from a source, through operations, to a result. A stream is not a container. It holds nothing. It hands elements over as the pipeline pulls them.',
      },
      {
        term: 'Stream pipeline',
        def: 'The assembled line: one source, zero or more intermediate operations, exactly one terminal operation. The guides census is one of these — source, filter, map, sum — a pipeline of four stations.',
      },
      {
        term: 'Source',
        def: 'Where a stream’s elements come from: a collection’s stream method, the array door, or the Files.lines door on roster.txt. Lazy in every case.',
      },
      {
        term: 'Intermediate operation',
        def: 'A stage that turns one stream into another — filter, map, sorted. Always lazy: it records the recipe and does no work until a terminal fires.',
      },
      {
        term: 'Terminal operation',
        def: 'The pipeline’s one switch — collect, forEach, count. It fires the walk. It forces every lazy stage above it to run. And it produces the pipeline’s result.',
      },
      {
        term: 'Laziness',
        def: 'The pinned verdict: intermediate operations do nothing until the terminal runs. The pipeline is a recipe, not a computation.',
      },
      {
        term: 'Declarative style',
        def: 'Saying WHAT a census needs — filter on tier-G, map to the fee, sum — while the library supplies the HOW. The loop’s opposite, station for station.',
      },
    ],
  },
  {
    kind: 'figure',
    caption: 'The pipeline board. The source sits at the top: the roster of 5 in its ArrayList, walked by the stream method. Below it stack the two lazy intermediates — the filter’s tier-G test, and the map to the annual fee. Five members enter the filter. Two survive: Asha and Esha. The terminal switch at the bottom runs everything. The count terminal hands back 2. The fee sum hands back 4,800.',
    svg: jav62BoardSvg(),
  },
  {
    kind: 'para',
    text: 'Read the board top to bottom. Every station of the census is on it. The five members enter the filter in the insertion order the ArrayList has kept since 6.1: Asha, Bala, Chetan, Divya, Esha. The tier-G test refuses three of them. That leaves Asha and Esha, the club’s two guides — 2 of the 5. The map stage holds their two fees, 2,400 and 2,400, waiting inside the recipe. Nothing has moved yet, because both middles are lazy. Can you guess what makes it move? Then comes the terminal, the switch. One flip, and the whole board runs. The count answers 2. The fee sum answers 4,800. Those are the two numbers the next section predicts cold.',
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
    text: 'Set the two programs side by side. The trade is exact. The loop names the container, the index and two accumulators. The pipeline names the source, the test and the result. The loop’s HOW — advance, test, accumulate, repeat — is the same in every walking tool the club owns. The pipeline moves that HOW into the library. There it is written once, and written well. What stays in our source? Only the part that truly changes from census to census: which test, which mapping, which landing. That is the declarative promise the whole API sells. Say it once, out loud: the WHAT is ours, and the HOW is theirs.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The disguise, one level deeper',
    text: 'Chapter 2 taught the for-each loop. Lesson 6.1’s Iterable verdict cashed it as the iterator in disguise — hasNext and next under the hood. The stream is the same story, one step further: the iterator itself disappears into the library, and the accumulator and the index go with it. External iteration keeps the walk in our hands; internal iteration — the pipeline’s walk — keeps only the decisions in them. In five-year-old words: the old way is you pulling every member along the trail yourself. The new way is the library doing the walking. You only say who may come, and where the walk ends. Three chapters, one direction of travel: less HOW in our source each time, and never less honesty about WHAT the program does.',
  },
  {
    kind: 'heading',
    text: 'The laziness verdict — a recipe, not a computation',
  },
  {
    kind: 'para',
    text: 'Here is the property that separates pipelines from every container walk this book has run: the intermediate operations do NOTHING until the terminal runs. Nothing at all. Build the whole recipe — the stream of the roster, filtered on the tier-G door, mapped to the fee — and store it in a variable. Has the program done any work yet? No. No member was tested. No fee was read. No element moved. The pipeline is a recipe, not a computation. That laziness verdict is the most examined sentence in the streams API. And a pipeline that never receives a terminal is a silent no-op. It compiles. It runs. It does nothing. The only evidence of the bug is the missing output.',
  },
  {
    kind: 'para',
    text: 'Why does the library behave this way? Because laziness lets a pipeline skip the work it does not need. Some terminals need only the first match. The **findFirst** door can stop the walk at the first survivor — lesson 6.3 prices its box in full. On a lazy pipeline, the unneeded elements are never tested at all. An eager pipeline would walk the entire roster first, and then throw most of the walk away. The same verdict governs files. A lazy line stream can answer a question about a huge log’s first lines without ever reading the rest. That is exactly why the Files.lines door of 5.2 streams instead of slurping.',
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
    caption: 'The laziness probe’s ledger. What has run after each statement — predicted cold, before the program even starts.',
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
    text: 'Two housekeeping laws complete the verdict. Both return later in the chapter. First: a stream is single-use. The terminal that fires consumes it. A second terminal on the same stream is refused at run time. The recipe is spent, not rewound. A cooked recipe cannot be cooked again. That is why the fee census in the next section rebuilds its pipeline from the source, rather than reusing the first one. Second: a stream that owns a resource must be closed. The Files.lines door opens a file, so it rides the 5.2 discipline — try-with-resources, with the close guaranteed on every exit path. Laziness, single use, close management. Three little laws. They cost nothing to keep, and the exams ask them cold.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The silent no-op — a recipe never cooked',
    text: 'The laziness verdict has one trap. It has caught every stream learner. The trap is the pipeline without a terminal. It compiles cleanly. The source call returns. The filter call returns. The program exits normally. And the census simply never happens. No exception names the missing switch. The output window is just quiet. So here is the house rule: every pipeline ends in exactly one terminal, written on the same breath as the recipe. A pipeline stored without a terminal is a bug waiting for its review — not a program waiting for its data.',
  },
]

// ---------------------------------------------------------------------------
// seat 62 part part-jav62-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE GROUPING MAP: the five roster members falling    */
/* through one groupingBy collector — the classifier hands each        */
/* member its home-city key — into three buckets: Pune 2, Delhi 2,      */
/* Nashik 1. One collector builds a Map of lists.                       */
/* ------------------------------------------------------------------ */

function jav62GroupingSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 408" role="img" aria-label="The grouping map. Five member chips at the top: Asha Pune, Bala Nashik, Chetan Pune, Divya Delhi, Esha Delhi. Arrows run down into the collector plate: groupingBy home city — one function per member, the classifier hands back the bucket key. Three buckets land below: Pune holds Asha and Chetan, 2 members; Delhi holds Divya and Esha, 2 members; Nashik holds Bala, 1 member. The law strip: one collector builds a Map of lists — Pune 2, Delhi 2, Nashik 1.">`)
  parts.push(`<defs><marker id="jav62gArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the grouping map — one collector, three buckets</text>`)
  // the five member chips
  const chips = [
    { name: 'Asha', city: 'Pune', key: 'Pune' },
    { name: 'Bala', city: 'Nashik', key: 'Nashik' },
    { name: 'Chetan', city: 'Pune', key: 'Pune' },
    { name: 'Divya', city: 'Delhi', key: 'Delhi' },
    { name: 'Esha', city: 'Delhi', key: 'Delhi' },
  ]
  for (let i = 0; i < chips.length; i++) {
    const x = 24 + i * 152
    const cx = x + 71
    parts.push(`<rect x="${x}" y="44" width="142" height="44" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
    parts.push(`<text x="${cx}" y="62" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">${chips[i].name}</text>`)
    parts.push(`<text x="${cx}" y="80" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">of ${chips[i].city}</text>`)
  }
  // arrows from the chips into the collector plate
  for (let i = 0; i < chips.length; i++) {
    const cx = 95 + i * 152
    parts.push(`<line x1="${cx}" y1="88" x2="${cx}" y2="114" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav62gArrow)"/>`)
  }
  // the collector plate
  parts.push(`<rect x="180" y="120" width="440" height="62" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="144" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">THE COLLECTOR — groupingBy home city</text>`)
  parts.push(`<text x="400" y="166" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the classifier — one function per member, handing back the bucket key</text>`)
  // arrows from the collector plate into the three buckets
  const bucketXs = [180, 400, 620]
  for (let i = 0; i < bucketXs.length; i++) {
    parts.push(`<line x1="${bucketXs[i]}" y1="182" x2="${bucketXs[i]}" y2="206" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav62gArrow)"/>`)
  }
  // the three buckets
  const buckets = [
    { x: 80, w: 200, city: 'Pune', count: 'Pune — 2', names: ['Asha', 'Chetan'], color: '#2563eb' },
    { x: 300, w: 200, city: 'Delhi', count: 'Delhi — 2', names: ['Divya', 'Esha'], color: '#059669' },
    { x: 520, w: 200, city: 'Nashik', count: 'Nashik — 1', names: ['Bala'], color: '#7c3aed' },
  ]
  for (let i = 0; i < buckets.length; i++) {
    const b = buckets[i]
    const cx = b.x + b.w / 2
    parts.push(`<rect x="${b.x}" y="210" width="${b.w}" height="128" rx="10" fill="#e2e8f0" stroke="${b.color}" stroke-width="1.5"/>`)
    parts.push(`<text x="${cx}" y="236" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="${b.color}">${b.count}</text>`)
    parts.push(`<line x1="${b.x + 20}" y1="248" x2="${b.x + b.w - 20}" y2="248" stroke="#94a3b8" stroke-width="1.0"/>`)
    for (let j = 0; j < b.names.length; j++) {
      parts.push(`<text x="${cx}" y="${274 + j * 28}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">${b.names[j]}</text>`)
    }
    parts.push(`<text x="${cx}" y="326" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">one list, in arrival order</text>`)
  }
  // the law strip
  parts.push(`<rect x="100" y="360" width="600" height="36" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="382" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">one collector builds a Map of lists — Pune 2 · Delhi 2 · Nashik 1</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks62b: Block[] = [
  {
    kind: 'heading',
    text: 'The roster priced the pipeline way',
  },
  {
    kind: 'para',
    text: 'Price the recipe on the club’s own ground. Every number there is already pinned. That is what makes this the safest practice ground in the whole book. The five members are Asha, Bala, Chetan, Divya and Esha, in the insertion order the ArrayList keeps. Exactly two of them carry the tier letter G: Asha of Pune and Esha of Delhi, the club’s guides. Their annual fees are 2,400 and 2,400. So the guides census is a story of two folds. The tier-G door keeps 2 of the 5. The fee terminal folds the survivors’ fees into 4,800. A pipeline reads that story left to right. The stream of the roster. Filtered on the tier-G door. Mapped to the annual fee. Summed at the terminal. Every word of it is pinned ground. The pipeline merely re-prices a census the club has carried since ch. 3.',
  },
  {
    kind: 'para',
    text: 'Let us look once inside the filter’s door. It is the 4.2 cash arriving in full. Lesson 4.2 pinned the **functional interface** — a contract with exactly one abstract method. It also pinned the club’s own canLead door: one boolean promise, no state, one body owed. Filter consumes precisely that shape. Its parameter is the standard library’s one-abstract-method test contract. And the lambda handed in — a parameter, the arrow token, a boolean body — is the body of that single promise, applied once per element on the walk. Nothing new was invented for streams. The 4.2 census was the whole toll. Every stage of this lesson — filter’s test, map’s transform, sorted’s ordering — is a functional interface, in exactly the sense 4.2 defined.',
  },
  {
    kind: 'algorithm',
    title: 'The guides census, priced as two pipelines',
    lines: [
      { code: 'long guides = roster.stream()', note: 'the source hands over the 5 members, in insertion order' },
      { code: "    .filter(m -> m.tier() == 'G')", note: 'the tier test per member — Asha and Esha survive, 2 of 5' },
      { code: '    .count();', note: 'the switch fires — hands back 2' },
      { code: '', note: '' },
      { code: 'int guideFees = roster.stream()', note: 'the same source, a second recipe' },
      { code: "    .filter(m -> m.tier() == 'G')", note: 'the same lazy tier door — rebuilt, not reused' },
      { code: '    .mapToInt(m -> m.fee())', note: 'each survivor to its annual fee — the primitive int door, no boxes' },
      { code: '    .sum();', note: 'the terminal folds 2,400 and 2,400 — hands back 4,800' },
    ],
    note: 'Two recipes, one roster, and the single-use law explains the second stream call: the first pipeline was spent by its count, so the fee census builds the recipe again from the source. The primitive door rides the 4.3 two-worlds law — fees are int values, and the primitive stream keeps them in the value world instead of boxing each one.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Price the guides filter, then predict the terminals cold',
    steps: [
      'Take the roster as pinned: five members in insertion order. Asha of Pune, tier G, fee 2,400. Bala of Nashik, tier T, fee 1,800. Chetan of Pune, tier M, fee 2,000. Divya of Delhi, tier T, fee 1,800. Esha of Delhi, tier G, fee 2,400. That line of five is the source the stream method walks.',
      'So, run the tier test per member, in order. Asha passes. Bala is refused. Chetan is refused. Divya is refused. Esha passes. That is 2 of the 5 surviving. The count terminal will hand back 2, whatever else the pipeline declares.',
      'Now, map each survivor to its annual fee. Asha maps to 2,400. Esha maps to 2,400. The recipe holds the two fees lazily. And the sum terminal folds them into $2{,}400 + 2{,}400 = 4{,}800$.',
      'Check the whole-roster terminals beside them. A count on the unfiltered stream hands back 5. The fee sum folds all five fees into 10,400. And the honest mean is 10,400 spread over 5 — the $2{,}080$ the club has carried since ch. 3.',
      'Hence the predictions, made before any program ran: guides 2, guide fees 4,800, roster count 5, fee total 10,400, honest mean 2,080. The pipeline lands the census cold, because the pins were cold first.',
    ],
    answer: 'The guides filter keeps 2 of 5 — Asha and Esha — with fees $2{,}400 + 2{,}400 = 4{,}800$; the whole roster answers count 5, fee total 10,400, honest mean 2,080.',
  },
  {
    kind: 'derivation',
    title: 'The guides fee census — two survivors, two fees, one terminal',
    statement: 'The guides pipeline must land on the fee sum the club already knows. Price it station by station.',
    steps: [
      {
        label: 'The source census',
        formula: '5',
        explanation: 'The stream method walks the ArrayList of five members in insertion order: Asha, Bala, Chetan, Divya, Esha. That is the 6.1 container, unchanged.',
      },
      {
        label: 'The filter census',
        formula: '2',
        explanation: 'The tier-G door refuses Bala, Chetan and Divya. The survivors are Asha and Esha — the two guides the world has pinned since ch. 3.',
      },
      {
        label: 'The fee map',
        formula: '2400 + 2400',
        explanation: 'Each survivor maps to its annual fee: 2,400 for Asha, and 2,400 for Esha. The fees ride the primitive int stream, with no boxes on the way.',
      },
      {
        label: 'The terminal fold',
        formula: '4800',
        explanation: 'The sum terminal folds the two fees once the switch fires. Two equal guide fees — and the honest total.',
      },
    ],
    result: 'The guides fee census lands on $4{,}800$ — 2 of 5 members, fees $2{,}400$ and $2{,}400$, folded by one terminal.',
  },
  {
    kind: 'para',
    text: 'The whole-roster terminals are where the chapter’s older debts get paid back in one currency. The count terminal on the unfiltered stream hands back 5. That is the census 5.2 landed by reading roster.txt line by line. The fee sum — the stream of the roster, mapped to the fee, summed — folds 2,400, 1,800, 2,000, 1,800 and 2,400 into 10,400. That is the fee census 5.2 pinned on the file. The average terminal divides the sum by the count. It hands back the honest mean, 2,080 — the number the club has carried since ch. 3. Three terminals. Three one-line pipelines. One source. Each terminal is one line of code — the pipeline era in miniature. The 5.2 file census is not merely remembered; it is reborn. This time there is no loop, and no token carving, anywhere in sight.',
  },
  {
    kind: 'algorithm',
    title: 'The whole-roster terminals — the 5.2 census reborn',
    lines: [
      { code: 'long count = roster.stream()', note: 'the unfiltered source — all five members' },
      { code: '    .count();', note: 'the terminal hands back 5' },
      { code: '', note: '' },
      { code: 'int total = roster.stream()', note: 'the fee census, rebuilt from the source' },
      { code: '    .mapToInt(m -> m.fee())', note: 'the primitive door — fees as int values, no boxes' },
      { code: '    .sum();', note: 'folds the five fees — hands back 10400' },
      { code: '', note: '' },
      { code: 'double mean = roster.stream()', note: 'the honest mean, as its own pipeline' },
      { code: '    .mapToInt(m -> m.fee())', note: 'the same primitive door again' },
      { code: '    .average()', note: 'answers in a box that may be empty — the 6.3 doorstep' },
      { code: '    .orElse(0);', note: 'the fallback door — 10400 over 5 hands back 2080' },
    ],
    note: 'Three terminals, one source, and the single-use law prices each: every pipeline here is rebuilt because the one before was spent. The average terminal’s box is lesson 6.3’s subject arriving early — the fallback door opens the box honestly, and 10,400 over 5 is 2,080.',
  },
  {
    kind: 'equation',
    latex: '10400 = 5 \\times 2080',
    note: 'The honest mean in one line. The five fees total 10,400. The total is exactly five honest means. The arithmetic is unchanged since ch. 3 — only the walker changed.',
  },
  {
    kind: 'table',
    caption: 'The terminal census, predicted cold from the pins. Every pipeline walk in this lesson lands on one of these numbers.',
    head: ['The pipeline', 'The terminal hands back'],
    rows: [
      ['the roster, filtered on tier-G, counted', '2 — Asha and Esha, the tier-G survivors'],
      ['the guides, mapped to fees, summed', '4,800 — the fee 2,400 folded with the fee 2,400'],
      ['the roster, counted', '5 — the member census'],
      ['the roster, mapped to fees, summed', '10,400 — the 5.2 fee census reborn'],
      ['the roster, mapped to fees, averaged', '2,080 — the honest mean'],
      ['the ratings board, mapped to ints, summed', '21 — the 5.1 census reborn'],
      ['the ratings board, mapped to ints, averaged', '4.2 — the honest ratings mean'],
    ],
  },
  {
    kind: 'para',
    text: 'The **mapToInt** door needs its name before the ratings board rides it. A stream of objects transforms through one-argument contracts. But a census of numbers wants the primitive world of ch. 2 — int values, not Integer boxes. mapToInt is the door between the two worlds of 4.3. It lands the pipeline in a stream of int values, where sum and average are terminals again. The ratings board of 5.1 is pinned as the walk: five guide ratings, the entries 4, 5, 4, 5 and 3. Stream it and fold it. Try to predict both numbers before you read on. The sum terminal hands back 21. The average terminal hands back 4.2. That is the 5.1 census reborn — the mean honest to the tenth. And the average terminal answers in a box that may be empty: a first meeting with the **Optional** world, which lesson 6.3 prices in full.',
  },
  {
    kind: 'algorithm',
    title: 'The ratings pipeline — the 5.1 census reborn',
    lines: [
      { code: 'List<Integer> board = List.of(4, 5, 4, 5, 3);', note: 'the 5.1 ratings board — five entries, boxed in a List' },
      { code: 'int sum = board.stream()', note: 'a stream of Integer — the boxed world' },
      { code: '    .mapToInt(r -> r)', note: 'the primitive door — each entry as a plain int' },
      { code: '    .sum();', note: 'folds 4 + 5 + 4 + 5 + 3 — hands back 21' },
      { code: '', note: '' },
      { code: 'double avg = board.stream()', note: 'the same recipe, rebuilt — the first stream was spent' },
      { code: '    .mapToInt(r -> r)', note: 'the primitive door again' },
      { code: '    .average()', note: 'the box that may be empty — 6.3’s doorstep' },
      { code: '    .orElse(0);', note: 'the fallback door — 21 over 5 hands back 4.2' },
    ],
    note: 'The two recipes are identical down to the primitive door, and the single-use law prices the rebuild. The boxed board of 4.3 is the honest starting point here: the ratings arrive as Integer objects in a List, and the primitive door opens each one into its int value on the way to the fold.',
  },
  {
    kind: 'heading',
    text: 'The collectors — where the pipeline lands',
  },
  {
    kind: 'para',
    text: 'Every pipeline ends somewhere. The widest ending is collect. A **collector** is a reduction strategy — an opaque object that knows how to combine the stream’s elements into one result. And **reduction** is the general name for that combining: many elements in, one object out. The census this lesson pins has four collectors. Each one answers a different landing question. Think of four landing pads, each painted a different shape. **toList** gathers the survivors into an immutable List. **joining** welds the elements into one String, with a **delimiter** of our choosing between them — the little mark that sits between the pieces. **groupingBy** sorts the elements into a Map of lists, keyed by a classifier function. **counting** answers how many there were, and hands back a Long. Four landings, four shapes. And the collector — not the loop — owns the mechanics of every one.',
  },
  {
    kind: 'algorithm',
    title: 'The collect census — four collectors, one roster',
    lines: [
      { code: 'List<String> guideNames = roster.stream()', note: 'a landing of names, not members' },
      { code: "    .filter(m -> m.tier() == 'G')", note: 'the tier-G door — 2 of 5 survive' },
      { code: '    .map(m -> m.name())', note: 'each survivor to its name' },
      { code: '    .collect(Collectors.toList());', note: 'an immutable List — Asha and Esha' },
      { code: '', note: '' },
      { code: 'String rosterLine = roster.stream()', note: 'a landing of one String' },
      { code: '    .map(m -> m.name())', note: 'all five names, in insertion order' },
      { code: '    .collect(Collectors.joining(", "));', note: 'one String — Asha, Bala, Chetan, Divya, Esha' },
      { code: '', note: '' },
      { code: 'Map<String, List<Member>> byCity = roster.stream()', note: 'a landing of lists, keyed on the city' },
      { code: '    .collect(Collectors.groupingBy(m -> m.city()));', note: 'the classifier — one key per member, three keys land' },
      { code: '', note: '' },
      { code: 'Long howMany = roster.stream()', note: 'a landing of one number' },
      { code: '    .collect(Collectors.counting());', note: 'a Long — 5, one count for the whole roster' },
    ],
    note: 'The joining delimiter is ours to choose — a comma and a space reads as one badge line. The grouping collector asks its classifier for a key once per member and builds the whole map itself; the next figure walks exactly that landing.',
  },
  {
    kind: 'table',
    caption: 'The collect census. Four collectors, four landings — each one verified on the roster of five.',
    head: ['The collector', 'Hands back', 'On the roster of 5'],
    rows: [
      ['toList', 'an immutable List of the survivors', 'the names Asha and Esha, once filtered on tier-G'],
      ['joining with a delimiter', 'one String, the delimiter between the elements', 'Asha, Bala, Chetan, Divya, Esha — one badge line'],
      ['groupingBy on the city', 'a Map of lists, one list per key', 'Pune 2, Delhi 2, Nashik 1 — the grouping census'],
      ['counting', 'a Long — the number of elements', '5 — the member census in a box of one number'],
    ],
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Collector',
        def: 'A reduction strategy handed to the collect terminal — an opaque object that knows how to combine a stream’s elements into one result. The four this lesson pins are toList, joining, groupingBy and counting.',
      },
      {
        term: 'Reduction',
        def: 'Combining many elements into one object — a sum, a String, a Map. The collect terminal runs a reduction described by a collector. The primitive doors carry sum and average as built-in reductions.',
      },
      {
        term: 'Classifier',
        def: 'The function a grouping collector applies to each element to find its bucket key. On the roster walk it is the home city: one key asked per member, three keys landed.',
      },
      {
        term: 'Primitive stream door',
        def: 'The door from a stream of boxed values into a stream of primitive values — mapToInt on the fees and the ratings. The 4.3 two-worlds law, honored on the pipeline side: no boxes on a number’s way to a fold.',
      },
    ],
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The 2014 release — lambdas and streams in one breath',
    text: 'Java 8 is the 2014 release. It introduced lambda expressions — and it introduced the streams API in the same breath. The two are one design. Lambdas supply the per-element decisions. Pipelines supply the machinery that applies them. And the collections of 6.1 gained the stream method, so every container already on the shelf could feed the new pipelines. Nothing about the pairing is accidental. The 4.2 functional census was the toll the streams API charges — collected in advance, three lessons ago.',
  },
  {
    kind: 'figure',
    caption: 'The grouping map. The five members of the roster fall through one groupingBy collector. The classifier hands each member its home-city key. Then they land in three buckets. Pune holds Asha and Chetan. Delhi holds Divya and Esha. Nashik holds Bala. One collector builds a Map of lists — three keys, five members, 2 and 2 and 1.',
    svg: jav62GroupingSvg(),
  },
  {
    kind: 'para',
    text: 'Walk the grouping census on the board. Every number in it is pinned. The classifier is one function per member — the home city. The collector asks it of each of the five, in insertion order. Asha answers Pune. Bala answers Nashik. Chetan answers Pune. Divya answers Delhi. Esha answers Delhi. Three keys land. And each key’s list keeps the order its members arrived in: Pune holds Asha then Chetan, Delhi holds Divya then Esha, Nashik holds Bala alone. So the map reads Pune 2, Delhi 2, Nashik 1. That is the grouping census, built by one collector and no loop. No loop anywhere in sight. A List keeps insertion order forever — the 6.1 law — and it holds inside each bucket here exactly as it held in the ArrayList itself.',
  },
  {
    kind: 'para',
    text: 'The 5.2 doorstep now gets cashed in pipeline form. The Files.lines door on roster.txt is a stream source. It hands over the file’s five lines one at a time, lazily — no line is read until a terminal pulls it. And it is close-managed. That is why it lives in a try-with-resources header, where the close is guaranteed on every exit path. So the file census of 5.2 — five lines, the fee sum 10,400, the honest mean 2,080 — can be re-run as a pipeline. No Scanner. No token loop. No accumulator. The read is honest in the pipeline world for the same reason it was honest in the loop world. The numbers are pinned before the program runs. A walk that lands anywhere else is a bug. Only the HOW changes. And the HOW now belongs to the library.',
  },
  {
    kind: 'algorithm',
    title: 'The roster file, routed through a grouping pipeline',
    lines: [
      { code: 'try (Stream<String> lines = Files.lines(Path.of("roster.txt")))', note: 'the 5.2 door — a lazy stream source, closed by the header' },
      { code: '  Map<String, List<String>> byCity = lines', note: 'the pipeline rides the open door' },
      { code: '      .map(line -> line.split(" ")[2])', note: 'each line to its third field — the home city' },
      { code: '      .collect(Collectors.groupingBy(city -> city));', note: 'the grouping terminal — a Map of lists' },
      { code: '}', note: 'the header closes the door on every exit path' },
    ],
    note: 'The file’s five lines carry five space-separated fields each — name, age, home city, tier letter, annual fee — so the third field of every line is the city. The laziness verdict holds all the way to the disk: the header opens the door, and no line is read until the collect pulls the pipeline.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Route the roster file through a pipeline with a grouping terminal',
    steps: [
      'Take the file as pinned. roster.txt carries five lines, one per member. Each line holds name, age, home city, tier letter and annual fee, in single spaces. So the first line is Asha 34 Pune G 2400. The fifth is Esha 31 Delhi G 2400. And the home city is every line’s third field.',
      'So, the header opens the door — and nothing is read yet. The Files.lines door is a lazy source. The laziness verdict holds all the way to the disk. The recipe waits. The file waits with it.',
      'Now, the terminal fires. The collect pulls the pipeline. The source reads the five lines one at a time. Each line is split on its spaces and mapped to its third field: Pune, Nashik, Pune, Delhi, Delhi. And the classifier hands each to its bucket.',
      'Check the map against the grouping census. Pune holds the Asha line and the Chetan line. Delhi holds the Divya line and the Esha line. Nashik holds the Bala line. Three keys — 2 and 2 and 1 — and five members all told.',
      'Hence the run closes honestly. The map lands with the pinned counts. The header closes the door on the way out. And the file was read once, on demand, never held whole — the 5.2 census reborn as a three-station pipeline.',
    ],
    answer: 'The map lands Pune 2, Delhi 2, Nashik 1 — the header closes the stream door, and laziness means the file is read only when the terminal pulls.',
  },
  {
    kind: 'para',
    text: 'The middle third has now priced the whole pipeline census on pinned ground. The guides filter and its 4,800. The whole-roster terminals and their 5, 10,400 and 2,080. The ratings pipeline and its 21 and 4.2. The four collectors and the grouping census. And the roster file, walked as a source. What has not been priced yet is judgment. When is a pipeline the wrong tool? What do the lambdas owe the pipeline? What does the sorted stage cost, next to the collections of 6.1? And what is the parallel door that must be named before it is opened? The craft close owns all four — the Effective Java verdicts that keep the new tool honest.',
  },
]

// ---------------------------------------------------------------------------
// seat 62 part part-jav62-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE TWO ERAS: era one, the external loop — the       */
/* programmer holds the accumulator, the index and the test; era two,  */
/* the internal iteration — the library walks, the recipe declares.    */
/* Both eras land the same census.                                     */
/* ------------------------------------------------------------------ */

function jav62ErasSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 404" role="img" aria-label="The two eras. Left panel, era one, the external loop: the programmer walks the container — declare the accumulator, hold the index or iterator, test each element by hand, advance and fold by hand, report the total. The HOW lives in the loop’s braces. Right panel, era two, the internal iteration: the library walks — name the source, the roster of 5; declare the filter, the tier-G door; declare the map, the fee per survivor; flip one terminal — count, sum or collect. The WHAT in our source, the HOW in the library. The law strip: both eras land the same census — era one holds the HOW, era two declares the WHAT.">`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the two eras — who holds the walk</text>`)
  // left panel — era one
  parts.push(`<rect x="40" y="52" width="350" height="288" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="215" y="78" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">ERA ONE — THE EXTERNAL LOOP</text>`)
  parts.push(`<text x="215" y="98" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the programmer walks the container</text>`)
  parts.push(`<line x1="60" y1="112" x2="370" y2="112" stroke="#94a3b8" stroke-width="1.0"/>`)
  const eraOneSteps = [
    'declare the accumulator — sum 0',
    'hold the index or iterator — the ch. 2 disguise',
    'test each element by hand',
    'advance and fold by hand',
    'report the total — 10,400 on the roster',
  ]
  for (let i = 0; i < eraOneSteps.length; i++) {
    parts.push(`<text x="70" y="${142 + i * 30}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${i + 1} · ${eraOneSteps[i]}</text>`)
  }
  parts.push(`<text x="215" y="304" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#d97706">the HOW lives in the loop’s braces</text>`)
  // the divider
  parts.push(`<text x="400" y="204" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">vs</text>`)
  // right panel — era two
  parts.push(`<rect x="410" y="52" width="350" height="288" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="585" y="78" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">ERA TWO — THE INTERNAL ITERATION</text>`)
  parts.push(`<text x="585" y="98" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the library walks, the recipe declares</text>`)
  parts.push(`<line x1="430" y1="112" x2="740" y2="112" stroke="#94a3b8" stroke-width="1.0"/>`)
  const eraTwoSteps = [
    'name the source — the roster of 5',
    'declare the filter — the tier-G door',
    'declare the map — the fee per survivor',
    'flip one terminal — count, sum or collect',
    'the fold lands — 10,400, no loop typed',
  ]
  for (let i = 0; i < eraTwoSteps.length; i++) {
    parts.push(`<text x="440" y="${142 + i * 30}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${i + 1} · ${eraTwoSteps[i]}</text>`)
  }
  parts.push(`<text x="585" y="304" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">the WHAT in our source, the HOW in the library</text>`)
  // the law strip
  parts.push(`<rect x="40" y="356" width="720" height="36" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="378" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">both eras land the same census — era one holds the HOW, era two declares the WHAT</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE LAZINESS TIMELINE: the recipe built (nothing   */
/* runs), the recipe waiting, the terminal firing, the walk running     */
/* on demand. Used inside an exercise solution.                        */
/* ------------------------------------------------------------------ */

function jav62LazinessSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 760 312" role="img" aria-label="The laziness timeline. Station 1: the recipe built — source, filter, map stacked — nothing runs, no test, no walk. Station 2: still nothing — the recipe waits on the shelf. Station 3: the terminal fires — the switch flips, collect, forEach or count. Station 4: the walk runs — each stage pulls from the one above it, all five members tested, 2 of 5 survive. The strip: a pipeline is a recipe, not a computation — the terminal is the only switch.">`)
  parts.push(`<defs><marker id="jav62lArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<text x="380" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the laziness timeline — nothing moves until the switch</text>`)
  parts.push(`<line x1="50" y1="170" x2="706" y2="170" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav62lArrow)"/>`)
  const stations = [
    { x: 110, above: true, title: '1 · the recipe built', detail: 'source · filter · map — nothing runs', color: '#2563eb' },
    { x: 280, above: false, title: '2 · still nothing', detail: 'the recipe waits — no test, no walk', color: '#64748b' },
    { x: 450, above: true, title: '3 · the terminal fires', detail: 'the switch flips — collect or forEach or count', color: '#d97706' },
    { x: 620, above: false, title: '4 · the walk runs', detail: 'each stage pulls — 2 of 5 survive', color: '#059669' },
  ]
  for (let i = 0; i < stations.length; i++) {
    const s = stations[i]
    const boxY = s.above ? 96 : 196
    parts.push(`<rect x="${s.x - 75}" y="${boxY}" width="150" height="56" rx="8" fill="#e2e8f0" stroke="${s.color}" stroke-width="1.5"/>`)
    parts.push(`<text x="${s.x}" y="${boxY + 23}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="${s.color}">${s.title}</text>`)
    parts.push(`<text x="${s.x}" y="${boxY + 43}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${s.detail}</text>`)
    if (s.above) {
      parts.push(`<line x1="${s.x}" y1="152" x2="${s.x}" y2="163" stroke="${s.color}" stroke-width="1.5"/>`)
    } else {
      parts.push(`<line x1="${s.x}" y1="177" x2="${s.x}" y2="196" stroke="${s.color}" stroke-width="1.5"/>`)
    }
    parts.push(`<circle cx="${s.x}" cy="170" r="6" fill="${s.color}"/>`)
  }
  parts.push(`<rect x="40" y="268" width="680" height="32" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="380" y="289" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">a pipeline is a recipe, not a computation — the terminal is the only switch</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE FEE-LADDER PIPELINE: the five fees as ladder   */
/* rungs with the running sum beside them, and the three terminals —   */
/* count 5, sum 10,400, mean 2,080 — the 5.2 census reborn. Used        */
/* inside an exercise solution.                                        */
/* ------------------------------------------------------------------ */

function jav62FeeLadderSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 760 336" role="img" aria-label="The fee-ladder pipeline. Five ladder rungs, one per member in insertion order: Asha, fee 2,400, running sum 2,400; Bala, fee 1,800, running sum 4,200; Chetan, fee 2,000, running sum 6,200; Divya, fee 1,800, running sum 8,000; Esha, fee 2,400, running sum 10,400. The guides, Asha and Esha, carry the tier-G stroke. Three terminals at the right: the count terminal hands back 5; the sum terminal hands back 10,400; the average terminal hands back the honest mean 2,080. The strip: the 5.2 file census reborn as a pipeline — 10,400 over 5 is 2,080.">`)
  parts.push(`<defs><marker id="jav62fArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<text x="380" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the fee ladder — five rungs to the terminals</text>`)
  // the five rungs
  const rungs = [
    { name: 'Asha', fee: '2,400', run: '2,400', guide: true },
    { name: 'Bala', fee: '1,800', run: '4,200', guide: false },
    { name: 'Chetan', fee: '2,000', run: '6,200', guide: false },
    { name: 'Divya', fee: '1,800', run: '8,000', guide: false },
    { name: 'Esha', fee: '2,400', run: '10,400', guide: true },
  ]
  for (let i = 0; i < rungs.length; i++) {
    const y = 48 + i * 34
    const r = rungs[i]
    const stroke = r.guide ? '#059669' : '#94a3b8'
    parts.push(`<rect x="40" y="${y}" width="300" height="28" rx="6" fill="#e2e8f0" stroke="${stroke}" stroke-width="1.5"/>`)
    parts.push(`<text x="56" y="${y + 19}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${r.name}</text>`)
    parts.push(`<text x="170" y="${y + 19}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">fee ${r.fee}</text>`)
    parts.push(`<text x="330" y="${y + 19}" text-anchor="end" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">running ${r.run}</text>`)
  }
  // arrows from the ladder to the terminals
  parts.push(`<line x1="340" y1="116" x2="408" y2="84" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav62fArrow)"/>`)
  parts.push(`<line x1="340" y1="116" x2="408" y2="164" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav62fArrow)"/>`)
  parts.push(`<line x1="340" y1="116" x2="408" y2="244" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav62fArrow)"/>`)
  // the three terminals
  const terminals = [
    { y: 56, label: 'TERMINAL — count', result: 'hands back 5', color: '#2563eb' },
    { y: 136, label: 'TERMINAL — sum', result: 'hands back 10,400', color: '#059669' },
    { y: 216, label: 'TERMINAL — average', result: 'hands back 2,080', color: '#7c3aed' },
  ]
  for (let i = 0; i < terminals.length; i++) {
    const t = terminals[i]
    parts.push(`<rect x="412" y="${t.y}" width="308" height="56" rx="8" fill="#e2e8f0" stroke="${t.color}" stroke-width="1.5"/>`)
    parts.push(`<text x="566" y="${t.y + 23}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="${t.color}">${t.label}</text>`)
    parts.push(`<text x="566" y="${t.y + 43}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${t.result}</text>`)
  }
  // the law strip
  parts.push(`<rect x="40" y="296" width="680" height="32" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="380" y="317" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the 5.2 file census reborn as a pipeline — 10,400 over 5 is 2,080</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks62c: Block[] = [
  {
    kind: 'heading',
    text: 'The craft close — what pipelines owe, and what they must not do',
  },
  {
    kind: 'para',
    text: 'The first verdict comes from Effective Java item 45: use streams judiciously. Here is the trap. Streams feel so pleasant that every loop starts to look convertible. Should you convert them all? The item says: resist that urge. A pipeline is one more tool, not a replacement religion. The loop stays honest for the simple walks. Print each member. Copy a list. Touch each object as it passes. Why does the loop win there? Because a code block can do what a function object cannot. It can read and modify the locals in scope. It can return early. It can break or continue the walk. It can throw a checked exception. A lambda can do none of those things. It can only read the final or effectively final variables around it, and hand back a value. So let each tool earn its keep. The pipeline wins where elements flow uniformly through the five jobs this lesson has walked: transform, filter, combine, accumulate or group, search. The loop wins everywhere else. Both answers are honest — and knowing which is which is the craft.',
  },
  {
    kind: 'para',
    text: 'The second verdict is item 46: prefer **side-effect-free** functions in pipelines — functions that touch nothing on the side. A **pure function**’s result depends only on its input. It reads no mutable state. It updates none. The pipeline paradigm asks every function object, intermediate or terminal, to be pure in that sense. The standing failure is the masquerade. Picture it: a forEach terminal whose lambda mutates a map on the side, counting members per city by hand inside what should be a report. It runs. It even lands on the right numbers. And it is iterative code in a stream costume — all of the ceremony, none of the paradigm. The honest shape hands the counting to a collector. And it keeps the forEach for what it is for: reporting the finished result, never performing it. Can you see why the numbers alone do not settle it? Right numbers, wrong paradigm — the costume is the bug.',
  },
  {
    kind: 'algorithm',
    title: 'The masquerade and the honest pipeline — one census, two paradigms',
    lines: [
      { code: '// the masquerade — item 46 refuses it:', note: 'stream clothing, loop body' },
      { code: 'Map<String, Integer> byHand = new HashMap<>();', note: 'an external accumulator, declared by hand' },
      { code: 'roster.stream()', note: 'a stream source — so far, so good' },
      { code: '    .map(m -> m.city())', note: 'each member to its home city' },
      { code: '    .forEach(c -> byHand.merge(c, 1, Integer::sum));', note: 'MUTATION inside the lambda — the computation done in the report' },
      { code: '', note: '' },
      { code: '// the honest pipeline — the collector computes:', note: 'the same census, the paradigm kept' },
      { code: 'Map<String, Long> byCity = roster.stream()', note: 'the same source, the same answer' },
      { code: '    .collect(Collectors.groupingBy(m -> m.city(),', note: 'the classifier — the city key' },
      { code: '               Collectors.counting()));', note: 'the downstream counts — a Long per city' },
    ],
    note: 'Both programs land on Pune 2, Delhi 2, Nashik 1 — the numbers were never in question; the paradigm was. The masquerade’s map holds Integer counts written by mutation; the collector’s map holds a Long per city, because counting’s pinned landing is a Long.',
  },
  {
    kind: 'para',
    text: 'The formal statement of the 4.2 cash is short enough to pin. Pipelines consume functional interfaces — one abstract method each — and nothing else. Filter’s door takes the one-argument boolean contract. Map’s door takes the one-argument value contract. Sorted takes the ordering contract that comparisons keep. A lambda is one of those promises written inline: the parameter, the arrow token, the body. And a **method reference** is the same promise kept by naming an existing method instead — which reads even cleaner when the method already exists. The 6.1 fail-fast discipline rides here too. A pipeline refuses to walk a source that changes under it. So the mutation stays outside the recipe — in a collector the library owns, or in a container nobody is walking.',
  },
  {
    kind: 'algorithm',
    title: 'The door filter consumes — the 4.2 census, cashed',
    lines: [
      { code: '@FunctionalInterface', note: 'the 4.2 annotation — the census verified at compile time' },
      { code: 'public interface Predicate<T> {', note: 'the standard test contract — one abstract method' },
      { code: '  boolean test(T t);', note: 'the canLead shape — one argument, one boolean' },
      { code: '}', note: 'the whole door, exactly as 4.2 defined the shape' },
      { code: '', note: '' },
      { code: "roster.stream().filter(m -> m.tier() == 'G');", note: 'the lambda is the test body — per element, on demand' },
    ],
    note: 'The angle-bracket parameter on the interface is the 4.3 parameterized world cashed: the test contract names the thing tested, so the same door serves members, strings and trails alike. One abstract method, one body owed — and the filter hands the lambda that body, element by element, only when a terminal pulls.',
  },
  {
    kind: 'figure',
    caption: 'The two eras. Era one is the external loop. The programmer holds the accumulator, the index and the test, and walks the container by hand. The HOW lives in the loop’s braces. Era two is the internal iteration. The library walks, while the recipe declares the source, the filter, the map and the one terminal. The WHAT sits in our source. The HOW sits in the library. And both eras land the same census on the roster.',
    svg: jav62ErasSvg(),
  },
  {
    kind: 'para',
    text: 'The two eras are rivals only at the extremes. The craft lives in the middle. The club’s fee report walks five members once. The loop version of it is honest, readable and done. But the same report across fifty seasons of members, with filters, mappings and landings, is where the pipeline pays its way. The numbers never choose sides. The guides census lands on 2 and 4,800 in either era. The whole roster lands on 5, 10,400 and 2,080. The choice is about who owns the HOW. And the honest answer is: the library, whenever the job is one of the five uniform ones — and us, whenever it is not. That is the whole trick. Really.',
  },
  {
    kind: 'para',
    text: 'The sorted stage deserves its own verdict, because it competes with a collection from 6.1. A **sorted** intermediate pays its cost once, when the terminal fires: an O(n log n) arrangement of the results, handed over in order. A **TreeSet** pays O(log n) on every insert, forever. Maintaining order while elements arrive is its whole identity. The sorted trail walk of 6.1 — Rajgad 1,318, then Harishchandragad 1,422, then Kalsubai 1,646 — was bought exactly that way. The verdict is pinned: the pipeline sorts results; the collection maintains order. A once-off report wants the sorted stage. A container consulted in order all season wants the TreeSet. Ask yourself: is this a once-off report, or an all-season container? And knowing which job is which is precisely the recognition the exams test.',
  },
  {
    kind: 'table',
    caption: 'The sorted-vs-order verdict. Two doors to ordered results — and two very different payment schedules.',
    head: ['The door', 'When the cost is paid', 'What it produces'],
    rows: [
      ['the sorted stage on a stream', 'O(n log n) once — at the terminal, over the results', 'an ordered view of the pipeline’s survivors'],
      ['a TreeSet of the elements', 'O(log n) on every insert, for the life of the set', 'a collection that is always in order, walk after walk'],
      ['the pinned verdict', 'once versus always', 'the pipeline sorts results; the collection maintains order'],
    ],
  },
  {
    kind: 'para',
    text: 'The last door gets named, and left closed: **parallelStream**. One call turns a source into a parallel pipeline. The library will then try to split the walk across the machine’s cores — that is the concurrency doorstep of ch. 7. Effective Java item 48 pins the caution. Parallelizing indiscriminately can slow a pipeline down, stall it, or break it. The library cannot always split the work. And the terminals and function objects must be ready before it is tried. Ch. 7 prices all of this with the concurrent collections — this chapter’s census made thread-safe. This chapter’s job is only to refuse the mystery. The door exists. It is one call. And it is not free. We name it here, we leave it closed, and ch. 7 opens it honestly.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The parallel doorstep — item 48’s caution',
    text: 'parallelStream is named here, and priced in ch. 7. The naming is the lesson: a parallel pipeline is an optimization, never a default. The safe landings are the uniform walks with reduction-style terminals — count, sum, the plain folds — over sources that split cleanly. Even there, the only honest reason to flip the door is a measured performance problem. The item 48 verdict travels with every pipeline. Parallelize with caution. Test before and after. And let the sequential recipe be the default, until a measurement says otherwise.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The standing exams — predict the pipeline',
    text: 'The OCA/OCP registers return to this lesson in three standing shapes. Shape one: the predict-the-output item. It hands you a pipeline with a print inside a stage, and asks what runs, in what order, and how many times. The laziness verdict answers all three. Nothing runs until the terminal. Then each element goes through the whole recipe, in encounter order. Shape two: the laziness question proper. It hands you a stored pipeline and asks what has executed. The answer: nothing — the recipe, and not the computation. Shape three: the collector-recognition item. It names a landing — an immutable List, one String, a Map of lists, a Long — and asks which collector produces it. All three are census questions. And every answer is on this lesson’s boards.',
  },
  {
    kind: 'para',
    text: 'One loose end remains. It is the next lesson’s whole subject. The average terminal answered in a box that may be empty. The findFirst door answers in a box too — the first tier-G guide, or nothing at all when no member matches a test. Streams meet absence constantly. Filters refuse elements. Searches find none. And the API refuses to answer null. It answers in a container that either holds a value, or is honestly empty. That container is **Optional**. Lesson 6.3 prices it in full: the three factories, the honest doors, the anti-patterns the exams love. The pipeline hands the absence to the type system. And the type system carries it from there.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'A club tool builds a pipeline on the roster of five. The stream of the roster, filtered on the tier-G door, mapped to the annual fee. Then the tool stores the pipeline in a variable, with no terminal attached. What has run by the end of that statement?',
        options: [
          'The filter has tested all five members, and the five mapped fees wait inside the new stream',
          'The filter has tested only the first member, Asha, and paused to save work',
          'Nothing has run — no test, no mapping, no walk; the pipeline is a recipe until a terminal fires',
          'The statement refuses to compile — a pipeline without a terminal is a syntax error',
          'The whole roster walks through every stage at once, and the results are discarded because no terminal collects them',
        ],
        answer: 2,
        explain:
          'The laziness verdict is pinned: intermediate operations do NOTHING until the terminal runs. So a pipeline stored without a terminal has done no work at all. No member tested. No fee read. Nothing moved. Option 0 prices eager intermediates — that is the loop’s world, not the pipeline’s. Option 1 invents a half-eager schedule: one element, then a pause. No such schedule exists in the API. Option 3 is the classic confusion: the pipeline compiles cleanly, and its bug is precisely that it is a silent no-op rather than a compile error. Option 4 claims a full walk happened and was then thrown away. But nothing was computed — so there was nothing to throw away. The recipe is a description, not a computation.',
      },
      {
        q: 'The guides census runs the pipeline way. The stream of the roster of five, filtered on the tier-G door, then counted. What does the count terminal hand back?',
        options: [
          '5 — the count terminal always reports the size of the source',
          '2 — only Asha and Esha keep the tier-G letter, and the count reports the survivors',
          '4,800 — the count terminal reports the fee sum of the survivors',
          '2,400 — the count terminal reports the fee of the first survivor',
          '0 — the filter consumes the stream, leaving nothing for the count to see',
        ],
        answer: 1,
        explain:
          'The tier census of the roster is pinned. Asha carries G. Bala carries T. Chetan carries M. Divya carries T. Esha carries G. Exactly two G letters. So the filter keeps 2 of the 5, and the count terminal — the switch that fires the walk — reports the survivors: 2. Option 0 forgets the filter standing between the source and the terminal. Count reports what reaches it, not what started. Option 2 confuses the count with the fee sum. The guides’ fees do fold to 4,800, but only a pipeline mapped to fees and summed answers that. Option 3 confuses the count with a find-first door; count never looks at values. Option 4 misunderstands the chain. The filter hands its survivors to the next stage. It does not eat them.',
      },
      {
        q: 'A badge tool collects the roster with the joining collector. The delimiter is a comma and a space. What does the pipeline hand back?',
        options: [
          'An immutable List of the five names, in roster order',
          'A Map keyed on the home cities — Pune, Delhi and Nashik',
          'A Long holding the count 5',
          'A stream of String, one name per element, still lazy',
          'One String — the five names in roster order with the delimiter between them',
        ],
        answer: 4,
        explain:
          'The joining collector’s pinned landing is one String, with a delimiter of our choosing. The five names arrive in the source’s insertion order. They weld into a single badge line: Asha, then the delimiter, then Bala, and so on to Esha. Option 0 describes toList’s landing — an immutable List, not one String. Option 1 describes groupingBy’s landing — a Map of lists, keyed on the classifier. Option 2 describes counting’s landing — a Long. Option 4 is the law itself. Option 3 misses what a terminal is. Collect is the switch that runs and finishes the pipeline. Nothing lazy comes out of it. A stream is what the intermediate stages pass along — never the terminal’s answer.',
      },
      {
        q: 'The committee groups the roster of five by home city, using the grouping collector. What lands when the terminal fires?',
        options: [
          'A Map of lists with three keys — Pune holding Asha and Chetan, Delhi holding Divya and Esha, Nashik holding Bala',
          'A Map with five keys, one per member, each list holding a single name',
          'A Map with two keys — Pune and Delhi — because Nashik has only one member and single-member lists are dropped',
          'A List of the three city names, Delhi, Nashik and Pune, in sorted order',
          'A Long holding 3 — the number of distinct cities on the roster',
        ],
        answer: 0,
        explain:
          'The grouping census is pinned. The classifier is the home city, asked once per member. Asha answers Pune. Bala answers Nashik. Chetan answers Pune. Divya answers Delhi. Esha answers Delhi. So three keys land: Pune 2, Delhi 2, Nashik 1, each holding its members’ list. Option 1 keys on the members instead of the city. The classifier decides the keys, and it answers with cities. Option 2 invents a singleton rule. Nothing drops single-member lists. A list of one is still a list. Option 3 names the wrong landing entirely: groupingBy builds a Map of lists, not a List of keys. And no collector sorts anything by itself. Option 4 names counting’s landing. Even then, counting would count members, not distinct cities. The honest count of members is 5.',
      },
      {
        q: 'The club needs the season’s guide names in order, once, for a report. It asks which door prices the job honestly. Which statement is the pinned verdict?',
        options: [
          'A sorted stage on the stream pays O(n log n) once over the results; a TreeSet pays O(log n) on every insert — the pipeline sorts results, the collection maintains order',
          'A sorted stage pays O(log n) once; a TreeSet pays O(n log n) on every insert — the two costs are the mirror of the truth',
          'Both doors pay O(1), because the library keeps every collection pre-sorted at all times',
          'A stream must be sorted before any filter can run; a TreeSet may be filtered at any time',
          'Neither door helps — a Map is the only structure that can hold names in order',
        ],
        answer: 0,
        explain:
          'The sorted-vs-order verdict is pinned. The sorted stage pays its O(n log n) once — when the terminal fires, over the results. A TreeSet pays O(log n) on every insert, for the life of the set, because maintaining order is its identity. The pipeline sorts results. The collection maintains order. Option 1 swaps the two costs. That is exactly the mirror of the pinned verdict. Option 2 invents a free lunch — and the 6.1 O-table forbids it. Nothing in the census is pre-sorted. And HashSet contains at O(1) is a different question from sorted order. Option 3 invents an ordering rule that does not exist. Stages compose freely. The sorted stage may sit anywhere in the recipe. Option 4 is refused by the 6.1 census itself. A List keeps insertion order. A TreeSet walks sorted. No Map is needed to hold names in order.',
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
            q: 'Run the guides census the pipeline way, and predict every printed number cold. First the count of tier-G members. Then their fee sum. Then the whole-roster terminals beside them — the count, the fee total and the honest mean.',
            solution: [
              'Take the roster as pinned: five members in insertion order. Asha tier G fee 2,400. Bala tier T fee 1,800. Chetan tier M fee 2,000. Divya tier T fee 1,800. Esha tier G fee 2,400. They live in the ArrayList of 6.1, so the stream meets them in that order.',
              'So, the guides filter runs the tier test per member: G for Asha, T for Bala, M for Chetan, T for Divya, G for Esha. Exactly 2 of the 5 survive — Asha and Esha. The count terminal prints 2.',
              'Now, the fee sum of the survivors. Asha’s 2,400 and Esha’s 2,400 fold through the sum terminal. The pipeline prints 4,800. Two equal guide fees — no more and no less.',
              'Check the whole-roster terminals beside them. The count lands on 5. The fee sum builds 2,400, then 4,200, then 6,200, then 8,000, then 10,400. And the honest mean is 10,400 spread over 5 — the 2,080 the club has carried since ch. 3, the 5.2 file census reborn.',
              'Hence the printed census: guides 2, guide fees 4,800, roster count 5, fee total 10,400, honest mean 2,080. Every number was pinned before the program ran. The pipeline merely collects what the pins already knew.',
            ],
            answer:
              'guides 2 · guide fees 4,800 · roster count 5 · fee total 10,400 · honest mean 2,080 — the pipeline lands the census cold.',
          },
          {
            q: 'The ratings board of 5.1 holds the five guide ratings 4, 5, 4, 5 and 3. Route it through the ratings pipeline — the board streamed, folded and averaged through the primitive door. Predict both printed numbers. Then say why that door is the honest one for the job.',
            solution: [
              'Take the board as pinned: five ratings — 4, 5, 4, 5 and 3. These are the entries 5.1 carried, held as boxed values in a List. That is the 4.3 world.',
              'So, the primitive door opens each box into its int value. The sum terminal folds them in order: 4, then 9, then 13, then 18, then 21. The pipeline prints 21 — the 5.1 census reborn.',
              'Now, the average terminal divides the sum by the count: 21 over 5, which is 4.2. That is the mean honest to the tenth. And the answer arrives in a box that may be empty — the OptionalDouble doorstep lesson 6.3 prices.',
              'Check why the primitive door is honest. A stream of boxed values would carry an Integer object per rating. Every fold would pay the boxing toll. The primitive door keeps the numbers in the value world, from source to fold — the 4.3 two-worlds law, honored on the pipeline side.',
              'Hence the printed pair is 21 and 4.2. And the door is judged by the world it keeps: int values all the way down, and no boxes on a number’s road to a sum.',
            ],
            answer:
              'sum 21 · average 4.2 — and the primitive door is the honest one because no rating is boxed on its way to the fold.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'A laziness probe builds a pipeline on the roster. The filter’s lambda prints each member’s name as the test runs. The pipeline is stored with no terminal. Only afterwards is the count terminal attached. Predict everything the program prints, in order. Then say what happens if a second terminal is attached to the same stream.',
            solution: [
              'Take the probe in two movements. First the build: the stream of the roster, filtered by a lambda that prints the name and answers the tier test. Then the firing, when the count terminal is finally attached.',
              'So, the build prints nothing at all. The laziness verdict pins that intermediate operations do nothing until the terminal runs. The stored pipeline is a recipe on the shelf, not a computation.',
              'Now, the terminal flips the switch. The source walks all five members in insertion order: Asha, Bala, Chetan, Divya, Esha. The lambda prints each name as the test runs — five lines, in roster order.',
              'Check the count. The test keeps only the two tier-G letters, Asha and Esha. So the terminal hands back 2. Five printed names, two survivors, one walk, one switch.',
              'Hence the second terminal is refused. A stream is single-use, spent by the terminal that fired. The second call fails rather than walking again. The recipe was cooked once — and it does not reheat.',
            ],
            answer:
              'nothing at build; then the five names in roster order — Asha, Bala, Chetan, Divya, Esha; the count hands back 2; a second terminal on the same stream is refused, because the first terminal spent it.',
            figures: [
              {
                caption:
                  'The laziness timeline. The recipe is built, and nothing runs. The recipe waits on the shelf. The terminal fires — the only switch. Then the walk runs on demand, each stage pulling from the one above it. Nothing moves until the terminal.',
                svg: jav62LazinessSvg(),
              },
            ],
          },
          {
            q: 'The fee ladder. Predict the printed census of the whole-roster fee pipeline — the count terminal, the fee sum terminal and the honest mean. Then verify the sum against the ladder of the five fees.',
            solution: [
              'Take the five fees as pinned: Asha 2,400, Bala 1,800, Chetan 2,000, Divya 1,800 and Esha 2,400. These are the same five the 5.2 file census landed from roster.txt.',
              'So, the count terminal needs no fee at all. It walks the source and hands back 5 — one per member, the member census.',
              'Now, the sum terminal folds the ladder rung by rung. 2,400 after Asha. 4,200 after Bala. 6,200 after Chetan. 8,000 after Divya. 10,400 after Esha. That is the pinned total — the same fold in either era.',
              'Check the mean. 10,400 spread evenly over the 5 members is 2,080. That is the honest mean the club has carried since ch. 3 — now the output of an average terminal, rather than a hand-divided loop.',
              'Hence the printed census: count 5, fee total 10,400, honest mean 2,080. The 5.2 file census is reborn as a pipeline. No loop in sight, and every number cold before the run.',
            ],
            answer:
              'count 5 · fee total 10,400 · honest mean 2,080 — the 5.2 census reborn, the running sum verified rung by rung.',
            figures: [
              {
                caption:
                  'The fee-ladder pipeline. Five rungs, one per member, with the running sum climbing 2,400, 4,200, 6,200, 8,000 and 10,400. The three terminals answer count 5, sum 10,400 and mean 2,080 — the 5.2 file census reborn.',
                svg: jav62FeeLadderSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Route roster.txt through a pipeline with a grouping terminal. The Files.lines door sits inside a try-with-resources header. Each line is mapped to its third field. The grouping collector is the terminal. Predict the map that lands. Then say who closes the door, and when the file is actually read.',
            solution: [
              'Take the file as pinned: five lines, one per member. Each line holds name, age, home city, tier letter and annual fee, in single spaces. So the third field of every line is the home city: Pune, Nashik, Pune, Delhi, Delhi, in line order.',
              'So, the source is lazy. The header opens the stream door, but no line is read until the terminal pulls. That is the 5.2 cash: the roster file IS a stream source — lazy and close-managed.',
              'Now, the terminal fires, and the walk runs. Each of the five lines is read once, split on its spaces, and mapped to its city. The classifier hands each member to its bucket. And one collector builds the whole Map of lists.',
              'Check the map against the grouping census. Pune holds the Asha line and the Chetan line. Delhi holds the Divya line and the Esha line. Nashik holds the Bala line. Three keys — 2 and 2 and 1 — and five members all told.',
              'Hence the close. The header closes the stream door on every exit path — the 5.2 discipline, the reverse close order. And the file was read once, on demand, never held whole. The recipe waited. The switch fired. Only then did the disk move.',
            ],
            answer:
              'the map lands Pune 2, Delhi 2, Nashik 1; the try-with-resources header closes the door; the file is read only when the terminal pulls it.',
          },
          {
            q: 'The side-effect census, item 46. One tool counts members per city by mutating a map inside a forEach terminal. A second tool collects with the grouping collector and a counting downstream collector. Both land on the same numbers. Name the verdict on the first tool. Describe the honest shape of the second. And give the types each produces.',
            solution: [
              'Take the two programs as given. Both walk the same roster of five. Both answer the city census: Pune, Delhi and Nashik.',
              'So, the first tool’s verdict is pinned by item 46. A lambda that mutates external state is a side effect. A forEach that performs the computation is iterative code masquerading as a stream. It runs. It even answers correctly. And it earns none of the paradigm’s benefits.',
              'Now, the honest shape. The grouping collector with a counting downstream hands the reduction to the library. The classifier names the city. The downstream counts the members. And one collector builds the whole map.',
              'Check the numbers and the types. Both land Pune 2, Delhi 2 and Nashik 1. But the masquerade’s hand-built map holds Integer counts, written by mutation. The collector’s map holds a Long per city, because the counting collector’s pinned landing is a Long.',
              'Hence the rule the lesson pins: forEach reports, and collect computes. The pipeline’s function objects stay side-effect-free — or the recipe is a loop in costume.',
            ],
            answer:
              'the first is the item 46 masquerade — right numbers, wrong paradigm; the second lands a Map with Long values 2, 2 and 1 on Pune, Delhi and Nashik — the collector computes, the forEach reports.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 63 part part-jav63-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE ABSENCE CARRIED: the null-return world (the    */
/* caller forgetting the check, the null flowing on, the NPE far      */
/* from the cause) versus the Optional world (the present or the      */
/* empty box announced in the type itself).                            */
/* ------------------------------------------------------------------ */

function jav63AbsenceSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 820 470" role="img" aria-label="The absence carried, or not carried, in the type. Left, the null-return world: the old finder returns a Member reference, or null; the caller must remember the check; the forgotten check lets the null flow into an innocent later line, and the NullPointerException strikes far from the cause. Right, the Optional world: the honest finder returns a box that is either present, holding the value, or empty, holding nothing — and the caller cannot forget, because the box type announces the absence before any line touches the value.">`)
  parts.push(`<defs><marker id="jav63aArrowR" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#dc2626"/></marker></defs>`)
  parts.push(`<defs><marker id="jav63aArrowB" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<text x="410" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the absence carried — or not carried — in the type</text>`)
  // left panel — the null-return world
  parts.push(`<rect x="24" y="44" width="376" height="336" rx="10" fill="none" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<text x="212" y="68" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#dc2626">the null-return world</text>`)
  parts.push(`<rect x="52" y="82" width="320" height="58" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`)
  parts.push(`<text x="212" y="106" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">the old finder — findGuideOrNull</text>`)
  parts.push(`<text x="212" y="126" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">returns a Member reference, or null</text>`)
  parts.push(`<line x1="212" y1="140" x2="212" y2="164" stroke="#dc2626" stroke-width="1.5" marker-end="url(#jav63aArrowR)"/>`)
  parts.push(`<rect x="52" y="172" width="320" height="58" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`)
  parts.push(`<text x="212" y="196" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">the caller — every call must remember:</text>`)
  parts.push(`<text x="212" y="216" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">check the reference before using it</text>`)
  parts.push(`<line x1="212" y1="230" x2="212" y2="254" stroke="#dc2626" stroke-width="1.5" marker-end="url(#jav63aArrowR)"/>`)
  parts.push(`<rect x="52" y="262" width="320" height="46" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="2.0"/>`)
  parts.push(`<text x="212" y="282" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">the check forgotten — the null flows on</text>`)
  parts.push(`<text x="212" y="300" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">into some later, innocent line</text>`)
  parts.push(`<rect x="52" y="318" width="320" height="42" rx="8" fill="#dc2626"/>`)
  parts.push(`<text x="212" y="336" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">NullPointerException — the 3.3 crash</text>`)
  parts.push(`<text x="212" y="354" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">struck far from the cause</text>`)
  // right panel — the Optional world
  parts.push(`<rect x="420" y="44" width="376" height="336" rx="10" fill="none" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<text x="608" y="68" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">the Optional world</text>`)
  parts.push(`<rect x="448" y="82" width="320" height="58" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`)
  parts.push(`<text x="608" y="106" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">the honest finder — findGuide</text>`)
  parts.push(`<text x="608" y="126" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">returns an Optional of Member</text>`)
  parts.push(`<line x1="608" y1="140" x2="608" y2="164" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav63aArrowB)"/>`)
  parts.push(`<rect x="448" y="172" width="152" height="70" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="2.0"/>`)
  parts.push(`<text x="524" y="194" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">present</text>`)
  parts.push(`<text x="524" y="214" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">holds the value</text>`)
  parts.push(`<text x="524" y="232" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">Asha · fee 2,400</text>`)
  parts.push(`<rect x="616" y="172" width="152" height="70" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2.0" stroke-dasharray="6 4"/>`)
  parts.push(`<text x="692" y="194" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#64748b">empty</text>`)
  parts.push(`<text x="692" y="214" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">holds nothing</text>`)
  parts.push(`<text x="692" y="232" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">explicit, typed</text>`)
  parts.push(`<line x1="608" y1="246" x2="608" y2="268" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav63aArrowB)"/>`)
  parts.push(`<rect x="448" y="272" width="320" height="66" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`)
  parts.push(`<text x="608" y="292" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">the caller cannot forget:</text>`)
  parts.push(`<text x="608" y="310" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the box type announces the absence</text>`)
  parts.push(`<text x="608" y="328" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">before any line touches the value</text>`)
  parts.push(`<text x="608" y="362" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">the type system carries the absence</text>`)
  // the law strip
  parts.push(`<rect x="24" y="396" width="772" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="410" y="418" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">null hides inside the reference type — no caller can see it without remembering</text>`)
  parts.push(`<text x="410" y="440" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the Optional box carries the absence in the type itself — the caller cannot forget</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* __ELI5_JAV_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 6.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson62: Lesson = {
  id: 'jav-streams-declarative-pipelines',
  number: '6.2',
  title: 'Streams: Declarative Pipelines',
  concepts: [
    'the external loop priced: the for-each census of ch.2 was US walking the container; the stream hands the walk to the library; THE PIPELINE CENSUS: source → intermediate operations (filter, map, sorted — LAZY) → terminal operation (collect, forEach, count — the switch that runs everything)',
    'THE LAZINESS VERDICT: intermediates do NOTHING until the terminal runs — the pipeline is a recipe, not a computation; the recipe priced on the roster',
    'the roster priced the pipeline way: the guides filter — tier-G → 2 of 5 (Asha, Esha), fees 2,400 and 2,400, sum 4,800; the whole-roster terminals — count 5, fee sum 10,400 (the 5.2 file census reborn), honest mean 2,080; the ratings pipeline — mapToInt on {4, 5, 4, 5, 3} → sum 21, average 4.2',
    'the collectors: toList (an immutable List), joining (one String with a delimiter), groupingBy (a Map of lists), counting (a Long); THE GROUPING CENSUS: groupingBy city → Pune 2 (Asha, Chetan), Delhi 2 (Divya, Esha), Nashik 1 (Bala); Files.lines cashed from 5.2 (the roster file IS a stream source, lazy and close-managed)',
    'the craft close: the lambda cash from 4.2 (a one-abstract-method test per element); the sorted-versus-order verdict (sorted() pays O(n log n) once; a TreeSet pays O(log n) on every insert); parallelStream named with the item 48 caution; the EJ verdicts — item 45 use streams judiciously, item 46 prefer side-effect-free functions',
  ],
  objectives: [
    'read a pipeline into its three stations (source, intermediates, terminal) and say when the walk runs',
    'predict the roster’s pipeline answers cold (2, 4,800, 5, 10,400, 2,080)',
    'build the grouping census by city and read its buckets back',
    'price laziness honestly: a filter with no terminal does nothing',
    'choose loop or stream for a given walk and justify the choice with items 45 and 46',
  ],
  prerequisites: [
    'jav-collections-census-costs',
  ],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-ej3e',
  ],
  blocks: [...blocks62a, ...blocks62b, ...blocks62c],
}


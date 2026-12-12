import type { Block } from '../../../src/data/library/types'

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
    text: 'Price the recipe on the club’s own ground, where every number is already pinned. Of the five members — Asha, Bala, Chetan, Divya and Esha, in the insertion order the ArrayList keeps — exactly two carry the tier letter G: Asha of Pune and Esha of Delhi, the club’s guides. Their annual fees are 2,400 and 2,400, so the guides census is a story of two folds: the tier-G door keeps 2 of the 5, and the fee terminal folds the survivors’ fees into 4,800. A pipeline reads that story left to right — the stream of the roster, filtered on the tier-G door, mapped to the annual fee, summed at the terminal. Every word of it is pinned ground; the pipeline merely re-prices a census the club has carried since ch. 3.',
  },
  {
    kind: 'para',
    text: 'The filter’s door deserves one look inside, because it is the 4.2 cash arriving in full. Lesson 4.2 pinned the functional interface — a contract with exactly one abstract method — and the club’s own canLead door: one boolean promise, no state, one body owed. Filter consumes precisely that shape. Its parameter is the standard library’s one-abstract-method test contract, and the lambda handed in — a parameter, the arrow token, a boolean body — is the body of that single promise, applied once per element on the walk. Nothing new was invented for streams: the 4.2 census was the whole toll, and every stage of this lesson — filter’s test, map’s transform, sorted’s ordering — is a functional interface in exactly the sense 4.2 defined.',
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
    title: 'Illustration 1. Price the guides filter and predict the terminals cold',
    steps: [
      'Take the roster as pinned: five members in insertion order — Asha of Pune, tier G, fee 2,400; Bala of Nashik, tier T, fee 1,800; Chetan of Pune, tier M, fee 2,000; Divya of Delhi, tier T, fee 1,800; Esha of Delhi, tier G, fee 2,400 — the source the stream method walks.',
      'So, run the tier test per member, in order: Asha passes, Bala is refused, Chetan is refused, Divya is refused, Esha passes — 2 of the 5 survive, and the count terminal will hand back 2 whatever else the pipeline declares.',
      'Now, map each survivor to its annual fee: Asha to 2,400 and Esha to 2,400 — the recipe holds the two fees lazily, and the sum terminal folds them into $2{,}400 + 2{,}400 = 4{,}800$.',
      'Check the whole-roster terminals beside them: a count on the unfiltered stream hands back 5, the fee sum folds all five fees into 10,400, and the honest mean is 10,400 spread over 5 — the $2{,}080$ the club has carried since ch. 3.',
      'Hence the predictions, made before any program ran: guides 2, guide fees 4,800, roster count 5, fee total 10,400, honest mean 2,080 — the pipeline lands the census cold because the pins were cold first.',
    ],
    answer: 'The guides filter keeps 2 of 5 — Asha and Esha — with fees $2{,}400 + 2{,}400 = 4{,}800$; the whole roster answers count 5, fee total 10,400, honest mean 2,080.',
  },
  {
    kind: 'derivation',
    title: 'The guides fee census — two survivors, two fees, one terminal',
    statement: 'The guides pipeline must land on the fee sum the club already knows; price it station by station.',
    steps: [
      {
        label: 'The source census',
        formula: '5',
        explanation: 'The stream method walks the ArrayList of five members in insertion order: Asha, Bala, Chetan, Divya, Esha — the 6.1 container, unchanged.',
      },
      {
        label: 'The filter census',
        formula: '2',
        explanation: 'The tier-G door refuses Bala, Chetan and Divya; the survivors are Asha and Esha — the two guides the world has pinned since ch. 3.',
      },
      {
        label: 'The fee map',
        formula: '2400 + 2400',
        explanation: 'Each survivor maps to its annual fee — 2,400 for Asha and 2,400 for Esha — riding the primitive int stream with no boxes on the way.',
      },
      {
        label: 'The terminal fold',
        formula: '4800',
        explanation: 'The sum terminal folds the two fees once the switch fires: two equal guide fees, and the honest total.',
      },
    ],
    result: 'The guides fee census lands on $4{,}800$ — 2 of 5 members, fees $2{,}400$ and $2{,}400$, folded by one terminal.',
  },
  {
    kind: 'para',
    text: 'The whole-roster terminals are where the chapter’s older debts get paid back in one currency. The count terminal on the unfiltered stream hands back 5, the census 5.2 landed by reading roster.txt line by line. The fee sum — the stream of the roster, mapped to the fee, summed — folds 2,400, 1,800, 2,000, 1,800 and 2,400 into 10,400, the fee census 5.2 pinned on the file. The average terminal divides the sum by the count and hands back the honest mean, 2,080, the number the club has carried since ch. 3. Three terminals, three one-line pipelines from one source: the 5.2 file census is not merely remembered, it is reborn — this time with no loop and no token carving anywhere in sight.',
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
    note: 'The honest mean in one line: the five fees total 10,400, and the total is exactly five honest means — the arithmetic unchanged since ch. 3; only the walker changed.',
  },
  {
    kind: 'table',
    caption: 'The terminal census, predicted cold from the pins — every pipeline walk in this lesson lands on one of these numbers.',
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
    text: 'The mapToInt door needs its name before the ratings board rides it. A stream of objects transforms through one-argument contracts, but a census of numbers wants the primitive world of ch. 2 — int values, not Integer boxes — and mapToInt is the door between the two worlds of 4.3: it lands the pipeline in a stream of int values, where sum and average are terminals again. The ratings board of 5.1 is pinned as the walk: five guide ratings, the entries 4, 5, 4, 5 and 3. Streamed and folded, the sum terminal hands back 21 and the average terminal hands back 4.2 — the 5.1 census reborn, the mean honest to the tenth. And the average terminal answers in a box that may be empty — a first meeting with the Optional world that lesson 6.3 prices in full.',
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
    text: 'Every pipeline ends somewhere, and the widest ending is collect. A collector is a reduction strategy — an opaque object that knows how to combine the stream’s elements into one result — and reduction is the general name for that combining: many elements, one object. The census this lesson pins has four collectors, each answering a different landing question. toList gathers the survivors into an immutable List; joining welds the elements into one String, with a delimiter of our choosing between them; groupingBy sorts the elements into a Map of lists, keyed by a classifier function; counting answers how many there were, and hands back a Long. Four landings, four shapes — and the collector, not the loop, owns the mechanics of every one.',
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
    caption: 'The collect census — four collectors, four landings, each verified on the roster of five.',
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
        def: 'A reduction strategy handed to the collect terminal: an opaque object that knows how to combine a stream’s elements into one result. toList, joining, groupingBy and counting are the four this lesson pins.',
      },
      {
        term: 'Reduction',
        def: 'Combining many elements into one object — a sum, a String, a Map. The collect terminal runs a reduction described by a collector; the primitive doors carry sum and average as built-in reductions.',
      },
      {
        term: 'Classifier',
        def: 'The function a grouping collector applies to each element to find its bucket key — the home city on the roster walk: one key asked per member, three keys landed.',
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
    text: 'Java 8, the 2014 release that introduced lambda expressions, introduced the streams API in the same breath — the two are one design. Lambdas supply the per-element decisions; pipelines supply the machinery that applies them; and the collections of 6.1 gained the stream method so every container already on the shelf could feed the new pipelines. Nothing about the pairing is accidental: the 4.2 functional census was the toll the streams API charges, collected in advance three lessons ago.',
  },
  {
    kind: 'figure',
    caption: 'The grouping map. The five members of the roster fall through one groupingBy collector — the classifier hands each member its home-city key — and land in three buckets: Pune holds Asha and Chetan, Delhi holds Divya and Esha, and Nashik holds Bala. One collector builds a Map of lists — three keys, five members, 2 and 2 and 1.',
    svg: jav62GroupingSvg(),
  },
  {
    kind: 'para',
    text: 'Walk the grouping census on the board, because every number in it is pinned. The classifier is one function per member — the home city — and the collector asks it of each of the five, in insertion order: Asha answers Pune, Bala answers Nashik, Chetan answers Pune, Divya answers Delhi, Esha answers Delhi. Three keys land, and each key’s list keeps the order its members arrived in: Pune holds Asha then Chetan, Delhi holds Divya then Esha, Nashik holds Bala alone. The map therefore reads Pune 2, Delhi 2, Nashik 1 — the grouping census, built by one collector and no loop. A List keeps insertion order forever, the 6.1 law, and it holds inside each bucket here exactly as it held in the ArrayList itself.',
  },
  {
    kind: 'para',
    text: 'The 5.2 doorstep now gets cashed in pipeline form. The Files.lines door on roster.txt is a stream source: it hands over the file’s five lines one at a time, lazily — no line is read until a terminal pulls it — and it is close-managed, which is why it lives in a try-with-resources header where the close is guaranteed on every exit path. The file census of 5.2 — five lines, the fee sum 10,400, the honest mean 2,080 — can therefore be re-run as a pipeline with no Scanner, no token loop and no accumulator. The read is honest in the pipeline world for the same reason it was honest in the loop world: the numbers are pinned before the program runs, and a walk that lands anywhere else is a bug. What changes is only the HOW — and the HOW now belongs to the library.',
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
      'Take the file as pinned: roster.txt carries five lines, one per member — name, age, home city, tier letter and annual fee, single spaces — so the first line is Asha 34 Pune G 2400 and the fifth is Esha 31 Delhi G 2400, the home city as every line’s third field.',
      'So, the header opens the door and nothing is read yet: the Files.lines door is a lazy source, and the laziness verdict holds all the way to the disk — the recipe waits, and the file waits with it.',
      'Now, the terminal fires: the collect pulls the pipeline, the source reads the five lines one at a time, each line is split on its spaces and mapped to its third field — Pune, Nashik, Pune, Delhi, Delhi — and the classifier hands each to its bucket.',
      'Check the map against the grouping census: Pune holds the Asha line and the Chetan line, Delhi holds the Divya line and the Esha line, Nashik holds the Bala line — three keys, 2 and 2 and 1, five members all told.',
      'Hence the run closes honestly: the map lands with the pinned counts, the header closes the door on the way out, and the file was read once, on demand, never held whole — the 5.2 census reborn as a three-station pipeline.',
    ],
    answer: 'The map lands Pune 2, Delhi 2, Nashik 1 — the header closes the stream door, and laziness means the file is read only when the terminal pulls.',
  },
  {
    kind: 'para',
    text: 'The middle third has now priced the whole pipeline census on pinned ground: the guides filter and its 4,800, the whole-roster terminals and their 5, 10,400 and 2,080, the ratings pipeline and its 21 and 4.2, the four collectors and the grouping census, and the roster file walked as a source. What has not yet been priced is judgment. When is a pipeline the wrong tool? What do the lambdas owe the pipeline? What does the sorted stage cost against the collections of 6.1, and what is the parallel door that must be named before it is opened? The craft close owns all four — the Effective Java verdicts that keep the new tool honest.',
  },
]

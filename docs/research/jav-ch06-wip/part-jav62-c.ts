import type { Block } from '../../../src/data/library/types'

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
    text: 'The craft close — what pipelines owe and what they must not',
  },
  {
    kind: 'para',
    text: 'The first verdict comes from Effective Java item 45: use streams judiciously. Streams are so pleasant that every loop starts to look convertible, and the item’s warning is that the urge should be resisted — a pipeline is one more tool, not a replacement religion. The loop stays honest for the simple walks: print each member, copy a list, touch each object as it passes — because a code block can do what a function object cannot, namely read and modify the locals in scope, return early, break or continue the walk, and throw a checked exception. A lambda can do none of those things; it can only read the final or effectively final variables around it and hand back a value. The pipeline earns its keep where elements flow uniformly through the five jobs this lesson has walked — transform, filter, combine, accumulate or group, search — and the loop earns its keep everywhere else.',
  },
  {
    kind: 'para',
    text: 'The second verdict is item 46: prefer side-effect-free functions in pipelines. A pure function’s result depends only on its input — it reads no mutable state and updates none — and the pipeline paradigm asks every function object, intermediate or terminal, to be pure in that sense. The standing failure is the masquerade: a forEach terminal whose lambda mutates a map on the side, counting members per city by hand inside what should be a report. It runs, it even lands on the right numbers, and it is iterative code in a stream costume — all of the ceremony, none of the paradigm. The honest shape hands the counting to a collector and keeps the forEach for what it is for: reporting the finished result, never performing it.',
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
    text: 'The formal statement of the 4.2 cash is short enough to pin: pipelines consume functional interfaces, one abstract method each, and nothing else. Filter’s door takes the one-argument boolean contract; map’s door takes the one-argument value contract; sorted takes the ordering contract that comparisons keep. A lambda is one of those promises written inline — the parameter, the arrow token, the body — and a method reference is the same promise kept by naming an existing method instead, which reads even cleaner when the method already exists. The 6.1 fail-fast discipline rides here too: a pipeline refuses to walk a source that changes under it, so the mutation stays outside the recipe — in a collector the library owns, or in a container nobody is walking.',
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
    caption: 'The two eras. Era one, the external loop: the programmer holds the accumulator, the index and the test, walking the container by hand — the HOW lives in the loop’s braces. Era two, the internal iteration: the library walks while the recipe declares the source, the filter, the map and the one terminal — the WHAT in our source, the HOW in the library. Both eras land the same census on the roster.',
    svg: jav62ErasSvg(),
  },
  {
    kind: 'para',
    text: 'The two eras are rivals only at the extremes; the craft lives in the middle. The club’s fee report walks five members once, and the loop version is honest, readable and done; the same report across fifty seasons of members, with filters, mappings and landings, is where the pipeline pays its way. The numbers never choose sides — the guides census lands on 2 and 4,800 in either era, and the whole roster on 5, 10,400 and 2,080. The choice is about who owns the HOW, and the honest answer is: the library, whenever the job is one of the five uniform ones; us, whenever it is not.',
  },
  {
    kind: 'para',
    text: 'The sorted stage deserves its own verdict, because it competes with a collection from 6.1. A sorted intermediate pays its cost once, when the terminal fires: an O(n log n) arrangement of the results, handed over in order. A TreeSet pays O(log n) on every insert, forever, because maintaining order while elements arrive is its whole identity — the sorted trail walk of 6.1, Rajgad 1,318 then Harishchandragad 1,422 then Kalsubai 1,646, was bought exactly that way. The verdict is pinned: the pipeline sorts results, the collection maintains order. A once-off report wants the sorted stage; a container consulted in order all season wants the TreeSet — and knowing which job is which is precisely the recognition the exams test.',
  },
  {
    kind: 'table',
    caption: 'The sorted-vs-order verdict — two doors to ordered results, two payment schedules.',
    head: ['The door', 'When the cost is paid', 'What it produces'],
    rows: [
      ['the sorted stage on a stream', 'O(n log n) once — at the terminal, over the results', 'an ordered view of the pipeline’s survivors'],
      ['a TreeSet of the elements', 'O(log n) on every insert, for the life of the set', 'a collection that is always in order, walk after walk'],
      ['the pinned verdict', 'once versus always', 'the pipeline sorts results; the collection maintains order'],
    ],
  },
  {
    kind: 'para',
    text: 'The last door gets named and left closed: parallelStream. One call turns a source into a parallel pipeline, and the library will try to split the walk across the machine’s cores — the concurrency doorstep of ch. 7. Effective Java item 48 pins the caution: parallelizing indiscriminately can slow a pipeline down, stall it, or break it, because the library cannot always split the work, and the terminals and function objects must be ready for it before it is tried. Ch. 7 prices all of this with the concurrent collections — this chapter’s census made thread-safe. This chapter’s job is only to refuse the mystery: the door exists, it is one call, and it is not free.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The parallel doorstep — item 48’s caution',
    text: 'parallelStream is named here and priced in ch. 7, and the naming is the lesson: a parallel pipeline is an optimization, never a default. The safe landings are the uniform walks with reduction-style terminals — count, sum, the plain folds — over sources that split cleanly; even there, the only honest reason to flip the door is a measured performance problem. The item 48 verdict travels with every pipeline: parallelize with caution, test before and after, and let the sequential recipe be the default until a measurement says otherwise.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The standing exams — predict the pipeline',
    text: 'The OCA/OCP registers return to this lesson in three standing shapes. The predict-the-output item hands you a pipeline with a print inside a stage and asks what runs, in what order and how many times — the laziness verdict answers all three: nothing until the terminal, then each element through the whole recipe in encounter order. The laziness question proper hands you a stored pipeline and asks what has executed — nothing, the recipe and not the computation. And the collector-recognition item names a landing — an immutable List, one String, a Map of lists, a Long — and asks which collector produces it. All three are census questions, and every answer is on this lesson’s boards.',
  },
  {
    kind: 'para',
    text: 'One loose end remains, and it is the next lesson’s whole subject. The average terminal answered in a box that may be empty; the findFirst door answers in a box too — the first tier-G guide, or nothing at all when no member matches a test. Streams meet absence constantly, because filters refuse elements and searches find none, and the API refuses to answer null: it answers in a container that either holds a value or is honestly empty. That container is Optional, and lesson 6.3 prices it in full — the three factories, the honest doors, the anti-patterns the exams love. The pipeline hands the absence to the type system, and the type system carries it from there.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'A club tool builds a pipeline on the roster of five: the stream of the roster, filtered on the tier-G door, mapped to the annual fee — and then stores the pipeline in a variable, with no terminal attached. What has run by the end of that statement?',
        options: [
          'The filter has tested all five members, and the five mapped fees wait inside the new stream',
          'The filter has tested only the first member, Asha, and paused to save work',
          'Nothing has run — no test, no mapping, no walk; the pipeline is a recipe until a terminal fires',
          'The statement refuses to compile — a pipeline without a terminal is a syntax error',
          'The whole roster walks through every stage at once, and the results are discarded because no terminal collects them',
        ],
        answer: 2,
        explain:
          'The laziness verdict is pinned: intermediate operations do NOTHING until the terminal runs, so a pipeline stored without a terminal has done no work at all — no member tested, no fee read, nothing moved. Option 0 prices eager intermediates, the loop’s world, not the pipeline’s. Option 1 invents a partially eager schedule — one element then pause — that exists nowhere in the API. Option 3 is the classic confusion: the pipeline compiles cleanly, and its bug is precisely that it is a silent no-op rather than a compile error. Option 4 claims a full walk happened and was discarded — but nothing was computed, so there was nothing to discard; the recipe is a description, not a computation.',
      },
      {
        q: 'The guides census runs the pipeline way: the stream of the roster of five, filtered on the tier-G door, counted. What does the count terminal hand back?',
        options: [
          '5 — the count terminal always reports the size of the source',
          '2 — only Asha and Esha keep the tier-G letter, and the count reports the survivors',
          '4,800 — the count terminal reports the fee sum of the survivors',
          '2,400 — the count terminal reports the fee of the first survivor',
          '0 — the filter consumes the stream, leaving nothing for the count to see',
        ],
        answer: 1,
        explain:
          'The tier census of the roster is pinned: Asha carries G, Bala T, Chetan M, Divya T, Esha G — exactly two G letters — so the filter keeps 2 of the 5, and the count terminal, the switch that fires the walk, reports the survivors: 2. Option 0 forgets the filter standing between the source and the terminal; count reports what reaches it, not what started. Option 2 confuses the count with the fee sum — the guides’ fees do fold to 4,800, but only a pipeline mapped to fees and summed answers that. Option 3 confuses the count with a find-first door; count never looks at values. Option 4 misunderstands the chain — the filter hands its survivors to the next stage, it does not eat them.',
      },
      {
        q: 'A badge tool collects the roster with the joining collector, the delimiter a comma and a space. What does the pipeline hand back?',
        options: [
          'An immutable List of the five names, in roster order',
          'A Map keyed on the home cities — Pune, Delhi and Nashik',
          'A Long holding the count 5',
          'A stream of String, one name per element, still lazy',
          'One String — the five names in roster order with the delimiter between them',
        ],
        answer: 4,
        explain:
          'The joining collector’s pinned landing is one String with a delimiter of our choosing: the five names arrive in the source’s insertion order and weld into a single badge line — Asha, then the delimiter, then Bala, and so on to Esha. Option 0 describes toList’s landing, an immutable List rather than one String. Option 1 describes groupingBy’s landing, a Map of lists keyed on the classifier. Option 2 describes counting’s landing, a Long. Option 4 is the law itself. Option 3 misses what a terminal is: collect is the switch that runs and finishes the pipeline, so nothing lazy comes out of it — a stream is what the intermediate stages pass along, never the terminal’s answer.',
      },
      {
        q: 'The committee groups the roster of five by home city with the grouping collector. What lands when the terminal fires?',
        options: [
          'A Map of lists with three keys — Pune holding Asha and Chetan, Delhi holding Divya and Esha, Nashik holding Bala',
          'A Map with five keys, one per member, each list holding a single name',
          'A Map with two keys — Pune and Delhi — because Nashik has only one member and single-member lists are dropped',
          'A List of the three city names, Delhi, Nashik and Pune, in sorted order',
          'A Long holding 3 — the number of distinct cities on the roster',
        ],
        answer: 0,
        explain:
          'The grouping census is pinned: the classifier is the home city, asked once per member — Asha Pune, Bala Nashik, Chetan Pune, Divya Delhi, Esha Delhi — so three keys land, Pune 2, Delhi 2, Nashik 1, each holding its members’ list. Option 1 keys on the members instead of the city; the classifier decides the keys, and it answers with cities. Option 2 invents a singleton rule — nothing drops single-member lists; a list of one is a list. Option 3 names the wrong landing entirely: groupingBy builds a Map of lists, not a List of keys, and no collector sorts anything by itself. Option 4 names counting’s landing, and even then counting would count members rather than distinct cities; the honest count of members is 5.',
      },
      {
        q: 'The club needs the season’s guide names in order, once, for a report — and asks which door prices the job honestly. Which statement is the pinned verdict?',
        options: [
          'A sorted stage on the stream pays O(n log n) once over the results; a TreeSet pays O(log n) on every insert — the pipeline sorts results, the collection maintains order',
          'A sorted stage pays O(log n) once; a TreeSet pays O(n log n) on every insert — the two costs are the mirror of the truth',
          'Both doors pay O(1), because the library keeps every collection pre-sorted at all times',
          'A stream must be sorted before any filter can run; a TreeSet may be filtered at any time',
          'Neither door helps — a Map is the only structure that can hold names in order',
        ],
        answer: 0,
        explain:
          'The sorted-vs-order verdict is pinned: the sorted stage pays its O(n log n) once, when the terminal fires, over the results; a TreeSet pays O(log n) on every insert, for the life of the set, because maintaining order is its identity. The pipeline sorts results; the collection maintains order. Option 1 swaps the two costs — exactly the mirror of the pinned verdict. Option 2 invents a free lunch that the 6.1 O-table forbids: nothing in the census is pre-sorted, and HashSet contains at O(1) is a different question from sorted order. Option 3 invents an ordering requirement that does not exist — stages compose freely, and the sorted stage may sit anywhere in the recipe. Option 4 is refused by the 6.1 census itself: a List keeps insertion order, a TreeSet walks sorted, and no Map is needed to hold names in order.',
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
            q: 'Run the guides census the pipeline way and predict every printed number cold: the count of tier-G members, then their fee sum, then the whole-roster terminals beside them — the count, the fee total and the honest mean.',
            solution: [
              'Take the roster as pinned: five members in insertion order — Asha tier G fee 2,400, Bala tier T fee 1,800, Chetan tier M fee 2,000, Divya tier T fee 1,800 and Esha tier G fee 2,400 — living in the ArrayList of 6.1, so the stream meets them in that order.',
              'So, the guides filter runs the tier test per member: G for Asha, T for Bala, M for Chetan, T for Divya, G for Esha — exactly 2 of the 5 survive, Asha and Esha, and the count terminal prints 2.',
              'Now, the fee sum of the survivors: Asha’s 2,400 and Esha’s 2,400 fold through the sum terminal, and the pipeline prints 4,800 — two equal guide fees, no more and no less.',
              'Check the whole-roster terminals beside them: the count lands on 5, the fee sum builds 2,400 then 4,200 then 6,200 then 8,000 then 10,400, and the honest mean is 10,400 spread over 5 — the 2,080 the club has carried since ch. 3, the 5.2 file census reborn.',
              'Hence the printed census: guides 2, guide fees 4,800, roster count 5, fee total 10,400, honest mean 2,080 — every number pinned before the program ran, and the pipeline merely collecting what the pins already knew.',
            ],
            answer:
              'guides 2 · guide fees 4,800 · roster count 5 · fee total 10,400 · honest mean 2,080 — the pipeline lands the census cold.',
          },
          {
            q: 'The ratings board of 5.1 holds the five guide ratings 4, 5, 4, 5 and 3. Route it through the ratings pipeline — the board streamed, folded and averaged through the primitive door — and predict both printed numbers, then say why that door is the honest one for the job.',
            solution: [
              'Take the board as pinned: five ratings — 4, 5, 4, 5 and 3 — the entries 5.1 carried, held as boxed values in a List, the 4.3 world.',
              'So, the primitive door opens each box into its int value, and the sum terminal folds them in order: 4, then 9, then 13, then 18, then 21 — the pipeline prints 21, the 5.1 census reborn.',
              'Now, the average terminal divides the sum by the count: 21 over 5, which is 4.2 — the mean honest to the tenth, and the answer arrives in a box that may be empty, the OptionalDouble doorstep lesson 6.3 prices.',
              'Check why the primitive door is honest: a stream of boxed values would carry an Integer object per rating, and every fold would pay the boxing toll; the primitive door keeps the numbers in the value world from source to fold — the 4.3 two-worlds law honored on the pipeline side.',
              'Hence the printed pair is 21 and 4.2, and the door is judged by the world it keeps: int values all the way down, no boxes on a number’s road to a sum.',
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
            q: 'A laziness probe builds a pipeline on the roster: the filter’s lambda prints each member’s name as the test runs, the pipeline is stored with no terminal, and only afterwards is the count terminal attached. Predict everything the program prints, in order, and then what happens if a second terminal is attached to the same stream.',
            solution: [
              'Take the probe in two movements: the build — the stream of the roster, filtered by a lambda that prints the name and answers the tier test — and the firing, when the count terminal is finally attached.',
              'So, the build prints nothing at all: the laziness verdict pins that intermediate operations do nothing until the terminal runs, so the stored pipeline is a recipe on the shelf, not a computation.',
              'Now, the terminal flips the switch: the source walks all five members in insertion order — Asha, Bala, Chetan, Divya, Esha — and the lambda prints each name as the test runs, five lines in roster order.',
              'Check the count: the test keeps only the two tier-G letters, Asha and Esha, so the terminal hands back 2 — five printed names, two survivors, one walk, one switch.',
              'Hence the second terminal is refused: a stream is single-use, spent by the terminal that fired, and the second call fails rather than walking again — the recipe was cooked once, and it does not reheat.',
            ],
            answer:
              'nothing at build; then the five names in roster order — Asha, Bala, Chetan, Divya, Esha; the count hands back 2; a second terminal on the same stream is refused, because the first terminal spent it.',
            figures: [
              {
                caption:
                  'The laziness timeline — the recipe built with nothing running, the recipe waiting on the shelf, the terminal firing as the only switch, and the walk running on demand with each stage pulling from the one above it: nothing moves until the terminal.',
                svg: jav62LazinessSvg(),
              },
            ],
          },
          {
            q: 'The fee ladder: predict the printed census of the whole-roster fee pipeline — the count terminal, the fee sum terminal and the honest mean — and verify the sum against the ladder of the five fees.',
            solution: [
              'Take the five fees as pinned: Asha 2,400, Bala 1,800, Chetan 2,000, Divya 1,800 and Esha 2,400 — the same five the 5.2 file census landed from roster.txt.',
              'So, the count terminal needs no fee at all: it walks the source and hands back 5, one per member, the member census.',
              'Now, the sum terminal folds the ladder rung by rung: 2,400 after Asha, 4,200 after Bala, 6,200 after Chetan, 8,000 after Divya and 10,400 after Esha — the pinned total, the same fold in either era.',
              'Check the mean: 10,400 spread evenly over the 5 members is 2,080, the honest mean the club has carried since ch. 3 — now the output of an average terminal rather than a hand-divided loop.',
              'Hence the printed census: count 5, fee total 10,400, honest mean 2,080 — the 5.2 file census reborn as a pipeline, with no loop in sight and every number cold before the run.',
            ],
            answer:
              'count 5 · fee total 10,400 · honest mean 2,080 — the 5.2 census reborn, the running sum verified rung by rung.',
            figures: [
              {
                caption:
                  'The fee-ladder pipeline — five rungs, one per member, with the running sum climbing 2,400, 4,200, 6,200, 8,000 and 10,400; the three terminals answer count 5, sum 10,400 and mean 2,080 — the 5.2 file census reborn.',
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
            q: 'Route roster.txt through a pipeline with a grouping terminal: the Files.lines door inside a try-with-resources header, each line mapped to its third field, and the grouping collector as the terminal. Predict the map that lands, and say who closes the door and when the file is actually read.',
            solution: [
              'Take the file as pinned: five lines, one per member — name, age, home city, tier letter and annual fee, single spaces — so the third field of every line is the home city: Pune, Nashik, Pune, Delhi, Delhi, in line order.',
              'So, the source is lazy: the header opens the stream door, but no line is read until the terminal pulls — the 5.2 cash that the roster file IS a stream source, lazy and close-managed.',
              'Now, the terminal fires and the walk runs: each of the five lines is read once, split on its spaces and mapped to its city; the classifier hands each member to its bucket, and one collector builds the whole Map of lists.',
              'Check the map against the grouping census: Pune holds the Asha line and the Chetan line, Delhi holds the Divya line and the Esha line, Nashik holds the Bala line — three keys, 2 and 2 and 1, five members all told.',
              'Hence the close: the header closes the stream door on every exit path — the 5.2 discipline, the reverse close order — and the file was read once, on demand, never held whole: the recipe waited, the switch fired, and only then did the disk move.',
            ],
            answer:
              'the map lands Pune 2, Delhi 2, Nashik 1; the try-with-resources header closes the door; the file is read only when the terminal pulls it.',
          },
          {
            q: 'The side-effect census, item 46: one tool counts members per city by mutating a map inside a forEach terminal; a second collects with the grouping collector and a counting downstream collector. Both land on the same numbers — name the verdict on the first tool, describe the honest shape of the second, and give the types each produces.',
            solution: [
              'Take the two programs as given: both walk the same roster of five and both answer the city census — Pune, Delhi and Nashik.',
              'So, the first tool’s verdict is pinned by item 46: a lambda that mutates external state is a side effect, and a forEach that performs the computation is iterative code masquerading as a stream — it runs, it even answers correctly, and it earns none of the paradigm’s benefits.',
              'Now, the honest shape: the grouping collector with a counting downstream hands the reduction to the library — the classifier names the city, the downstream counts the members, and one collector builds the whole map.',
              'Check the numbers and the types: both land Pune 2, Delhi 2 and Nashik 1, but the masquerade’s hand-built map holds Integer counts written by mutation, while the collector’s map holds a Long per city, because the counting collector’s pinned landing is a Long.',
              'Hence the rule the lesson pins: forEach reports, collect computes — and the pipeline’s function objects stay side-effect-free, or the recipe is a loop in costume.',
            ],
            answer:
              'the first is the item 46 masquerade — right numbers, wrong paradigm; the second lands a Map with Long values 2, 2 and 1 on Pune, Delhi and Nashik — the collector computes, the forEach reports.',
          },
        ],
      },
    ],
  },
]

import type { Block } from '../../../src/data/library/types'

// =====================================================================
// Seat 6.R — 'Unit 6 Completion Review' — part B (middle third).
// Body Figure 2: THE WEEK PLAN — the five-day board (one seat per day
// for three days, the map redrawn on day 4, the ch.7 doorstep on
// day 5). Every number is the pinned census of pins-jav6.txt.
// =====================================================================

function jav6RWeekSvg(): string {
  const days = [
    { chip: 'Day 1', color: '#2563eb', title: '6.1 Collections Census', d1: 'two families · four orders', d2: 'sorted walk 4,386 · O-table' },
    { chip: 'Day 2', color: '#2563eb', title: '6.2 Streams', d1: 'the lazy pipeline census', d2: 'guides 4,800 · 5 / 10,400 / 2,080' },
    { chip: 'Day 3', color: '#2563eb', title: '6.3 Optional', d1: 'three factories · findFirst', d2: 'Asha · Divya · Chetan · empty' },
    { chip: 'Day 4', color: '#7c3aed', title: 'Redraw the map', d1: 'ten edges, from memory', d2: 'the redrawn table checked' },
    { chip: 'Day 5', color: '#7c3aed', title: 'The doorstep', d1: 'ch.7 Concurrency', d2: 'the JVM Craft census' },
  ]
  const xs = [36, 240, 444, 648, 852]
  let s = '<svg viewBox="0 0 1092 282" role="img" aria-label="The week plan board: Day 1 the collections census — two families, four orders, the sorted walk 4,386 metres, the O-table. Day 2 streams — the lazy pipeline census, the guides 4,800, the terminals 5, 10,400 and 2,080. Day 3 Optional — the three factories, findFirst, Asha, Divya, Chetan, the empty verdict. Day 4 redraw the map — ten edges from memory, the redrawn table checked. Day 5 the doorstep — chapter 7 Concurrency. The doorstep banner: chapter 7 Concurrency, the JVM Craft — atomicity and visibility, happens-before, immutability and safe publication, the executors, the concurrent collections, this chapter’s census made thread-safe.">'
  s += '<defs><marker id="j6rWeekArr" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#64748b"/></marker></defs>'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<text x="36" y="40" font-size="12" fill="#64748b">the five-day board — three seats, one redraw, one doorstep</text>'
  xs.forEach((x, i) => {
    const d = days[i]
    s += `<rect x="${x}" y="56" width="188" height="112" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`
    s += `<rect x="${x + 10}" y="66" width="52" height="18" rx="5" fill="${d.color}"/>`
    s += `<text x="${x + 36}" y="79" font-size="12" fill="#ffffff" text-anchor="middle" font-weight="700">${d.chip}</text>`
    s += `<text x="${x + 10}" y="106" font-size="13" fill="#1e293b" font-weight="700">${d.title}</text>`
    s += `<text x="${x + 10}" y="128" font-size="12" fill="#334155">${d.d1}</text>`
    s += `<text x="${x + 10}" y="146" font-size="12" fill="#334155">${d.d2}</text>`
  })
  for (let i = 0; i < 4; i++) {
    const x1 = xs[i] + 188 + 2
    const x2 = xs[i + 1] - 3
    s += `<line x1="${x1}" y1="112" x2="${x2}" y2="112" stroke="#64748b" stroke-width="1.5" marker-end="url(#j6rWeekArr)"/>`
  }
  s += '<line x1="946" y1="172" x2="946" y2="196" stroke="#64748b" stroke-width="1.5" marker-end="url(#j6rWeekArr)"/>'
  s += '<rect x="36" y="202" width="1004" height="64" rx="8" fill="#059669"/>'
  s += '<text x="56" y="224" font-size="13" fill="#ffffff" font-weight="700">the doorstep — chapter 7 · Concurrency: the JVM Craft</text>'
  s += '<text x="56" y="242" font-size="12" fill="#ffffff">atomicity and visibility · happens-before · immutability and safe publication</text>'
  s += '<text x="56" y="258" font-size="12" fill="#ffffff">the executors · the concurrent collections — this chapter’s census made thread-safe</text>'
  s += '</g></svg>'
  return s
}

export const blocks6Rb: Block[] = [
  {
    kind: 'heading',
    text: 'The Concept Map, Edge by Edge',
  },
  {
    kind: 'para',
    text: 'The map’s first edge is the container: which family. The two-family split sends the roster to the Collection side and the trails to the Map side, and the choice is the program’s first sentence — an ArrayList of Member for the ordered roster, a TreeMap for the trails keyed on altitude. The second edge is the order, and the unit counted four of them: insertion order, the ArrayList’s law and the LinkedHashSet’s promise; hash order, the HashSet’s honest indifference; linked order, the LinkedHashMap’s memory; and sorted order, the TreeSet’s and TreeMap’s maintained arrangement — the sorted walk Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646, kept sorted without a sort ever being called.',
  },
  {
    kind: 'para',
    text: 'The third edge is the cost: the O-table. The container is priced before it is chosen — ArrayList answers an indexed get at O(1) but pays O(n) to insert in the middle; LinkedList pays O(1) at the ends and O(n) for an indexed get; HashSet answers contains at O(1); TreeSet and TreeMap pay O(log n), the price of staying sorted. The fourth edge is the contract underneath: equals and hashCode from ch. 3.2, cashed here as the discipline every hash-based container rides — the proof that a HashSet of Trail collapses the two Kalsubai copies to 1 entry with the override, and the hazard of the mutable key that strands itself in the bucket it no longer hashes to.',
  },
  {
    kind: 'para',
    text: 'The fifth edge is the walk: every Collection is an Iterable, and ch. 2’s for-each loop was the Iterator in disguise all along — hasNext and next under the hood, with the fail-fast discipline guarding the structure against a remove the loop was never authorised to make. The sixth edge turns the walk into a recipe: the stream. A source opens, the intermediates declare — filter, map, sorted — and 4.2’s functional interfaces are exactly what the pipeline consumes: a one-abstract-method test per element, a canLead-style boolean asked once per member.',
  },
  {
    kind: 'para',
    text: 'The seventh edge is the laziness, and it is the edge the exam probes hardest: nothing runs until the terminal fires. A filter without a terminal does nothing — not a single element tested — because the pipeline is a recipe, not a computation, and the terminal is the switch that spends it. The eighth edge is the collector, the map built at the end: grouping by city hands back Pune 2 (Asha, Chetan), Delhi 2 (Divya, Esha), Nashik 1 (Bala) — one collector, one Map of lists, no loop written.',
  },
  {
    kind: 'para',
    text: 'The ninth edge is the absence: findFirst hands back a box — Asha for the guides, Divya for Delhi, Chetan for tier M — or an honest empty for a tier-Z search, never null and never an exception. The tenth edge is the honesty: never unwrap the box blind, because the get() without a check throws NoSuchElementException the moment the search finds nothing; never make it a field; never make it a parameter. Effective Java item 55 said the sentence once: return optionals judiciously — the return type where absence is a normal outcome, never for fields, never for parameters, never as map keys.',
  },
  {
    kind: 'table',
    caption: 'The map redrawn as a table — the law each seat taught, with its pinned witness.',
    head: ['Seat', 'The law it taught', 'The pinned witness'],
    rows: [
      ['6.1 The collections census', 'Which container, which order, which cost — the two families priced', 'insertion order Asha · Esha · the sorted walk 4,386 · the O-table · ConcurrentModificationException'],
      ['6.2 Streams', 'The walk declared as a lazy recipe the terminal runs', 'guides 2 of 5 · fees 4,800 · count 5 · sum 10,400 · mean 2,080 · Pune 2 / Delhi 2 / Nashik 1 · 21 / 4.2'],
      ['6.3 Optional', 'The absence carried in the type system', 'the three factories · Asha · Divya · Chetan · the empty verdict · the anti-pattern census'],
      ['6.R This review', 'The census recited, the map walked, the craft drilled, the door opened', '3 + 1 lessons · the ten edges · the week plan · the ch.7 doorstep'],
    ],
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The spine, as one law',
    text: 'Every lesson of unit 6 asks one question three times: what does it cost, and who pays? The container answers in the O-table; the pipeline answers in the laziness — the recipe costs nothing until the terminal spends it; the Optional answers in the honesty — the absence costs one honest box instead of a forgotten check. When an exam question looks unfamiliar, ask which of the three is being priced, and the question becomes a census you already own.',
  },
  {
    kind: 'heading',
    text: 'The Exam Craft — the Unit’s Question Shapes',
  },
  {
    kind: 'para',
    text: 'This unit’s exams ask in three shapes. The recognition question: which collection for which job — five jobs, each with a container and a price. The predict-the-output question: a pipeline printed, and the demand is what runs, in what order, and how many times — with the laziness as the standing trap, because a filter without a terminal does nothing at all. The find-the-bug question: one broken law planted — the for-each remove, the blind Optional unwrap, the mutable key — and the demand is the name and the repair. The OCA and OCP registers ask exactly these shapes, and the three worked chains below drill one of each, cold.',
  },
  {
    kind: 'para',
    text: 'Walk the recognition shape first, on the club’s five standing jobs. The method is not memory but pricing: read the job, ask which family it belongs to, ask which order it needs, and only then check the O-table before answering. A job that needs order and indexed access is a List job; a job that needs membership is a Set job; a job that needs a key is a Map job; a job that needs a computation is a pipeline job; a job that may find nothing is an Optional job. The bench below prices all five, and the worked chain walks them one at a time.',
  },
  {
    kind: 'list',
    items: [
      'Take job one — the roster, kept in order and read by position: that is the ArrayList, get at O(1), a middle insert at O(n), insertion order Asha, Bala, Chetan, Divya, Esha kept forever.',
      'So, job two is the membership question — is this trail already filed? That is the HashSet, contains at O(1), riding the equals and hashCode contract, the two Kalsubai copies collapsing to 1 entry with the override.',
      'Now, job three needs the sorted key walk — the trails lowest-altitude-first: the TreeMap keyed on altitude, O(log n), firstKey Rajgad 1,318, lastKey Kalsubai 1,646, the 4,386-metre census maintained by the container itself.',
      'Now, job four is a computation over the roster — counting by home city in one pass: the pipeline with a groupingBy collector, and the Map arrives as Pune 2, Delhi 2, Nashik 1.',
      'Check job five, the search that may find nothing — the first guide, or an honest report that there is none: findFirst on the filtered stream, handing back an Optional — Asha for the guides, the honest empty for a tier-Z search.',
      'Hence the bench: five jobs, five containers, five prices — the recognition shape is the O-table and the pipeline board read together, answered before it is asked.',
    ],
  },
  {
    kind: 'table',
    caption: 'The which-collection bench — five club jobs priced at the recognition question.',
    head: ['The job', 'The container', 'The price'],
    rows: [
      ['the roster, kept in order, read by position', 'an ArrayList of Member', 'get O(1) · middle insert O(n)'],
      ['membership — is this trail already filed?', 'a HashSet of Trail', 'contains O(1) · rides equals and hashCode'],
      ['the trails, walked lowest-altitude-first', 'a TreeMap keyed on altitude', 'O(log n) · firstKey Rajgad · lastKey Kalsubai'],
      ['the roster, counted by home city', 'the groupingBy collector', 'one pass · Pune 2 · Delhi 2 · Nashik 1'],
      ['the first guide, or an honest nothing', 'findFirst', 'an Optional — Asha · empty on tier Z'],
    ],
  },
  {
    kind: 'algorithm',
    title: 'The exam snippet — the lazy pipeline, priced twice',
    lines: [
      { code: 'List<Member> roster = theRoster();', note: 'The source — an ArrayList of 5, insertion order Asha through Esha.' },
      { code: 'Stream<Member> recipe = roster.stream()', note: 'The pipeline is BUILT here — nothing has run yet.' },
      { code: "    .filter(m -> m.tier() == 'G');", note: 'The tier-G filter: an intermediate — lazy, a recipe, not a computation.' },
      { code: 'System.out.println("recipe built");', note: 'The first printed line — the roster untouched, not one tier test run.' },
      { code: 'System.out.println(recipe.count());', note: 'The terminal fires NOW: the filter tests 5 members, 2 pass — Asha and Esha — and the print is 2.' },
      { code: '// the variant: a recipe with NO terminal', note: 'The standing laziness trap of the predict-the-output register.' },
      { code: "roster.stream().filter(m -> m.tier() == 'Z');", note: 'A tier-Z filter — built, never fired.' },
      { code: 'System.out.println("done");', note: 'Printed alone — zero tier tests ran: the laziness verdict is total.' },
    ],
    note: 'Two questions, one snippet. With a terminal, the count of predicate tests equals the source’s size — 5 — and the survivors number 2, Asha and Esha, their fees summing 4,800. Without a terminal, nothing runs at all — the variant prints only done. The recipe is not the computation.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk a pipeline predict-the-output cold',
    steps: [
      'Take the snippet cold, exam style: read the terminal first — count() — because the terminal alone decides what runs; only then read the intermediates back toward the source.',
      'So, the build line creates a recipe and nothing more: the filter has been consulted by no one, the roster is untouched, and the first printed line is recipe built.',
      'Now, the terminal fires: count() pulls the source — five members — through the filter, so the tier test runs exactly 5 times, once per member, and 2 pass — Asha and Esha — so the second printed line is 2.',
      'Check the variant: the tier-Z filter has no terminal, so the laziness verdict is total — zero tests, zero work, and only done prints; had a terminal fired on that same tier-Z walk, the count would be 0 and findFirst would hand back an honest empty.',
      'Hence the cold walk: recipe built, 2, done — the recipe was never the computation, and every number is pinned: 5 members asked, 2 guides kept, 4,800 in their fees.',
    ],
    answer: 'recipe built · 2 · done — five tier tests, two passes, and the terminal-less variant runs nothing at all.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Why the OCA loves the lazy pipeline',
    text: 'The predict-the-output register’s favourite plant is a print inside a filter — a lambda that writes a line each time an element is tested. If the snippet has a terminal, the printed lines count the elements pulled: a count() on the roster’s guide filter prints five lines, one per test. If the snippet has no terminal, nothing prints at all — the laziness verdict is total. And the short-circuit terminals price the same law: findFirst stops pulling at the first pass, so the guide search tests exactly one member — Asha passes — while the Delhi search runs four tests before Divya answers.',
  },
  {
    kind: 'para',
    text: 'The find-the-bug shape is won by naming laws, not by staring at characters. This unit planted three bugs worth knowing cold — the remove inside a for-each, the Optional unwrapped blind, the key mutated after its filing — and each is a broken law with a one-line repair. The exam asks for both halves: the name of the law and the fix. Illustration 3 audits all three in one chain, on the roster’s own numbers.',
  },
  {
    kind: 'algorithm',
    title: 'The exam snippet — three planted bugs',
    lines: [
      { code: '// bug 1 — the remove inside the for-each', note: 'The standing fail-fast plant.' },
      { code: 'for (Member m : roster) {', note: 'The for-each of ch. 2 — the Iterator in disguise: hasNext and next under the hood.' },
      { code: "  if (m.tier() == 'T') roster.remove(m);", note: 'A structural remove through the collection — the door the Iterator never authorised: ConcurrentModificationException.' },
      { code: '}', note: 'The walk dies at the unauthorised change — fail-fast.' },
      { code: '// bug 2 — the Optional unwrapped blind', note: 'The honesty plant.' },
      { code: 'Optional<Member> z = roster.stream()', note: 'The tier-Z search — honest, and it finds nothing.' },
      { code: "    .filter(m -> m.tier() == 'Z').findFirst();", note: 'findFirst hands back the empty box — not null, not an exception.' },
      { code: 'System.out.println(z.get().name());', note: 'The blind unwrap: get() on the empty box throws NoSuchElementException — the anti-pattern census names the door never opened.' },
      { code: '// bug 3 — the key mutated after its filing', note: 'The 3.2 cash plant.' },
      { code: 'walks.add(kalsubai);', note: 'The set files the trail by the hash it HAS — the bucket is chosen.' },
      { code: 'kalsubai.setAltitude(1422);', note: 'A hand-built mutable Trail — the record of ch. 3 cannot even express this bug. The mutation strands the key: present in the set, unreachable by contains().' },
    ],
    note: 'Three plants, three broken laws: the fail-fast discipline, the honest consumption census, and the key-stability law of the 3.2 contract. Three repairs, each one line: remove through the Iterator’s own remove(), consume through ifPresent or orElse, and carry the key as an immutable record.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Find the bug — three audits, one chain',
    steps: [
      'Take the three plants one at a time, and name the law each breaks before touching the repair — the order is the method.',
      'So, audit one: the for-each remove breaks the fail-fast discipline — the loop is the Iterator in disguise, the structural remove arrives through a door the Iterator never opened, and ConcurrentModificationException is the refusal; the legal door is the Iterator’s own remove().',
      'Now, audit two: the blind unwrap breaks the honesty census — the tier-Z search honestly found nothing, the box is empty, and get() without a check throws NoSuchElementException; the repair is ifPresent, orElse or orElseThrow, the doors the consumption census named.',
      'Now, audit three: the mutated key breaks the 3.2 contract the sets ride — the set filed the trail by the hash it had, the mutation points the hash somewhere else, and the trail sits present and unreachable; the repair is the immutable key, which is exactly what a record is.',
      'Check the pattern across all three: each bug is a broken LAW named at a glance — fail-fast, honest consumption, key stability — and find-the-bug questions are won by naming the law first and writing the one-line repair second.',
      'Hence the repairs: remove through the Iterator, consume through the honest doors, carry the key immutably — three laws, three one-line repairs.',
    ],
    answer: 'The Iterator’s remove() · the honest consumption doors · the immutable record key — the three repairs, one per broken law.',
  },
  {
    kind: 'para',
    text: 'The three shapes share one strategy: price before you answer. Recognition is the O-table and the two families read together; prediction is the terminal read first and the laziness priced second; the bug hunt is the law named first and the repair written second. The OCA and OCP registers also ask the trivia cold — the legacy doors (Vector, Stack, Hashtable: kept, never chosen new), the OptionalInt family for the primitive streams, the collect census (toList, joining, groupingBy, counting), and the anti-pattern census (Optional as a field, Optional as a parameter, the blind get()). Drill the trivia until it is boring, because boring is exactly what the exam pays for.',
  },
  {
    kind: 'list',
    items: [
      'The recognition: which family, which order, which cost — five jobs priced at the O-table.',
      'The prediction: read the terminal first — what runs, in what order, how many times.',
      'The laziness: a filter without a terminal does nothing — not one test, not one print.',
      'The bug hunt: name the law — fail-fast, honest consumption, key stability — then write the one-line repair.',
      'The trivia: the legacy doors, the primitive Optional family, the collect census, the anti-pattern census — asked cold.',
    ],
  },
  {
    kind: 'heading',
    text: 'The Week Plan and the Doorstep',
  },
  {
    kind: 'para',
    text: 'The unit closes better than it opens if the closing is scheduled. Day 1 rewalks the collections spine: the two-family split, the three sets and three maps with their four orders, the sorted walk Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646 with its 4,386-metre census, and the O-table recited cold. Day 2 declares the pipelines again: the lazy census, the guides filter at 2 of 5 with fees 4,800, the terminals 5, 10,400 and 2,080, the grouping Pune 2 / Delhi 2 / Nashik 1, and the ratings 21 and 4.2. Day 3 opens the honesty box: the three factories, the findFirst walks — Asha, Divya, Chetan — the empty verdict on the tier-Z search, and the anti-pattern census. Day 4 is the review’s one real examination: redraw the concept map from memory, ten edges with their witnesses, and check it against the figure — the edge that will not come back names the lesson to reopen. Day 5 stands on the doorstep and reads chapter 7’s census before crossing.',
  },
  {
    kind: 'figure',
    caption: 'The week plan: one content seat per day for three days — the collections census, the streams, the Optional honesty — then day 4 redraws the concept map from memory and day 5 stands at the doorstep. The banner marks chapter 7 “Concurrency: the JVM Craft” with its census: atomicity and visibility, happens-before, immutability and safe publication, the executors, the concurrent collections — this chapter’s census made thread-safe.',
    svg: jav6RWeekSvg(),
  },
  {
    kind: 'para',
    text: 'The redraw is not decoration; it is the review’s one real examination. A census recited from the page feels like knowledge and tests like a slogan; a map redrawn from memory shows exactly which edge is weak — and the weak edge, not the strong one, is what the exam will find. Retrieval practice — pulling the knowledge out rather than pushing it in again — is what turns a unit from visited to owned, and the redraw is its cheapest honest form. When all ten edges come back with their witnesses — 4,386 metres, 4,800 in guide fees, count 5, sum 10,400, mean 2,080, Asha, Divya and Chetan in their boxes — the unit is done, and the doorstep is the next trailhead.',
  },
]

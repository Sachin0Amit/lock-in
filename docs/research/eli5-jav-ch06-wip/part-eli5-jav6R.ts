import type { Block, Lesson } from '../../src/data/library/types'
export const blocks6Ra: Block[] = [
  {
    kind: 'heading',
    text: 'The Unit Census — Four Lessons, One Arc',
  },
  {
    kind: 'para',
    text: 'Chapter six closes here. Three content lessons plus this review make four, and together they walk one arc — the library’s answer to the three questions every growing program eventually asks: which container, which walk, which absence. Lesson 6.1 built the collections spine: the two-family split, the List, Set and Map censuses with their orders, and the cost table the exam asks cold. Lesson 6.2 declared the pipelines: the stream as a lazy recipe, the terminal as the switch that runs it, and the collectors as the lists and maps built at the end. Lesson 6.3 boxed the absence: Optional carrying “no result” in the type system itself, so the caller cannot forget what a search failed to find.',
  },
  {
    kind: 'para',
    text: 'The unit’s numbers all belong to one world, recited once more before they are spent. The Sahyadri Trek Club — Pune, founded 2016, club year 2026 — carries five members: Asha, 34, of Pune, tier G, fee 2,400; Bala, 28, of Nashik, tier T, fee 1,800; Chetan, 41, of Pune, tier M, fee 2,000; Divya, 25, of Delhi, tier T, fee 1,800; and Esha, 31, of Delhi, tier G, fee 2,400. The club walks three trails: Kalsubai at 1,646 metres, Harishchandragad at 1,422 and Rajgad at 1,318. Every census below — the sorted walk, the guides filter, the fee terminals, the findFirst walks — is these five members and these three trails, priced again in the unit’s new vocabulary.',
  },
  {
    kind: 'table',
    caption: 'The 2026 roster of the Sahyadri Trek Club — five members, the unit’s every census drawn from these rows.',
    head: ['Member', 'Age', 'Home city', 'Tier', 'Annual fee (rupees)'],
    rows: [
      ['Asha', '34', 'Pune', 'G', '2,400'],
      ['Bala', '28', 'Nashik', 'T', '1,800'],
      ['Chetan', '41', 'Pune', 'M', '2,000'],
      ['Divya', '25', 'Delhi', 'T', '1,800'],
      ['Esha', '31', 'Delhi', 'G', '2,400'],
    ],
  },
  {
    kind: 'para',
    text: 'Lesson 6.1 owned the spine, and the two-family split came first: the Collection family — List, Set and Queue — beside the separate Map family, where a Map is not a Collection at all and its keys arrive only through views. The List census priced ArrayList against LinkedList: the roster lives in an ArrayList of 5, insertion order Asha, Bala, Chetan, Divya, Esha surviving every walk, indexed get at O(1) and a middle insert at O(n), while LinkedList pays O(1) at the ends and O(n) for indexed access. The Set census counted three doors with three orders — HashSet, hash order, contains at O(1); LinkedHashSet, insertion order; TreeSet, the NavigableSet, sorted at O(log n) — and the Map census answered with its own three: HashMap at O(1), LinkedHashMap in insertion order, TreeMap sorted on its keys. Underneath the hash-based containers rides the 3.2 contract: equals and hashCode together, cashed here as the proof that a HashSet of Trail collapses the two Kalsubai copies to 1 entry with the override.',
  },
  {
    kind: 'para',
    text: 'The lesson’s two emblems close the spine. The sorted walk: a TreeMap keyed on altitude walks Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646 — firstKey Rajgad, lastKey Kalsubai, the three trails totalling 4,386 metres together — and the map maintains that order itself, with no sort ever called. The O-table: the cost table the exam asks cold, priced row by row below. The fail-fast trap: a remove inside a for-each loop throws ConcurrentModificationException, because the for-each of ch. 2 was the Iterator in disguise all along, and the Iterator’s own remove() is the one legal door. The legacy doors — Vector, Stack, Hashtable — were named and set aside: kept for compatibility, never chosen new.',
  },
  {
    kind: 'table',
    caption: 'The O-table census — the cost table the exam asks cold, priced on the roster and the trails.',
    head: ['Container', 'The priced operation', 'The cost'],
    rows: [
      ['ArrayList', 'indexed get', 'O(1)'],
      ['ArrayList', 'insert in the middle', 'O(n)'],
      ['LinkedList', 'insert or remove at the ends', 'O(1)'],
      ['LinkedList', 'indexed get', 'O(n)'],
      ['HashSet', 'contains', 'O(1)'],
      ['TreeSet · TreeMap', 'the sorted walk — get and put', 'O(log n)'],
    ],
  },
  {
    kind: 'para',
    text: 'Lesson 6.2 declared the pipelines. The pipeline census: a source, then intermediate operations — filter, map, sorted — all of them lazy, then one terminal operation — collect, forEach, count — the switch that runs everything. The laziness verdict is the lesson’s sharpest law: a pipeline is a recipe, not a computation, and nothing moves until the terminal fires. Priced on the roster, the guides filter keeps 2 of 5 — tier G, Asha and Esha — with fees 2,400 and 2,400, sum 4,800. The whole-roster terminals report count 5, fee sum 10,400 — the 5.2 file census reborn as a pipeline — and the honest mean $2{,}080$. One grouping collector falls out of the same source: Pune 2 (Asha, Chetan), Delhi 2 (Divya, Esha), Nashik 1 (Bala).',
  },
  {
    kind: 'table',
    caption: 'The grouping census — one collector, the roster fallen into city buckets.',
    head: ['City', 'Members', 'Count'],
    rows: [
      ['Pune', 'Asha, Chetan', '2'],
      ['Delhi', 'Divya, Esha', '2'],
      ['Nashik', 'Bala', '1'],
    ],
  },
  {
    kind: 'para',
    text: 'The streams seat closed with its own census of endings. The collect census named the four collectors — toList for an immutable List, joining for one String with a delimiter, groupingBy for a Map of lists, counting for a Long — and Files.lines on the roster file was cashed from 5.2 as a stream source, lazy and close-managed. The ratings pipeline mapped the five ratings {4, 5, 4, 5, 3} through a primitive map, summing 21 and averaging 4.2 — the 5.1 census reborn. Effective Java set the manners: item 45, use streams judiciously, the loop staying honest for simple walks; item 46, prefer side-effect-free functions in the pipelines; and parallelStream was named with item 48’s caution, priced properly in chapter 7. The sorted-versus-order verdict closed the seat: sorted() pays O(n log n) once, while a TreeSet pays O(log n) on every insert — the pipeline sorts results, the collection maintains order.',
  },
  {
    kind: 'para',
    text: 'Lesson 6.3 boxed the absence. The old door — return null when absent — priced its cost: every caller must remember the check, and the forgotten check is the 3.3 NullPointerException. The Optional verdict replaced it: a container that either holds a value or is empty, so the type system carries the absence and the caller cannot forget. The three factories were counted — of, which refuses null at the door; ofNullable, the honest one; empty, the explicit absence. The findFirst walks were pinned: the first tier-G guide is Asha, the roster order holding; the first member from Delhi is Divya — Asha Pune, Bala Nashik, Chetan Pune, Divya Delhi, the fourth is first; the first tier-M member is Chetan; and a tier-Z search finds nothing, so the box is empty — not null, not an exception.',
  },
  {
    kind: 'para',
    text: 'The honesty seat closed on consumption and manners. The consumption census named the doors — isPresent and isEmpty (Java 11), ifPresent riding the presence, orElse and orElseGet handing back the fallback, orElseThrow the exception door — and the chaining let a transform ride the presence through map, with flatMap collapsing a nested Optional one level. The anti-pattern census counted three doors never to open: the get() without the check — the blind unwrap that throws NoSuchElementException the moment the search finds nothing; Optional as a field; Optional as a parameter. Effective Java item 55 set the sentence: return optionals judiciously — the return type where absence is a normal outcome, never for fields, never for parameters, never as map keys. The primitives honesty named OptionalInt, OptionalDouble and OptionalLong for the primitive streams — an Optional of Integer is a box, the 4.3 echo ringing once more.',
  },
  {
    kind: 'para',
    text: 'A unit this wide needs its borders named, or it will seem to own things it merely borrows. Chapter 2’s for-each loop was cashed as the iterator in disguise; chapter 3’s equals and hashCode contract was cashed as the sets’ and maps’ key discipline; 4.2’s functional interfaces were cashed as exactly what the pipelines consume — a one-abstract-method test per element; 4.3’s parameterized world was cashed as the two-worlds echo — a List of Integer, never a List of int; and 5.2’s Files.lines was cashed as a stream source. The Data Structures volume on this shelf owns the THEORY of the structures — cross-referenced, never duplicated — while this chapter owns the JAVA of them. The OCA and OCP registers are the exam lens throughout: the which-collection recognition, the O-table questions, the fail-fast trivia, the pipeline predictions and the Optional anti-patterns are standing exams, and the craft section below drills all three shapes.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The unit in one sentence',
    text: 'Ask which container, which walk, which absence — and price the answer before writing it. The collections spine names the container and its cost, the stream declares the walk as a lazy recipe the terminal runs, and Optional carries the absence in the type so no caller forgets it. Every exam question in this unit is one of those three questions wearing a costume.',
  },
  {
    kind: 'equation',
    latex: '2400 + 1800 + 2000 + 1800 + 2400 = 10400 = 5 \\times 2080',
    note: 'The fee census held through the whole unit: the loop summed it in ch. 2, the pipeline summed it as the terminal 10,400, and the honest mean is $2{,}080$ — the same five fees, three prices later.',
  },
  {
    kind: 'algorithm',
    title: 'The unit in one program — three seats, one walk',
    lines: [
      { code: 'List<Member> roster = new ArrayList<>();', note: 'The 6.1 spine: the roster in an ArrayList of 5 — a List of Member, never a List of int, the 4.3 echo.' },
      { code: 'roster.add(new Member("Asha", 34, "Pune",', note: 'The roster row arrives whole — the ch. 3 constructor door, quoted from the pinned world.' },
      { code: "                      'G', 2400, 412));", note: 'The tier letter, the fee and the km close the birth: Asha, guide, fee 2,400.' },
      { code: '// Bala, Chetan, Divya and Esha are added likewise', note: 'Insertion order Asha, Bala, Chetan, Divya, Esha — the order a List keeps forever.' },
      { code: 'TreeMap<Integer, String> byAltitude = new TreeMap<>();', note: 'The trails side: a Map keyed on altitude — the int keys ride in as boxed Integers, the two-worlds echo again.' },
      { code: 'byAltitude.put(1318, "Rajgad");', note: 'The lowest trail enters first — though the map keeps its own sorted order regardless of entry.' },
      { code: 'byAltitude.put(1422, "Harishchandragad");', note: 'The middle trail.' },
      { code: 'byAltitude.put(1646, "Kalsubai");', note: 'The highest trail — lastKey Kalsubai.' },
      { code: 'System.out.println(byAltitude.firstKey());', note: 'Prints 1318 — firstKey Rajgad: the sorted walk maintained by the container itself.' },
      { code: 'System.out.println(byAltitude.lastKey());', note: 'Prints 1646 — lastKey Kalsubai.' },
      { code: 'long guides = roster.stream()', note: 'The 6.2 pipeline opens over the roster — the source.' },
      { code: "    .filter(m -> m.tier() == 'G').count();", note: 'The tier-G filter — lazy — and the count terminal that fires it: 2, Asha and Esha.' },
      { code: 'Optional<Member> first = roster.stream()', note: 'The 6.3 search opens over the same roster — a fresh pipeline.' },
      { code: "    .filter(m -> m.tier() == 'G').findFirst();", note: 'findFirst hands back the box: present, carrying Asha — the roster order holds.' },
      { code: 'System.out.println(guides);', note: 'Prints 2 — the guides census.' },
      { code: 'first.ifPresent(m -> System.out.println(m.name()));', note: 'Prints Asha — the consumer riding the presence, the honest door of the consumption census.' },
    ],
    note: 'Three seats in one walk: the spine holds the roster and the trails, the pipeline counts the guides, the box carries the first one found. Every printed line is pinned — 1318, 1646, 2, Asha — and the fees behind the guides census sum to 4,800, the whole roster to 10,400.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The review’s three temptations',
    text: 'Reciting a census is not knowing it. The three temptations: nodding at “the pipeline is lazy” without seeing that a filter without a terminal runs nothing at all — not even one test; pricing TreeSet as O(1) because it feels like a set — the sorted walk costs O(log n) on every operation that keeps it sorted; and calling Optional a null-fix — it is a return-type discipline, and the moment it becomes a field or a parameter the honesty is gone. Each temptation collapses an active law into a slogan, and the exam tests the law, not the slogan.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'unit census', def: 'The recital of a unit’s lessons as one counted list — here 3 content seats plus this review, on the arc the collections spine → the pipelines → the honesty box.' },
      { term: 'two-family split', def: 'The Collection family — List, Set, Queue — beside the separate Map family; a Map is not a Collection, and its keys arrive only through views.' },
      { term: 'O-table', def: 'The cost table the exam asks cold: ArrayList get O(1) and middle-insert O(n); LinkedList ends O(1) and get O(n); HashSet contains O(1); TreeSet and TreeMap O(log n).' },
      { term: 'fail-fast discipline', def: 'The for-each remove refused with ConcurrentModificationException; the Iterator’s own remove() is the one legal door.' },
      { term: 'laziness', def: 'The stream verdict that intermediate operations do nothing until the terminal runs — the pipeline is a recipe, not a computation.' },
      { term: 'Optional', def: 'A container that either holds a value or is empty — the type system carries the absence so the caller cannot forget.' },
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 1. Retell the library-spine journey station by station',
    steps: [
      'Take the journey as the club walks its trails — station by station, out loud, without reopening the lessons — and hold every number to the pins.',
      'So, station one is the spine (6.1): the roster took its container — an ArrayList of 5, insertion order Asha, Bala, Chetan, Divya, Esha — the trails took a TreeMap keyed on altitude, and the sorted walk paid its census: Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646, firstKey Rajgad, lastKey Kalsubai, 4,386 metres together.',
      'Now, station two is the pipeline (6.2): the same roster, declared rather than walked — a filter on the guide tier keeping 2 of 5 (Asha and Esha) with fees 4,800, terminals reporting 5, 10,400 and 2,080, and one collector grouping the cities into Pune 2, Delhi 2, Nashik 1.',
      'Now, station three is the honesty box (6.3): the same searches that once returned null now return boxes — findFirst hands back Asha for the guides, Divya for Delhi, Chetan for tier M, and an honest empty for a tier-Z search.',
      'Check the arc as one sentence: the container holds, the recipe walks, the box admits absence — the same five members and three trails at every station.',
      'Hence the retell holds: three stations, one census — and any number that would not come back from memory names the lesson to reopen.',
    ],
    answer: 'One arc: the spine priced the containers, the pipelines declared the walks, the Optional boxed the absence — witnessed by 4,386 metres, 4,800 in guide fees, and Asha, Divya and Chetan in their boxes.',
  },
  {
    kind: 'figure',
    caption: 'The Unit 6 concept map: the three content seats as stations on one trail — the collections spine, the streams, the honesty box — each with its one-line law and its pinned witnesses. Below, the unit’s two emblems: the O-table (the four priced containers, asked cold) and the pipeline board (the source of 5 members, the lazy tier-G filter, the count terminal, the verdict 2 — nothing running until the terminal fires). The trail continues to chapter 7.',
    svg: jav6RMapSvg(),
  },
]

// ---------------------------------------------------------------------------
// seat 6R part part-jav6R-b.ts
// ---------------------------------------------------------------------------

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

// ---------------------------------------------------------------------------
// seat 6R part part-jav6R-c.ts
// ---------------------------------------------------------------------------

// =====================================================================
// Seat 6.R — 'Unit 6 Completion Review' — part C (last third).
// Solution Figure 1: THE WHICH-COLLECTION BENCH (the five jobs matched
// to their containers with the O-prices) — attached to the recognition
// exercise. Solution Figure 2: THE PIPELINE TRACE (the laziness walk to
// the verdict) — attached to the predict-the-output exercise. The part
// ends with the quiz (key [3, 4, 0, 1, 2]) and the exercises bar.
// Every number is the pinned census of pins-jav6.txt.
// =====================================================================

function jav6RCraftSvg(): string {
  const rows = [
    { job: 'the roster — kept in order, read by position', box: 'ArrayList', price: 'get O(1) · middle insert O(n)' },
    { job: 'membership — is this trail already filed?', box: 'HashSet', price: 'contains O(1) · rides equals and hashCode' },
    { job: 'the trails — walked lowest-altitude-first', box: 'TreeMap', price: 'O(log n) · firstKey Rajgad · lastKey Kalsubai' },
    { job: 'the roster — counted by home city', box: 'groupingBy', price: 'one collector · Pune 2 · Delhi 2 · Nashik 1' },
    { job: 'the first guide — or an honest nothing', box: 'findFirst', price: 'an Optional — Asha · empty on tier Z' },
  ]
  let s = '<svg viewBox="0 0 1092 304" role="img" aria-label="The which-collection bench: five jobs matched to their containers, with prices. The roster, kept in order and read by position — ArrayList, get O(1), middle insert O(n). Membership, is this trail already filed — HashSet, contains O(1), riding equals and hashCode. The trails, walked lowest-altitude-first — TreeMap, O(log n), firstKey Rajgad, lastKey Kalsubai. The roster, counted by home city — groupingBy, one collector, Pune 2, Delhi 2, Nashik 1. The first guide, or an honest nothing — findFirst, an Optional carrying Asha, empty on tier Z.">'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<text x="36" y="36" font-size="12" fill="#64748b">the which-collection bench — five jobs, five containers, five prices</text>'
  rows.forEach((r, i) => {
    const y = 56 + i * 48
    s += `<rect x="36" y="${y}" width="372" height="40" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>`
    s += `<text x="52" y="${y + 24}" font-size="12" fill="#1e293b">${r.job}</text>`
    s += `<line x1="414" y1="${y + 20}" x2="432" y2="${y + 20}" stroke="#2563eb" stroke-width="1.5"/>`
    s += `<polygon points="440,${y + 20} 430,${y + 15.5} 430,${y + 24.5}" fill="#2563eb"/>`
    s += `<rect x="444" y="${y + 6}" width="170" height="28" rx="6" fill="#2563eb"/>`
    s += `<text x="529" y="${y + 25}" font-size="13" fill="#ffffff" text-anchor="middle" font-weight="700">${r.box}</text>`
    s += `<text x="632" y="${y + 24}" font-size="12" fill="#334155">${r.price}</text>`
  })
  s += '</g></svg>'
  return s
}

function jav6RTraceSvg(): string {
  let s = '<svg viewBox="0 0 1092 304" role="img" aria-label="The pipeline trace: what runs, when, and how many times. The fired lane: the source, the roster of 5 members, flows into the tier-G filter, where the predicate is asked 5 times and 2 pass, Asha and Esha; the count terminal fires the whole pipeline; the verdict is 2. The recipe lane below: the same source, a tier-Z filter, and no terminal — the pipeline ends unexecuted, nothing runs, not even the tier test. The strip at the bottom: the recipe is not the computation — a filter without a terminal does nothing; the fired lane asks 5 tests, passes 2, and the verdict is 2.">'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<text x="36" y="36" font-size="12" fill="#64748b">the pipeline trace — what runs, when, and how many times</text>'
  // lane 1 — the fired pipeline
  s += '<text x="36" y="62" font-size="12" fill="#2563eb" font-weight="700">the fired pipeline</text>'
  s += '<rect x="36" y="72" width="216" height="56" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>'
  s += '<text x="46" y="94" font-size="12" fill="#1e293b">the source — the roster</text>'
  s += '<text x="46" y="112" font-size="12" fill="#334155">an ArrayList of 5</text>'
  s += '<line x1="256" y1="100" x2="276" y2="100" stroke="#2563eb" stroke-width="1.5"/>'
  s += '<polygon points="284,100 274,95.5 274,104.5" fill="#2563eb"/>'
  s += '<rect x="288" y="72" width="300" height="56" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>'
  s += '<text x="298" y="92" font-size="12" fill="#1e293b">filter — tier G</text>'
  s += '<text x="298" y="108" font-size="12" fill="#334155">the predicate asked 5 times</text>'
  s += '<text x="298" y="124" font-size="12" fill="#334155">2 pass: Asha and Esha</text>'
  s += '<line x1="592" y1="100" x2="612" y2="100" stroke="#2563eb" stroke-width="1.5"/>'
  s += '<polygon points="620,100 610,95.5 610,104.5" fill="#2563eb"/>'
  s += '<rect x="624" y="72" width="226" height="56" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>'
  s += '<text x="634" y="94" font-size="12" fill="#1e293b">count() — the terminal</text>'
  s += '<text x="634" y="112" font-size="12" fill="#334155">the switch that fires it all</text>'
  s += '<line x1="854" y1="100" x2="874" y2="100" stroke="#2563eb" stroke-width="1.5"/>'
  s += '<polygon points="882,100 872,95.5 872,104.5" fill="#2563eb"/>'
  s += '<rect x="886" y="72" width="170" height="56" rx="8" fill="#059669"/>'
  s += '<text x="971" y="96" font-size="12" fill="#ffffff" text-anchor="middle">the verdict</text>'
  s += '<text x="971" y="118" font-size="13" fill="#ffffff" text-anchor="middle" font-weight="700">2</text>'
  // lane 2 — the recipe without a terminal
  s += '<text x="36" y="158" font-size="12" fill="#dc2626" font-weight="700">the recipe without a terminal</text>'
  s += '<rect x="36" y="168" width="216" height="56" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>'
  s += '<text x="46" y="190" font-size="12" fill="#1e293b">the source — the roster</text>'
  s += '<text x="46" y="208" font-size="12" fill="#334155">5 members, untouched</text>'
  s += '<line x1="256" y1="196" x2="276" y2="196" stroke="#64748b" stroke-width="1.5"/>'
  s += '<polygon points="284,196 274,191.5 274,200.5" fill="#64748b"/>'
  s += '<rect x="288" y="168" width="300" height="56" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>'
  s += '<text x="298" y="190" font-size="12" fill="#1e293b">filter — tier Z</text>'
  s += '<text x="298" y="208" font-size="12" fill="#334155">built, never fired</text>'
  s += '<rect x="624" y="168" width="432" height="56" rx="8" fill="none" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="5 3"/>'
  s += '<text x="640" y="190" font-size="12" fill="#dc2626">no terminal — nothing runs</text>'
  s += '<text x="640" y="208" font-size="12" fill="#dc2626">not even the tier test</text>'
  // the law strip
  s += '<rect x="36" y="240" width="1020" height="48" rx="8" fill="#1e293b"/>'
  s += '<text x="56" y="262" font-size="13" fill="#ffffff" font-weight="700">the recipe is not the computation — a filter without a terminal does nothing</text>'
  s += '<text x="56" y="280" font-size="12" fill="#ffffff">the fired lane: 5 tests · 2 passes · the verdict 2 — the guides census, pinned</text>'
  s += '</g></svg>'
  return s
}

export const blocks6Rc: Block[] = [
  {
    kind: 'para',
    text: 'The doorstep of day 5 opens onto chapter 7 — “Concurrency: the JVM Craft” — and the census at its door is five clauses deep. Atomicity and visibility are priced on a broken counter: an increment that reads, adds and writes back, run by many hands at once, loses counts, and a change one thread makes is not guaranteed to be seen by another. The memory model’s happens-before — the rule that says which writes a read is guaranteed to see — is the answer’s name. Immutability and safe publication carry the craft forward: an object that cannot change cannot be seen half-built. And the machinery waits behind them: the executors that manage the threads, and the concurrent collections — this chapter’s census made thread-safe, the roster’s containers safe under many hands.',
  },
  {
    kind: 'algorithm',
    title: 'The doorstep snippet — the broken counter',
    lines: [
      { code: 'class TripCounter {', note: 'Chapter 7 opens with a shared field — many hands, one counter.' },
      { code: '  private int trips = 0;', note: 'The field every thread can touch — or can it?' },
      { code: '  void logTrip() { trips++; }', note: 'The increment is THREE steps — read trips, add one, write back — and two hands interleaving can both read the same value and both write the same answer home: a trip lost. That is the atomicity half; the visibility half asks whether another thread even sees the write.' },
      { code: '}', note: 'Priced in ch. 7: the memory model’s happens-before, the immutable answer, the executors, the concurrent collections.' },
    ],
    note: 'The doorstep census in one snippet: one shared counter, one compound operation, one question about what a thread is guaranteed to see. Chapter 7 prices all of it — and then makes this chapter’s census thread-safe.',
  },
  {
    kind: 'para',
    text: 'The census this chapter built is exactly what chapter 7 makes thread-safe: the concurrent collections are the roster’s containers, safe under many hands. The parallelStream that 6.2 named with item 48’s caution is priced properly there, where the laziness meets the scheduling. And the honesty of 6.3 returns as visibility: what a thread cannot yet see is a kind of absence, and happens-before is the discipline that carries it. The doorstep is not a wall but a trailhead — everything chapter 7 prices was built in this unit’s census.',
  },
  {
    kind: 'para',
    text: 'The unit is now one census, one map, one craft and one plan. The quiz below checks the spine; the exercises walk every seat one more time; and the doorstep stands open. Take the quiz cold, grade yourself honestly, and let the misses name the station of the map to revisit before the trail continues.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'concept map', def: 'The unit drawn as stations and edges — here three stations and ten edges, from the container to the honesty, redrawn from memory on day 4.' },
      { term: 'recognition', def: 'The exam shape that asks which collection for which job — five club jobs, each matched to its container and priced at the O-table.' },
      { term: 'predict-the-output', def: 'The exam shape that prints a program and demands its exact output — this unit’s signature is the lazy pipeline: what runs, in what order, how many times.' },
      { term: 'find-the-bug', def: 'The exam shape that plants one broken law — the for-each remove, the blind unwrap, the mutable key — and asks for the name and the repair.' },
      { term: 'happens-before', def: 'The memory model’s rule naming which writes a read is guaranteed to see — chapter 7’s answer to the broken counter.' },
      { term: 'doorstep', def: 'The first threshold of the next chapter — chapter 7 “Concurrency: the JVM Craft”: atomicity and visibility, happens-before, immutability and safe publication, the executors, the concurrent collections.' },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The club files its three trails in a TreeMap keyed on altitude — Rajgad 1,318, Harishchandragad 1,422 and Kalsubai 1,646. What does the sorted walk report, and what are firstKey and lastKey?',
        options: [
          'Kalsubai 1,646 → Harishchandragad 1,422 → Rajgad 1,318 — highest first, firstKey Kalsubai, lastKey Rajgad.',
          'Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646, but only because the club inserted the trails in that order — a TreeMap keeps insertion order like any List.',
          'Harishchandragad 1,422 → Rajgad 1,318 → Kalsubai 1,646 — the hash order of the trail names, firstKey Harishchandragad.',
          'Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646 — firstKey Rajgad, lastKey Kalsubai, the three trails totalling 4,386 metres together.',
          'The walk is refused — a Map is not a Collection, so its keys cannot be walked in order without copying them into a List first.',
        ],
        answer: 3,
        explain: 'A TreeMap maintains its keys in sorted order, so the altitude keys walk lowest-first — Rajgad 1,318, then Harishchandragad 1,422, then Kalsubai 1,646 — with firstKey Rajgad and lastKey Kalsubai, and 1,318 + 1,422 + 1,646 = 4,386 metres together: option 3. Option 0 reverses the walk — TreeMap sorts ascending by key, and nothing in the container reverses that. Option 1 credits insertion order — that is the LinkedHashMap’s law; the TreeMap maintains sorted key order no matter the order of arrival. Option 2 invokes hash order — that is the HashSet’s honest indifference, and a sorted map never walks by hash. Option 4 misapplies the two-family split — a Map is indeed not a Collection, but its keys are walked through its views, and the sorted walk needs no copy.',
      },
      {
        q: 'The whole roster — fees 2,400, 1,800, 2,000, 1,800 and 2,400 — walks three terminals: a count, a fee sum and an honest mean. What are the three reports?',
        options: [
          'count 5, sum 10,400, mean 2,600 — the mean divides the total among the four members outside the maintenance tier.',
          'count 5, sum 4,800, mean 960 — the pipeline prices only the tier-G guides, because the guide filter rides every terminal by default.',
          'count 4, sum 10,400, mean 2,080 — the count skips the maintenance tier, which the stream leaves out of every walk.',
          'count 5, sum 10,400, mean 5,200 — the mean is half the sum, the two-guide shortcut the exam plants.',
          'count 5, sum 10,400, mean 2,080 — the count walks all five members, the fees total 10,400, and the mean divides by 5.',
        ],
        answer: 4,
        explain: 'The three terminals, no filter in the way: count reports 5 — five members; the fee sum maps in 2,400 + 1,800 + 2,000 + 1,800 + 2,400 and totals 10,400, the ch. 2 census reborn; and the honest mean divides 10,400 by 5 for 2,080 — option 4. Option 0 divides by four: nothing excludes anyone, and the mean’s denominator is the count, all five members. Option 1 prices only the guides 4,800 — no filter is in this pipeline, and the guides census is its own separate question. Option 2 skips a member in the count — count() walks every element, and the maintenance tier is filtered out of nothing here. Option 3 halves the sum — the mean divides by the count 5, never by 2, and 5,200 is the trap for anyone who forgets the denominator.',
      },
      {
        q: 'A trainee builds the roster’s stream with a tier-Z filter — and never calls a terminal. The next line prints “done”. What has the filter done by then?',
        options: [
          'Nothing at all — not one tier test has run; the intermediates are a recipe, and nothing runs until a terminal fires.',
          'Five tier tests — one per member — all of them refusing, so the pipeline quietly holds an empty stream ready for later.',
          'One tier test — the pipeline asks the first member only, then stops at the first refusal.',
          'An IllegalStateException — building a stream without a terminal is illegal, and the program refuses to continue.',
          'The source eagerly copies the roster into a new list, so five copies happen even without a terminal.',
        ],
        answer: 0,
        explain: 'The laziness verdict is total: intermediate operations do nothing until the terminal runs, so the filter has tested zero elements — option 0. Option 1 describes the world where a terminal DID fire — then the tests would number 5, all refusing, and count() would report 0 — but here no terminal exists, so not even one test runs. Option 2 invents a short-circuit filter — a plain filter with a terminal still tests every element when the terminal needs them all, and findFirst is the short-circuiting one. Option 3 invents an exception — building the pipeline is perfectly legal; it is reusing an already-spent stream that throws IllegalStateException, and nothing here has even run once. Option 4 invents eager copying — the source is a view over the roster, and no copy happens until a collector builds one.',
      },
      {
        q: 'Two searches walk the roster through findFirst: the first tier-G guide, and the first member from Delhi. Which members do the two boxes carry?',
        options: [
          'Asha the first guide, and Esha the first Delhi member — findFirst scans from the end of the roster.',
          'Asha the first guide, and Divya the first Delhi member — the roster’s insertion order is the stream’s encounter order.',
          'Esha the first guide, and Divya the first Delhi member — the pipeline re-orders the members by tier before searching.',
          'Asha the first guide, and an empty box for Delhi — the Delhi members are not guides, so the second search finds nothing.',
          'Chetan the first guide, and Divya the first Delhi member — findFirst prefers the oldest member it meets.',
        ],
        answer: 1,
        explain: 'A stream over the roster keeps encounter order — Asha, Bala, Chetan, Divya, Esha — so the tier-G walk meets Asha first and the box carries Asha, while the Delhi walk meets Asha (Pune), Bala (Nashik), Chetan (Pune) and then Divya — the fourth is first, and the box carries Divya: option 1. Option 0 walks backwards — Esha is the LAST Delhi member, and findFirst pulls from the source in order. Option 2 invents a re-ordering — a plain stream over an ArrayList keeps encounter order, and Esha is the second guide, not the first. Option 3 confuses the filters — the Delhi search filters on city, not tier, and Divya answers it. Option 4 invents a preference — findFirst takes the first match in encounter order, and Chetan is tier M, not a guide at all.',
      },
      {
        q: 'A trainee removes the trekkers from the roster inside a for-each loop. What happens, and which door is legal?',
        options: [
          'The removal succeeds — the for-each loop is the Iterator in disguise, so the loop body is authorised to remove through the collection.',
          'The loop throws ConcurrentModificationException, and the exam’s preferred repair is a backwards index loop over the roster.',
          'The loop throws ConcurrentModificationException — the fail-fast refusal — and the legal door is the Iterator’s own remove().',
          'Nothing throws, but the loop silently skips the member after each removal, leaving trekkers behind in the roster.',
          'The loop throws ConcurrentModificationException only when a second thread touches the roster — a single-threaded remove inside for-each is always safe.',
        ],
        answer: 2,
        explain: 'The for-each compiles to hasNext and next — the Iterator in disguise — and a structural remove through the collection, a door the Iterator never authorised, is detected fail-fast: ConcurrentModificationException, with the Iterator’s own remove() as the one legal door — option 2. Option 0 grants an authorisation that does not exist — the disguise runs the walk; it does not delegate removal rights. Option 1 names the exception correctly but the repair wrongly — the pinned legal door is the Iterator’s remove(), and the backwards index loop is a different (and hazier) world. Option 3 describes the index-loop hazard — the for-each throws rather than skipping silently. Option 4 is misled by the name — “concurrent” there does not mean threads: the fail-fast check fires on any structural modification during the walk, single- or multi-threaded.',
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
            q: 'The club keeps its five members in an ArrayList and its three trails in a TreeMap keyed on altitude. Name the family each container belongs to, the order each maintains, and the roster’s order after every walk.',
            solution: [
              'Take the two-family split first: the ArrayList is a List — the Collection family; the TreeMap is a Map — the separate family, not a Collection at all.',
              'So, the ArrayList’s order is insertion order, and a List keeps it forever: Asha, Bala, Chetan, Divya, Esha survives every walk.',
              'Now, the TreeMap’s order is the sorted key order — the keys are the altitudes, so the walk is Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646.',
              'Check the container’s own report: firstKey is Rajgad at 1,318 and lastKey is Kalsubai at 1,646 — the sorted walk maintained without a sort ever being called.',
              'Hence the census: the Collection side keeps the roster’s insertion order; the Map side keeps the trails’ altitude order — two families, two orders, both kept by the containers themselves.',
            ],
            answer: 'The roster: insertion order Asha, Bala, Chetan, Divya, Esha, kept forever; the trails: sorted key order Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646 — firstKey Rajgad, lastKey Kalsubai.',
          },
          {
            q: 'Price the O-table cold: an indexed get on the roster’s ArrayList, an insert in its middle, the ends of a LinkedList, contains on a HashSet — and name the price the TreeSet and TreeMap pay for staying sorted.',
            solution: [
              'Take the O-table row by row, the way the exam asks it.',
              'So, the ArrayList: an indexed get answers at O(1) — the array computes the position — while an insert in the middle shifts everything after it, O(n).',
              'Now, the LinkedList: inserting or removing at the ends is O(1) — only the links change — but an indexed get walks node by node, O(n).',
              'Now, the HashSet: contains answers at O(1) — the hash picks the bucket directly, riding the equals and hashCode contract underneath.',
              'Check the sorted pair: the TreeSet and the TreeMap pay O(log n) — on every insert, the standing price of staying sorted.',
              'Hence the six prices the exam recites: O(1), O(n), O(1), O(n), O(1), O(log n).',
            ],
            answer: 'ArrayList get O(1) · middle insert O(n) · LinkedList ends O(1) · indexed get O(n) · HashSet contains O(1) · TreeSet and TreeMap O(log n).',
          },
          {
            q: 'The guides filter runs over the roster — tier G — and the terminal counts. Report how many members the filter tests, how many pass, who they are, and the sum of their fees.',
            solution: [
              'Take the source first: the roster is an ArrayList of 5, so the filter is asked once per member — 5 tests.',
              'So, the tier-G test passes for the guides only: Asha (Pune, fee 2,400) and Esha (Delhi, fee 2,400) — 2 of 5 pass.',
              'Now, the terminal: count() reports 2 — the guides census.',
              'Check the fee pipeline: the same filter with the fees mapped in and summed reports 2,400 + 2,400 = 4,800.',
              'Hence the reports: 5 tested, 2 passed — Asha and Esha — count 2, fees 4,800.',
            ],
            answer: '5 tests · 2 passes (Asha and Esha) · count 2 · fees 4,800.',
          },
          {
            q: 'Name the three Optional factories and the behaviour of each at the door — then tell which one the club uses to wrap a search that may honestly find nothing.',
            solution: [
              'Take the three factories as three doors, each with its own honesty.',
              'So, Optional.of refuses null at the door — a null argument throws NullPointerException immediately, the loudest possible refusal.',
              'Now, Optional.ofNullable is the honest one: a real value lands in a present box, a null lands in the empty box, and neither case lies.',
              'Now, Optional.empty builds the explicit absence — the box that holds nothing, on purpose.',
              'Check the club’s search: a find that may honestly find nothing rides ofNullable — or returns findFirst’s own empty verdict, as the tier-Z walk does.',
              'Hence the census: of refuses, ofNullable adapts, empty declares — three factories, one honesty.',
            ],
            answer: 'of — refuses null at the door; ofNullable — the honest wrap; empty — the explicit absence; the club’s searches ride ofNullable or findFirst’s own empty.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The club walks the trails in a TreeMap keyed on altitude and reports the whole census — the walk, firstKey, lastKey and the metres together — then explains why removing a trail inside a for-each walk is refused, and which door is legal.',
            solution: [
              'Take the TreeMap as keyed on altitude: the sorted key order is the walk, maintained by the container itself.',
              'So, the walk reports Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646 — lowest altitude first, no sort called.',
              'Now, the keys at the edges: firstKey is Rajgad at 1,318, lastKey is Kalsubai at 1,646.',
              'Check the census together: 1,318 + 1,422 + 1,646 = 4,386 metres — the sorted walk’s own total.',
              'Now, the removal: a for-each remove is a structural change the Iterator never authorised — ConcurrentModificationException is the fail-fast refusal.',
              'Hence the legal door: the Iterator’s own remove() — the one door that keeps the walk and the structure in agreement.',
            ],
            answer: 'Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646 · firstKey Rajgad · lastKey Kalsubai · 4,386 metres together · the Iterator’s remove() the legal door.',
          },
          {
            q: 'The whole roster walks three terminals — a count, the fee sum, the honest mean — and then one groupingBy collector. Report all four answers with their numbers.',
            solution: [
              'Take the terminals one at a time, each walking the pipeline once.',
              'So, count reports 5 — five members, no filter in the way.',
              'Now, the fee sum maps the five fees in — 2,400, 1,800, 2,000, 1,800 and 2,400 — and totals 10,400, the 5.2 file census reborn as a pipeline.',
              'Check the honest mean: 10,400 divided among 5 members is 2,080 — no rounding, no drama.',
              'Now, the groupingBy collector builds the Map by city in one pass: Pune 2 (Asha, Chetan), Delhi 2 (Divya, Esha), Nashik 1 (Bala).',
              'Hence the four reports: 5, 10,400, 2,080, and Pune 2 / Delhi 2 / Nashik 1.',
            ],
            answer: 'count 5 · sum 10,400 · mean 2,080 · Pune 2 (Asha, Chetan) / Delhi 2 (Divya, Esha) / Nashik 1 (Bala).',
          },
          {
            q: 'The roster walks three searches through findFirst — the first guide, the first member from Delhi, the first tier-M member — and one search for a tier-Z member through orElse. Report each box and the fallback’s answer.',
            solution: [
              'Take the first search: tier G — the roster order holds, Asha is the first guide the walk meets, and the box carries Asha.',
              'So, the second search: Delhi — Asha is Pune, Bala is Nashik, Chetan is Pune, and Divya is Delhi: the fourth is first, and the box carries Divya.',
              'Now, the third search: tier M — only Chetan carries the M, and the box carries Chetan.',
              'Check the fourth search: tier Z matches nobody, so findFirst hands back the honest empty — not null, not an exception.',
              'Now, the fallback: orElse hands back its argument in place of the empty box — the tier-Z search returns the fallback instead of null.',
              'Hence the four walks: Asha, Divya, Chetan — and the empty box answered by orElse’s fallback.',
            ],
            answer: 'Asha the first guide · Divya the first Delhi member · Chetan the tier-M member · tier Z: Optional.empty, answered by the orElse fallback.',
          },
          {
            q: 'Price the recognition question: match each of the club’s five standing jobs to its container and name the price — the bench drawn below.',
            solution: [
              'Take the five jobs as the bench lists them, and price each before choosing.',
              'So, job one — the roster kept in order, read by position — is the ArrayList: get O(1), a middle insert O(n), insertion order kept forever.',
              'Now, job two — the membership question — is the HashSet: contains O(1), riding the equals and hashCode contract, the two Kalsubai copies collapsing to 1 entry with the override.',
              'Now, job three — the trails walked lowest-altitude-first — is the TreeMap keyed on altitude: O(log n), firstKey Rajgad 1,318, lastKey Kalsubai 1,646, the 4,386-metre census maintained by the container.',
              'Check job four — the roster counted by city — is the groupingBy collector: one pass, and the Map arrives as Pune 2, Delhi 2, Nashik 1.',
              'Check job five — the first guide or an honest nothing — is findFirst: an Optional carrying Asha, or the honest empty on a tier-Z search.',
              'Hence the bench: five jobs, five containers, five prices — the recognition shape answered before it is asked.',
            ],
            answer: 'ArrayList · HashSet · TreeMap · groupingBy · findFirst — priced get O(1) / middle insert O(n), contains O(1), O(log n), one collector pass, one honest box.',
            figures: [
              {
                caption: 'The which-collection bench: the five club jobs matched to their containers — the ArrayList’s O(1) get, the HashSet’s O(1) contains riding equals and hashCode, the TreeMap’s O(log n) sorted walk with firstKey Rajgad and lastKey Kalsubai, the groupingBy collector’s Pune 2 / Delhi 2 / Nashik 1, and findFirst’s Optional carrying Asha — every job priced before it was chosen.',
                svg: jav6RCraftSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Walk the predict-the-output cold: the roster’s stream is built with a tier-G filter and a line prints “recipe built”; then the count terminal fires; then a tier-Z filter is built with NO terminal and a line prints “done”. Predict every printed line and count every predicate test.',
            solution: [
              'Take the snippet the exam way: read the terminal first — count() — because only the terminal decides what runs.',
              'So, the build line creates a recipe and prints recipe built — the filter has tested nothing, and the roster is untouched.',
              'Now, the terminal fires: count() pulls all five members through the filter — 5 predicate tests — and 2 pass, Asha and Esha, so the second printed line is 2.',
              'Check the variant: the tier-Z filter has no terminal, so the laziness verdict is total — zero tests, zero work — and only done prints.',
              'Hence the trace: recipe built, 2, done — five tests on the fired pipeline, none on the recipe left unspent, the walk drawn below.',
            ],
            answer: 'recipe built · 2 · done — the fired pipeline tests 5 and passes 2; the terminal-less recipe tests nothing at all.',
            figures: [
              {
                caption: 'The pipeline trace: the fired lane — the source (the roster of 5), the tier-G filter asked 5 times with 2 passes (Asha and Esha), the count terminal, the verdict 2 — above the recipe lane, where a filter with no terminal ends unexecuted: nothing runs, not even the tier test.',
                svg: jav6RTraceSvg(),
              },
            ],
          },
          {
            q: 'The find-the-bug triple audit: a trainee removes trekkers from the roster inside a for-each loop; unwraps a findFirst box with get() after a tier-Z search; and mutates a trail’s altitude after filing it in a HashSet. Name each bug, the symptom, and the repair.',
            solution: [
              'Take the first plant: the remove inside the for-each — the loop is the Iterator in disguise, and the structural remove arrives through a door it never opened.',
              'So, the symptom is the fail-fast refusal: ConcurrentModificationException, thrown the moment the unauthorised structural change is detected.',
              'Now, the repair is the legal door: the Iterator’s own remove() — or, on the pipeline side, a filter that collects the survivors into a new list.',
              'Check the second plant: the tier-Z search honestly finds nothing, findFirst hands back the empty box, and the blind get() throws NoSuchElementException — the repair is ifPresent or orElse, the honest consumption doors.',
              'Now, the third plant: the set filed the trail by the hash it had; the mutation changes the hash it computes, and the trail sits present and unreachable — the repair is the immutable key, exactly what a record is.',
              'Hence the audit: fail-fast, honest consumption, key stability — three laws named, three one-line repairs written.',
            ],
            answer: 'The for-each remove → ConcurrentModificationException → the Iterator’s remove(); the blind get() → NoSuchElementException → ifPresent or orElse; the mutated key → stranded in the wrong bucket → the immutable record key.',
          },
          {
            q: 'Stand on the doorstep and audit the handover: name chapter 7’s census, and match each item to the unit-6 root it grows from.',
            solution: [
              'Take the census as pinned at the door: chapter 7 “Concurrency: the JVM Craft” — atomicity and visibility priced on a broken counter, the memory model’s happens-before, immutability and safe publication, the executors, and the concurrent collections.',
              'So, the broken counter grows from the shared field: a counter many hands increment is a read-modify-write, and the interleaving loses counts — atomicity is one half of the question, visibility the other.',
              'Now, happens-before grows from the contract discipline: the 3.2 equals and hashCode contract made collections trustworthy, and happens-before makes reads trustworthy — both are rules about what may be assumed.',
              'Check the middle item: immutability and safe publication grow from the record — the immutable carrier that cannot be seen half-built is the mutable-key repair arriving in a new costume.',
              'Now, the executors and the concurrent collections grow from this chapter’s own census: the roster’s containers made thread-safe, and the parallelStream that 6.2 named with item 48’s caution priced properly at last.',
              'Hence the handover: the container, the recipe and the box — priced for one careful thread in unit 6 — are repriced for many hands in chapter 7.',
            ],
            answer: 'Atomicity and visibility · happens-before · immutability and safe publication · the executors · the concurrent collections — grown from the shared field, the contract discipline, the record’s immutability, and this chapter’s own census.',
          },
        ],
      },
    ],
  },
]

/* __ELI5_JAV_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 6.R export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson6R: Lesson = {
  id: 'jav-unit-6-completion-review',
  number: '6.R',
  title: 'Unit 6 Completion Review',
  concepts: [
    'the unit census: the collections spine (the two-family split, the censuses with their orders, the sorted walk Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646 with the 4,386-meter census, the O-table, the fail-fast trap), the pipelines (the lazy census, the guides 2 of 5 / 4,800, the terminals 5 / 10,400 / 2,080, the grouping Pune 2 / Delhi 2 / Nashik 1, the ratings 21 / 4.2), the honesty box (the three factories, the findFirst walks Asha / Divya / Chetan, the anti-pattern census, EJ 55)',
    'the concept map walked edge by edge: the container → the order → the cost → the contract (the 3.2 cash) → the walk (Iterable) → the recipe (the stream) → the laziness → the collector → the absence (the Optional box) → the honesty; the map redrawn as a table: seat | the law it taught | the pinned witness',
    'the exam craft: the recognition (which collection for which job — five jobs priced), the predict-the-output (the pipeline: what runs, how many times; the laziness: a filter without a terminal does nothing), the find-the-bug (the for-each remove; the Optional.get blind; the mutable key) — the OCA/OCP registers named',
    'the week plan: one seat per day (3 days), the map redrawn, the doorstep on day 5',
    'the doorstep: ch.7 Concurrency: the JVM Craft — atomicity and visibility priced on a broken counter, the memory model’s happens-before, immutability and safe publication, the executors, the concurrent collections (this chapter’s census made thread-safe)',
  ],
  objectives: [
    'recite the unit census seat by seat with every pinned number (4,386; 4,800; 10,400; 2,080; 21 / 4.2)',
    'walk the concept map and name each edge’s law',
    'solve the three exam question shapes cold (recognition, predict-the-output, find-the-bug)',
    'state the laziness verdict and its recipe-not-meal honesty',
    'say what chapter 7 adds to the census (the thread-safe collections)',
  ],
  prerequisites: [
    'jav-collections-census-costs',
    'jav-streams-declarative-pipelines',
    'jav-optional-named-honestly',
  ],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-ej3e',
  ],
  blocks: [...blocks6Ra, ...blocks6Rb, ...blocks6Rc],
}


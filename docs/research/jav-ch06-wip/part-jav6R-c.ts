import type { Block } from '../../../src/data/library/types'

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

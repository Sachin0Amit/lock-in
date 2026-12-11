import type { Block } from '../../../src/data/library/types'

// =====================================================================
// Seat 6.R — 'Unit 6 Completion Review' — part A (first third).
// Body Figure 1: THE UNIT CONCEPT MAP — the three seats as stations
// (the spine → the pipelines → the honesty box), with the unit’s two
// emblems beneath: the O-table and the pipeline board. Every number is
// the pinned census of pins-jav6.txt (PIN D + the PIN A/B/C rows).
// =====================================================================

function jav6RMapSvg(): string {
  const stations = [
    {
      chip: '6.1', title: 'The Collections Census',
      law1: 'two families — Collection and Map',
      law2: 'insertion · hash · linked · sorted',
      w1: 'the sorted walk — 4,386 metres',
      w2: 'the O-table · the fail-fast trap',
    },
    {
      chip: '6.2', title: 'Streams — the Pipelines',
      law1: 'source → lazy intermediates → terminal',
      law2: 'the recipe, not the computation',
      w1: 'guides 2 of 5 · fees 4,800',
      w2: 'count 5 · sum 10,400 · mean 2,080',
    },
    {
      chip: '6.3', title: 'Optional — the Honesty Box',
      law1: 'the absence carried in the type',
      law2: 'three factories · honest doors',
      w1: 'findFirst: Asha · Divya · Chetan',
      w2: 'the empty verdict · EJ item 55',
    },
  ]
  const xs = [36, 368, 700]
  let s = '<svg viewBox="0 0 1092 372" role="img" aria-label="Unit 6 concept map: three stations on one trail. Station 6.1 The Collections Census — two families, Collection and Map, four orders: insertion, hash, linked, sorted; the sorted walk 4,386 metres; the O-table; the fail-fast trap. Station 6.2 Streams, the pipelines — source, lazy intermediates, terminal; the recipe, not the computation; the guides 2 of 5 with fees 4,800; count 5, sum 10,400, mean 2,080. Station 6.3 Optional, the honesty box — the absence carried in the type; findFirst walks Asha, Divya and Chetan; the empty verdict; EJ item 55. Below stand the unit’s two emblems: the O-table — ArrayList get O(1), middle insert O(n); LinkedList ends O(1), indexed get O(n); HashSet contains O(1); TreeSet and TreeMap O(log n) — and the pipeline board — the source of 5 members, the lazy tier-G filter, the count terminal, the verdict 2. The trail continues to chapter 7.">'
  s += '<defs><marker id="j6rMapArr" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#64748b"/></marker></defs>'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<text x="36" y="44" font-size="12" fill="#64748b">the unit spine — which container, which walk, which absence</text>'
  s += '<text x="986" y="118" font-size="12" fill="#64748b">to ch.7</text>'
  s += '<line x1="16" y1="130" x2="30" y2="130" stroke="#94a3b8" stroke-width="1.5"/>'
  s += '<circle cx="24" cy="130" r="3" fill="#94a3b8"/>'
  s += '<line x1="968" y1="130" x2="1040" y2="130" stroke="#64748b" stroke-width="1.5" marker-end="url(#j6rMapArr)"/>'
  for (let i = 0; i < 2; i++) {
    const x1 = xs[i] + 264 + 4
    const x2 = xs[i + 1] - 4
    s += `<line x1="${x1}" y1="130" x2="${x2}" y2="130" stroke="#64748b" stroke-width="1.5" marker-end="url(#j6rMapArr)"/>`
  }
  xs.forEach((x, i) => {
    const st = stations[i]
    s += `<rect x="${x}" y="64" width="264" height="118" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`
    s += `<rect x="${x + 10}" y="72" width="44" height="18" rx="5" fill="#2563eb"/>`
    s += `<text x="${x + 32}" y="85" font-size="12" fill="#ffffff" text-anchor="middle" font-weight="700">${st.chip}</text>`
    s += `<text x="${x + 62}" y="86" font-size="13" fill="#1e293b" font-weight="700">${st.title}</text>`
    s += `<text x="${x + 10}" y="112" font-size="12" fill="#334155">${st.law1}</text>`
    s += `<text x="${x + 10}" y="129" font-size="12" fill="#334155">${st.law2}</text>`
    s += `<line x1="${x + 10}" y1="140" x2="${x + 254}" y2="140" stroke="#94a3b8" stroke-width="1"/>`
    s += `<text x="${x + 10}" y="158" font-size="12" fill="#2563eb">${st.w1}</text>`
    s += `<text x="${x + 10}" y="173" font-size="12" fill="#059669">${st.w2}</text>`
  })
  // emblem 1 — the O-table
  s += '<rect x="36" y="216" width="508" height="140" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>'
  s += '<text x="52" y="240" font-size="13" fill="#1e293b" font-weight="700">emblem 1 — the O-table, asked cold</text>'
  s += '<text x="52" y="264" font-size="12" fill="#334155">ArrayList — get O(1) · middle insert O(n)</text>'
  s += '<text x="52" y="286" font-size="12" fill="#334155">LinkedList — ends O(1) · indexed get O(n)</text>'
  s += '<text x="52" y="308" font-size="12" fill="#334155">HashSet — contains O(1)</text>'
  s += '<text x="52" y="330" font-size="12" fill="#334155">TreeSet · TreeMap — O(log n), the price of staying sorted</text>'
  // emblem 2 — the pipeline board
  s += '<rect x="572" y="216" width="484" height="140" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>'
  s += '<text x="588" y="240" font-size="13" fill="#1e293b" font-weight="700">emblem 2 — the pipeline board</text>'
  s += '<rect x="588" y="252" width="120" height="34" rx="6" fill="none" stroke="#2563eb" stroke-width="1.2"/>'
  s += '<text x="648" y="266" font-size="12" fill="#1e293b" text-anchor="middle">the source</text>'
  s += '<text x="648" y="280" font-size="12" fill="#334155" text-anchor="middle">5 members</text>'
  s += '<line x1="712" y1="269" x2="728" y2="269" stroke="#2563eb" stroke-width="1.5"/>'
  s += '<polygon points="736,269 726,264.5 726,273.5" fill="#2563eb"/>'
  s += '<rect x="740" y="252" width="140" height="34" rx="6" fill="none" stroke="#2563eb" stroke-width="1.2"/>'
  s += '<text x="810" y="266" font-size="12" fill="#1e293b" text-anchor="middle">filter — tier G</text>'
  s += '<text x="810" y="280" font-size="12" fill="#334155" text-anchor="middle">lazy — it waits</text>'
  s += '<line x1="884" y1="269" x2="900" y2="269" stroke="#2563eb" stroke-width="1.5"/>'
  s += '<polygon points="908,269 898,264.5 898,273.5" fill="#2563eb"/>'
  s += '<rect x="912" y="252" width="82" height="34" rx="6" fill="none" stroke="#2563eb" stroke-width="1.2"/>'
  s += '<text x="953" y="266" font-size="12" fill="#1e293b" text-anchor="middle">count()</text>'
  s += '<text x="953" y="280" font-size="12" fill="#334155" text-anchor="middle">the switch</text>'
  s += '<rect x="1002" y="252" width="40" height="34" rx="6" fill="#059669"/>'
  s += '<text x="1022" y="274" font-size="13" fill="#ffffff" text-anchor="middle" font-weight="700">2</text>'
  s += '<text x="588" y="312" font-size="12" fill="#dc2626">nothing runs until the terminal fires</text>'
  s += '<text x="588" y="332" font-size="12" fill="#334155">the guides census: 2 of 5 — Asha and Esha</text>'
  s += '</g></svg>'
  return s
}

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

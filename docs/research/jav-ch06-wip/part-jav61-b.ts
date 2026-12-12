import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE SORTED WALK: a TreeMap keyed on altitude,        */
/* Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646 — the puts   */
/* arrive scrambled, the walk still ascends; firstKey Rajgad and        */
/* lastKey Kalsubai marked; the 4,386-metre census strip.               */
/* ------------------------------------------------------------------ */

function jav61SortedSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 432" role="img" aria-label="The sorted trail walk: a TreeMap keyed on altitude. Three cards in ascending steps. The lowest card: key 1,318, Rajgad, fee 400, firstKey — where the walk starts. The middle card: key 1,422, Harishchandragad, fee 450. The highest card: key 1,646, Kalsubai, fee 500, lastKey — where the walk ends. Arrows labelled ascending run from card to card upward. Two notes above: the puts arrive scrambled — Kalsubai 1,646 first, Rajgad 1,318 last; the walk still visits ascending — the TreeMap keeps its keys sorted. The dark strip below states the census together: 1,318 plus 1,422 plus 1,646 equals 4,386 metres, and firstKey is Rajgad at 1,318 while lastKey is Kalsubai at 1,646.">`)
  parts.push(`<defs><marker id="jav61bArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#334155"/></marker></defs>`)
  parts.push(`<text x="400" y="22" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the sorted trail walk — a TreeMap keyed on altitude</text>`)
  parts.push(`<text x="400" y="42" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">a Map of Integer to String — three puts, one ascending walk</text>`)
  parts.push(`<text x="400" y="76" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the puts arrive scrambled — Kalsubai 1,646 first, Rajgad 1,318 last</text>`)
  parts.push(`<text x="400" y="96" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the walk still visits ascending — the TreeMap keeps its keys sorted</text>`)
  // the three cards, ascending
  const cards: { x: number; y: number; key: string; name: string; fee: string; badge: string }[] = [
    { x: 50, y: 250, key: 'key 1,318', name: 'Rajgad', fee: 'fee 400', badge: 'firstKey — the walk starts' },
    { x: 305, y: 190, key: 'key 1,422', name: 'Harishchandragad', fee: 'fee 450', badge: '' },
    { x: 560, y: 130, key: 'key 1,646', name: 'Kalsubai', fee: 'fee 500', badge: 'lastKey — the walk ends' },
  ]
  for (const c of cards) {
    parts.push(`<rect x="${c.x}" y="${c.y}" width="190" height="86" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
    parts.push(`<text x="${c.x + 95}" y="${c.y + 22}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">${c.key}</text>`)
    parts.push(`<text x="${c.x + 95}" y="${c.y + 40}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">${c.name}</text>`)
    parts.push(`<text x="${c.x + 95}" y="${c.y + 58}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${c.fee}</text>`)
    if (c.badge !== '') {
      parts.push(`<text x="${c.x + 95}" y="${c.y + 77}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#7c3aed">${c.badge}</text>`)
    }
  }
  // the ascending arrows
  parts.push(`<line x1="244" y1="293" x2="297" y2="240" stroke="#334155" stroke-width="1.5" marker-end="url(#jav61bArrow)"/>`)
  parts.push(`<text x="270" y="250" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">ascending</text>`)
  parts.push(`<line x1="499" y1="233" x2="552" y2="180" stroke="#334155" stroke-width="1.5" marker-end="url(#jav61bArrow)"/>`)
  parts.push(`<text x="525" y="190" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">ascending</text>`)
  // the census strip
  parts.push(`<rect x="20" y="368" width="760" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="392" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the census together: 1,318 + 1,422 + 1,646 = 4,386 metres</text>`)
  parts.push(`<text x="400" y="414" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">firstKey → Rajgad 1,318 · lastKey → Kalsubai 1,646</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks61b: Block[] = [
  {
    kind: 'heading',
    text: 'The Set census: three sets, three orders',
  },
  {
    kind: 'para',
    text: 'The Set family answers the question the List family cannot: is this element already here? A set holds no duplicates — the add of an element already present leaves the set unchanged and returns false, where a List would have filed the second copy at the next index. The club’s catalog job is exactly this shape: the day-log records Kalsubai twice, and the catalog must hold one entry for the real trail regardless of how many times the log repeats it. The Set interface is deliberately small — it inherits the Collection methods, and its only extra promise is the duplicate refusal — so the census of the family is a census of orders: three doors, three answers to "in what order will a walk visit my elements?".',
  },
  {
    kind: 'para',
    text: 'The first door is the HashSet, and it carries the chapter’s biggest cashed cheque. A hash set is a hash table wearing a set’s clothes: to answer contains, or to decide whether an add is a duplicate, it computes the element’s hash code, uses it to select one bucket, and compares with equals only inside that bucket — which is why contains answers at O(1) instead of the O(n) a List walk would charge. But the whole machinery rides on one contract the club already proved in ch. 3.2: equal objects must have equal hash codes, and equals must agree with hashCode field for field. With the Trail record — whose equals and hashCode are generated from its components — the two Kalsubai constructions land in the same bucket, equals confirms the match, and the second add is refused: the set holds exactly 1 entry for the real trail. The 3.2 proof is not repeated here; it is cashed.',
  },
  {
    kind: 'algorithm',
    title: 'The catalog — a HashSet of Trail, the 3.2 contract cashed',
    lines: [
      { code: 'Set<Trail> catalog = new HashSet<>();', note: 'the Set interface held; the HashSet door chosen here' },
      { code: 'Trail k1 = new Trail("Kalsubai", 1646, 500);', note: '3.3’s record — equals and hashCode generated free' },
      { code: 'Trail k2 = new Trail("Kalsubai", 1646, 500);', note: 'the same trail, constructed again — two objects' },
      { code: 'catalog.add(k1);', note: 'true — the first Kalsubai is filed' },
      { code: 'catalog.add(k2);', note: 'false — same hash bucket, equals true: refused' },
      { code: 'catalog.add(new Trail("Rajgad", 1318, 400));', note: 'true' },
      { code: 'catalog.add(new Trail("Harishchandragad", 1422, 450));', note: 'true — the three real trails are in' },
      { code: 'catalog.size();', note: '3 — the two Kalsubais collapsed to 1 entry' },
    ],
    note: 'The record carries the contract the set rides: because Trail’s equality lives on its components, the two constructions hash to the same code and compare equal inside the bucket. A hand-written class that overrode equals but forgot hashCode would hold 4 entries here and lie on contains later — the exact bug 3.2 proved, now standing guard at the set’s door.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The 3.2 proof, cashed — the sets and maps ride the contract',
    text: 'Effective Java’s item 11 states the standing verdict: always override hashCode when you override equals. Ch. 3.2 proved WHY on the bucket board — the hash picks the bucket, equals confirms inside it, and both questions must agree or the set silently holds duplicates it cannot find again. This chapter only collects the interest: the HashSet rides the contract, the HashMap rides it on its KEYS, and the record makes the whole bug class impossible because the compiler generates the pair. When an exam question shows a "missing" element in a set, hunt the hashCode before the equals — the hash answers first.',
  },
  {
    kind: 'para',
    text: 'The HashSet’s price for its O(1) speed is its order: it promises none. The iterator visits the buckets in the table’s own arrangement, which to the club reads as a scrambled order with no guarantee whatsoever. When order matters, the family offers two upgrades. The LinkedHashSet threads a linked strip through the buckets as elements arrive, so a walk visits in insertion order — the order they were added, a set’s version of the List’s law — while contains stays O(1). The TreeSet keeps its elements in sorted order inside a tree structure (the implementation is a red-black tree, whose theory belongs to the Data Structures volume), paying O(log n) per operation and answering every walk in sorted order; it also implements the NavigableSet interface, the sorted family’s door to range walks and neighbours.',
  },
  {
    kind: 'algorithm',
    title: 'Three sets, three orders — the same three arrivals',
    lines: [
      { code: 'String[] arrived = { "Kalsubai", "Rajgad", "Harishchandragad" };', note: 'the arrival order — ch. 2’s array syntax, cashed' },
      { code: 'Set<String> hash = new HashSet<>();', note: 'door one — no order promise' },
      { code: 'Set<String> linked = new LinkedHashSet<>();', note: 'door two — insertion order kept' },
      { code: 'Set<String> sorted = new TreeSet<>();', note: 'door three — sorted order kept' },
      { code: 'for (String name : arrived) {', note: 'the same three adds to each door' },
      { code: '  hash.add(name); linked.add(name); sorted.add(name);', note: 'all three accept all three names' },
      { code: '}', note: '' },
      { code: '// hash walk: no promise — the bucket arrangement, do not guess', note: 'O(1) contains, scrambled walk' },
      { code: '// linked walk: Kalsubai, Rajgad, Harishchandragad', note: 'the arrival order, preserved' },
      { code: '// sorted walk: Harishchandragad, Kalsubai, Rajgad', note: 'alphabetical — String’s natural order' },
    ],
    note: 'Three doors, one arrival sequence, three different walks. The exam question writes itself from this table: which set keeps insertion order, which keeps sorted order, which promises neither — and the predict-the-output variant asks you to trace a TreeSet walk of the same three names, which is alphabetical because String implements the Comparable interface.',
  },
  {
    kind: 'table',
    caption: 'The Set census — three doors, three order laws, two price tags.',
    head: ['Door', 'The order it keeps', 'contains', 'The club’s job'],
    rows: [
      ['HashSet', 'hash order — no promise at all', 'O(1)', 'the trail catalog — fast membership'],
      ['LinkedHashSet', 'insertion order — the linked strip', 'O(1)', 'the day register, in arrival order'],
      ['TreeSet', 'sorted order — the NavigableSet walk', 'O(log n)', 'the roll call, alphabetical or by altitude'],
    ],
  },
  {
    kind: 'para',
    text: 'The TreeSet’s sorted walk is not free, and the honest price has two parts. Every operation climbs the tree at O(log n) — slower than the hash door’s O(1), faster than any List walk’s O(n). And the tree needs a comparison: its elements must implement the Comparable interface, or the door must be constructed with a Comparator in hand — 4.2’s functional census met Comparator as a one-abstract-method interface, and here is where the club spends it. The comparison must be a total order: any two elements comparable, and a comparison of zero meaning equal. That is why a fee-only comparison of trails would be dishonest — two different trails can share one fee — while name, or name with altitude, sorts cleanly.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'HashSet',
        def: 'The Set door backed by a hash table: contains at O(1), no order promise. It rides the equals and hashCode contract of its elements — the 3.2 proof cashed.',
      },
      {
        term: 'LinkedHashSet',
        def: 'The HashSet plus a linked strip through the entries: insertion order preserved on every walk, contains still O(1). The day register’s door.',
      },
      {
        term: 'TreeSet',
        def: 'The Set door backed by a red-black tree: every operation at O(log n), every walk in sorted order. Implements NavigableSet, the sorted family’s range-walk door.',
      },
      {
        term: 'Hash order',
        def: 'The non-promise of the hash doors: elements sit wherever their code filed them, and a walk visits in the table’s own arrangement. Never rely on it, never predict from it.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'The Set census is closed: uniqueness answered at O(1), the three order laws named, the 3.2 contract standing guard at the door. But the committee’s third question is still open, and it is not a membership question at all. "What does Rajgad cost?" names a key and expects a value back — a pairing, and pairing is the one shape no Collection holds. For that, the club must cross the dashed line in the families figure and knock on the second family’s doors: the Map census, where the trails get keyed on altitude.',
  },
  {
    kind: 'heading',
    text: 'The Map census: the trails keyed by altitude',
  },
  {
    kind: 'para',
    text: 'A Map stores key-to-value pairs. The put operation files a value under a key; the get operation fetches the value back by that key; remove takes the key and drops the pair. Keys are unique — a second put under a key already held REPLACES the old value, and the put hands back the value it displaced. Values may repeat freely: two members may owe the same fee, and the map does not care, because the map never compares values. Ask for a key the map does not hold and get answers null — a return-value honesty problem the club will meet properly in ch. 6.3’s Optional box, and worth flagging now: the null return is the map’s way of saying absent, and every caller must remember to check it.',
  },
  {
    kind: 'para',
    text: 'The HashMap door is the bucket story again, wearing its second uniform. The hash is computed from the KEY only — never the value — and the code selects the bucket where the pair lives; a collision inside the bucket is resolved by comparing keys with equals. The table grows by rehashing when it gets too full (the default load factor is 0.75), and the library shapes the bucket count in powers of two. Everything the 3.2 proof established applies unchanged, except the word "element" becomes the word "key": equal keys must have equal hash codes, or the map misfiles exactly the way the set did. That is the second cashing of the contract — the maps ride it on their keys.',
  },
  {
    kind: 'algorithm',
    title: 'The fee desk — a HashMap keyed on the trail name',
    lines: [
      { code: 'Map<String, Integer> fees = new HashMap<>();', note: 'String keys, Integer values — the box world for fees' },
      { code: 'fees.put("Kalsubai", 500);', note: 'a pair filed: the name is the key, the fee the value' },
      { code: 'fees.put("Harishchandragad", 450);', note: 'the hash of THIS key picks the bucket' },
      { code: 'fees.put("Rajgad", 400);', note: 'three pairs — the fee desk is open' },
      { code: 'int rajgad = fees.get("Rajgad");', note: '400 — hash the key, one bucket, O(1)' },
      { code: 'fees.put("Rajgad", 400);', note: 'a second put under the SAME key' },
      { code: '// the value replaces; put hands back the old 400', note: 'keys are unique — the map still holds 3 pairs, never 4' },
    ],
    note: 'The fee desk demonstrates both halves of the key law: get by key at O(1) because the hash does the finding, and replacement without duplication because keys are unique — the second put under Rajgad replaces the value and returns the old one. Note what the map does NOT do — it never compares, hashes or cares about the values; the contract rides the keys alone.',
  },
  {
    kind: 'para',
    text: 'The committee’s showcase walk uses the third door. A TreeMap keeps its keys in key order — the same red-black tree as the TreeSet, climbed at O(log n) per operation — so keying the trails on altitude turns the whole ledger into a sorted census with no sorting step anywhere. The puts can arrive in any order at all; the tree files each key in its sorted position as it lands, and every subsequent walk visits ascending. The LinkedHashMap is the door between: hash buckets for O(1) lookups plus a linked strip for insertion order — the order the pairs were put, preserved. Three doors, three key orders: none promised by HashMap, arrival order by LinkedHashMap, sorted by TreeMap.',
  },
  {
    kind: 'algorithm',
    title: 'The sorted trail walk — a TreeMap keyed on altitude',
    lines: [
      { code: 'Map<Integer, String> byAltitude = new TreeMap<>();', note: 'Integer keys — natural order is numeric order' },
      { code: 'byAltitude.put(1646, "Kalsubai");', note: 'the tallest arrives FIRST — a scrambled arrival' },
      { code: 'byAltitude.put(1318, "Rajgad");', note: 'the shortest arrives LAST' },
      { code: 'byAltitude.put(1422, "Harishchandragad");', note: 'the tree files each key in sorted position' },
      { code: 'for (Integer key : byAltitude.keySet()) {', note: 'the keySet view — the walk, ascending' },
      { code: '  System.out.println(key + " " + byAltitude.get(key));', note: 'the value fetched back by the key' },
      { code: '}', note: '' },
      { code: '// 1318 Rajgad → 1422 Harishchandragad → 1646 Kalsubai', note: 'the sorted walk — arrival order forgotten' },
      { code: 'byAltitude.firstKey();', note: '1318 — Rajgad, the lowest key' },
      { code: 'byAltitude.lastKey();', note: '1646 — Kalsubai, the highest key' },
    ],
    note: 'The walk is the TreeMap’s whole promise: 1,318 Rajgad, then 1,422 Harishchandragad, then 1,646 Kalsubai — ascending, regardless of the scrambled arrival. firstKey and lastKey are the sorted door’s bonus answers, O(log n) reads of the tree’s two ends: 1,318 for Rajgad and 1,646 for Kalsubai.',
  },
  {
    kind: 'figure',
    caption: 'The sorted trail walk. A TreeMap keyed on altitude holds the three trails; the puts arrive scrambled — Kalsubai 1,646 first, Rajgad 1,318 last — and the walk still visits ascending: Rajgad 1,318, then Harishchandragad 1,422, then Kalsubai 1,646, with firstKey marking Rajgad and lastKey marking Kalsubai. The strip gathers the census: 1,318 + 1,422 + 1,646 = 4,386 metres together.',
    svg: jav61SortedSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk the sorted trail census cold',
    steps: [
      'Take the puts exactly as they arrive — scrambled: Kalsubai 1,646 first, Rajgad 1,318 second, Harishchandragad 1,422 third. Predict everything before running anything; the TreeMap files each key into its sorted position as it lands, so the arrival order is already forgotten by the time the walk begins.',
      'So, the walk: the keySet view iterates the keys ascending — Rajgad at 1,318 first, then Harishchandragad at 1,422, then Kalsubai at 1,646. Each get fetches the value by the key in one step, so the printed census reads 1318 Rajgad, 1422 Harishchandragad, 1646 Kalsubai.',
      'Now, the two ends: firstKey answers 1,318 — Rajgad, the lowest key the tree holds — and lastKey answers 1,646 — Kalsubai, the highest. No loop, no scan: the sorted door answers the extremes directly.',
      'Check the census together: the three altitudes add to $1{,}318 + 1{,}422 + 1{,}646 = 4{,}386$ metres — the whole trail ledger totalled in one walk, and every number pinned.',
      'Hence the order law: a TreeMap keeps keys sorted by the KEY’s own order, whatever the arrival order was. Had the club wanted arrival order instead, the LinkedHashMap was the door — Kalsubai first, because it was put first — and for no promise at all, the HashMap.',
    ],
    answer: 'The walk visits Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646, ascending; firstKey is 1,318 (Rajgad) and lastKey is 1,646 (Kalsubai); the altitudes together total 4,386 metres — the sorted census, held by the door, not computed by the club.',
  },
  {
    kind: 'equation',
    latex: '1{,}318 + 1{,}422 + 1{,}646 = 4{,}386',
    note: 'The sorted census: the three trail altitudes the TreeMap holds, totalled in one ascending walk. The same arithmetic would price the permits too — 400 + 450 + 500 = 1,350 rupees — but the walk itself charges nothing for the sorting: the tree paid O(log n) per put, once, at filing time.',
  },
  {
    kind: 'table',
    caption: 'The Map census — three doors, three key orders, two price tags.',
    head: ['Door', 'The key order it keeps', 'get and put', 'The club’s job'],
    rows: [
      ['HashMap', 'hash order — no promise at all', 'O(1)', 'the fee desk, keyed on the trail name'],
      ['LinkedHashMap', 'insertion order — the linked strip', 'O(1)', 'the day’s permits, in the order filed'],
      ['TreeMap', 'sorted keys — the ascending walk', 'O(log n)', 'the trails keyed on altitude, firstKey to lastKey'],
    ],
  },
  {
    kind: 'para',
    text: 'The map family’s separation is worth one more visit, because it is the census’s most-asked trivia. A Map is not a Collection — it makes no add, no iterator of its own, no size-of-elements promise in the Collection’s sense. What it offers instead are three views, live windows that ARE collections: keySet hands back the keys as a Set — unique, because keys are — values hands back the values as a plain Collection, duplicates welcome because two members may share a fee — and entrySet hands back the pairs themselves. The views are not copies; removing through a view removes the pair from the map, and the for-each loop that could never open on a map opens on its keySet view without complaint. Adding through a view, by contrast, is refused outright: it makes no sense to add a key without a value, and the view says so with an UnsupportedOperationException.',
  },
  {
    kind: 'algorithm',
    title: 'The three views — the bridge into the Collection family',
    lines: [
      { code: 'for (String trail : fees.keySet()) {', note: 'the keys, as a Set — the walk of Illustration 2 used this' },
      { code: '  System.out.println(trail + " " + fees.get(trail));', note: 'the value fetched back by each key' },
      { code: '}', note: '' },
      { code: 'for (Integer fee : fees.values()) {', note: 'the values, a plain Collection — duplicates welcome' },
      { code: '  total = total + fee;', note: '500 + 450 + 400 on the fee desk map — 1,350' },
      { code: '}', note: '' },
      { code: 'for (var entry : fees.entrySet()) {', note: 'the pairs — key and value in one hand' },
      { code: '  entry.getKey(); entry.getValue();', note: 'each entry answers both halves of its pair' },
      { code: '}', note: '' },
    ],
    note: 'The entrySet walk is the map’s full census in one pass — no second lookup per pair. The var declaration keeps the entry’s type out of the way; 4.3’s inference, cashed again. Removing through any of the three views reaches the map itself; adding through any of them is refused.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Map',
        def: 'A container of key-to-value pairs in the separate family: put files, get fetches, keys are unique and values may repeat. A Map is not a Collection.',
      },
      {
        term: 'Key and value',
        def: 'The two halves of a map pair. The hash or comparison rides the KEY alone — never the value — so the equals and hashCode contract is a key discipline.',
      },
      {
        term: 'HashMap',
        def: 'The Map door backed by a hash table: get and put at O(1), no order promise for keys. The fee desk’s door.',
      },
      {
        term: 'TreeMap',
        def: 'The Map door backed by a red-black tree: get and put at O(log n), keys kept sorted, firstKey and lastKey answering the extremes. The trails-by-altitude door.',
      },
      {
        term: 'LinkedHashMap',
        def: 'The HashMap plus a linked strip through the entries: keys walk in insertion order while lookups stay O(1).',
      },
    ],
  },
  {
    kind: 'para',
    text: 'Four censuses are now on the board: the List with its two doors and its insertion-order law, the Set with its three orders and its contract, the Map with its three doors and its views, and the two-family split holding the whole arrangement together. What remains is the discipline close: the cost table the exam asks cold, the one trap every Java programmer meets in their first year of for-each loops, the quiet reveal that the ch. 2 loop was an iterator all along, and the three doors from 1995 that new code must know by name and never choose. The last third of the census begins.',
  },
]

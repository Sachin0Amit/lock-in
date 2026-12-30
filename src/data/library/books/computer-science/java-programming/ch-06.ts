
import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Java Programming - chapter 6 "The Collections and Streams" (
 * whole-chapter 4-of-4: CS RUN 51, 2026-12-11). The pins engine ALL GREEN
 * 50/50 before any prose: the library spine on the trek-club world. The
 * collections census with costs (the two-family split; the List census
 * ArrayList versus LinkedList; the Set census with the 3.2 equals/hashCode
 * proof cashed; the Map census with the sorted trail walk Rajgad 1,318 ->
 * Harishchandragad 1,422 -> Kalsubai 1,646, the 4,386-meter census;
 * the O-table; the fail-fast trap with the Iterator's legal remove;
 * Iterable and the for-each in disguise; the legacy doors). The streams as
 * declarative pipelines (the lazy census; the guides filter 2 of 5 with
 * fees 4,800; the whole-roster terminals count 5 / sum 10,400 / mean
 * 2,080; the grouping census Pune 2 / Delhi 2 / Nashik 1; the ratings
 * pipeline 21 / 4.2; the collect census; Files.lines cashed; EJ items
 * 45/46/48). The Optional honesty (the three factories; findFirst Asha /
 * Divya / Chetan; the tier-Z empty verdict; the consumption census; the
 * anti-pattern census; EJ item 55; the primitive Optionals). The palette
 * is the DLD slate scheme - the library-wide standard since 2284c81f.)
 *
 * PROVENANCE: ground = cs-jav-cj12e (Horstmann, Core Java 12e vol 1
 * ch.9 'Collections' - the jav-src extract) + cs-jav-ej3e (Bloch,
 * Effective Java 3e ch.7 items 42-48 + item 55). STUDY-NEVER-REPRODUCE
 * absolute: every roster, program, output, figure, quiz item and
 * exercise below is OUR OWN, engine-pinned in scripts/pins_jav6.py and
 * closed per-lesson by the Z census (verify-cs-jav-ch06.ts).
 */
// ---------------------------------------------------------------------------
// seat 61 part part-jav61-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE TWO FAMILIES: the Collection family (List /      */
/* Set / Queue under one root) beside the separate Map family (a Map   */
/* is NOT a Collection — its keys reach the for-each world only        */
/* through the keySet, values and entrySet views); the club's own      */
/* containers placed on their doors.                                   */
/* ------------------------------------------------------------------ */

function jav61FamiliesSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 464" role="img" aria-label="The two families of the container library. Left panel, the Collection family under one root: the interface Collection splits into List, Set and Queue; under List the concrete doors ArrayList and LinkedList; under Set the doors HashSet, LinkedHashSet and TreeSet; under Queue the doors ArrayDeque and LinkedList again, because LinkedList wears a Queue face too. The panel notes that List keeps order, Set rejects duplicates, and Queue serves first in first out. Right panel, the separate Map family: a Map is not a Collection. Under Map the doors HashMap, LinkedHashMap and TreeMap; the keys of a map reach the for-each world only through the views keySet, values and entrySet. Four cards below place the club's own containers: the roster in an ArrayList of 5, order Asha through Esha kept; the trail catalog in a HashSet, duplicates collapsed; the trails by altitude in a TreeMap, the sorted walk; the cancellation waiting list at a Queue door, first in first out.">`)
  parts.push(`<defs><marker id="jav61aArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#334155"/></marker></defs>`)
  parts.push(`<text x="400" y="22" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the two families of the container library</text>`)
  // left panel — the Collection family
  parts.push(`<rect x="20" y="40" width="460" height="280" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="250" y="62" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">THE COLLECTION FAMILY</text>`)
  parts.push(`<text x="250" y="80" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">one root — three shapes</text>`)
  parts.push(`<rect x="160" y="92" width="180" height="34" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="250" y="114" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">Collection</text>`)
  parts.push(`<line x1="250" y1="126" x2="102" y2="150" stroke="#334155" stroke-width="1.0"/>`)
  parts.push(`<line x1="250" y1="126" x2="250" y2="150" stroke="#334155" stroke-width="1.0"/>`)
  parts.push(`<line x1="250" y1="126" x2="398" y2="150" stroke="#334155" stroke-width="1.0"/>`)
  const children = [
    { x: 40, label: 'List' },
    { x: 188, label: 'Set' },
    { x: 336, label: 'Queue' },
  ]
  for (const c of children) {
    parts.push(`<rect x="${c.x}" y="150" width="124" height="32" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
    parts.push(`<text x="${c.x + 62}" y="171" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">${c.label}</text>`)
  }
  const leaves: { x: number; y: number; label: string }[] = [
    { x: 42, y: 194, label: 'ArrayList' },
    { x: 42, y: 220, label: 'LinkedList' },
    { x: 190, y: 194, label: 'HashSet' },
    { x: 190, y: 220, label: 'LinkedHashSet' },
    { x: 190, y: 246, label: 'TreeSet' },
    { x: 348, y: 194, label: 'ArrayDeque' },
    { x: 348, y: 220, label: 'LinkedList' },
  ]
  for (const l of leaves) {
    parts.push(`<rect x="${l.x}" y="${l.y}" width="120" height="20" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.0"/>`)
    parts.push(`<text x="${l.x + 60}" y="${l.y + 14}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${l.label}</text>`)
  }
  parts.push(`<text x="250" y="286" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">List keeps order · Set rejects duplicates · Queue is FIFO</text>`)
  parts.push(`<text x="250" y="306" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">LinkedList wears two faces — a List and a Queue</text>`)
  // the divider — the two families are separate
  parts.push(`<line x1="492" y1="48" x2="492" y2="312" stroke="#94a3b8" stroke-width="1.0" stroke-dasharray="5 4"/>`)
  // right panel — the Map family
  parts.push(`<rect x="505" y="40" width="275" height="280" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="642" y="62" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">THE MAP FAMILY</text>`)
  parts.push(`<text x="642" y="80" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">separate — NOT a Collection</text>`)
  parts.push(`<rect x="565" y="92" width="155" height="34" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="642" y="114" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">Map</text>`)
  const mapLeaves: { y: number; name: string; note: string }[] = [
    { y: 140, name: 'HashMap', note: 'hash order · get and put O(1)' },
    { y: 186, name: 'LinkedHashMap', note: 'insertion order kept' },
    { y: 232, name: 'TreeMap', note: 'sorted keys · O(log n)' },
  ]
  for (const m of mapLeaves) {
    parts.push(`<rect x="525" y="${m.y}" width="235" height="40" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.0"/>`)
    parts.push(`<text x="642" y="${m.y + 17}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">${m.name}</text>`)
    parts.push(`<text x="642" y="${m.y + 33}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${m.note}</text>`)
  }
  parts.push(`<text x="642" y="288" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">keys arrive only through views</text>`)
  parts.push(`<text x="642" y="306" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">keySet · values · entrySet</text>`)
  // the club's own placements
  const cards: { x: number; t: string; d: string; n: string }[] = [
    { x: 20, t: 'the roster', d: 'an ArrayList of 5', n: 'order kept: Asha → Esha' },
    { x: 216, t: 'the trail catalog', d: 'a HashSet of Trail', n: 'duplicates collapse to 1' },
    { x: 412, t: 'the trails by altitude', d: 'a TreeMap', n: 'the sorted walk' },
    { x: 608, t: 'the waiting list', d: 'a Queue door', n: 'first in, first out' },
  ]
  for (const c of cards) {
    parts.push(`<rect x="${c.x}" y="336" width="184" height="66" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.0"/>`)
    parts.push(`<text x="${c.x + 92}" y="358" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">${c.t}</text>`)
    parts.push(`<text x="${c.x + 92}" y="376" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${c.d}</text>`)
    parts.push(`<text x="${c.x + 92}" y="394" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${c.n}</text>`)
  }
  // the law strip
  parts.push(`<rect x="20" y="414" width="760" height="42" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="431" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">a Map is NOT a Collection — its keys reach the for-each world only through a view</text>`)
  parts.push(`<text x="400" y="450" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">choose by family first, door second, price third — the census of this lesson</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks61a: Block[] = [
  {
    kind: 'heading',
    text: 'The two families of the container library',
  },
  {
    kind: 'para',
    text: 'The 2026 season is closing, and the Sahyadri Trek Club’s paperwork is scattered. Can you see the four piles? Pile one: the roster — Asha, Bala, Chetan, Divya and Esha — still lives in the array of ch. 2. That array is honest, but it is frozen. Its length was fixed at birth. So a sixth member joining in 2027 means copying the whole thing by hand into a bigger one. Pile two: the trail ledger. It pairs each trail with its permit fee — Kalsubai 500, Harishchandragad 450, Rajgad 400 — and pairing is a shape no plain array ever had. Pile three: the day-log. It keeps recording the same Kalsubai twice, and saying no to a copy was never an array’s job. Pile four: the cancellation desk. It keeps a waiting list that must serve first-come-first-served, and an array can only fake that. Four problems, one shelf of answers. This chapter opens the library that Java ships for exactly these jobs — the collections.',
  },
  {
    kind: 'para',
    text: 'A **collections framework** is a library of ready-made containers together with the interfaces they implement — a shelf of ready boxes, one box for each shape of job. Java’s framework opens with a split so big that this lesson takes it as its first law: there are TWO families. The first is the **Collection** family — the containers that hold individual elements, all under one root interface. Under it sit three great subinterfaces: **List**, for ordered sequences; **Set**, for collections that reject duplicates; **Queue**, for first-in-first-out service. The second family stands beside it, separate: the **Map** family. A Map stores key-to-value pairs — a value filed under a key and fetched back by that key. And a Map is NOT a Collection. The split is not snobbery. The operations differ. A Collection receives elements one at a time through add and gives them back through iteration. A Map receives pairs through put and answers lookups through get. The bridge between the families is deliberately narrow: a map’s keys are not iterable until you ask for a **view** of them — a live window that behaves like a collection.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Collections framework',
        def: 'The library of ready-made container classes in java.util, together with the interfaces they implement — a shelf of ready boxes for the shapes an array cannot hold. This chapter owns the Java of them; the Data Structures volume on this shelf owns the theory of the structures underneath.',
      },
      {
        term: 'Collection',
        def: 'The root interface of the first family: a container of individual elements, received one at a time through add and visited through iteration. List, Set and Queue are its three great subinterfaces.',
      },
      {
        term: 'List',
        def: 'An ordered collection: positions matter, every element is reachable by an integer index, and duplicates are welcome. The roster — a line of members in joining order — is the club’s List job.',
      },
      {
        term: 'Set',
        def: 'A collection that rejects duplicates: adding an element already present changes nothing, and the add returns false. The trail catalog — one entry per real trail — is the club’s Set job.',
      },
      {
        term: 'Queue',
        def: 'A collection typically serving elements first-in-first-out: additions join at the tail, removals are served at the head. The cancellation waiting list is the club’s Queue job.',
      },
      {
        term: 'Map',
        def: 'A container of key-to-value pairs in the separate family: put files a value under a key, get fetches it back. A Map is not a Collection; its keys reach the for-each world only through views.',
      },
      {
        term: 'View',
        def: 'A live window over a map that behaves like a collection: keySet hands back the keys as a Set, values the values as a Collection, entrySet the pairs as a Set of entries. Remove through a view, and the map itself loses the pair.',
      },
    ],
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The two-family split — the lesson’s first law',
    text: 'Ask of any container question: which family answers it? A question about elements in sequence, membership, or service order is a Collection question — List, Set or Queue under one root. A question about looking a value up by a key is a Map question, answered from OUTSIDE the Collection family. The one-word exam version: a Map is not a Collection. In five-year-old words: picture two toy shelves. One shelf holds single toys — add one, then another, and walk them one at a time. The other shelf holds paired cards — a name with a fee written beside it. The card shelf is not the toy shelf, and no card is a toy. The only bridge is the views: the keys of a map become a Set only when you ask for the keySet view. And the exam asks exactly that, in exactly those words — with the wrong answers sounding very plausible, so read each one slowly.',
  },
  {
    kind: 'para',
    text: 'This lesson is a census with costs. Each family gets its census. The doors get named. The order law each door keeps gets named. And each door carries a price tag. The prices use the **big-O notation** the exam quotes — the price-label code for how a job grows as the box fills. Only three tags exist, and that is good news: the price list is short. O(1) means the cost does not grow with the size of the container: five members or five thousand, the same constant work. O(log n) means the cost grows only with the logarithm of the size — a few extra steps each time the container doubles. O(n) means the cost grows in step with the size, every element potentially touched. Data Structures owns the mathematics of these prices. This chapter owns the Java of them: know which door charges which price, and choose accordingly. The recognition — which container for which job, at which cost — is a standing interview question, a standing OCA and OCP question, and the working skill this whole lesson builds.',
  },
  {
    kind: 'para',
    text: 'Two earlier chapters ride forward into the census. Ch. 2’s arrays are the honest ancestor: same-type elements, fixed length, an index that answers in one step. The collections generalize that shelf. Ch. 4.3’s parameterized world supplies the spelling. Every container is a **generic type** — a box typed for one kind of element — so a List of Member refuses a Trail at the door and returns each member with no cast. And the declaration craft is the framework’s own first teaching. Hold the variable at the interface type. Commit to a concrete door only in the constructor call. That way the door can be swapped later in exactly one line, and everything the rest of the code knows about the container is a promise the interface makes anyway.',
  },
  {
    kind: 'algorithm',
    title: 'Declare at the interface, commit at the door',
    lines: [
      { code: 'import java.util.List;', note: 'the interface side — what the container CAN do' },
      { code: 'import java.util.ArrayList;', note: 'the concrete side — HOW it does it' },
      { code: 'List<Member> roster = new ArrayList<>();', note: 'hold the interface; the door is chosen in exactly one place' },
      { code: 'roster.add(asha);', note: '4.3’s parameter checks: a Member goes in, a Trail would not compile' },
      { code: 'roster.size();', note: '5 — the five roster members, held as one container' },
    ],
    note: 'The interface-typed variable is the framework’s own recommended style: the rest of the code depends only on the List promises, so the day the committee swaps the door, one line changes. The diamond on the right is 4.3’s inference — the compiler already knows the shelf holds Member objects.',
  },
  {
    kind: 'figure',
    caption: 'The two families of the container library, side by side. On the left: the Collection family under its one root. List carries the ArrayList and LinkedList doors. Set carries the HashSet, LinkedHashSet and TreeSet doors. Queue carries the ArrayDeque door and LinkedList’s Queue face. On the right: the separate Map family — a Map is not a Collection, and its keys reach the for-each world only through the keySet, values and entrySet views. The four cards place the club’s own containers on their doors. The strip states the census discipline: family first, door second, price third.',
    svg: jav61FamiliesSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. Choose the container for three club jobs and price the choice',
    steps: [
      'Take the three jobs exactly as the committee wrote them. Job one: the roster must keep joining order and answer "who joined third?". Job two: the trail catalog must reject the second copy of Kalsubai when the day-log records the same trail twice. Job three: the fee desk must answer "what does Rajgad cost?" from the trail’s name. Three jobs, three shapes of question.',
      'So, job one is a sequence question — order plus an indexed read — and that is the List family, ArrayList door. The joining order Asha, Bala, Chetan, Divya, Esha survives every walk. And the indexed read answers Chetan for position 2 at price O(1), because the position is arithmetic on the underlying array.',
      'Now, job two is a uniqueness question — is this trail already catalogued? That is the Set family, HashSet door. The add consults the hash of the trail first. And because ch. 3’s equals and hashCode contract is in place on the Trail record, the two Kalsubai copies collapse to 1 entry, with contains answering at price O(1).',
      'Check, job three is a pairing question — a value fetched by a key — and that is the Map family, which is not a Collection at all. Keyed on the trail name, the fee desk answers Rajgad with 400. A HashMap charges O(1) for the lookup. And a TreeMap, keyed on altitude instead, keeps the keys sorted at O(log n) per put.',
      'Hence the census discipline the whole lesson repeats. Family first: what shape of question is being asked. Door second: which concrete container inside that family. Price third: which O tag the door charges for the operation the job actually performs.',
    ],
    answer: 'The roster is a List job — ArrayList, order kept, indexed get O(1). The catalog is a Set job — HashSet, duplicates collapse to 1 entry with the 3.2 contract, contains O(1). The fee desk is a Map job — a family of its own: get by key O(1) on a HashMap, or keys kept sorted at O(log n) on a TreeMap.',
  },
  {
    kind: 'heading',
    text: 'The List census: the roster finds its shelf',
  },
  {
    kind: 'para',
    text: 'The List family has two doors, and every Java programmer must be able to price them blind. The first is the **ArrayList** — the door the roster actually uses. An ArrayList wraps a dynamically reallocated array: think of ch. 2’s array with a growth habit. Picture an egg carton with numbered slots — any slot is reached in one glance. The growth happens at the end, where appending costs nothing but a write into the next spare slot. The array answers an indexed get by arithmetic — the start address plus the index. So position 0 holds Asha and position 4 holds Esha, each read at O(1), five members or five thousand. The price appears in the middle. Inserting at a chosen index forces every later element to slide one slot right. Removing one forces the slide back left. So a middle insert or remove costs O(n) — the slide touches everything after the gap.',
  },
  {
    kind: 'para',
    text: 'The second door is the **LinkedList** — a chain of links, each holding one element plus references to its neighbours on both sides. Picture a paper chain: every link knows the two links beside it. At the ends the chain is unbeatable: adding or removing at the head or the tail only re-points a couple of links, O(1) with no slide at all. But the chain has no arithmetic inside. An index is not an address. So an indexed get must walk the chain link by link from an end, and on a long chain that walk costs O(n). The club’s waiting list belongs to this door: cancellations join at the tail, the next member is served at the head, both ends at O(1). And LinkedList indeed implements the Queue interface, so the same class wears a List face and a Queue face. The Data Structures volume owns the node-and-pointer theory underneath. This chapter only rents the door and reads the price tag.',
  },
  {
    kind: 'algorithm',
    title: 'The roster on its shelf — order in, index out',
    lines: [
      { code: 'List<Member> roster = new ArrayList<>();', note: 'the grown-at-the-end array — the roster’s door' },
      { code: 'roster.add(asha);', note: 'joined first — position 0' },
      { code: 'roster.add(bala);', note: 'position 1' },
      { code: 'roster.add(chetan);', note: 'position 2 — the third joiner' },
      { code: 'roster.add(divya);', note: 'position 3' },
      { code: 'roster.add(esha);', note: 'position 4 — the list now holds 5' },
      { code: 'roster.get(0);', note: 'Asha — O(1), the position is arithmetic' },
      { code: 'roster.get(2);', note: 'Chetan — the third joiner, the same O(1) price' },
    ],
    note: 'The five Member objects are ch. 3’s constructions, arriving in joining order. The ArrayList files each one into the next spare slot, so the joining order and the index order are the same order — that is the insertion order law this door keeps.',
  },
  {
    kind: 'para',
    text: 'That order is a law, not a coincidence. A List keeps insertion order forever: elements stay in the order they were added, and every walk — indexed or for-each — visits them in exactly that order. The roster’s sequence Asha, Bala, Chetan, Divya, Esha survives every ArrayList walk the club will ever write. That is why the List is the container for anything with a line in it: a queue of arrivals, a season’s worth of trip plans, a receipt. Every line remembers its own order — and so does the List. The companion law matters just as much. A plain Set makes no such promise. A plain Map makes none for its keys. The order promises come only from the linked and tree doors of those families, as the next two censuses will price.',
  },
  {
    kind: 'algorithm',
    title: 'The middle insert — one write, two slides',
    lines: [
      { code: 'List<String> plan = new ArrayList<>();', note: 'the weekend plan, in walk order' },
      { code: 'plan.add("Kalsubai");', note: 'position 0' },
      { code: 'plan.add("Harishchandragad");', note: 'position 1 — the list is 2 long' },
      { code: 'plan.add(1, "Rajgad");', note: 'slot 1: Rajgad in, Harishchandragad slides to 2' },
      { code: '// the plan now walks Kalsubai, Rajgad, Harishchandragad', note: 'one insert written, every later element moved' },
    ],
    note: 'The indexed add makes the ArrayList price visible: to open slot 1, every element from slot 1 onward slides one slot right. With two trails in the list that is one slide; with two thousand trails it is a thousand — the O(n) the cost board quotes.',
  },
  {
    kind: 'table',
    caption: 'The List census — two doors, one order law, two very different price tags.',
    head: ['Door', 'Order kept', 'Indexed get', 'The headline trade'],
    rows: [
      ['ArrayList', 'insertion order, forever', 'O(1) — the position is arithmetic', 'middle insert or remove O(n) — the slide'],
      ['LinkedList', 'insertion order, forever', 'O(n) — the chain must be walked', 'the ends O(1) — links re-pointed, nothing slides'],
    ],
  },
  {
    kind: 'para',
    text: 'Read the two price tags together, and the choosing rule writes itself. When the job reads by position — the third joiner, the last plan entry, any jump to a chosen index — the ArrayList answers at O(1) and the LinkedList at O(n). When the job works at the ends — a queue, a stack, a conveyor — the LinkedList answers at O(1), while the ArrayList pays the slide for anything away from the end. The exam’s favourite trap lives between these rows. A middle insert is NOT the LinkedList’s advertised bargain, because reaching the middle of a chain costs the same O(n) walk the ArrayList’s slide would have cost. The chain’s O(1) is for work at a position you already hold — which in practice means the ends. So read the job first, and let the job pick the door.',
  },
  {
    kind: 'para',
    text: 'One warning belongs in the List census, because every Java program meets it the first week: the elements of a List are objects. Always. A type parameter is a reference type — that is 4.3’s parameterized world — so a List of int does not exist and never compiles. A List of Integer does. The compiler quietly boxes each int into an Integer on the way in, and unboxes on the way out. So the fee ladder of the five members — 2,400, 1,800, 2,000, 1,800, 2,400 — sits on the shelf as five boxes, not five raw values. The boxes are usually invisible and always real. They cost memory. And a box can be null, where a raw int can never be: unboxing a null throws the NullPointerException of ch. 3’s census. The quiet name for all of this is **autoboxing** — the compiler packing each int into its box, and unpacking it on the way back out.',
  },
  {
    kind: 'algorithm',
    title: 'The fee ladder — a List of Integer, never a List of int',
    lines: [
      { code: 'List<Integer> ladder = new ArrayList<>();', note: 'Integer with a capital I — the box type' },
      { code: 'ladder.add(2400);', note: 'Asha’s fee — the int 2400 autoboxed into an Integer' },
      { code: 'ladder.add(1800);', note: 'Bala and Divya’s fee' },
      { code: 'ladder.add(2000);', note: 'Chetan’s fee' },
      { code: 'ladder.add(1800);', note: 'the fourth fee — a duplicate value, and the List keeps it' },
      { code: 'ladder.add(2400);', note: 'Esha’s fee — five boxes, the ladder complete' },
      { code: 'int top = ladder.get(0);', note: 'the box unboxed back into the value world on assignment' },
      { code: '// List<int> does not exist — a type parameter is a reference type', note: '4.3’s two worlds, standing' },
    ],
    note: 'The ladder keeps duplicates because a List is a sequence, not a set — 1,800 legitimately appears twice. The autoboxing is silent on purpose, but the exam asks about it constantly: the element type is Integer, the int is a box on the shelf, and the unboxing at get is a real conversion that can throw if the slot holds null.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Never a List of int — the autoboxing warning',
    text: 'The collections hold objects. A List of Integer carries boxes. The raw int world of ch. 2 never touches the shelf directly. So write the capital-I Integer in the type. Let the compiler box and unbox. And remember the two consequences. Boxes cost memory. And a null box unboxed at read time throws the NullPointerException — the failure ch. 3 priced and ch. 6.3 will carry as an Optional instead. The exam question is standing: which of these declarations compiles — the List of int or the List of Integer? Only the second, always.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'ArrayList',
        def: 'The List door backed by a dynamically reallocated array: indexed get at O(1), middle insert or remove at O(n) — the slide. The roster’s container, holding 5 in joining order.',
      },
      {
        term: 'LinkedList',
        def: 'The List door backed by a doubly linked chain: work at the ends at O(1), indexed get at O(n) — the walk. It also implements Queue, so it wears two faces.',
      },
      {
        term: 'Insertion order law',
        def: 'A List keeps the order in which elements were added, forever. The roster’s Asha, Bala, Chetan, Divya, Esha order survives every ArrayList walk; a plain Set or Map promises nothing of the kind.',
      },
      {
        term: 'Autoboxing',
        def: 'The silent conversion between the primitive world and the box world: int 2400 becomes an Integer on the way into a collection and back on the way out. Collections hold boxes, never raw primitives.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'The List census is closed: order kept, positions priced, the two doors named, the choosing rule written. But the committee’s second question is still open. The day-log keeps recording the same Kalsubai twice. And the roster’s answer to "is this trail already catalogued?" is a walk, element by element, at O(n). Membership, answered honestly and fast, is the Set family’s whole job. The Set census is next — carrying with it the most important contract the club ever proved.',
  },
]

// ---------------------------------------------------------------------------
// seat 61 part part-jav61-b.ts
// ---------------------------------------------------------------------------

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
    text: 'The Set family answers the question the List family cannot: is this element already here? A set holds no duplicates. The add of an element already present leaves the set unchanged and returns false — where a List would have filed the second copy at the next index. The club’s catalog job is exactly this shape. The day-log records Kalsubai twice. The catalog must hold one entry for the real trail, no matter how many times the log repeats it. The Set interface is deliberately small: it inherits the Collection methods, and its only extra promise is the duplicate refusal. So the census of the family is a census of orders — three doors, three answers to "in what order will a walk visit my elements?".',
  },
  {
    kind: 'para',
    text: 'The first door is the **HashSet**, and it carries the chapter’s biggest cashed cheque. A hash set is a hash table wearing a set’s clothes. To answer contains — or to decide whether an add is a duplicate — it computes the element’s hash code, uses it to select one bucket, and compares with equals only inside that bucket. One bucket, a few candidates — that is the whole speed trick. That is why contains answers at O(1) instead of the O(n) a List walk would charge. But the whole machinery rides on one contract the club already proved in ch. 3.2: equal objects must have equal hash codes, and equals must agree with hashCode field for field. With the Trail record — whose equals and hashCode are generated from its components — the two Kalsubai constructions land in the same bucket. Equals confirms the match. The second add is refused. The set holds exactly 1 entry for the real trail. The 3.2 proof is not repeated here. It is cashed.',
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
    text: 'Effective Java’s item 11 states the standing verdict: always override hashCode when you override equals. Ch. 3.2 proved WHY on the bucket board. The hash picks the bucket. Equals confirms inside it. Both questions must agree, or the set silently holds duplicates it cannot find again. This chapter only collects the interest. The HashSet rides the contract. The HashMap rides it on its KEYS. And the record makes the whole bug class impossible, because the compiler generates the pair. So when an exam question shows a "missing" element in a set, hunt the hashCode before the equals — the hash answers first.',
  },
  {
    kind: 'para',
    text: 'The HashSet’s price for its O(1) speed is its order: it promises none. The iterator visits the buckets in the table’s own arrangement, and to the club that reads as a scrambled order, with no guarantee whatsoever. When order matters, the family offers two upgrades. The **LinkedHashSet** threads a linked strip through the buckets as elements arrive, so a walk visits in insertion order — the order they were added, a set’s version of the List’s law — while contains stays O(1). The **TreeSet** keeps its elements in sorted order inside a tree structure. The implementation is a red-black tree, whose theory belongs to the Data Structures volume. It pays O(log n) per operation and answers every walk in sorted order. It also implements the **NavigableSet** interface — the sorted family’s door to range walks and neighbours.',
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
    text: 'The TreeSet’s sorted walk is not free, and the honest price has two parts. Part one: every operation climbs the tree at O(log n) — slower than the hash door’s O(1), faster than any List walk’s O(n). Part two: the tree needs a comparison. Its elements must implement the **Comparable** interface, or the door must be built with a **Comparator** in hand — 4.2’s functional census met Comparator as a one-abstract-method interface, and here is where the club spends it. The comparison must be a total order: any two elements comparable, and a comparison of zero meaning equal. That is why a fee-only comparison of trails would be dishonest — two different trails can share one fee. Name, or name with altitude, sorts cleanly.',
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
        def: 'The non-promise of the hash doors: elements sit wherever their code filed them, and a walk visits in the table’s own arrangement — like toys tipped into a lucky-dip bag. Never rely on it, never predict from it.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'The Set census is closed: uniqueness answered at O(1), the three order laws named, the 3.2 contract standing guard at the door. But the committee’s third question is still open — and it is not a membership question at all. "What does Rajgad cost?" names a key and expects a value back. That is a pairing. And pairing is the one shape no Collection holds. For that, the club must cross the dashed line in the families figure and knock on the second family’s doors: the Map census, where the trails get keyed on altitude.',
  },
  {
    kind: 'heading',
    text: 'The Map census: the trails keyed by altitude',
  },
  {
    kind: 'para',
    text: 'A Map is a lookup desk: hand it the key, and it hands back the value. A Map stores key-to-value pairs. The put operation files a value under a key. The get operation fetches the value back by that key. Remove takes the key and drops the pair. Keys are unique: a second put under a key already held REPLACES the old value, and the put hands back the value it displaced. Values may repeat freely. Two members may owe the same fee, and the map does not care, because the map never compares values. Ask for a key the map does not hold, and get answers null. That is a return-value honesty problem the club will meet properly in ch. 6.3’s Optional box — and worth flagging now: the null return is the map’s way of saying absent, and every caller must remember to check it.',
  },
  {
    kind: 'para',
    text: 'The **HashMap** door is the bucket story again, wearing its second uniform. The hash is computed from the KEY only — never the value. The code selects the bucket where the pair lives. A collision inside the bucket is resolved by comparing keys with equals. The table grows by rehashing when it gets too full — the default load factor is 0.75 — and the library shapes the bucket count in powers of two. Everything the 3.2 proof established applies unchanged, except the word "element" becomes the word "key": equal keys must have equal hash codes, or the map misfiles exactly the way the set did. That is the second cashing of the contract — the maps ride it on their keys.',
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
    text: 'The committee’s showcase walk uses the third door. A **TreeMap** keeps its keys in key order — the same red-black tree as the TreeSet, climbed at O(log n) per operation. So keying the trails on altitude turns the whole ledger into a sorted census, with no sorting step anywhere. The puts can arrive in any order at all. The tree files each key in its sorted position as it lands. And every walk after that visits ascending. The **LinkedHashMap** is the door between: hash buckets for O(1) lookups, plus a linked strip for insertion order — the order the pairs were put, preserved. Three doors, three key orders. HashMap promises none. LinkedHashMap keeps arrival order. TreeMap keeps sorted order.',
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
    caption: 'The sorted trail walk. A TreeMap keyed on altitude holds the three trails. The puts arrive scrambled — Kalsubai 1,646 first, Rajgad 1,318 last — and the walk still visits ascending: Rajgad 1,318, then Harishchandragad 1,422, then Kalsubai 1,646, with firstKey marking Rajgad and lastKey marking Kalsubai. The strip gathers the census: 1,318 + 1,422 + 1,646 = 4,386 metres together.',
    svg: jav61SortedSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk the sorted trail census cold',
    steps: [
      'Take the puts exactly as they arrive — scrambled: Kalsubai 1,646 first, Rajgad 1,318 second, Harishchandragad 1,422 third. Predict everything before running anything. The TreeMap files each key into its sorted position as it lands, so the arrival order is already forgotten by the time the walk begins.',
      'So, the walk. The keySet view iterates the keys ascending — Rajgad at 1,318 first, then Harishchandragad at 1,422, then Kalsubai at 1,646. Each get fetches the value by the key in one step. The printed census reads 1318 Rajgad, 1422 Harishchandragad, 1646 Kalsubai.',
      'Now, the two ends. firstKey answers 1,318 — Rajgad, the lowest key the tree holds. lastKey answers 1,646 — Kalsubai, the highest. No loop, no scan: the sorted door answers the extremes directly.',
      'Check the census together. The three altitudes add to $1{,}318 + 1{,}422 + 1{,}646 = 4{,}386$ metres — the whole trail ledger totalled in one walk, and every number pinned.',
      'Hence the order law. A TreeMap keeps keys sorted by the KEY’s own order, whatever the arrival order was. Had the club wanted arrival order instead, the LinkedHashMap was the door — Kalsubai first, because it was put first. And for no promise at all: the HashMap.',
    ],
    answer: 'The walk visits Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646, ascending; firstKey is 1,318 (Rajgad) and lastKey is 1,646 (Kalsubai); the altitudes together total 4,386 metres — the sorted census, held by the door, not computed by the club.',
  },
  {
    kind: 'equation',
    latex: '1{,}318 + 1{,}422 + 1{,}646 = 4{,}386',
    note: 'The sorted census: the three trail altitudes the TreeMap holds, totalled in one ascending walk. The same arithmetic would price the permits too — 400 + 450 + 500 = 1,350 rupees. But the walk itself charges nothing for the sorting. The tree paid O(log n) per put, once, at filing time.',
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
    text: 'The map family’s separation is worth one more visit, because it is the census’s most-asked trivia. A Map is not a Collection. It makes no add. It has no iterator of its own. It makes no size-of-elements promise in the Collection’s sense. What it offers instead are three views — live windows that ARE collections. keySet hands back the keys as a Set — unique, because keys are. values hands back the values as a plain Collection — duplicates welcome, because two members may share a fee. entrySet hands back the pairs themselves. The views are not copies. Removing through a view removes the pair from the map. And the for-each loop that could never open on a map opens on its keySet view without complaint. Adding through a view, by contrast, is refused outright. It makes no sense to add a key without a value — and the view says so with an UnsupportedOperationException. One map, three windows, and not one copy among them.',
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
    text: 'Four censuses are now on the board. The List, with its two doors and its insertion-order law. The Set, with its three orders and its contract. The Map, with its three doors and its views. And the two-family split holding the whole arrangement together. What remains is the discipline close: the cost table the exam asks cold; the one trap every Java programmer meets in their first year of for-each loops; the quiet reveal that the ch. 2 loop was an iterator all along; and the three doors from 1995 that new code must know by name and never choose. The last third of the census begins.',
  },
]

// ---------------------------------------------------------------------------
// seat 61 part part-jav61-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE COST TABLE as a drawn board: the four container  */
/* groups and their O(1) / O(log n) / O(n) cells — the price list the  */
/* exam asks cold.                                                     */
/* ------------------------------------------------------------------ */

function jav61CostSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 466" role="img" aria-label="The cost board — the O-table census. Four lanes, one per container group. Lane one, ArrayList, the grown-at-the-end array: indexed get at O(1), middle insert at O(n) — the slide; the roster’s door. Lane two, LinkedList, the doubly linked chain: the ends at O(1), indexed get at O(n) — the walk; the waiting list’s door. Lane three, HashSet and LinkedHashSet, the hash-table doors: contains at O(1), order either hash or the linked strip; the catalog’s door. Lane four, TreeSet and TreeMap, the sorted doors: every operation at O(log n), keys and elements kept sorted; the altitude ledger’s door. The legend prices the three tags: O(1) constant, O(log n) logarithmic, O(n) linear. The strip states the discipline: first the family, then the door, then the price.">`)
  parts.push(`<text x="400" y="22" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the cost board — the O-table census the exam asks cold</text>`)
  // the legend
  parts.push(`<rect x="110" y="36" width="56" height="22" rx="6" fill="#059669"/>`)
  parts.push(`<text x="138" y="51" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">O(1)</text>`)
  parts.push(`<text x="176" y="51" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">constant</text>`)
  parts.push(`<rect x="290" y="36" width="80" height="22" rx="6" fill="#7c3aed"/>`)
  parts.push(`<text x="330" y="51" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">O(log n)</text>`)
  parts.push(`<text x="378" y="51" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">logarithmic</text>`)
  parts.push(`<rect x="540" y="36" width="56" height="22" rx="6" fill="#d97706"/>`)
  parts.push(`<text x="568" y="51" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">O(n)</text>`)
  parts.push(`<text x="604" y="51" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">linear</text>`)
  // the four lanes
  const lanes: { y: number; name: string; sub: string; chips: { label: string; tone: string }[]; trade: string[] }[] = [
    {
      y: 70,
      name: 'ArrayList',
      sub: 'the grown-at-the-end array',
      chips: [
        { label: 'indexed get — O(1)', tone: '#059669' },
        { label: 'middle insert — O(n)', tone: '#d97706' },
      ],
      trade: ['the slide — insert at a slot and every', 'later element moves one step', 'the roster’s door: order kept, get O(1)'],
    },
    {
      y: 156,
      name: 'LinkedList',
      sub: 'the doubly linked chain',
      chips: [
        { label: 'the ends — O(1)', tone: '#059669' },
        { label: 'indexed get — O(n)', tone: '#d97706' },
      ],
      trade: ['the walk — an index is not an address;', 'the chain is walked from an end', 'the waiting list’s door: ends O(1)'],
    },
    {
      y: 242,
      name: 'HashSet · LinkedHashSet',
      sub: 'the hash-table doors',
      chips: [
        { label: 'contains — O(1)', tone: '#059669' },
        { label: 'order: hash / insertion', tone: '#64748b' },
      ],
      trade: ['the hash picks the bucket, equals', 'confirms — the 3.2 contract rides', 'the catalog’s door: contains O(1)'],
    },
    {
      y: 328,
      name: 'TreeSet · TreeMap',
      sub: 'the sorted doors — the tree',
      chips: [
        { label: 'every operation — O(log n)', tone: '#7c3aed' },
        { label: 'keys and elements sorted', tone: '#64748b' },
      ],
      trade: ['the tree climbs logarithmic steps and', 'answers firstKey and lastKey', 'the altitude ledger’s door: sorted'],
    },
  ]
  for (const lane of lanes) {
    parts.push(`<rect x="24" y="${lane.y}" width="192" height="76" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
    parts.push(`<text x="120" y="${lane.y + 26}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">${lane.name}</text>`)
    parts.push(`<text x="120" y="${lane.y + 46}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${lane.sub}</text>`)
    parts.push(`<rect x="232" y="${lane.y + 8}" width="176" height="28" rx="6" fill="#e2e8f0" stroke="${lane.chips[0].tone}" stroke-width="1.5"/>`)
    parts.push(`<text x="320" y="${lane.y + 27}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${lane.chips[0].label}</text>`)
    parts.push(`<rect x="232" y="${lane.y + 42}" width="176" height="28" rx="6" fill="#e2e8f0" stroke="${lane.chips[1].tone}" stroke-width="1.5"/>`)
    parts.push(`<text x="320" y="${lane.y + 61}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${lane.chips[1].label}</text>`)
    parts.push(`<text x="440" y="${lane.y + 26}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${lane.trade[0]}</text>`)
    parts.push(`<text x="440" y="${lane.y + 44}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${lane.trade[1]}</text>`)
    parts.push(`<text x="440" y="${lane.y + 62}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${lane.trade[2]}</text>`)
  }
  // the law strip
  parts.push(`<rect x="20" y="416" width="760" height="42" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="442" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">first the family, then the door, then the price — the recognition the exam asks cold</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE FAIL-FAST TIMELINE: the for-each remove        */
/* refused at the next hidden-iterator step, the Iterator’s own         */
/* remove accepted.                                                    */
/* ------------------------------------------------------------------ */

function jav61FailFastSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 338" role="img" aria-label="The fail-fast timeline — one walk, two endings. Top lane, the trap: the for-each begins and the hidden iterator reads the change count; the body removes the match through the plan itself, so the container bumps its count; the next iterator step compares the counts and they disagree; the walk dies with ConcurrentModificationException. Bottom lane, the legal door: the Iterator walk with hasNext and next; the match is removed through the iterator’s own remove, so both counts bump together; the walk continues with the counts in agreement; the plan completes with Rajgad gone and no exception. The strip states the rule: one writer or all readers — never a structural change through the container mid-walk.">`)
  parts.push(`<defs><marker id="jav61cArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<text x="400" y="22" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the fail-fast timeline — one walk, two endings</text>`)
  // lane A — the trap
  parts.push(`<text x="400" y="58" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#dc2626">THE TRAP — remove through the container</text>`)
  const trapBoxes: { x: number; w: number; lines: string[] }[] = [
    { x: 24, w: 160, lines: ['the for-each begins', 'the hidden iterator', 'reads the change count'] },
    { x: 208, w: 160, lines: ['the body removes it', 'through the plan itself', '— the count bumps'] },
    { x: 392, w: 160, lines: ['the next iterator step', 'compares the counts', '— they disagree'] },
    { x: 576, w: 204, lines: ['Concurrent', 'ModificationException', '— the walk dies here'] },
  ]
  for (let i = 0; i < trapBoxes.length; i++) {
    const b = trapBoxes[i]
    const stroke = i === 3 ? '#dc2626' : '#94a3b8'
    parts.push(`<rect x="${b.x}" y="70" width="${b.w}" height="64" rx="8" fill="#e2e8f0" stroke="${stroke}" stroke-width="1.5"/>`)
    parts.push(`<text x="${b.x + b.w / 2}" y="96" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${b.lines[0]}</text>`)
    parts.push(`<text x="${b.x + b.w / 2}" y="114" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${b.lines[1]}</text>`)
    parts.push(`<text x="${b.x + b.w / 2}" y="128" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="${i === 3 ? '#dc2626' : '#64748b'}">${b.lines[2]}</text>`)
  }
  parts.push(`<line x1="186" y1="102" x2="204" y2="102" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav61cArrow)"/>`)
  parts.push(`<line x1="370" y1="102" x2="388" y2="102" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav61cArrow)"/>`)
  parts.push(`<line x1="554" y1="102" x2="572" y2="102" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav61cArrow)"/>`)
  // lane B — the legal door
  parts.push(`<text x="400" y="174" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">THE LEGAL DOOR — the Iterator’s own remove</text>`)
  const legalBoxes: { x: number; w: number; lines: string[] }[] = [
    { x: 24, w: 160, lines: ['the Iterator walk', 'hasNext, then next', '— the same loop, shown'] },
    { x: 208, w: 160, lines: ['a match is found', 'it.remove is called', '— the iterator’s door'] },
    { x: 392, w: 160, lines: ['both counts bump', 'together — they agree', 'the walk continues'] },
    { x: 576, w: 204, lines: ['the plan completes', 'Rajgad gone, the walk', 'finished — no exception'] },
  ]
  for (let i = 0; i < legalBoxes.length; i++) {
    const b = legalBoxes[i]
    const stroke = i === 3 ? '#059669' : '#94a3b8'
    parts.push(`<rect x="${b.x}" y="186" width="${b.w}" height="64" rx="8" fill="#e2e8f0" stroke="${stroke}" stroke-width="1.5"/>`)
    parts.push(`<text x="${b.x + b.w / 2}" y="212" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${b.lines[0]}</text>`)
    parts.push(`<text x="${b.x + b.w / 2}" y="230" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${b.lines[1]}</text>`)
    parts.push(`<text x="${b.x + b.w / 2}" y="244" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="${i === 3 ? '#059669' : '#64748b'}">${b.lines[2]}</text>`)
  }
  parts.push(`<line x1="186" y1="218" x2="204" y2="218" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav61cArrow)"/>`)
  parts.push(`<line x1="370" y1="218" x2="388" y2="218" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav61cArrow)"/>`)
  parts.push(`<line x1="554" y1="218" x2="572" y2="218" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav61cArrow)"/>`)
  // the law strip
  parts.push(`<rect x="20" y="268" width="760" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="292" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">fail-fast: one writer or all readers — never a structural change through the container mid-walk</text>`)
  parts.push(`<text x="400" y="314" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the for-each remove is refused; the Iterator’s own remove is the legal door</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE BUCKET BOARD CASH: the 3.2 proof reborn as     */
/* the sets’ key discipline — with the override both Kalsubai copies   */
/* land in one bucket (1 entry); without it, two buckets (the bug).     */
/* ------------------------------------------------------------------ */

function jav61BucketSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 376" role="img" aria-label="The bucket board — the 3.2 proof as the sets’ key discipline. Left panel, with the override: two chips k1 and k2, both Kalsubai at 1,646 metres, send arrows into the SAME bucket of an eight-cell board; the bucket holds both, equals confirms the match, and the note reads: the hash lands both in one bucket; equals confirms; add returns false; size 1 — the honest set. Right panel, without the override: the identity hash codes differ, so k1 lands in one bucket and k2 in another; equals is never asked; the note reads: the identity codes differ — two buckets, equals never asked; size 2 — contains will lie. The strip states the law: the hash picks the bucket, equals confirms inside it; override equals and hashCode together, from the same fields — records generate the pair free.">`)
  parts.push(`<text x="400" y="22" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the bucket board — the 3.2 proof as the sets’ key discipline</text>`)
  // left panel — with the override
  parts.push(`<rect x="24" y="40" width="366" height="254" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="207" y="62" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">WITH the override — the honest set</text>`)
  parts.push(`<rect x="60" y="74" width="140" height="20" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="130" y="88" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">k1 Kalsubai 1,646</text>`)
  parts.push(`<rect x="210" y="74" width="140" height="20" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="280" y="88" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">k2 Kalsubai 1,646</text>`)
  parts.push(`<line x1="130" y1="94" x2="210" y2="114" stroke="#334155" stroke-width="1.5"/>`)
  parts.push(`<line x1="280" y1="94" x2="232" y2="114" stroke="#334155" stroke-width="1.5"/>`)
  for (let i = 0; i < 8; i++) {
    const x = 34 + i * 42
    const stroke = i === 4 ? '#059669' : '#94a3b8'
    parts.push(`<rect x="${x}" y="116" width="38" height="80" rx="4" fill="#e2e8f0" stroke="${stroke}" stroke-width="${i === 4 ? 2.0 : 1.0}"/>`)
    parts.push(`<text x="${x + 19}" y="186" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${i}</text>`)
  }
  parts.push(`<text x="221" y="134" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">k1</text>`)
  parts.push(`<text x="221" y="152" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">k2</text>`)
  parts.push(`<text x="221" y="169" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">equals true</text>`)
  parts.push(`<text x="207" y="222" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the hash lands both in ONE bucket; equals confirms</text>`)
  parts.push(`<text x="207" y="244" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">add returns false — size 1, the honest set</text>`)
  parts.push(`<text x="207" y="268" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the record generates the pair — this cannot forget</text>`)
  // right panel — without the override
  parts.push(`<rect x="410" y="40" width="366" height="254" rx="10" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="593" y="62" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#dc2626">WITHOUT — the silent bug</text>`)
  parts.push(`<rect x="446" y="74" width="140" height="20" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="516" y="88" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">k1 Kalsubai 1,646</text>`)
  parts.push(`<rect x="596" y="74" width="140" height="20" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="666" y="88" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">k2 Kalsubai 1,646</text>`)
  parts.push(`<line x1="516" y1="94" x2="526" y2="114" stroke="#334155" stroke-width="1.5"/>`)
  parts.push(`<line x1="666" y1="94" x2="700" y2="114" stroke="#334155" stroke-width="1.5"/>`)
  for (let i = 0; i < 8; i++) {
    const x = 436 + i * 42
    const stroke = i === 2 || i === 6 ? '#dc2626' : '#94a3b8'
    parts.push(`<rect x="${x}" y="116" width="38" height="80" rx="4" fill="#e2e8f0" stroke="${stroke}" stroke-width="${i === 2 || i === 6 ? 2.0 : 1.0}"/>`)
    parts.push(`<text x="${x + 19}" y="186" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${i}</text>`)
  }
  parts.push(`<text x="535" y="158" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">k1</text>`)
  parts.push(`<text x="707" y="158" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">k2</text>`)
  parts.push(`<text x="593" y="222" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the codes differ — TWO buckets, equals never asked</text>`)
  parts.push(`<text x="593" y="244" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">size 2 — and contains will lie later</text>`)
  parts.push(`<text x="593" y="268" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the hand-written class that forgot hashCode</text>`)
  // the law strip
  parts.push(`<rect x="20" y="308" width="760" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="332" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the hash picks the bucket — equals confirms inside it: both questions must agree</text>`)
  parts.push(`<text x="400" y="354" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">override equals and hashCode together, from the same fields — records generate the pair free</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks61c: Block[] = [
  {
    kind: 'heading',
    text: 'The cost board and the discipline close',
  },
  {
    kind: 'para',
    text: 'Every price this lesson has quoted traces to one fact: the shape of the container’s innards. The ArrayList answers an indexed get at O(1), because an array turns a position into an address by arithmetic. It pays O(n) for a middle insert, because a gap in an array can only be opened by sliding everything after it. The LinkedList inverts the trade: a chain opens a gap by re-pointing two links, but it has no arithmetic inside, so an index means a walk at O(n). The hash doors answer contains at O(1), because the hash code does the finding and one bucket holds the candidates. The tree doors charge O(log n), because a balanced tree halves its remaining territory at every step — and they hand back sorted walks for free. None of this is theory to memorise. It is the shape made audible. And the board below is the whole census on one plate — read it once, price forever.',
  },
  {
    kind: 'figure',
    caption: 'The cost board. Four lanes. ArrayList: indexed get O(1), middle insert O(n) — the slide. LinkedList: the ends O(1), indexed get O(n) — the walk. The hash doors: contains O(1), and their two order laws. The sorted doors: every operation O(log n), and the keys kept sorted. The legend prices the three tags — constant, logarithmic, linear. The strip states the recognition discipline the exam asks cold.',
    svg: jav61CostSvg(),
  },
  {
    kind: 'table',
    caption: 'The O-table census — the cost table to carry into the exam room, priced on the club’s own four jobs.',
    head: ['Container', 'The cheap operation', 'Price', 'The trade it pays'],
    rows: [
      ['ArrayList', 'indexed get — the position is arithmetic', 'O(1)', 'middle insert or remove O(n) — the slide'],
      ['LinkedList', 'insert and remove at the ends', 'O(1)', 'indexed get O(n) — the walk'],
      ['HashSet · LinkedHashSet', 'contains — the hash picks the bucket', 'O(1)', 'hash order, or the linked strip for insertion order'],
      ['TreeSet · TreeMap', 'contains · get and put — the tree climb', 'O(log n)', 'kept sorted, on every single operation'],
    ],
  },
  {
    kind: 'para',
    text: 'Read the board the way the exam reads it. Given a job, name the family. Given the family, name the door. Given the door, quote the cell. The club’s four jobs all pass the test. The roster is an ArrayList of 5 — order kept, the third joiner Chetan at O(1), a mid-season insert priced at the slide. The catalog is a HashSet — the two Kalsubai copies collapsed to 1 entry, contains at O(1), no order promised. The trails by altitude are a TreeMap — the sorted walk Rajgad 1,318 to Kalsubai 1,646, each put at O(log n), firstKey and lastKey answering the extremes. The waiting list is a Queue face — LinkedList’s second face, or the ArrayDeque door — serving first-in-first-out with both ends at O(1). Four jobs, four doors, and every price on the board.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The OCA/OCP recognition — three standing shapes',
    text: 'The which-collection-for-this-job question hands you a scenario and asks for the door. A unique-ID lookup is a Map. A keep-the-order sequence is a List. A duplicate rejection is a Set. The O-table question quotes a cell cold: indexed get on an ArrayList, contains on a HashSet, anything on a TreeSet — and the wrong options swap rows. The order-law question asks which container keeps insertion order (List, LinkedHashSet, LinkedHashMap), which keeps sorted order (TreeSet, TreeMap), and which promises nothing (the plain hash doors). All three shapes are predictable, trainable, and worth every drill. They are the fastest points on the paper.',
  },
  {
    kind: 'para',
    text: 'Now the trap — the one every Java program meets in its first year. Ready? This one is famous. The committee wants every reference to Rajgad struck from the weekend plan. The natural draft is a for-each loop with a remove inside it: walk the plan, and on a match, call remove on the plan. The draft compiles without a whisper. That is what makes the trap famous. It dies at run time, at the very next step of the walk, with **ConcurrentModificationException** — a thirty-one character name that boils down to one sentence: the walk and the container disagreed about what changed. The for-each body is welcome to read. It is not welcome to restructure the thing it is walking.',
  },
  {
    kind: 'algorithm',
    title: 'The trap — a remove through the container, mid-walk',
    lines: [
      { code: 'List<String> plan = new ArrayList<>();', note: 'the weekend plan from the List census' },
      { code: 'plan.add("Kalsubai");', note: 'the walk order as planned' },
      { code: 'plan.add("Rajgad");', note: 'the trail to be struck' },
      { code: 'plan.add("Harishchandragad");', note: 'three entries' },
      { code: 'for (String trail : plan) {', note: 'ch. 2’s for-each — an iterator in disguise' },
      { code: '  if (trail.equals("Rajgad")) {', note: 'the match is found on the second visit' },
      { code: '    plan.remove(trail);', note: 'compiles clean — and the container bumps its count' },
      { code: '  }', note: '' },
      { code: '}', note: 'the NEXT hidden-iterator step refuses the walk' },
    ],
    note: 'The exception name is worth reading slowly: ConcurrentModificationException — 31 characters, and "concurrent" here does not mean threads. It means concurrent in the plain English sense: a change happening alongside the walk, behind the iterator’s back. One thread is entirely enough to trigger it.',
  },
  {
    kind: 'para',
    text: 'The mechanism is a counting discipline, and it is beautifully simple. Every collection keeps a count of its structural changes — each add and remove that alters its shape. Every iterator, at birth, remembers the count of the collection it is walking. At every step, the iterator checks whether its remembered count still matches the collection’s count. The moment they disagree, it throws, rather than continue over a floor that moved. The design verdict is called **fail-fast**: refuse loudly and immediately, rather than limp on with a corrupted walk — skipping an element here, repeating one there, and handing back a quietly wrong census. A crash you can trace beats a wrong answer you trusted.',
  },
  {
    kind: 'para',
    text: 'The legal door was in the room all along. The **Iterator** interface — the thing the for-each hides — carries its own remove method. And that remove is the one the counting discipline trusts: it restructures the collection and updates the counts together, so the walk and the container never disagree. The pattern is explicit where the for-each was implicit. Ask the iterator for the next element. Decide. And if the element must go, tell the ITERATOR, not the container. The modern shortcut is **removeIf** — a one-line door that takes exactly the kind of lambda 4.2’s functional census introduced, applies the test per element, and never once goes behind the counting discipline’s back.',
  },
  {
    kind: 'algorithm',
    title: 'The legal doors — the Iterator’s remove, and removeIf',
    lines: [
      { code: 'Iterator<String> it = plan.iterator();', note: 'the hidden iterator, made visible' },
      { code: 'while (it.hasNext()) {', note: 'the for-each’s machinery, spelled out' },
      { code: '  if (it.next().equals("Rajgad")) {', note: 'next() first — remove must follow a visit' },
      { code: '    it.remove();', note: 'THE legal door — both counts bump together' },
      { code: '  }', note: '' },
      { code: '}', note: 'the walk completes: Kalsubai, Harishchandragad remain' },
      { code: 'plan.removeIf(trail -> trail.equals("Rajgad"));', note: 'the modern one-liner — 4.2’s lambda, cashed' },
    ],
    note: 'The it.remove call must follow a next — calling it before any visit, or twice in a row, is refused with IllegalStateException. The removeIf version is the 21st-century spelling: one line, no visible iterator, and the counting discipline is honoured by the library itself.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The fail-fast law — one writer or all readers',
    text: 'You may attach as many iterators to a collection as you like — provided all of them only read. Or you may attach one iterator and let it write, through the iterator’s own remove, the one door that keeps the counts in step. What you may never do is restructure the container through its own methods while any walk is in flight. The exception is the design working, not a bug in your loop. The same law guards the map views: remove through a keySet view reaches the map, and the map’s own clear mid-walk is the same refusal. In short: one hand holds the pen, or everyone only looks.',
  },
  {
    kind: 'para',
    text: 'And with the iterator standing visible at last, the lesson’s quiet reveal can be made explicit. The for-each loop of ch. 2 — the one that walked the roster, the km array, the fees, every flat census of this book — was an iterator in disguise all along. For any Collection, the compiler translates the for-each into the exact while loop of the legal door: ask hasNext, fetch next, run the body, repeat. The interface that makes this possible is **Iterable** — one abstract method, iterator — and every Collection extends it. That is why the for-each opens on every list, set and queue in the library. Ch. 2’s arrays are the one exception that proves the boundary: an array is not a Collection and not Iterable, and the compiler translates its for-each into a plain indexed loop instead. Two translations, one syntax. The loop never showed its machinery — and now the census has.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Iterator',
        def: 'The between-elements cursor of a walk: hasNext asks, next visits and advances, remove deletes the last visited element — the one removal door the counting discipline trusts.',
      },
      {
        term: 'Iterable',
        def: 'The one-method interface (iterator) that makes a type eligible for the for-each loop. Every Collection extends it; an array does not, and its for-each compiles to an indexed loop instead.',
      },
      {
        term: 'Fail-fast',
        def: 'The design verdict of the collections: an iterator that detects a structural change it did not make throws ConcurrentModificationException immediately, rather than continue a silently corrupted walk.',
      },
      {
        term: 'ConcurrentModificationException',
        def: 'The 31-character refusal thrown when a container is restructured through its own methods while an iterator walks it. "Concurrent" means alongside the walk — one thread is enough.',
      },
      {
        term: 'Legacy collections',
        def: 'The 1995 doors — Vector, Stack and Hashtable — kept for compatibility with old code and never chosen for new code. Their modern replacements are ArrayList, the ArrayDeque door and HashMap.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'One census remains: the three doors from 1995. The first release of Java shipped a small set of container classes — Vector, Stack, Hashtable. When the full collections framework arrived with Java 1.2, those doors were kept, so that existing code would keep compiling. Kept is the operative word. The framework’s own advice is to leave them in the museum. You may visit the museum, and you may admire the old doors. You just do not build with them. Every Vector method is synchronized. That sounds careful. It is really a tax. The single-threaded club pays for thread-safety it never asked to use — and the ArrayList does the same job without the toll. Hashtable carries the same tax on the map side, where the HashMap works untaxed. Stack is the saddest of the three: it extends Vector, of all parents, so the push-and-pop discipline is welded onto a class that still permits inserts and removes anywhere. A stack that can be un-stacked from the middle is not a stack. The ArrayDeque door serves the discipline honestly.',
  },
  {
    kind: 'table',
    caption: 'The legacy census — the 1995 doors, their modern successors, and the one-sentence refusal.',
    head: ['The 1995 door', 'The modern door', 'Why never chosen new'],
    rows: [
      ['Vector', 'ArrayList', 'every method synchronized — a tax the single-threaded program pays for nothing'],
      ['Stack', 'the ArrayDeque door', 'it extends Vector — insert-anywhere operations leak into a push-and-pop discipline'],
      ['Hashtable', 'HashMap', 'the same synchronized tax on the map side, with the same cure'],
    ],
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The 1995 doors — compatibility is a promise, not a recommendation',
    text: 'The collections framework did not arrive in Java’s first release. It arrived with Java 1.2 — and the older classes were already load-bearing in the world’s running code. Deleting them was never an option. Java’s compatibility promise is close to absolute. So Vector, Stack and Hashtable stay in the library, working exactly as they did. The honesty the library adds is in the naming: nothing new needs them, and the census this lesson built is the replacement plan. Learn their names for the exam question that asks "which class should new code avoid" — and for reading the older codebases every working programmer eventually inherits.',
  },
  {
    kind: 'para',
    text: 'The census closes where the chapter opens out. This lesson owned the containers themselves: the two families; the three censuses with their orders and their prices; the fail-fast discipline; and the iterator that was under every loop the club ever wrote. Lesson 6.2 turns the census into a pipeline — the streams, where the same roster is filtered, mapped and collected without a single visible loop. The two guides Asha and Esha priced at 4,800 in fees. The whole-roster terminals counting 5 and summing 10,400, with the honest mean 2,080. And ch. 5.2’s Files.lines revealed as a stream source that was hiding in plain sight. Lesson 6.3 prices the absence honestly with the Optional box. And the doorstep beyond the chapter is ch. 7’s concurrency, where this entire census is made thread-safe at last — the concurrent collections, waiting one chapter out. The Data Structures volume on this shelf owns the theory of every structure this census named. This book owns the Java of them. And the Java of them is now on the board. You have built the whole shelf. Take a bow — then take the quiz.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'What to carry out of the census',
    text: 'Three sentences survive the quiz and serve the career. First: choose by family — sequence, membership, pairing or service — because no door inside a family can answer another family’s question. Second: price the door before you commit — the O-table is short, and the wrong door is the bug that ships. Third: respect the walk — the for-each is an iterator, the iterator counts, and the only removal it trusts is its own. Everything else in this lesson hangs off those three hooks: the views, the firstKey and lastKey ends, the legacy museum.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The two-family split — which statement is the true one?',
        options: [
          'A Map is not a Collection: it pairs keys with values, and its keys reach the for-each world only through the keySet, values and entrySet views',
          'Every container in the library descends from Collection, Map included — a Map is just a Collection of pairs',
          'A Map is a Collection of values, and its keys are only indexes, discarded once the pairs are filed',
          'List, Set and Map are all subinterfaces of Collection; only Queue stands outside the family',
          'A Map implements Iterable directly, which is why the for-each loop can walk its entries',
        ],
        answer: 0,
        explain: 'Right: the framework has two fundamental roots, Collection and Map, and they are separate. A Collection receives elements one at a time through add. A Map receives pairs through put and answers lookups through get. The only bridge is the views — three live windows that behave like collections. The first distractor is the classic lie the exam trades on. The pair shape is precisely why a Map stands outside, and the entrySet view is how its pairs reach the Collection world. The second discards the one half the map is disciplined about. The keys are the lookup identity — hashed or compared, never thrown away — while the values are the half the map never compares. The third invents a hierarchy the framework does not have: Map implements no Collection interface at all. The last distractor names the wrong interface. A Map is not Iterable, and the for-each opens on its keySet view, never on the map itself.',
      },
      {
        q: 'The season desk reads the third joiner from the roster container every single day. Which container-and-price pair is the honest one?',
        options: [
          'LinkedList — indexed get at O(1), because the links answer by position',
          'ArrayList — indexed get at O(log n), because the search halves each step',
          'HashSet — contains at O(1), and it keeps the joining order',
          'ArrayList — indexed get at O(1), with the joining order kept forever',
          'TreeSet — indexed get at O(1), with the members held sorted',
        ],
        answer: 3,
        explain: 'Right: the roster is a List job. An ArrayList of 5 keeps the joining order Asha, Bala, Chetan, Divya, Esha forever, and get(2) answers Chetan by arithmetic on the underlying array at O(1). The first option pairs the wrong door with a price it never offers — a chain has no arithmetic, so an index means the O(n) walk. The second quotes the tree’s price for the array’s operation. The array does not halve anything; it computes the address. The third is the wrong family twice over: a set has no positions, and therefore no third joiner at all. And a HashSet promises no order, so the joining sequence would be gone. The fifth fails the same way plus one — a TreeSet has no indexed get, and the sorted walk it offers is by the members’ comparison, not their joining order.',
      },
      {
        q: 'A for-each walk over the weekend plan calls plan remove on the match, mid-walk. What happens?',
        options: [
          'The match is removed and the walk continues cleanly to the end',
          'It compiles, and the next hidden-iterator step throws ConcurrentModificationException — the legal door is the Iterator’s own remove',
          'It does not compile: the compiler forbids calling remove on a container inside its own for-each loop',
          'It throws IllegalStateException at once, because remove is simply not allowed on a List',
          'The match is removed and the walk silently skips one later element, finishing one element short',
        ],
        answer: 1,
        explain: 'Right: the body is welcome to call anything, so the draft compiles. The moment the container’s own remove bumps the structural count, the hidden iterator finds its remembered count out of step — and throws ConcurrentModificationException at its very next question, a 31-character refusal. The Iterator’s own remove (or the removeIf one-liner) is the door that keeps the counts together. The first option describes exactly the crash it denies — this is the trap, not the behaviour. The compile-error option gets the stage wrong, and that is the trap’s whole fame: the compiler is silent, and the surprise is at run time. The IllegalStateException option names a real exception but the wrong occasion. That exception is the iterator’s complaint about remove called before any next, not the mid-walk restructuring. The last option is the design’s rejected alternative: the library chooses a loud crash over a quiet skip, precisely so that no census ever finishes one element short without anyone noticing.',
      },
      {
        q: 'The trails live in a TreeMap keyed on altitude. What does a walk over the keys visit, and what do firstKey and lastKey answer?',
        options: [
          'Insertion order — Kalsubai 1,646 first if it was put first; firstKey 1,646, lastKey 1,318',
          'Ascending key order — Rajgad 1,318, then Harishchandragad 1,422, then Kalsubai 1,646; firstKey 1,318, lastKey 1,646',
          'Descending key order — Kalsubai 1,646 down to Rajgad 1,318; firstKey 1,646, lastKey 1,318',
          'Hash order — no promise at all; and firstKey and lastKey refuse to answer on a map',
          'Alphabetical order by trail name — Harishchandragad, Kalsubai, Rajgad; firstKey Harishchandragad',
        ],
        answer: 1,
        explain: 'Right: the TreeMap keeps its keys in the keys’ own order. Keyed on altitude, the walk visits Rajgad 1,318, then Harishchandragad 1,422, then Kalsubai 1,646 — the 4,386-metre census in one ascending walk — with firstKey answering 1,318 (Rajgad) and lastKey answering 1,646 (Kalsubai). The first option is the LinkedHashMap’s law wearing a TreeMap’s name, and it even misprices the ends: insertion order on the club’s ledger arrived scrambled, and firstKey always answers the lowest key, not the first put. The third inverts the direction — the sorted doors walk ascending by default; the figure’s arrows climb. The fourth hands the tree the hash door’s non-promise and takes away the tree’s bonus. The whole point of the sorted family is that it promises the exact order the hash family refuses — and firstKey and lastKey are its two reliable extremes. The fifth sorts the wrong field: the map is keyed on altitude, so trail names never enter the walk at all.',
      },
      {
        q: 'A HashSet of Trail holds two constructions of the same Kalsubai — same name, same altitude, same fee — with equals and hashCode both generated by the record. What does the set hold?',
        options: [
          '2 entries — objects are objects, and a set compares identity, never content',
          '2 entries — a HashSet never consults hashCode, only the arrival order of the adds',
          'An exception is thrown — the duplicate add is refused loudly',
          '1 entry — because the default hashCode from Object was used, and it agrees on both copies',
          '1 entry — both copies hash to the same bucket, equals confirms the match inside it, and the second add returns false',
        ],
        answer: 4,
        explain: 'Right: the record generates equals and hashCode from the same components. Both constructions compute the same code, land in the same bucket, compare equal inside it, and the second add is refused with a false return. The set holds 1 entry — the 3.2 proof cashed. The first option describes the world the record overrode: identity equality is Object’s default, and the club left it behind in ch. 3. The second inverts the machinery. The hash is consulted FIRST, because it picks the bucket before equals is ever asked — that order is the whole proof. The third names the wrong refusal channel: sets decline duplicates silently, with a boolean return. A set’s add never throws on a duplicate. The fourth credits the wrong hashCode. Object’s default computes from identity, so the two constructions would carry different codes, land in different buckets, and leave the set holding 2 entries with a contains that lies — the silent bug, not the honest collapse.',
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
            q: 'The committee writes down four jobs for the 2027 season. Place each on its family and door. Quote the order law and the headline price: (a) the roster, which must keep joining order and answer "who joined third?"; (b) the permit catalog, which must hold one entry per real trail however often the day-log repeats one; (c) the fee desk, which must answer a trail’s permit fee from its name; (d) the cancellation waiting list, which serves first-come-first-served.',
            solution: [
              'Take the census discipline in order — family first, door second, price third — and read each job for the shape of its question.',
              'So, (a) is a sequence question: the List family, ArrayList door. The insertion order law keeps Asha, Bala, Chetan, Divya, Esha on every walk. get(2) answers Chetan at O(1), and a mid-list insert pays the O(n) slide.',
              'Now, (b) is a uniqueness question: the Set family, HashSet door. The add consults the hash first, and with the Trail record’s generated contract the two Kalsubai copies collapse to 1 entry — contains answering at O(1), with no order promised.',
              'Check, (c) is a pairing question: the Map family, which is not a Collection at all. A HashMap keyed on the trail name answers Rajgad with 400 at O(1); keyed on altitude instead, a TreeMap walks sorted at O(log n) per put.',
              'Hence, (d) is a service question: the Queue shape — the LinkedList’s Queue face, or the ArrayDeque door. It adds at the tail and serves at the head, both ends at O(1) — the first-in-first-out law kept by the shape itself.',
            ],
            answer: '(a) ArrayList — order kept, indexed get O(1). (b) HashSet — duplicates collapse to 1, contains O(1). (c) HashMap (or TreeMap for the sorted keys) — get by key O(1), the sorted door O(log n). (d) A Queue door — both ends O(1), first in first out.',
          },
          {
            q: 'Three map doors receive the same three puts in the same scrambled order: Kalsubai at altitude 1,646 first, then Rajgad at 1,318, then Harishchandragad at 1,422. Predict the walk of (a) a HashMap keyed on altitude, (b) a LinkedHashMap keyed on altitude, (c) a TreeMap keyed on altitude — and state firstKey and lastKey for the TreeMap, with the census the three keys total together.',
            solution: [
              'Take the arrival order as the ground truth: Kalsubai 1,646 was put first, Rajgad 1,318 second, Harishchandragad 1,422 third — deliberately scrambled.',
              'So, (a) the HashMap makes no promise at all: its keys sit wherever their codes filed them, the walk visits in the table’s own arrangement, and no prediction is honest — the non-promise is the answer.',
              'Now, (b) the LinkedHashMap keeps insertion order: the walk visits Kalsubai 1,646, then Rajgad 1,318, then Harishchandragad 1,422 — the arrival order preserved by the linked strip while lookups stay O(1).',
              'Check, (c) the TreeMap keeps key order: the walk visits ascending — Rajgad 1,318, then Harishchandragad 1,422, then Kalsubai 1,646 — with firstKey answering 1,318 (Rajgad) and lastKey answering 1,646 (Kalsubai), the two ends read straight off the tree.',
              'Hence the census: the three altitudes together total $1{,}318 + 1{,}422 + 1{,}646 = 4{,}386$ metres — the sorted walk gathers the whole ledger in one pass, whatever order the puts arrived in.',
            ],
            answer: '(a) Hash order — no promise. (b) Kalsubai 1,646, Rajgad 1,318, Harishchandragad 1,422 — insertion order. (c) Rajgad 1,318, Harishchandragad 1,422, Kalsubai 1,646 — ascending; firstKey 1,318, lastKey 1,646; the census totals 4,386 metres.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Bala leaves the club mid-season. A draft walks the roster with ch. 2’s for-each loop and calls the roster’s own remove on the match. (a) What exactly does the walk do, and why? (b) Explain the counting mechanism behind the refusal. (c) Give the two legal doors for the removal. (d) What does the roster hold after the legal removal, and what does the fee ledger read?',
            solution: [
              'Take the draft at face value first: it compiles cleanly, because the for-each body may call any method. The trap is a run-time ambush, never a compile error — which is exactly why it is exam-famous.',
              'So, (a) the walk begins with the hidden iterator reading the roster’s structural count. The match finds Bala. The roster’s own remove restructures the list and bumps the count. The very next iterator step compares its remembered count with the roster’s, finds them out of step, and throws ConcurrentModificationException — the 31-character refusal.',
              'Now, (b) the mechanism. Every collection counts its structural changes. Every iterator is born remembering the count of the collection it walks. Disagreement means someone restructured the container behind the iterator’s back — and the fail-fast design throws immediately rather than continue a silently corrupted walk.',
              'Check, (c) the two legal doors. First, the Iterator’s own remove: visible iterator, hasNext then next, then it.remove, both counts bumped together. Second, the one-line removeIf — the 4.2 lambda cashed, which the library performs inside the discipline.',
              'Hence, (d) after the legal removal the roster of 4 walks Asha, Chetan, Divya, Esha — the insertion order law holds for everyone who remains. And the fee ledger reads $10{,}400 - 1{,}800 = 8{,}600$ rupees: Bala’s 1,800 struck from the 2026 census.',
            ],
            answer: 'The draft compiles and dies mid-walk with ConcurrentModificationException — the iterator’s count and the roster’s count disagree after the container’s own remove. The legal doors are the Iterator’s own remove and removeIf. After the legal removal: Asha, Chetan, Divya, Esha — 4 members, fees 8,600 rupees.',
            figures: [
              {
                caption: 'The fail-fast timeline. Top lane: the for-each begins, the hidden iterator reads the change count, the body removes through the container, the counts disagree at the next step, and the walk dies with ConcurrentModificationException. Bottom lane: the Iterator walk removes through the iterator’s own remove, both counts bump together, and the plan completes with no exception. The strip states the law: one writer or all readers.',
                svg: jav61FailFastSvg(),
              },
            ],
          },
          {
            q: 'Build the permit catalog as a HashSet of Trail: add the three real trails — Kalsubai 1,646 at fee 500, Rajgad 1,318 at 400, Harishchandragad 1,422 at 450 — and then a second construction of Kalsubai with the same three components. (a) What does each add return, and what does size read? (b) Walk the mechanism. (c) The ghost question: a hand-written class that overrides equals but forgets hashCode — what changes? (d) Which set door keeps the day register in arrival order, and what does a TreeSet of the three trail names walk?',
            solution: [
              'Take the adds in order: the first Kalsubai returns true, Rajgad true, Harishchandragad true, and the second Kalsubai construction returns false — refused as a duplicate, silently, with a boolean and never an exception.',
              'So, (a) size reads 3: the two constructions of the real Kalsubai collapsed to 1 entry, one per real trail, which is the catalog’s entire job.',
              'Now, (b) the mechanism. The record generates equals and hashCode from the same components, so both Kalsubai constructions compute the same code and land in the same bucket. There, equals is asked and confirms the match. The add is refused. The hash picks the bucket — equals confirms inside it — and both questions must agree.',
              'Check, (c) the ghost. Without the hashCode override, Object’s identity code makes the two constructions differ. They land in different buckets, equals is never consulted at all, and the catalog holds 4 entries — the silent bug, with a contains that will lie about a visibly present trail. Exactly the 3.2 proof.',
              'Hence, (d) the day register is the LinkedHashSet’s job — insertion order kept on every walk — and a TreeSet of the three names walks alphabetical, String’s natural order: Harishchandragad, then Kalsubai, then Rajgad.',
            ],
            answer: 'The adds return true, true, true, false; size reads 3 — the two Kalsubais collapsed in one bucket with equals confirming. Without the hashCode override the set holds 4 and contains lies. The day register keeps arrival order on a LinkedHashSet; a TreeSet of the names walks Harishchandragad, Kalsubai, Rajgad.',
            figures: [
              {
                caption: 'The bucket board. Left: with the override, both Kalsubai constructions land in the same bucket, equals confirms the match inside it, and the set holds 1 entry — size 1, the honest set. Right: without the override, the identity codes differ, the copies land in two buckets, equals is never asked, and the set holds both — size 2, with a contains that will lie. The strip states the law the sets and maps ride.',
                svg: jav61BucketSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Price the season desk’s three standing jobs and choose the doors. (a) Daily: print the third joiner from the roster of 5. (b) Weekly: slot a new walk into position 2 of the weekend plan. (c) Constantly: the cancellation waiting list — join at the back, serve at the front. Then (d): the desk also wants the fee ladder — 2,400, 1,800, 2,000, 1,800, 2,400 — kept as one container of numbers; name the element type, explain why, and give the ladder’s total and honest mean.',
            solution: [
              'Take each job by its dominant operation, because the door is priced for the operation the job performs constantly, not the ones it performs rarely.',
              'So, (a) the third joiner is an indexed read — the ArrayList answers Chetan at O(1), the position pure arithmetic; the LinkedList would charge the O(n) walk, because an index is not an address in a chain.',
              'Now, (b) the position-2 insert prices the ArrayList at O(n) — the slide, every later plan entry moving one slot. And the LinkedList is no rescue here: its advertised O(1) is for work at a position already held, which in practice means the ends — so an index-based insert still walks.',
              'Check, (c) the waiting list is a Queue job — the LinkedList’s Queue face or the ArrayDeque door — join at the tail and serve at the head, both ends O(1), the first-in-first-out law kept by the shape itself.',
              'Hence, (d) the ladder is a List of Integer — five boxes on the shelf — because a List of int does not exist: a type parameter is a reference type, 4.3’s two worlds standing, with the int 2,400 boxed on the way in and unboxed on the way out. The five fees total 10,400 rupees with the honest mean 2,080 — the census rides the boxes unchanged.',
            ],
            answer: '(a) ArrayList — indexed get O(1). (b) ArrayList at O(n) for the slide, and the LinkedList’s O(1) only at held positions — the ends. (c) A Queue door — both ends O(1). (d) A List of Integer, never a List of int — five boxes totalling 10,400, mean 2,080.',
          },
          {
            q: 'The dues desk builds a Map of String to Integer for the five members: Asha 2,400, Bala 1,800, Chetan 2,000, Divya 1,800, Esha 2,400. (a) Is a Map a Collection? (b) How does the for-each loop open on this desk at all? (c) What does get answer for a key that was never put? (d) The club’s archive code from the 1990s used Vector, Stack and Hashtable — name each one’s modern door and give the one-sentence refusal. (e) What do the three views hand back?',
            solution: [
              'Take the build first: five puts file the five fees — 2,400, 1,800, 2,000, 1,800, 2,400 — and the ledger the desk holds totals 10,400 rupees, the 2026 fee census.',
              'So, (a) no — a Map is not a Collection: it lives in the separate family, receiving pairs through put and answering lookups through get, never add or an iterator of its own.',
              'Now, (b) the for-each opens on a VIEW: the keySet view hands the five member names to the loop as a Set, or the entrySet view hands the pairs — the map itself is never the thing walked.',
              'Check, (c) get on an absent key answers null — the return-value honesty problem the club priced in ch. 3 and that lesson 6.3’s Optional box will carry properly; every caller must remember the check.',
              'Hence, (d) the legacy refusal. Vector gives way to ArrayList — every Vector method is synchronized, a tax a single-threaded program pays for nothing. Stack gives way to the ArrayDeque door — Stack extends Vector, so insert-anywhere operations leak into a push-and-pop discipline. Hashtable gives way to HashMap — the same tax on the map side. All three are kept for compatibility since the framework arrived, and never chosen new.',
              'Check, (e) the three views. keySet hands back the keys as a Set — unique, because keys are. values hands back the values as a plain Collection, where duplicates are welcome — two 1,800s and two 2,400s live here honestly. entrySet hands back the pairs themselves, each answering getKey and getValue.',
            ],
            answer: '(a) A Map is not a Collection. (b) Through a view — keySet or entrySet. (c) null — the problem 6.3’s Optional carries. (d) Vector → ArrayList, Stack → the ArrayDeque door, Hashtable → HashMap — synchronized taxes and the wrong bloodline, kept but never chosen. (e) keySet a Set of keys, values a Collection with duplicates welcome, entrySet the pairs.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 62 part part-jav62-a.ts
// ---------------------------------------------------------------------------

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

export const blocks63a: Block[] = [
  {
    kind: 'heading',
    text: 'The null problem — what nothing costs at the trailhead',
  },
  {
    kind: 'para',
    text: 'Think of the Sahyadri Trek Club’s oldest paperwork. It is searching. Picture the club room in Pune. The 2026 ledger is open on the desk. Every season since 2016 the committee has asked the same little questions. Who is the first guide on the roster? Who from Delhi joined first? Who carries the maintenance tier? And every season, until this lesson, the answer came back through the same fragile door. Lesson 6.1 shelved the members in collections. Lesson 6.2 streamed them through pipelines. Both lessons kept arriving at one terminal in particular: **findFirst** — the door that searches. This lesson owns the question that door forces open. And it is not a small question. What exactly does a search hand back when it finds nothing at all?',
  },
  {
    kind: 'para',
    text: 'The old Java answer was a shrug. The method just said: return null. You met the null reference in chapter 3 — a reference that names no object. And you met its sting in lesson 3.3. Ask no-object for a field or a method, and the virtual machine throws the **NullPointerException** — the famous crash. The old finder’s contract read "a Member, or null when nobody matches". But that contract lived entirely in prose. The return type said Member. The type system enforced everything about members. It enforced nothing at all about absence. A search that returns null is a contract the type system cannot see. That one sentence is the whole problem. The rest of this lesson is its cure. Hold that sentence in your pocket. The whole lesson grows out of it.',
  },
  {
    kind: 'para',
    text: 'Price the fragility honestly before fixing it. Every caller of a null-returning finder must remember the check. Compare the answer against null before touching it. And the compiler enforces none of the remembering. Can you see the danger? Forgetting does not fail at the finder’s door, where the decision was made. The null flows onward. It slips into a variable. It slips into a collection from 6.1’s census. It lands in some innocent line three methods later. Then the NullPointerException strikes. It names the victim line, never the culprit. That displacement — the crash far from the cause — is the null problem’s real price. It is why experienced teams wrote defensive checks. Checks the finder’s own author could never guarantee anybody would run.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Null return',
        def: 'The old convention for "nothing found". A method whose return type is a reference type hands back null. Legal everywhere. Visible nowhere in the type. The contract lives only in documentation.',
      },
      {
        term: 'The forgotten check',
        def: 'The caller’s job: compare a returned reference against null before using it. The compiler neither reads nor enforces it. Forget it, and the 3.3 NullPointerException is waiting at a distance.',
      },
      {
        term: 'NullPointerException',
        def: 'The 3.3 crash. You get it by dereferencing the null reference — asking no-object for a field or a method. It reports the line that asked. It never reports the line that produced the null.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'Before the box arrived, a method with nothing to return had exactly two doors. The ground texts price both honestly. Door one: throw an exception. Loud. Impossible to ignore. But exceptions are for exceptional conditions. "No guide on this roster" is a routine December answer, not a crisis. And the exception carries a stack trace as a passenger — an expensive passenger for an everyday reply. Door two: return null. Cheap and quiet. And quiet is the defect, as the last paragraph priced. Which door would you pick? What the club needed was a third door. An answer whose absence is carried in the type itself. Then the caller cannot forget to face it — even on the busiest week of the season.',
  },
  {
    kind: 'figure',
    caption: 'The absence carried — or not carried at all. Left, the null-return world. The old finder returns a Member reference or null. Every caller must remember the check. The forgotten check lets the null flow into an innocent later line. The NullPointerException strikes far from the cause. Right, the **Optional** world. The honest finder returns a box that is either **present**, holding the value, or **empty**, holding nothing. The caller cannot forget — the box must be opened before it can be used. Look left, then look right. Two worlds, one question.',
    svg: jav63AbsenceSvg(),
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The contract the compiler cannot read',
    text: 'A method’s return type is the one contract the compiler enforces. But look closely. "Returns a Member, or null when nobody matches" is two contracts wearing one type. The Member half is checked at every call site. The null half is checked nowhere. Documentation cannot save it — the compiler never reads comments. Naming conventions cannot save it either. Lesson 5.3 priced the lead- spellings that lied about intent. Until absence moves into the type itself, every caller’s check is a courtesy. And courtesies are forgotten precisely when the season is busiest and the roster is longest. A courtesy is a promise nobody signed.',
  },
  {
    kind: 'algorithm',
    title: 'The old finder — the null-return world',
    lines: [
      { code: 'static Member findGuideOrNull(List<Member> roster) {', note: 'the return type says Member — and nothing about absence' },
      { code: '  for (Member m : roster) {', note: 'the ch. 2 for-each — the iterator in disguise' },
      { code: "    if (m.tier() == 'G') {", note: 'the guide tier — one char letter' },
      { code: '      return m;', note: 'a real member — the honest case' },
      { code: '    }', note: undefined },
      { code: '  }', note: undefined },
      { code: '  return null;', note: 'the absence, smuggled inside the type' },
      { code: '}', note: undefined },
    ],
    note: 'The walk is the club’s honest loop. The tier test is honest work. The defect is the last return. null is a legal value of every reference type. So the signature carries zero information about whether this call can answer null. The contract lives in prose. And the compiler reads no prose.',
  },
  {
    kind: 'para',
    text: 'Notice how deep the defect runs. null belongs to every reference type. A Member variable can hold null. A String variable can hold null. A Trail variable can hold null too. So the type system has nothing special to say about a finder that uses null as its "nothing found" flag. The distinction between "a member" and "no member" is real to the club. To the compiler, it is invisible. The fix, when Java 8 brought it, was not to ban null from finders. It was to make absence a type of its own, with its own honest spellings. And that type is the box this lesson is named for.',
  },
  {
    kind: 'heading',
    text: 'The Optional verdict and the three factories',
  },
  {
    kind: 'para',
    text: 'The verdict, in one breath: an Optional is a container that either holds a value or is empty. Say it in the club’s plural. An Optional of Member either holds one Member reference, or it holds nothing. There is no third state. And the box never changes its mind, because the container is **immutable** — once made, it stays as it was made. A box with a value in it is said to be present, and the value is present in the box; a box with nothing in it is said to be empty. In five-year-old words: the Optional is a tiny tiffin box from the club kitchen. Hold one up. If it holds a snack, it is a present box. If it holds nothing, it is an empty box. You can see which is which. No guessing. No hidden nothing. The box never hides a nothing. That is its whole job. The ground texts describe the shape well: essentially an immutable container that can hold at most one element. And one boundary matters immediately. It is deliberately not a Collection. So it joins none of 6.1’s families — however much it resembles a one-seat ArrayList in spirit.',
  },
  {
    kind: 'para',
    text: 'The point is not the container’s cuteness. The point is that the caller cannot forget. Try to pull a Member out of an Optional of Member by accident. You cannot. The reference lives inside a box. Every door out of the box — the next sections price the full census — forces you to say what should happen when the box is empty. The null contract relied on every caller’s memory. The Optional contract relies on the caller’s choice, made openly, at a door with a name. The remembering moves from hundreds of call sites into one type the compiler checks. That is the whole trade. And that is why the verdict names honesty. The type system now carries the absence. Memory out, choice in. That is the trade in one line.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Optional',
        def: 'A container that either holds a single value or is empty. Immutable — it never changes its mind. At most one element. Deliberately not a Collection. As a return type, it announces that absence is a possible, honest outcome.',
      },
      {
        term: 'Present',
        def: 'The state of a box holding one value. The value is said to be present in the box. Every door out of the box can reach it.',
      },
      {
        term: 'Empty',
        def: 'The state of a box holding nothing. Deliberately. Visibly. On purpose. The empty box is the typed sentence "this search came back with nothing".',
      },
      {
        term: 'Factory',
        def: 'A static method that makes the box. Java offers exactly three — of, ofNullable and empty. Each has a different verdict on a null argument.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'Three **factories** — three static methods that make boxes — and the census is short enough to carry cold. **Optional.of** takes a reference and wraps it in a present box. It also refuses null at the factory door, throwing the NullPointerException on the spot. The refusal is the factory doing its job. A present box must never hold nothing. of is the strict one. **Optional.ofNullable** is the honest one. It takes a possibly-null reference. A non-null answer is wrapped as present. And null? Quietly absorbed into the empty box. No exception. No caller-side check. No memory burden. **Optional.empty** takes no argument at all. It is the explicit absence — the box that holds nothing on purpose, made in one word. Three doors, three rules. The exams ask them apart — and so does the club.',
  },
  {
    kind: 'algorithm',
    title: 'The three factories — three ways to make a box',
    lines: [
      { code: 'Optional<Member> madeBox = Optional.of(asha);', note: 'present — the strict factory refuses null at its door' },
      { code: 'Optional<Member> deskBox = Optional.ofNullable(desk.lookup("Asha"));', note: 'the honest one — a desk miss arrives as the empty box' },
      { code: 'Optional<Member> nobodyBox = Optional.empty();', note: 'the explicit absence — no argument, no value, no doubt' },
    ],
    note: 'The desk is the club’s name-lookup service. Hand it a name. It answers a Member reference — or null, when the name is not on the 2026 roster. The old contract, exactly as it was. ofNullable is the door built for that boundary. Whatever the desk says, the caller receives an honest box and never a bare null.',
  },
  {
    kind: 'table',
    caption: 'The factory census. What each door takes, and what each does with a null argument. The exams ask this three-way split cold.',
    head: ['Factory', 'The call takes', 'A non-null reference becomes', 'A null reference becomes'],
    rows: [
      ['Optional.of', 'a reference', 'a present box holding it', 'a factory-door NullPointerException'],
      ['Optional.ofNullable', 'a possibly-null reference', 'a present box holding it', 'the empty box — the honest absorption'],
      ['Optional.empty', 'no argument', 'nothing — it never takes a value', 'nothing — it never takes a value'],
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Factory recognition — the standing OCA/OCP split',
    text: 'The registers drill the three-way split until it is reflex. of plus null is the factory-door crash. The strict factory refuses. ofNullable plus null is the empty box. The honest absorption. empty takes no argument at all. So it can neither refuse nor absorb anything. The classic trap swaps the first two. The difference between them is exactly one null. Two more verdicts travel with the census. Never pass null to of on purpose — the crash is the factory policing its own contract. And never return null from an Optional-returning method. That smuggles the old problem back inside the new contract. It defeats the box’s whole purpose.',
  },
  {
    kind: 'para',
    text: 'Think of the sign-up desk. The volunteer types a name. What can the desk promise? How does the club choose between the factories? Ask what you can prove at the point of wrapping. Case one: the value was just found. The loop is holding a member that matched the tier test. You can prove it non-null. So Optional.of states that proof loudly. Case two: the value arrives from a boundary you do not control. A lookup. A file read. A map get. Now null is a live possibility. ofNullable is the honest door. It absorbs the possibility instead of throwing it back. Case three: absence is the finding itself. The search genuinely found nothing. Then the method returns Optional.empty directly, in one explicit word. Strict where you can prove. Honest where you cannot. Explicit when nothing is the answer.',
  },
  {
    kind: 'para',
    text: 'Now the finder itself can be rewritten honestly. Where the old door returned a Member or null, the new door returns an Optional of Member. The walk is the same. The tier test is the same. Only the returns change shape. A match comes back wrapped by the strict factory. The end of the loop comes back as the explicit absence. Every caller now faces a box. And the compiler guarantees the facing. Nothing else moves. That is the quiet of a good fix.',
  },
  {
    kind: 'algorithm',
    title: 'The honest finder — the Optional-returning door',
    lines: [
      { code: 'static Optional<Member> findGuide(List<Member> roster) {', note: 'the return type now carries the absence' },
      { code: '  for (Member m : roster) {', note: 'the same walk as the old door' },
      { code: "    if (m.tier() == 'G') {", note: 'the same tier test' },
      { code: '      return Optional.of(m);', note: 'present — the factory guards the way in' },
      { code: '    }', note: undefined },
      { code: '  }', note: undefined },
      { code: '  return Optional.empty();', note: 'the explicit absence — never null' },
      { code: '}', note: undefined },
    ],
    note: 'Two lines changed against the old finder — the signature and the two returns. Yet every caller in the club changes shape with it. The compiler now forces the question the old contract only hoped someone would ask. What should happen when the box comes back empty?',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Immutable now, thread-safe later — the ch. 7 doorstep',
    text: 'The box never changes its mind. Present stays present. Empty stays empty. No method mutates the container. That immutability is doing quiet work today. An honest box can be shared, cached and passed around without defensive copies. It will do louder work in chapter 7. There, the concurrency lesson prices visibility and safe publication. An object that cannot change after construction is the easiest thing in the world to share between threads. Remember the shape. The memory model will cash it. A box that cannot change is a box two people can share without arguing.',
  },
  {
    kind: 'para',
    text: 'The finder above walks the roster the 6.1 way, with the for-each loop. But lesson 6.2 already built the better walk. Its name is this lesson’s door. The streams chapter ended its pipelines in terminals. And the search-shaped terminal, findFirst, was built knowing this lesson was coming. It does not return a Member. It does not return null. It returns the box. The three searches that open the next section walk out of 6.2’s door. Each comes back carrying a different verdict in the same honest shape: present, present, and empty.',
  },
]

// ---------------------------------------------------------------------------
// seat 63 part part-jav63-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE FINDFIRST WALK: the roster in insertion order   */
/* with the first guide (Asha) and the first Delhi member (Divya)      */
/* marked, and the tier-Z search landing in the empty box.              */
/* ------------------------------------------------------------------ */

function jav63FindFirstSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 820 576" role="img" aria-label="The findFirst walks. The roster in insertion order: Asha, Pune, tier G, fee 2,400; Bala, Nashik, tier T, fee 1,800; Chetan, Pune, tier M, fee 2,000; Divya, Delhi, tier T, fee 1,800; Esha, Delhi, tier G, fee 2,400. Search 1 filters tier G and stops at Asha, the first of the two guides. Search 2 filters city Delhi, refuses Asha, Bala and Chetan, and stops at Divya — the fourth member is the first from Delhi. Search 3 filters tier Z, matches nobody, and hands back Optional.empty — not null, not an exception.">`)
  parts.push(`<defs><marker id="jav63bArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#334155"/></marker></defs>`)
  parts.push(`<text x="410" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the findFirst walks — three searches, three boxes</text>`)
  // the roster, insertion order
  const roster = [
    { name: 'Asha', l1: 'Pune', l2: 'G · fee 2,400' },
    { name: 'Bala', l1: 'Nashik', l2: 'T · fee 1,800' },
    { name: 'Chetan', l1: 'Pune', l2: 'M · fee 2,000' },
    { name: 'Divya', l1: 'Delhi', l2: 'T · fee 1,800' },
    { name: 'Esha', l1: 'Delhi', l2: 'G · fee 2,400' },
  ]
  for (let i = 0; i < roster.length; i++) {
    const x = 24 + i * 152
    const cx = x + 71
    parts.push(`<rect x="${x}" y="44" width="142" height="92" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
    parts.push(`<text x="${cx}" y="68" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">${roster[i].name}</text>`)
    parts.push(`<text x="${cx}" y="92" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${roster[i].l1}</text>`)
    parts.push(`<text x="${cx}" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${roster[i].l2}</text>`)
  }
  // the search badges: 1 on Asha (first guide), 2 on Divya (first Delhi)
  parts.push(`<circle cx="152" cy="58" r="12" fill="#2563eb"/>`)
  parts.push(`<text x="152" y="62" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">1</text>`)
  parts.push(`<circle cx="608" cy="58" r="12" fill="#7c3aed"/>`)
  parts.push(`<text x="608" y="62" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">2</text>`)
  parts.push(`<text x="410" y="156" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">no member of the five carries tier Z — the third search matches nobody</text>`)
  // the three walk lanes
  const lanes = [
    {
      y: 170, dash: false,
      s1: 'search 1 — the guide tier', s2: 'the filter keeps tier G', s3: 'the terminal: findFirst',
      r1: 'the box: present', r2: 'holds Asha — the first guide', r3: 'Pune · G · fee 2,400',
      v1: 'the roster order holds —', v2: 'Asha walks out first; Esha', v3: 'waits behind, also a guide',
    },
    {
      y: 280, dash: false,
      s1: 'search 2 — home city Delhi', s2: 'the filter keeps Delhi', s3: 'the terminal: findFirst',
      r1: 'the box: present', r2: 'holds Divya — first from Delhi', r3: 'Pune · Nashik · Pune · Delhi',
      v1: 'the fourth is first —', v2: 'Asha, Bala and Chetan precede;', v3: 'none of the three is Delhi',
    },
    {
      y: 390, dash: true,
      s1: 'search 3 — the tier-Z hunt', s2: 'the filter keeps nobody', s3: 'the terminal: findFirst',
      r1: 'the box: empty', r2: 'Optional.empty — no match', r3: 'not null, not an exception',
      v1: 'the empty verdict —', v2: 'the count of matches is 0,', v3: 'and the box says so honestly',
    },
  ]
  for (const lane of lanes) {
    parts.push(`<rect x="24" y="${lane.y}" width="250" height="88" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
    parts.push(`<text x="149" y="${lane.y + 24}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">${lane.s1}</text>`)
    parts.push(`<text x="149" y="${lane.y + 44}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${lane.s2}</text>`)
    parts.push(`<text x="149" y="${lane.y + 64}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${lane.s3}</text>`)
    parts.push(`<line x1="274" y1="${lane.y + 44}" x2="318" y2="${lane.y + 44}" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63bArrow)"/>`)
    const rStroke = lane.dash ? '#94a3b8' : '#059669'
    const rDash = lane.dash ? ' stroke-dasharray="6 4"' : ''
    parts.push(`<rect x="322" y="${lane.y}" width="250" height="88" rx="8" fill="#e2e8f0" stroke="${rStroke}" stroke-width="2.0"${rDash}/>`)
    const rTitle = lane.dash ? '#64748b' : '#059669'
    parts.push(`<text x="447" y="${lane.y + 24}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="${rTitle}">${lane.r1}</text>`)
    parts.push(`<text x="447" y="${lane.y + 44}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${lane.r2}</text>`)
    parts.push(`<text x="447" y="${lane.y + 64}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${lane.r3}</text>`)
    parts.push(`<text x="698" y="${lane.y + 30}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#334155">${lane.v1}</text>`)
    parts.push(`<text x="698" y="${lane.y + 50}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${lane.v2}</text>`)
    parts.push(`<text x="698" y="${lane.y + 70}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${lane.v3}</text>`)
  }
  // the law strip
  parts.push(`<rect x="24" y="496" width="772" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="410" y="518" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">findFirst never hands back a bare reference — it hands back a box</text>`)
  parts.push(`<text x="410" y="540" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">a present box for the first match, the empty box when nothing matches</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks63b: Block[] = [
  {
    kind: 'heading',
    text: 'The findFirst walks — three searches, three boxes',
  },
  {
    kind: 'para',
    text: 'Which shelf does a search belong on? Think, then read on. Lesson 6.2’s census sorted the terminals into two shelves. Shelf one: the terminals that always have an answer. count answered 5 on the whole roster. Shelf two: the terminals that can come back empty-handed. The search-shaped terminal is findFirst. It lives on the second shelf by design. It returns an Optional of whatever the stream carries. The laziness verdict still governs underneath. The pipeline is a recipe, not a computation. Nothing runs until the terminal. And findFirst is the switch that runs the recipe only as far as the first match. Then it stops. So the club’s searches now have an honest ending. Not a bare reference. Not a null. A box whose state is the answer’s honesty.',
  },
  {
    kind: 'algorithm',
    title: 'The first-guide search — 6.2’s door, 6.3’s box',
    lines: [
      { code: 'Optional<Member> firstGuide =', note: 'the terminal’s answer is a box, not a bare reference' },
      { code: '    roster.stream()', note: 'the ArrayList of 5 becomes the source' },
      { code: "        .filter(m -> m.tier() == 'G')", note: 'keeps the two guides — Asha and Esha' },
      { code: '        .findFirst();', note: 'the search terminal — stops at the first match' },
    ],
    note: 'The box comes back present, holding Asha — 34, Pune, tier G, fee 2,400. And it is the roster order, not luck, that decides which guide walks out first. Esha, the other guide with the same 2,400-rupee year, is never even visited. The walk stops at the first match the encounter order offers.',
  },
  {
    kind: 'para',
    text: 'Walk the first search slowly. Every later walk repeats its shape. The roster is an ArrayList, and 6.1’s List law holds. Insertion order survives every walk: Asha, Bala, Chetan, Divya, Esha, forever. The filter keeps the two members whose tier letter is G. That is the same guides filter 6.2 priced at 2 of 5, with fees 4,800. The terminal walks that filtered stream in **encounter order** — the order the stream meets its elements — and stops at the first one: Asha. The box comes back present, holding the guide Asha. Her fee 2,400 and her city Pune ride inside. The honest sentence reads: the first tier-G guide is Asha, because the roster order says so. Count on your fingers if it helps. The club does.',
  },
  {
    kind: 'para',
    text: 'The second search looks for the first member from Delhi. Its walk is longer — and that is the lesson inside it. Watch the encounter order offer one member at a time. Asha: Pune — refused. Bala: Nashik — refused. Chetan: Pune — refused. Then Divya: Delhi — matched. The walk stops. The box comes back present, holding Divya, 25, Delhi, tier T, fee 1,800. The fourth member is the first from Delhi. Esha is also from Delhi — and she never gets a turn. findFirst answers "first in the encounter order", never "the only one". A reader who forgets that will write code assuming Divya is the club’s only Delhi member. The box never claimed it. Neither should the caller. Try it yourself before the code runs. Predict, then check.',
  },
  {
    kind: 'para',
    text: 'The third search hunts a tier-Z member. That is a tier the club invented for the search, because no member of 2026 carries it. The filter keeps nobody. The count of the same filtered stream is 0. And findFirst, faced with an empty filtered stream, does the honest thing. It returns Optional.empty. Not null — the terminal never returns the null reference. Not an exception — nothing failed. The search worked perfectly and found nothing. That is a normal, expected, typed outcome. This is the empty pipeline verdict. It is worth saying twice, because the old world offered only two shapes here: null or crash. The empty box is a third shape. A value of a type. A box the caller can hold, pass along, and question. And findFirst is not alone. The max and average terminals return boxes too. That is why 6.2’s honest mean 2,080 lived inside an **OptionalDouble** — the double world’s own box — all along, waiting for this lesson to name it. Say it once more, slowly: the search found nothing, and nothing is an answer.',
  },
  {
    kind: 'figure',
    caption: 'The findFirst walks. The roster holds its insertion order — Asha, Bala, Chetan, Divya, Esha. Search 1 (tier G) stops at Asha, the first of the two guides, fee 2,400. Search 2 (city Delhi) refuses Asha, Bala and Chetan — Pune, Nashik, Pune — and stops at Divya. The fourth is first. Search 3 (tier Z) matches nobody, and the terminal hands back Optional.empty — not null, not an exception.',
    svg: jav63FindFirstSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. Send three searches through findFirst — predict the box each brings back',
    steps: [
      'Take the roster in the order the ArrayList keeps — Asha, Bala, Chetan, Divya, Esha — and send the first search through 6.2’s door: the stream filtered on the guide tier, ended in findFirst. The filter keeps two of the five, Asha and Esha. The walk meets Asha first. So the box comes back present, holding Asha: 34, Pune, tier G, fee 2,400.',
      'So, predict before running anything. The box is present. Its single value is the guide Asha. Her 2,400-rupee year and her Pune membership ride inside the box. Esha — the other guide, with the other 2,400-rupee year — is never visited. findFirst stops at the first match the encounter order offers.',
      'Now, send the Delhi search through. The filter keeps members from Delhi. The walk refuses three in a row — Asha from Pune, Bala from Nashik, Chetan from Pune. Then it meets Divya, the fourth member, from Delhi. The box comes back present, holding Divya: 25, Delhi, tier T, fee 1,800. The fourth is first. And Esha’s Delhi membership never gets its turn.',
      'Check the remaining two hunts. The tier-M search refuses Asha and Bala, then meets Chetan, 41, Pune, tier M, fee 2,000 — a present box holding the first maintenance-tier member. The tier-Z search meets nobody at all. The filter keeps nothing. The count of the same filtered stream is 0. And findFirst hands back the empty box.',
      'Hence the three verdicts, all in one shape: present holding Asha, present holding Divya, and empty. No null anywhere. No exception anywhere. And every caller of every one of the searches faces the same honest question. Which door out of the box?',
    ],
    answer: 'The guide search returns a present box holding Asha (Pune, fee 2,400). The Delhi search returns a present box holding Divya (Delhi, fee 1,800) — the fourth member is the first from Delhi. The tier-M hunt holds Chetan (Pune, fee 2,000). And the tier-Z hunt returns Optional.empty — the empty verdict, not null and not an exception.',
  },
  {
    kind: 'table',
    caption: 'The four walks of the season. The filter, the walk in roster order, and the box each returns. Every box is predictable before the program runs.',
    head: ['Search', 'The filter keeps', 'The walk, in roster order', 'The box comes back'],
    rows: [
      ['the first guide', 'tier G — Asha and Esha', 'Asha matches; the walk stops', 'present — holds Asha (Pune, fee 2,400)'],
      ['the first Delhi member', 'city Delhi — Divya and Esha', 'Asha Pune, Bala Nashik, Chetan Pune refused; Divya matches', 'present — holds Divya (Delhi, fee 1,800)'],
      ['the first tier-M member', 'tier M — Chetan alone', 'Asha and Bala refused; Chetan matches', 'present — holds Chetan (Pune, fee 2,000)'],
      ['the first tier-Z member', 'nobody — no member carries tier Z', 'five refusals, no match anywhere', 'empty — Optional.empty, not null'],
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The early stop — laziness priced on the guide search',
    text: 'The laziness census of 6.2 said intermediates do nothing until the terminal runs. findFirst sharpens that verdict at the far end. Once the walk meets Asha, the terminal stops pulling. Esha is never offered to the filter. Never tested. Never visited. On a five-member roster the saving is nothing. On the club’s full ten-season archive, it is the difference between reading one ledger page and reading the whole cabinet. Remember this shape. A short-circuiting terminal asks the source for exactly as many elements as it needs. And the encounter order decides which ones.',
  },
  {
    kind: 'para',
    text: 'Why did the stream library choose boxes for these terminals at all? Because the alternatives were the two old doors. And 6.2’s terminals would have had to pick one. count always answers. An empty stream has a count: 0. So count returns a long. sum always answers on numbers. 0 for an empty numeric stream. So sum returns a number. But findFirst on an empty stream has no honest member to return. max has no honest maximum. average has no honest mean of nothing. Those terminals return boxes. So the empty case is typed, carried, and impossible to mistake for an answer. The design split is itself a lesson. Box exactly where absence is possible. Plain value exactly where it is not. That is the rule, and the library never breaks it.',
  },
  {
    kind: 'heading',
    text: 'The consumption census — the doors out of the box',
  },
  {
    kind: 'para',
    text: 'A box in hand is a question. The answer is a census. Java’s Optional offers a small, stable set of doors. And the club prices them the way it prices everything. What does each door do with a present box? What does the same door do with an empty one? The asking doors are **isPresent** and **isEmpty** — boolean doors that answer true or false. isEmpty is the newer spelling; it arrived with Java 11. The consumer door is **ifPresent** — a lambda that rides the presence; the empty box skips it. The fallback doors are **orElse** and **orElseGet** — doors that hand a ready answer back when the box is empty. The exception door is **orElseThrow** — the door that refuses the empty box with a chosen exception. And the riding doors — **map** and **flatMap** — carry the value through a transform without ever leaving the box world. The next lesson section walks each door on the pinned walks. The figure overleaf draws the whole board at once. Every door gets its own walk below. Take them one at a time.',
  },
  {
    kind: 'algorithm',
    title: 'The asking doors and the consumer door',
    lines: [
      { code: 'Optional<Member> m = findGuide(roster);', note: 'a box in hand — the census question begins' },
      { code: 'if (m.isPresent()) {', note: 'the asking door — true when the box holds a value' },
      { code: '  board.assign(m.get());', note: 'the unwrap — legal only after the ask' },
      { code: '}', note: undefined },
      { code: 'if (m.isEmpty()) {', note: 'the Java 11 asking door — the same fact from below' },
      { code: '  board.callStandby();', note: 'the empty branch, spelled honestly' },
      { code: '}', note: undefined },
      { code: 'm.ifPresent(g -> board.assign(g));', note: 'the consumer door — no ask, no unwrap, no leak' },
    ],
    note: 'The third spelling is the craft answer. ifPresent takes 4.2’s **Consumer** — a lambda handed the value, returning nothing. It runs when the box is present. It is skipped silently when the box is empty. The null check has vanished. Why? There is no null to check. The box itself carries the branch.',
  },
  {
    kind: 'para',
    text: 'Price the asking doors honestly. They are the ones every beginner reaches for first. isPresent answers true when the box holds a value. isEmpty answers true when it holds nothing. The two spellings partition the states. Java 11 brought the second, so the empty case could be asked about directly, not as a negation. They work. But the ground texts add a counsel, and the club adopts it. The asking doors are a safety valve, not a residence. Many isPresent-and-get pairs are better written as ifPresent, orElse, orElseThrow — the specialized doors. The specialized door names the intent. It shortens the code. It cannot forget the empty branch. When you find yourself writing the third isPresent in one method, stop. Ask which door you were actually trying to open. A question is cheap. A home is not.',
  },
  {
    kind: 'para',
    text: 'The fallback doors deserve the census’s closest look. They differ by one letter — and by a whole price. orElse takes a value. A ready fallback, built before the call runs. orElseGet takes 4.2’s **Supplier** — a recipe with no arguments that produces a value when asked. And it is asked only when the box is empty. Both doors hand back the box’s value when the box is present. Both hand back a fallback when it is empty. The difference is when the fallback gets built. One letter. One price tag. Do not mix them up. On the club’s two pinned walks — Chetan found, tier-Z not found — the difference becomes a ledger. And the next section prices it to the rupee.',
  },
  {
    kind: 'algorithm',
    title: 'The fallback doors — the one-letter, whole-price split',
    lines: [
      { code: 'Member leadA = m.orElse(standbyMember);', note: 'a ready value — built before the call, every call' },
      { code: 'Member leadB = m.orElseGet(() -> desk.standby());', note: 'a supplier — run only when the box is empty' },
    ],
    note: 'Both lines hand back Chetan when the tier-M box is present. Both hand back the standby when the tier-Z box is empty. The difference is not the answer. It is the building of it. The illustration that opens the next section runs the full four-case ledger on exactly these two doors.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'findFirst',
        def: 'The search-shaped terminal of 6.2. It ends a pipeline with a box. Present: the first match in encounter order. Empty: the filter matched nobody.',
      },
      {
        term: 'Encounter order',
        def: 'The order a stream walks its source. The roster’s ArrayList keeps insertion order — Asha, Bala, Chetan, Divya, Esha. So the first match is the first in roster order.',
      },
      {
        term: 'ifPresent',
        def: 'The consumer door. It hands the box’s value to a lambda when present. It skips the lambda entirely when the box is empty. The null check, rewritten as a branch the box carries.',
      },
      {
        term: 'orElse',
        def: 'The fallback door that takes a value. The caller’s ready answer for the empty case, built before the call, whatever the box’s state — the eager price.',
      },
      {
        term: 'orElseGet',
        def: 'The fallback door that takes 4.2’s Supplier — a deferred recipe the box runs only when it is empty. Same answers as orElse. Different price for the present box.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'Two doors of the census remain. Both belong to the next section. The exception door, orElseThrow, reopens 5.1’s exception classes in a new role. Not the crash of a forgotten check — a chosen refusal the caller names in advance. And the riding doors, map and flatMap, answer a question the club has not yet dared ask. What happens when a search’s answer must itself go through another search? The board overleaf draws all the doors on one panel. Then the lesson walks them in earnest. Two doors left. Ready?',
  },
]

// ---------------------------------------------------------------------------
// seat 63 part part-jav63-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE CONSUMPTION BOARD: the two states of the box   */
/* (present holding Chetan, empty from the tier-Z walk) and the      */
/* doors out — ask, consume, fall back, throw, ride.                    */
/* ------------------------------------------------------------------ */

function jav63BoardSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 820 552" role="img" aria-label="The consumption board. Left, the two states of the box: present — the tier-M search holds Chetan, the first tier-M member — and empty — the tier-Z search holds nothing. Right, the doors out of the box: the asking doors isPresent and isEmpty; the consumer door ifPresent; the fallback doors orElse and orElseGet; the exception door orElseThrow; and the riding doors map and flatMap. Every door respects the emptiness; none hands back a bare reference unprompted.">`)
  parts.push(`<defs><marker id="jav63cArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#334155"/></marker></defs>`)
  parts.push(`<text x="410" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the consumption board — the doors out of the box</text>`)
  // left — the two states
  parts.push(`<rect x="24" y="60" width="226" height="110" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="2.0"/>`)
  parts.push(`<text x="137" y="84" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">present</text>`)
  parts.push(`<text x="137" y="108" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">holds the value —</text>`)
  parts.push(`<text x="137" y="130" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the tier-M search</text>`)
  parts.push(`<text x="137" y="152" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">hands back Chetan</text>`)
  parts.push(`<rect x="24" y="190" width="226" height="110" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2.0" stroke-dasharray="6 4"/>`)
  parts.push(`<text x="137" y="214" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#64748b">empty</text>`)
  parts.push(`<text x="137" y="238" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">holds nothing —</text>`)
  parts.push(`<text x="137" y="260" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the tier-Z search</text>`)
  parts.push(`<text x="137" y="282" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">hands back the empty box</text>`)
  parts.push(`<text x="137" y="330" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">the caller chooses a door —</text>`)
  parts.push(`<text x="137" y="350" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the emptiness is respected</text>`)
  // the board of doors
  parts.push(`<rect x="300" y="44" width="496" height="412" rx="10" fill="none" stroke="#334155" stroke-width="1.5"/>`)
  parts.push(`<text x="548" y="68" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the doors out of the box — the consumption census</text>`)
  const doors = [
    { y: 84, stroke: '#2563eb', title: 'isPresent · isEmpty', detail: 'the asking doors — boolean answers; isEmpty arrived with Java 11' },
    { y: 158, stroke: '#059669', title: 'ifPresent', detail: 'the consumer door — the lambda rides the presence; empty skips it' },
    { y: 232, stroke: '#d97706', title: 'orElse · orElseGet', detail: 'the fallback doors — a ready value, or a supplier run when empty' },
    { y: 306, stroke: '#dc2626', title: 'orElseThrow', detail: 'the exception door — your own exception, thrown only when empty' },
    { y: 380, stroke: '#7c3aed', title: 'map · flatMap', detail: 'the riding doors — a transform rides the presence; flatMap flattens' },
  ]
  for (const d of doors) {
    parts.push(`<rect x="324" y="${d.y}" width="448" height="62" rx="8" fill="#e2e8f0" stroke="${d.stroke}" stroke-width="1.5"/>`)
    parts.push(`<text x="344" y="${d.y + 24}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="${d.stroke}">${d.title}</text>`)
    parts.push(`<text x="344" y="${d.y + 46}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${d.detail}</text>`)
  }
  parts.push(`<line x1="254" y1="115" x2="296" y2="115" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63cArrow)"/>`)
  parts.push(`<line x1="254" y1="245" x2="296" y2="245" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63cArrow)"/>`)
  // the law strip
  parts.push(`<rect x="24" y="472" width="772" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="410" y="494" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">ask, ride, fall back, or throw — every door out of the box respects the emptiness</text>`)
  parts.push(`<text x="410" y="516" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">no door hands back a bare reference unless the caller chose that door</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE OR-ELSE FALLBACK LADDER: the tier-M walk      */
/* (present Chetan, fallback built anyway) versus the tier-Z walk     */
/* (empty, the fallback handed back).                                   */
/* ------------------------------------------------------------------ */

function jav63OrElseLadderSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 820 452" role="img" aria-label="The orElse fallback ladder. Top lane, the tier-M search: the box comes back present, holding Chetan, yet the orElse fallback plate was built anyway — the eager price, paid on every call — and Chetan is handed back. Bottom lane, the tier-Z search: the box comes back empty, and the fallback is exactly what the door is for — the caller receives the fallback value, never null. The law strip: orElse pays for its fallback on every call, present or empty; orElseGet builds it only when the box is empty.">`)
  parts.push(`<defs><marker id="jav63dArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#334155"/></marker></defs>`)
  parts.push(`<text x="410" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the orElse fallback ladder — two walks, one door, two prices</text>`)
  // lane 1 — tier M, present
  parts.push(`<text x="410" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#d97706">the eager price — the fallback plate is built even though the box is full</text>`)
  parts.push(`<rect x="24" y="84" width="180" height="84" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="114" y="108" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">the search: tier M</text>`)
  parts.push(`<text x="114" y="128" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">filter + findFirst</text>`)
  parts.push(`<text x="114" y="148" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the walk meets Chetan</text>`)
  parts.push(`<line x1="204" y1="126" x2="228" y2="126" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63dArrow)"/>`)
  parts.push(`<rect x="232" y="84" width="170" height="84" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="2.0"/>`)
  parts.push(`<text x="317" y="108" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">the box: present</text>`)
  parts.push(`<text x="317" y="128" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">holds Chetan —</text>`)
  parts.push(`<text x="317" y="148" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">M · fee 2,000</text>`)
  parts.push(`<line x1="402" y1="126" x2="426" y2="126" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63dArrow)"/>`)
  parts.push(`<rect x="430" y="84" width="180" height="84" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`)
  parts.push(`<text x="520" y="108" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#d97706">orElse</text>`)
  parts.push(`<text x="520" y="128" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the fallback door —</text>`)
  parts.push(`<text x="520" y="148" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">a value, built already</text>`)
  parts.push(`<line x1="610" y1="126" x2="634" y2="126" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63dArrow)"/>`)
  parts.push(`<rect x="638" y="84" width="158" height="84" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="2.0"/>`)
  parts.push(`<text x="717" y="108" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">hands back Chetan</text>`)
  parts.push(`<text x="717" y="128" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the fallback unused,</text>`)
  parts.push(`<text x="717" y="148" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">but built anyway</text>`)
  // lane 2 — tier Z, empty
  parts.push(`<text x="410" y="240" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">the empty walk — the fallback is exactly what the door is for</text>`)
  parts.push(`<rect x="24" y="252" width="180" height="84" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="114" y="276" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">the search: tier Z</text>`)
  parts.push(`<text x="114" y="296" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">filter + findFirst</text>`)
  parts.push(`<text x="114" y="316" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the walk meets nobody</text>`)
  parts.push(`<line x1="204" y1="294" x2="228" y2="294" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63dArrow)"/>`)
  parts.push(`<rect x="232" y="252" width="170" height="84" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2.0" stroke-dasharray="6 4"/>`)
  parts.push(`<text x="317" y="276" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#64748b">the box: empty</text>`)
  parts.push(`<text x="317" y="296" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">Optional.empty —</text>`)
  parts.push(`<text x="317" y="316" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">nothing matched</text>`)
  parts.push(`<line x1="402" y1="294" x2="426" y2="294" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63dArrow)"/>`)
  parts.push(`<rect x="430" y="252" width="180" height="84" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`)
  parts.push(`<text x="520" y="276" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#d97706">orElse</text>`)
  parts.push(`<text x="520" y="296" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the fallback door —</text>`)
  parts.push(`<text x="520" y="316" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the plate is needed now</text>`)
  parts.push(`<line x1="610" y1="294" x2="634" y2="294" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63dArrow)"/>`)
  parts.push(`<rect x="638" y="252" width="158" height="84" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="2.0"/>`)
  parts.push(`<text x="717" y="276" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#d97706">hands back</text>`)
  parts.push(`<text x="717" y="296" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the fallback value —</text>`)
  parts.push(`<text x="717" y="316" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">never null</text>`)
  // the law strip
  parts.push(`<rect x="24" y="372" width="772" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="410" y="394" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">orElse pays for its fallback on every call — present box or empty</text>`)
  parts.push(`<text x="410" y="416" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">orElseGet builds it only when the box is empty — the supplier is 4.2’s deferred door</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE FLATMAP COLLAPSE: map nests a box-returning   */
/* transform; flatMap collapses one level; the empty desk rides       */
/* through unchanged.                                                  */
/* ------------------------------------------------------------------ */

function jav63FlatMapCollapseSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 820 532" role="img" aria-label="The flatMap collapse. Top row, with map: the guide search box holds Asha; the trail desk answers with a box of its own; and map wraps that box in another — a box holding a box, the nest. Middle row, with flatMap: the same search, the same desk, but the box the desk returns becomes the box you hold — one level, collapsed. Bottom row, the empty desk: the desk answers empty, and the collapse carries the absence through — the caller holds one empty box, not a present box holding an empty one.">`)
  parts.push(`<defs><marker id="jav63eArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#334155"/></marker></defs>`)
  parts.push(`<text x="410" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the flatMap collapse — the nested box flattened one level</text>`)
  // row 1 — the nest with map
  parts.push(`<text x="410" y="54" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">with map — the transform returns a box, and map wraps that box in another</text>`)
  parts.push(`<rect x="24" y="66" width="200" height="96" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="124" y="88" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">the search box</text>`)
  parts.push(`<text x="124" y="110" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">present — holds Asha</text>`)
  parts.push(`<text x="124" y="130" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the first guide</text>`)
  parts.push(`<line x1="224" y1="114" x2="276" y2="114" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63eArrow)"/>`)
  parts.push(`<rect x="280" y="66" width="200" height="96" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="380" y="88" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">the trail desk’s box</text>`)
  parts.push(`<text x="380" y="110" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">present — holds</text>`)
  parts.push(`<text x="380" y="130" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the assigned trail</text>`)
  parts.push(`<line x1="480" y1="114" x2="532" y2="114" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63eArrow)"/>`)
  parts.push(`<rect x="536" y="62" width="260" height="108" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="2.0"/>`)
  parts.push(`<text x="666" y="82" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">the nest — a box holding a box</text>`)
  parts.push(`<rect x="560" y="94" width="212" height="60" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="666" y="118" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the inner box —</text>`)
  parts.push(`<text x="666" y="138" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">holds the assigned trail</text>`)
  // row 2 — the collapse with flatMap
  parts.push(`<text x="410" y="192" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">with flatMap — the box the desk returns becomes the box you hold</text>`)
  parts.push(`<rect x="24" y="202" width="200" height="96" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="124" y="224" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">the search box</text>`)
  parts.push(`<text x="124" y="246" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">present — holds Asha</text>`)
  parts.push(`<text x="124" y="266" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the first guide</text>`)
  parts.push(`<line x1="224" y1="250" x2="276" y2="250" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63eArrow)"/>`)
  parts.push(`<rect x="280" y="202" width="200" height="96" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="380" y="224" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">the trail desk’s box</text>`)
  parts.push(`<text x="380" y="246" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">present — holds</text>`)
  parts.push(`<text x="380" y="266" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the assigned trail</text>`)
  parts.push(`<line x1="480" y1="250" x2="532" y2="250" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63eArrow)"/>`)
  parts.push(`<rect x="536" y="202" width="260" height="96" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="2.0"/>`)
  parts.push(`<text x="666" y="228" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">one box</text>`)
  parts.push(`<text x="666" y="250" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">holds the assigned trail</text>`)
  parts.push(`<text x="666" y="270" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the nest flattened away</text>`)
  // row 3 — the empty desk
  parts.push(`<text x="410" y="328" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#64748b">the empty desk — the absence rides the collapse unchanged</text>`)
  parts.push(`<rect x="24" y="338" width="200" height="96" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="124" y="360" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">the search box</text>`)
  parts.push(`<text x="124" y="382" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">present — holds Chetan</text>`)
  parts.push(`<text x="124" y="402" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the first tier-M</text>`)
  parts.push(`<line x1="224" y1="386" x2="276" y2="386" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63eArrow)"/>`)
  parts.push(`<rect x="280" y="338" width="200" height="96" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2.0" stroke-dasharray="6 4"/>`)
  parts.push(`<text x="380" y="360" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#64748b">the trail desk’s box</text>`)
  parts.push(`<text x="380" y="382" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">empty — no assignment</text>`)
  parts.push(`<text x="380" y="402" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the desk found nothing</text>`)
  parts.push(`<line x1="480" y1="386" x2="532" y2="386" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63eArrow)"/>`)
  parts.push(`<rect x="536" y="338" width="260" height="96" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2.0" stroke-dasharray="6 4"/>`)
  parts.push(`<text x="666" y="364" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#64748b">one empty box</text>`)
  parts.push(`<text x="666" y="386" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the desk’s absence rides</text>`)
  parts.push(`<text x="666" y="406" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">through, still empty</text>`)
  // the law strip
  parts.push(`<rect x="24" y="452" width="772" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="410" y="474" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">map wraps whatever the transform returns — a box-returning transform nests</text>`)
  parts.push(`<text x="410" y="496" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">flatMap collapses one level — the desk’s box becomes the box you hold</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks63c: Block[] = [
  {
    kind: 'figure',
    caption: 'The consumption board. Left, the two states of the box — present (the tier-M search holds Chetan) and empty (the tier-Z search holds nothing). Right, the doors out: the asking doors isPresent and isEmpty; the consumer door ifPresent; the fallback doors orElse and orElseGet; the exception door orElseThrow; and the riding doors map and flatMap. Every door respects the emptiness. None hands back a bare reference unprompted.',
    svg: jav63BoardSvg(),
  },
  {
    kind: 'para',
    text: 'The exception door deserves its own walk. It is where 5.1’s exception classes come back in a new role. orElseThrow says: the empty box is not acceptable here. When it happens, refuse — with an exception I name. The door takes a supplier — an exception factory, in the ground’s exact phrase. So the exception object is built only at the moment it is thrown, never on every call. That is the same deferral orElseGet uses for values, spent here on failures. Write it on the guide search, and an empty roster refuses with the club’s own IllegalStateException. Call the door with no argument at all, and it throws the NoSuchElementException. That is the same exception a blind unwrap throws. And that kinship is the warning at the heart of the honesty close below. A refusal you chose is not a crash. That difference matters.',
  },
  {
    kind: 'algorithm',
    title: 'The exception door — 5.1’s classes reborn',
    lines: [
      { code: 'Member lead = m.orElseThrow(', note: 'the exception door — the empty box refuses here' },
      { code: '    () -> new IllegalStateException("no guide on the roster"));', note: 'an exception factory — built only when thrown' },
    ],
    note: 'The supplier form is the craft. An actual exception passed as a value would be constructed on every call — stack trace and all — and discarded whenever the box was present. The eager price, paid on a failure. The factory defers the cost to the only call that needs it.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Price the orElse and orElseGet split on the tier-Z walk',
    steps: [
      'Take the tier-M search first. The roster order refuses Asha and Bala, then meets Chetan — the maintenance-tier member with the 2,000-rupee year. So the box arrives present, holding Chetan. Any fallback door is about to be tested against a full box.',
      'So, price orElse against it. The fallback is an argument — a roster report built plate by plate, or any value whatsoever. And Java evaluates arguments before the call runs. The report is built in full. The door looks inside the box. It finds Chetan. It hands back Chetan. And the report is discarded. That is the eager price: paid on every call, needed or not.',
      'Now, price orElseGet on the same full box. The fallback here is not a value but a supplier — 4.2’s deferred recipe, the same shape orElseThrow uses for its exception. The door looks inside the box. It finds Chetan. It never runs the recipe. The report is not built. And the caller still receives Chetan.',
      'Check the tier-Z walk. Nobody matches. The box is empty. Both doors need the fallback. orElse hands back the report it already built on the way in. orElseGet runs its supplier now, and hands back the freshly built report. Either way the caller receives a value. Never null. Never the old contract’s silent nothing.',
      'Hence the four-case ledger. Of the four combinations, the only one that saves work is orElseGet on a present box. And that is exactly the case a cheap fallback makes irrelevant — and an expensive fallback makes the whole point of the door.',
    ],
    answer: 'With the box holding Chetan, orElse builds the fallback anyway, and hands back Chetan. orElseGet skips the build. With the empty tier-Z box, both build, and both hand the fallback back. A cheap fallback reads fine on orElse. An expensive one belongs behind the supplier.',
  },
  {
    kind: 'para',
    text: 'The riding doors finish the census. They answer a question the club has been circling. What happens when the answer to one search must go through another? The map door lets a transform ride the presence. An Optional of Member, mapped on the city, becomes an Optional of String. The present box holding Asha becomes a present box holding Pune. And the transform never runs on an empty box. The empty box rides through as the empty box. Nothing nests — because a city is a plain value. The nest arrives the moment the transform itself returns a box. Follow the box with your eyes. It never leaves the box world.',
  },
  {
    kind: 'para',
    text: 'Say the guide search hands back its box. The next question is the guide’s assigned trail. You ask a trail desk — and the desk answers with a box of its own, because a trail can be unassigned. With map, the desk’s answer box gets wrapped in another box. The caller holds an Optional holding an Optional holding the trail. A nest that compiles — and reads miserably. flatMap is the door built for exactly this. The transform returns a box. And flatMap collapses one level: the box the desk returns becomes the box you hold. The empty desk is where the door proves its honesty. A desk box that is empty collapses into one empty box. So the absence rides through, instead of hiding inside a present wrapper. One box is enough. Two boxes is a riddle.',
  },
  {
    kind: 'algorithm',
    title: 'The riding doors — map rides the presence, flatMap collapses the nest',
    lines: [
      { code: 'Optional<String> guideCity = findGuide(roster)', note: 'the guide search — a box of Member' },
      { code: '    .map(g -> g.city());', note: 'a plain-value transform — a box of String, holding Pune' },
      { code: 'Optional<String> guideTrail = findGuide(roster)', note: 'the same search again' },
      { code: '    .flatMap(g -> trailDesk.assignedTrail(g));', note: 'the desk returns its own box — flatMap collapses it' },
    ],
    note: 'The first chain never nests. A city is a plain String, so map wraps it in one box. The second chain would nest under map — the desk’s box inside the search’s box. So it rides flatMap instead. And the box the desk returns becomes the box the caller holds.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The two one-letter distinctions the registers ask cold',
    text: 'orElse versus orElseGet is the first. Same answers, different build time. The value is eager; the supplier is deferred. And the exam loves a code fragment where an expensive fallback gets built behind a present box. map versus flatMap is the second. A transform returning a plain value rides map. A transform returning a box rides flatMap. Swap them, and the code either nests (map on a box-returning transform) or fails to compile (flatMap handed a plain value). Both distinctions are standing multiple-choice material. And both are priced in this lesson’s exercises.',
  },
  {
    kind: 'heading',
    text: 'The honesty close — judiciously',
  },
  {
    kind: 'para',
    text: 'Every door priced so far has been an honest use. So the close prices the dishonest ones — the anti-pattern census, three doors never to open. First, the **blind unwrap** — calling get on a box nobody has asked about. On a present box it quietly hands back the value. That is why the habit forms. On an empty box it throws the NoSuchElementException — a crash the caller chose at nobody’s desk. The blind unwrap is the null problem reborn under a new name. The check is forgotten again. Now it just has a longer exception name to show for it. Second, never a field. An Optional field inside a class stores a box where a reference belongs. Third, never a parameter. A method taking an Optional parameter forces every caller to wrap before calling. And the parameter list is not where absence lives. The census is short. Learn it like a song.',
  },
  {
    kind: 'table',
    caption: 'The anti-pattern census. The three doors never to open, the trap each sets, and the honest form each hides.',
    head: ['The door never to open', 'The trap', 'The honest form'],
    rows: [
      ['the blind unwrap', 'get on a box nobody asked about — the NoSuchElementException on the empty box, the null problem reborn', 'ask first, or better, use a door that answers the emptiness — orElse, orElseThrow, ifPresent'],
      ['a field of Optional', 'the box is a return type, not storage — a field wrapped in a box pays for the wrapper on every read', 'keep the plain field; let a getter return a box when absence is a real outcome'],
      ['a parameter of Optional', 'every caller is forced to wrap before calling — the parameter list is not where absence lives', 'take the plain reference; wrap on the way out, at the return, where the box belongs'],
    ],
  },
  {
    kind: 'para',
    text: 'The Effective Java item 55 verdict gathers the census into one sentence: return optionals judiciously. The box is a return type. It is the right shape exactly when a method might be unable to return a result — and the callers must face that possibility every time. It is never a field. Never a parameter. Never a key or a value in a map. An empty box as a map key becomes a second way to say a key is absent. And the map already has an honest absent key. The verdict adds two refinements, and the club keeps them on the wall. Never wrap a container type. A method that might return no members returns an empty List from 6.1’s census — not a box around one. The empty collection is already honest. And never return null from an Optional-returning method. That is the old contract hiding inside the new one. The one lie the type system still cannot see. One sentence, three refusals, two refinements. It fits on one wall card.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The item 55 verdict, on the club wall',
    text: 'Return an Optional exactly where absence is a normal, expected outcome — the search that can find nobody, the lookup that can miss. Never as a field. Storage holds references; getters may box at the door. Never as a parameter. Callers pass plain references, and the callee does its own wrapping on the way out. Never as a map key or value. Never as an element in a collection. Absent keys and empty collections already say absence honestly. Never wrap a List, a Map, a stream or an array in a box — return the empty container instead. And never, never return null from a method whose signature promised a box. In five-year-old words: the box is how a method answers a question. It is not a place to keep things. It belongs at the return — the way out — and nowhere else. Fields hold plain things. Callers hand over plain things. And a promise of a box must never be broken with a null.',
  },
  {
    kind: 'para',
    text: 'One honesty remains. It is the oldest echo in the book: the two worlds of ch. 2 and 4.3. An Optional of Integer is a box holding a box. The int wears its Integer wrapper inside a container that itself lives on the heap. Two levels of boxing — where a primitive world needs none. So the primitive streams of 6.2 pair with their own containers. Meet **OptionalInt**, **OptionalLong** and OptionalDouble — the primitive worlds’ own boxes, carrying most (not quite all) of the doors of the general box. The fee pipeline prices the shape. The roster stream mapped to the five fees — 2,400, 1,800, 2,000, 1,800 and 2,400 — ends in findFirst as an OptionalInt holding 2,400. Asha’s fee, first in roster order. The same pipeline’s average terminal hands back an OptionalDouble holding the honest mean 2,080. Even the unwraps keep their own spellings — getAsInt and getAsDouble. These are not Optional at all. Pretending otherwise is exactly the box-holding-a-box the primitive worlds exist to avoid. A box inside a box is heavy. The primitive worlds travel light.',
  },
  {
    kind: 'algorithm',
    title: 'The primitives honesty — the fee pipeline in the primitive worlds',
    lines: [
      { code: 'OptionalInt firstFee = roster.stream()', note: 'the primitive world’s own box' },
      { code: '    .mapToInt(m -> m.fee())', note: 'the five fees — 2,400, 1,800, 2,000, 1,800, 2,400' },
      { code: '    .findFirst();', note: 'holds 2,400 — Asha’s fee, first in roster order' },
      { code: 'OptionalDouble meanFee = roster.stream()', note: 'the double world’s box' },
      { code: '    .mapToInt(m -> m.fee())', note: 'the same primitive pipeline' },
      { code: '    .average();', note: 'holds the honest mean 2,080' },
    ],
    note: 'A general Optional of Integer here would box the fee twice. The 4.3 echo, priced at the worst possible spot. The primitive containers keep the search shape honest. Present: holding the primitive. Empty: when the pipeline matched nothing.',
  },
  {
    kind: 'equation',
    latex: '\\frac{2400 + 1800 + 2000 + 1800 + 2400}{5} = \\frac{10400}{5} = 2080',
    note: 'The honest mean the box carries. The five fees total 10,400 rupees. The average terminal hands back an OptionalDouble holding 2,080 — the same mean 6.2’s census computed, now riding inside the primitive world’s own container.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Blind unwrap',
        def: 'Calling get on a box nobody has asked about. Quiet success on a present box. NoSuchElementException on an empty one. The null problem, reborn under a new name.',
      },
      {
        term: 'orElseThrow',
        def: 'The exception door. It refuses the empty box with a caller-named exception, built by a supplier only at the throw — 5.1’s classes reborn as a chosen refusal.',
      },
      {
        term: 'flatMap',
        def: 'The riding door for box-returning transforms. The box the transform returns becomes the box you hold. One level collapsed. The nest avoided.',
      },
      {
        term: 'OptionalInt · OptionalLong · OptionalDouble',
        def: 'The primitive worlds’ own boxes, paired with the primitive streams of 6.2. An Optional of Integer would be a box holding a box — the 4.3 echo, priced twice.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'The doorstep comes next. Chapter 7 opens the concurrency season. Atomicity and visibility, priced on a broken counter. The memory model’s happens-before. Immutability and safe publication. The executors. And the concurrent collections — this chapter’s census, made thread-safe. The immutable box crosses that doorstep ahead of everything else. A container that never changes after construction is the easiest object in the language to share between threads. And the box the club learned to open honestly this season will need no new lessons to be handed to two threads at once. The shelves, the pipelines and the honesty box are the whole inheritance the next chapter spends. Take the box with you. It is already ready.',
  },
  {
    kind: 'para',
    text: 'And so the unit’s three lessons stand together. Lesson 6.1 shelved the roster — the two-family split, the orders, the O-table, the fail-fast trap. Lesson 6.2 streamed it — the lazy pipeline, the guides filter, the terminals, the grouping census. And this lesson gave the searches their honest ending. The null contract, retired. The three factories. The findFirst walks. The doors out of the box. The anti-pattern census and the judicious verdict. The review lesson recites all three together. And the club’s 2026 season closes with every search it can run answering in one honest shape. A box — present or empty — that no caller can forget to face. Three lessons. One honest shape.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The roster desk answers a name lookup with a reference that might be null. The name might be misspelled, after all. Which factory call wraps that answer honestly?',
        options: [
          'Optional.of(ref) — the of factory accepts any reference, null included, and stores it in the box.',
          'Optional.empty() — the empty factory takes the reference and records what was absent.',
          'Optional.of(ref), with a manual null check written at every call site that receives the box.',
          'Optional.ofNullable(ref) — the honest factory — except when the reference is null, when it throws at the factory door.',
          'Optional.ofNullable(ref) — a non-null reference arrives in a present box, and null arrives as the empty box.',
        ],
        answer: 4,
        explain: 'Option 4 is the honest factory. ofNullable wraps a non-null reference as present. It absorbs null into the empty box. So the desk’s maybe-null answer becomes an honest box, with no caller-side check. Option 0 is the factory-door NPE — of refuses null on the spot, exactly the crash the strict factory exists to throw. Option 1 invents an argument empty does not take. The explicit-absence factory is a no-argument call; it knows nothing about what was absent. Option 2 keeps the null check at every call site — the remembering burden the box was built to retire. Option 3 swaps the two factories. It describes of, not ofNullable. The honest one never throws on null.',
      },
      {
        q: 'The pipeline filters the roster on tier Z — a tier no member of 2026 carries — and ends in findFirst. What does the terminal hand back?',
        options: [
          'An empty Optional — the empty pipeline verdict: not null, not an exception, an honest empty box.',
          'null — the search found nothing, so the terminal hands back the null reference of ch. 3.',
          'A NoSuchElementException — the terminal refuses to answer when nothing matches the filter.',
          'An empty ArrayList of Member — the search-shaped terminal returns an empty collection instead.',
          'The box stays open and waiting — the pipeline is lazy, so findFirst blocks until a tier-Z member joins.',
        ],
        answer: 0,
        explain: 'Option 0 is the pinned verdict. The filter matches nobody. findFirst still runs to its end. And the terminal hands back Optional.empty. The count on the same filtered walk is 0, and the box says so without lying. Option 1 is the old world. findFirst never returns the null reference, and retiring that answer is the box’s whole purpose. Option 2 confuses the terminal with the blind unwrap. The NoSuchElementException comes from calling get on the empty box afterwards — never from the search itself. Option 3 invents a collection. A search terminal returns a box; an empty list is what a collection-returning method should return instead of wrapping one in a box. Option 4 misreads the laziness census. Lazy means nothing runs until the terminal — not that the terminal waits on the future.',
      },
      {
        q: 'The tier-M search comes back present — the box holds Chetan. The call ends in a fallback door, and the fallback is expensive: a roster report built plate by plate. Which pricing is honest?',
        options: [
          'Both orElse and orElseGet build the report only when the box is empty — the fallback is always deferred.',
          'Neither ever builds it — the box is present, so the fallback argument is ignored and never constructed.',
          'orElseGet builds the report eagerly on every call, while orElse defers the building until the box is empty.',
          'orElse builds the report on every call — present box or empty — while orElseGet builds it only when the box is empty.',
          'orElse skips the report when the box holds Chetan, and orElseGet throws because the box is present.',
        ],
        answer: 3,
        explain: 'Option 3 is the priced split. orElse takes a value, and Java evaluates the argument before the call. So the report is built in full even though Chetan makes it useless — the eager price, paid on every present box. orElseGet takes 4.2’s Supplier, a recipe the box runs only when it is empty. So the present box never builds anything. Option 0 lends orElse a laziness it does not have — only the supplier defers. Option 1 forgets eager argument evaluation — the orElse fallback is constructed before the door ever looks inside the box. Option 2 swaps the two doors entirely. Option 4 invents a crash — a present box makes orElseGet skip the supplier quietly. Nothing throws.',
      },
      {
        q: 'Following the Effective Java verdict on optionals, which of these five uses is the honest one?',
        options: [
          'An Optional field inside the Member class, holding the member’s assigned trail whenever one exists.',
          'A search method declared with an Optional parameter, so every caller must wrap the candidate member first.',
          'A find-first-guide method that returns an Optional of Member — absence is a normal, expected outcome of the search.',
          'A TreeMap keyed on Optional of Member, so the empty box can stand for a missing roster row.',
          'An ArrayList of Optional of Member, one box per roster seat, so every slot can hold nothing.',
        ],
        answer: 2,
        explain: 'Option 2 is the item 55 verdict. The return type is where the box lives. A search whose failure is a normal outcome declares it in the signature, and every caller faces the emptiness — the compiler guarantees the facing. Option 0 puts the box in a field. Storage holds references; a getter may box at the door when absence is a real outcome. Option 1 puts it in a parameter. The parameter list is not where absence lives, and forcing every caller to wrap is a tax the verdict refuses. Option 3 makes the empty box a second way to say a key is absent — needless complexity, since the map already has an honest absent key. Option 4 nests boxes inside a collection. The empty list is the honest empty collection, and a list of boxes makes every reader unwrap every seat.',
      },
      {
        q: 'The fee census goes primitive. The roster stream maps each member to the fee int and ends in findFirst. What does the terminal hand back, and why?',
        options: [
          'An Optional of Integer — the box wraps the fee exactly as it would wrap any reference.',
          'A plain int — the primitive world cannot fail, so the terminal defaults to 0 when nothing matches.',
          'An OptionalInt — the primitive stream’s own box, because an Optional of Integer is a box holding a box.',
          'An OptionalDouble — every numeric terminal widens its answer into the double world.',
          'Nothing — the primitive streams refuse findFirst and offer only sum, count and average.',
        ],
        answer: 2,
        explain: 'Option 2 is the 4.3 two-worlds echo. The mapToInt pipeline is a primitive stream, so its search terminal returns the primitive world’s own container — an OptionalInt holding 2,400, Asha’s fee first in roster order, unwrapped through getAsInt rather than get. Option 0 is the double-box trap. An Optional of Integer boxes the fee twice — the exact cost OptionalInt exists to avoid. Option 1 invents a silent default. Absence in the primitive world is still a box, and 0 is a fee-shaped lie a real member could actually pay. Option 3 confuses the terminals. average returns an OptionalDouble, but findFirst on an IntStream returns an OptionalInt. Option 4 is backwards. The primitive streams keep the search terminals, and give them honest primitive boxes of their own.',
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
            q: 'The factory census, recited. Name the three factories. Say what each takes, what each does with a non-null reference, and what each does with null. Then say which one the roster desk’s name lookup belongs to — and why.',
            solution: [
              'Take the three factories as the pins hold them: Optional.of, Optional.ofNullable and Optional.empty. Three ways to make a box. Three different verdicts on a null argument.',
              'So, Optional.of takes a reference and wraps it present. It refuses null at the factory door with the NullPointerException, because a present box must never hold nothing.',
              'Now, Optional.ofNullable is the honest one. A non-null reference arrives in a present box. Null arrives as the empty box. No exception. No caller-side check. No remembering.',
              'Check the third. Optional.empty takes no argument at all. It is the explicit absence — the box that holds nothing on purpose, made in one word.',
              'Hence the desk. A lookup by name can miss. The miss is a null answer under the old contract. So the honest wrap is ofNullable. The miss becomes the empty box, and no caller ever remembers to check again.',
            ],
            answer: 'of refuses null at the door; ofNullable absorbs null into the empty box; empty takes nothing and is the explicit absence — the desk’s maybe-null lookup belongs to ofNullable.',
          },
          {
            q: 'The findFirst walks, predicted. Before running anything, predict the box each search returns: the first tier-G guide; the first member from Delhi; the first tier-M member. Walk the roster order honestly each time. Then say what the tier-Z hunt would return.',
            solution: [
              'Take the roster order the ArrayList keeps — Asha, Bala, Chetan, Divya, Esha. That is the 6.1 insertion-order law, and it survives every walk.',
              'So, the guide search. The filter keeps tier G. The encounter order meets Asha first. The box is present, holding Asha, 34, Pune, fee 2,400. Esha, the other guide, waits behind — never visited after the early stop.',
              'Now, the Delhi search. The walk refuses Asha from Pune, Bala from Nashik and Chetan from Pune. Then it meets Divya — the fourth is first. The box is present, holding Divya, 25, Delhi, fee 1,800. And Esha’s Delhi membership never gets its turn.',
              'Check the tier-M search. The walk refuses Asha and Bala, then meets Chetan. The box is present, holding Chetan, 41, Pune, fee 2,000 — the first and only maintenance-tier member.',
              'Hence the tier-Z hunt. No member of the five carries tier Z. The filter keeps nobody. And findFirst hands back the empty box — Optional.empty, not null, not an exception. The empty pipeline verdict, with a match count of 0.',
            ],
            answer: 'Present boxes holding Asha (guide, fee 2,400), Divya (Delhi, fee 1,800) and Chetan (tier M, fee 2,000) — and the tier-Z hunt returns the empty box, honestly.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The tier-Z box through every door. Route the empty box — the one the tier-Z search returns — through the asking doors, the consumer door, both fallback doors and the exception door. Predict what each door does. Then say which doors leave a usable value in hand.',
            solution: [
              'Take the box the tier-Z search returns: the empty Optional. The filter matched nobody. findFirst wrapped the nothing honestly.',
              'So, the asking doors. isPresent answers false. isEmpty answers true — the Java 11 spelling, saying the same fact from the other side. An if statement can branch on the emptiness directly.',
              'Now, the consumer door. ifPresent takes the lambda — 4.2’s Consumer — and never runs it. An empty box has no value to ride. The door returns quietly, having done nothing, with no null check anywhere.',
              'Check the fallback doors. orElse hands back its ready fallback value. orElseGet runs its supplier now, and hands back what the recipe builds. The empty box is exactly the case both doors were made for. And both leave a usable value in hand.',
              'Hence the exception door. orElseThrow runs its exception factory and throws the caller-named exception — 5.1’s classes reborn. The no-argument form would throw the NoSuchElementException nobody chose. The door leaves no value in hand, by design.',
            ],
            answer: 'false and true on the asking doors; the consumer skipped; the fallback doors both hand back a value; the exception door throws the chosen refusal — the fallbacks are the doors that leave a usable value.',
          },
          {
            q: 'The orElse and orElseGet ledger. Price both doors on both walks: the tier-M search (the box holds Chetan) and the tier-Z search (the box is empty). The fallback is an expensive roster report, built plate by plate. For each of the four cases, say whether the report gets built — and what the caller receives.',
            solution: [
              'Take the tier-M walk first. The roster order refuses Asha and Bala, then meets Chetan — the maintenance-tier member with the 2,000-rupee year. The box arrives present, holding Chetan.',
              'So, price orElse on it. The report is an argument, and Java builds arguments before the call. The report is assembled in full. The door finds Chetan. It hands back Chetan. And the report is discarded — the eager price, paid for nothing.',
              'Now, price orElseGet on the same full box. The supplier is a recipe, not a value. And the present box never runs it. The report is not built, and the caller still receives Chetan.',
              'Check the tier-Z walk. The box is empty, so both doors need the fallback. orElse hands back the report it already built on the way in. orElseGet runs its supplier now, and hands back the freshly built report. Either way the caller receives a value. Never null.',
              'Hence the four-case ledger. The report is built in three of the four cases. The only saving is orElseGet on the present box. So a cheap fallback makes orElse read fine. And an expensive one makes the supplier the whole point of the door.',
            ],
            answer: 'Tier-M with orElse: report built and discarded, Chetan received. Tier-M with orElseGet: report never built, Chetan received. Tier-Z with either: report built and received. The saving is orElseGet on a present box — and nothing else.',
            figures: [
              {
                caption: 'The orElse fallback ladder. Top lane: the tier-M search comes back present — the box holds Chetan. Yet the fallback plate was built anyway — the eager price of a value argument. Bottom lane: the tier-Z search comes back empty, and the fallback is exactly what the door is for. Either way the caller receives a value. Never null.',
                svg: jav63OrElseLadderSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The collapse. The guide search returns a box. The trail desk takes a member and returns its own box — the assigned trail when the assignment book lists one, the empty box when it does not. Write both chains in words — the map chain and the flatMap chain. Then predict each result, for a present desk and for an empty desk.',
            solution: [
              'Take the search first. The guide pipeline ends in findFirst. The encounter order hands back a present box holding Asha — the first guide, 34, Pune, fee 2,400.',
              'So, the map chain. map wraps whatever the transform returns. And the desk returns a box. So the caller holds a box holding a box — the inner one carrying the assigned trail. The nest compiles. It reads, miserably.',
              'Now, the flatMap chain. The same search. The same desk. But the collapse runs. The box the desk returns becomes the box you hold — one level flattened, a single present box carrying the trail.',
              'Check the empty desk. The assignment book lists nothing. So the desk’s own box is empty. And the collapse carries the absence through — leaving the caller holding one empty box, not a present box holding an empty one.',
              'Hence the rule. A transform that returns a plain value rides map. A transform that returns a box rides flatMap. And the empty desk is why the rule is honesty, rather than style.',
            ],
            answer: 'map nests — a box holding the desk’s box; flatMap collapses one level — the desk’s box becomes the caller’s box; an empty desk rides through as one empty box either way.',
            figures: [
              {
                caption: 'The flatMap collapse. Top row: with map, the transform’s box gets wrapped again — a box holding a box, the nest. Middle row: with flatMap, the box the trail desk returns becomes the box you hold — one level, collapsed. Bottom row: the empty desk rides the collapse unchanged. One empty box. The absence, carried through.',
                svg: jav63FlatMapCollapseSvg(),
              },
            ],
          },
          {
            q: 'The item 55 audit, then the primitive fix. A proposed design gives the Member class an Optional field for the assigned trail. It declares a finder with an Optional parameter. And it keys a roster map on Optional of Member. Refuse each with the verdict. Then fix the numeric end: what container does the fee pipeline’s findFirst return, what does its average terminal hold — and why does the general box fail there?',
            solution: [
              'Take the field first. The proposal stores the trail desk’s answer inside the object. But the verdict confines the box to the return type. The honest field holds the reference privately. And a getter may return a box when absence is a real outcome.',
              'So, the parameter. A finder taking an Optional forces every caller to wrap before calling. The parameter list is not where absence lives. So the honest finder takes the plain reference, and does its own wrapping on the way out.',
              'Now, the map key. An empty box as a key becomes a second way to say a row is absent. The map already has an honest absent key. And the needless second spelling is exactly the complexity the verdict refuses.',
              'Check the numeric end. The fee pipeline maps the roster to the five fees — 2,400, 1,800, 2,000, 1,800, 2,400. And findFirst returns an OptionalInt holding 2,400 — Asha’s fee, first in roster order, unwrapped through getAsInt.',
              'Hence the average. The same pipeline’s average terminal returns an OptionalDouble holding the honest mean — $10{,}400 \\div 5 = 2{,}080$. Why not the general box? A general Optional of Integer would be a box holding a box — the 4.3 two-worlds echo, priced twice.',
            ],
            answer: 'Refused: the field, the parameter, the map key — the box belongs to the return type alone. The fee pipeline’s findFirst returns an OptionalInt holding 2,400, its average an OptionalDouble holding the mean 2,080.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 6R part part-jav6R-a.ts
// ---------------------------------------------------------------------------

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
    text: 'Chapter six closes here. Three content lessons plus this review make four. Together they walk one arc. The arc answers the three questions every growing program asks sooner or later. Which container? Which walk? Which absence? Lesson 6.1 built the collections spine: the two-family split, the List, Set and Map censuses with their orders, and the cost table the exam asks cold. Lesson 6.2 declared the pipelines. The **stream** — a lazy recipe, a written plan that waits — is declared first. The **terminal operation** — the switch that runs the plan — fires it at the end. The collectors are the lists and maps built there. Lesson 6.3 boxed the absence. **Optional** — a little box that either holds a value or is empty — carries “no result” in the type system itself. So the caller cannot forget what a search failed to find. That is the whole arc, and you already know every station of it. This review just walks it once more, slowly.',
  },
  {
    kind: 'para',
    text: 'Every number in this unit belongs to one club. Meet them once more before the numbers are spent. The Sahyadri Trek Club lives in Pune. It was founded in 2016, and the club year is 2026. Five members carry the roster: Asha, 34, of Pune, tier G, fee 2,400; Bala, 28, of Nashik, tier T, fee 1,800; Chetan, 41, of Pune, tier M, fee 2,000; Divya, 25, of Delhi, tier T, fee 1,800; and Esha, 31, of Delhi, tier G, fee 2,400. The club walks three trails. Kalsubai stands at 1,646 metres. Harishchandragad stands at 1,422. Rajgad stands at 1,318. Now look down the page. Every census below — the sorted walk, the guides filter, the fee terminals, the findFirst walks — is these five friends and these three trails, priced again in the unit’s new words. Nothing new arrives. Only the vocabulary is new.',
  },
  {
    kind: 'table',
    caption: 'The 2026 roster of the Sahyadri Trek Club. Five members, five rows — every census in this unit is drawn from them.',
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
    text: 'Lesson 6.1 owned the spine. The **two-family split** — the containers sorted into two households — came first. The Collection family is List, Set and Queue. The Map family stands beside it, separate. A Map is not a Collection at all, and its keys arrive only through views. Then came the List census. Picture the club noticeboard. The roster is pinned there in the order the members joined. The roster lives in an ArrayList of 5. Its insertion order — Asha, Bala, Chetan, Divya, Esha — survives every walk. An indexed get answers at O(1). A middle insert pays O(n). LinkedList flips the price: O(1) at the ends, O(n) for indexed access. The Set census counted three doors with three orders. HashSet keeps hash order, contains at O(1). LinkedHashSet keeps insertion order. TreeSet — the NavigableSet — stays sorted at O(log n). The Map census answered with its own three: HashMap at O(1), LinkedHashMap in insertion order, TreeMap sorted on its keys. And underneath the hash-based containers rides the 3.2 contract: equals and hashCode together. The proof is pinned. A HashSet of Trail collapses the two Kalsubai copies to 1 entry with the override.',
  },
  {
    kind: 'para',
    text: 'Two emblems close the spine. First, the sorted walk. A TreeMap keyed on altitude walks Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646. firstKey is Rajgad. lastKey is Kalsubai. The three trails total 4,386 metres together. And here is the quiet magic. The map keeps that order itself. No sort is ever called. The container does its own tidying. Second, the O-table — the cost table the exam asks cold, priced row by row below. Then the fail-fast trap. A remove inside a for-each loop throws ConcurrentModificationException. Why? Because the for-each of ch. 2 was the Iterator in disguise all along. The Iterator’s own remove() is the one legal door. And the legacy doors — Vector, Stack, Hashtable — were named and set aside. Kept for compatibility, never chosen new.',
  },
  {
    kind: 'table',
    caption: 'The O-table: the cost table the exam asks cold, priced on the roster and the trails.',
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
    text: 'Lesson 6.2 declared the pipelines. Here is the shape. A source opens. Then come **intermediate operations** — filter, map, sorted — the planning steps, all of them lazy. Then one terminal operation — collect, forEach, count — the switch that runs everything. The laziness verdict is the lesson’s sharpest law. A pipeline is a recipe, not a computation. Nothing moves until the terminal fires. A recipe on paper does not cook itself. Now price it on the roster. The guides filter keeps 2 of 5. Which two? Tier G: Asha and Esha, fees 2,400 and 2,400, sum 4,800. The whole-roster terminals report count 5 and fee sum 10,400 — the 5.2 file census reborn as a pipeline. The honest mean is $2{,}080$. And one grouping collector falls out of the same source: Pune 2 (Asha, Chetan), Delhi 2 (Divya, Esha), Nashik 1 (Bala).',
  },
  {
    kind: 'table',
    caption: 'The grouping census: one collector, and the roster falls into city buckets.',
    head: ['City', 'Members', 'Count'],
    rows: [
      ['Pune', 'Asha, Chetan', '2'],
      ['Delhi', 'Divya, Esha', '2'],
      ['Nashik', 'Bala', '1'],
    ],
  },
  {
    kind: 'para',
    text: 'The streams seat closed with its own census of endings. The collect census named the four collectors. toList builds an immutable List. joining builds one String with a delimiter. groupingBy builds a Map of lists. counting builds a Long. Four doors, four shapes out. Files.lines on the roster file was cashed from 5.2 as a stream source — lazy, and close-managed. Then the ratings pipeline. It mapped the five ratings {4, 5, 4, 5, 3} through a primitive map. The sum is 21. The average is 4.2 — the 5.1 census reborn. Effective Java set the manners. Item 45: use streams judiciously — the loop stays honest for simple walks. Item 46: prefer side-effect-free functions in the pipelines. And parallelStream was named with item 48’s caution, priced properly in chapter 7. One verdict closed the seat. sorted() pays O(n log n) once, while a TreeSet pays O(log n) on every insert. The pipeline sorts results. The collection maintains order.',
  },
  {
    kind: 'para',
    text: 'Lesson 6.3 boxed the absence. The old door was this: return null when a search finds nothing. Its cost is real. Every caller must remember the check. The forgotten check is the 3.3 NullPointerException. The Optional verdict replaced it. A container that either holds a value or is empty — so the type system carries the absence, and the caller cannot forget. The three factories were counted. of refuses null at the door. ofNullable is the honest one. empty is the explicit absence. And the findFirst walks were pinned. The first tier-G guide is Asha, the roster order holding. The first member from Delhi is Divya. Watch the walk: Asha Pune, Bala Nashik, Chetan Pune, Divya Delhi — the fourth is first. The first tier-M member is Chetan. And a tier-Z search finds nothing. So the box is empty. Not null. Not an exception. An honest empty box, saying so out loud. No secrets, no surprises.',
  },
  {
    kind: 'para',
    text: 'The honesty seat closed on consumption and manners. The consumption census named the doors. isPresent and isEmpty (Java 11) ask what is inside. ifPresent rides the presence. orElse and orElseGet hand back the fallback. orElseThrow is the exception door. Chaining lets a transform ride the presence through map. And flatMap collapses a nested Optional one level. The anti-pattern census counted three doors never to open. The get() without the check — the blind unwrap that throws NoSuchElementException the moment the search finds nothing. Optional as a field. Optional as a parameter. Effective Java item 55 set the sentence: return optionals judiciously. The return type where absence is a normal outcome. Never for fields. Never for parameters. Never as map keys. And the primitives honesty named OptionalInt, OptionalDouble and OptionalLong for the primitive streams. An Optional of Integer is a box — the 4.3 echo ringing once more.',
  },
  {
    kind: 'para',
    text: 'A unit this wide needs its borders named. Otherwise it seems to own things it merely borrows. So name the borrowed toys. Nothing here is new learning. It is old learning, named. Chapter 2’s for-each loop was cashed as the iterator in disguise. Chapter 3’s equals and hashCode contract was cashed as the sets’ and maps’ key discipline. 4.2’s functional interfaces were cashed as exactly what the pipelines consume — a one-abstract-method test per element. 4.3’s parameterized world was cashed as the two-worlds echo — a List of Integer, never a List of int. And 5.2’s Files.lines was cashed as a stream source. The Data Structures volume on this shelf owns the THEORY of the structures — cross-referenced, never duplicated. This chapter owns the JAVA of them. The OCA and OCP registers are the exam lens throughout. The which-collection recognition, the O-table questions, the fail-fast trivia, the pipeline predictions and the Optional anti-patterns are standing exams. The craft section below drills all three shapes.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The unit in one sentence',
    text: 'Ask which container, which walk, which absence — and price the answer before writing it. In five-year-old words: before you build anything, ask three little questions. What box holds my things? How will I walk past them? What answer do I give if the thing I want is not there? The collections spine names the container and its cost. The stream declares the walk as a lazy recipe the terminal runs. Optional carries the absence in the type, so no caller forgets it. Every exam question in this unit is one of those three questions wearing a costume. Really.',
  },
  {
    kind: 'equation',
    latex: '2400 + 1800 + 2000 + 1800 + 2400 = 10400 = 5 \\times 2080',
    note: 'The fee census held through the whole unit. The loop summed it in ch. 2. The pipeline summed it as the terminal 10,400. And the honest mean is $2{,}080$. The same five fees, three prices later. Nothing about the club changed. Only the way we asked.',
  },
  {
    kind: 'algorithm',
    title: 'The unit in one program — three seats, one walk',
    lines: [
      { code: 'List<Member> roster = new ArrayList<>();', note: 'The 6.1 spine. The roster sits in an ArrayList of 5 — a List of Member, never a List of int, the 4.3 echo.' },
      { code: 'roster.add(new Member("Asha", 34, "Pune",', note: 'A roster row arrives whole — the ch. 3 constructor door, straight from the pinned world.' },
      { code: "                      'G', 2400, 412));", note: 'The tier letter, the fee and the km close the birth. Asha, guide, fee 2,400.' },
      { code: '// Bala, Chetan, Divya and Esha are added likewise', note: 'The other four join in the same way. Insertion order Asha, Bala, Chetan, Divya, Esha — the order a List keeps forever.' },
      { code: 'TreeMap<Integer, String> byAltitude = new TreeMap<>();', note: 'The trails side. A Map keyed on altitude — the int keys ride in as boxed Integers, the two-worlds echo again.' },
      { code: 'byAltitude.put(1318, "Rajgad");', note: 'The lowest trail enters first. It does not matter. The map keeps its own sorted order regardless of entry.' },
      { code: 'byAltitude.put(1422, "Harishchandragad");', note: 'The middle trail enters second.' },
      { code: 'byAltitude.put(1646, "Kalsubai");', note: 'The highest trail — lastKey Kalsubai.' },
      { code: 'System.out.println(byAltitude.firstKey());', note: 'Prints 1318 — firstKey Rajgad. The sorted walk is maintained by the container itself.' },
      { code: 'System.out.println(byAltitude.lastKey());', note: 'Prints 1646 — lastKey Kalsubai.' },
      { code: 'long guides = roster.stream()', note: 'The 6.2 pipeline opens over the roster. This is the source.' },
      { code: "    .filter(m -> m.tier() == 'G').count();", note: 'The tier-G filter waits — lazy — and the count terminal fires it: 2, Asha and Esha.' },
      { code: 'Optional<Member> first = roster.stream()', note: 'The 6.3 search opens over the same roster. A fresh pipeline.' },
      { code: "    .filter(m -> m.tier() == 'G').findFirst();", note: 'findFirst hands back the box. Present, carrying Asha — the roster order holds.' },
      { code: 'System.out.println(guides);', note: 'Prints 2 — the guides census.' },
      { code: 'first.ifPresent(m -> System.out.println(m.name()));', note: 'Prints Asha — the consumer riding the presence, the honest door of the consumption census.' },
    ],
    note: 'Three seats in one walk. The spine holds the roster and the trails. The pipeline counts the guides. The box carries the first one found. Every printed line is pinned — 1318, 1646, 2, Asha. The fees behind the guides census sum to 4,800. The whole roster sums to 10,400.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The review’s three temptations',
    text: 'Reciting a census is not knowing it. Beware three temptations. Temptation one: nodding at “the pipeline is lazy” without seeing it. A filter without a terminal runs nothing at all — not even one test. Temptation two: pricing TreeSet as O(1) because it feels like a set. It is not. The sorted walk costs O(log n) on every operation that keeps it sorted. Temptation three: calling Optional a null-fix. It is a return-type discipline. The moment it becomes a field or a parameter, the honesty is gone. Each temptation squashes an active law into a slogan. And the exam tests the law, not the slogan.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'unit census', def: 'A whole unit retold as one counted list. Here: 3 content seats plus this review, on the arc the collections spine → the pipelines → the honesty box.' },
      { term: 'two-family split', def: 'Java’s containers come in two households. The Collection family is List, Set, Queue. The Map family stands apart — a Map is not a Collection, and its keys arrive only through views.' },
      { term: 'O-table', def: 'The cost table the exam asks cold. ArrayList: get O(1), middle insert O(n). LinkedList: ends O(1), get O(n). HashSet: contains O(1). TreeSet and TreeMap: O(log n).' },
      { term: 'fail-fast discipline', def: 'Remove inside a for-each? Refused, with ConcurrentModificationException. The Iterator’s own remove() is the one legal door.' },
      { term: 'laziness', def: 'The stream’s big rule: nothing happens until the terminal runs. The pipeline is a recipe, not a computation.' },
      { term: 'Optional', def: 'A little box that either holds a value or is empty. The type system carries the absence, so the caller cannot forget.' },
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 1. Retell the journey, station by station',
    steps: [
      'Take the journey as the club walks its trails. Station by station, out loud, without reopening the lessons. And hold every number to the pins.',
      'So, station one is the spine (6.1). The roster took its container — an ArrayList of 5, insertion order Asha, Bala, Chetan, Divya, Esha. The trails took a TreeMap keyed on altitude. And the sorted walk paid its census: Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646, firstKey Rajgad, lastKey Kalsubai, 4,386 metres together.',
      'Now, station two is the pipeline (6.2). The same roster, declared rather than walked. A filter on the guide tier keeps 2 of 5 (Asha and Esha) with fees 4,800. Terminals report 5, 10,400 and 2,080. And one collector groups the cities into Pune 2, Delhi 2, Nashik 1.',
      'Now, station three is the honesty box (6.3). The same searches that once returned null now return boxes. findFirst hands back Asha for the guides, Divya for Delhi, Chetan for tier M. And an honest empty for a tier-Z search.',
      'Check the arc as one sentence. The container holds. The recipe walks. The box admits absence. The same five members and three trails at every station.',
      'Hence the retell holds: three stations, one census. And any number that will not come back from memory names the lesson to reopen.',
    ],
    answer: 'One arc, three stations. The spine priced the containers. The pipelines declared the walks. The Optional boxed the absence. The witnesses stand behind it: 4,386 metres, 4,800 in guide fees, and Asha, Divya and Chetan in their boxes.',
  },
  {
    kind: 'figure',
    caption: 'The Unit 6 concept map, drawn as one trail. The three content seats stand as stations — the collections spine, the streams, the honesty box — each with its one-line law and its pinned witnesses. Below sit the unit’s two emblems. The O-table: the four priced containers, asked cold. The pipeline board: the source of 5 members, the lazy tier-G filter, the count terminal, the verdict 2 — nothing running until the terminal fires. And the trail continues to chapter 7.',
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
    text: 'The map’s first edge is the container. Which family? The two-family split sends the roster to the Collection side and the trails to the Map side. And the choice is the program’s first sentence. An ArrayList of Member for the ordered roster. A TreeMap for the trails, keyed on altitude. The second edge is the order. The unit counted four of them. Insertion order — the ArrayList’s law and the LinkedHashSet’s promise. Hash order — the HashSet’s honest indifference. Linked order — the LinkedHashMap’s memory. And sorted order — the TreeSet’s and TreeMap’s maintained arrangement. Four orders, four promises. That is the sorted walk Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646, kept sorted without a sort ever being called.',
  },
  {
    kind: 'para',
    text: 'The third edge is the cost: the O-table. Price the container before you choose it. ArrayList answers an indexed get at O(1) but pays O(n) to insert in the middle. LinkedList pays O(1) at the ends and O(n) for an indexed get. HashSet answers contains at O(1). TreeSet and TreeMap pay O(log n) — the price of staying sorted. The fourth edge is the contract underneath: equals and hashCode from ch. 3.2. It is cashed here as the discipline every hash-based container rides. The proof: a HashSet of Trail collapses the two Kalsubai copies to 1 entry with the override. The hazard: a mutable key strands itself in the bucket it no longer hashes to.',
  },
  {
    kind: 'para',
    text: 'The fifth edge is the walk. Every Collection is an **Iterable** — a thing you can walk past, one item at a time. And ch. 2’s for-each loop was the Iterator in disguise all along. Under the hood it calls hasNext and next. The fail-fast discipline guards the structure against a remove the loop was never authorised to make. The sixth edge turns the walk into a recipe: the stream. A source opens. The intermediates declare — filter, map, sorted. And 4.2’s functional interfaces are exactly what the pipeline consumes. A one-abstract-method test per element. A canLead-style boolean asked once per member.',
  },
  {
    kind: 'para',
    text: 'The seventh edge is the laziness. The exam probes this edge hardest. Nothing runs until the terminal fires. A filter without a terminal does nothing. Not a single element tested. Why? The pipeline is a recipe, not a computation, and the terminal is the switch that spends it. The eighth edge is the collector — the map built at the end. Group by city, and the hands come back: Pune 2 (Asha, Chetan), Delhi 2 (Divya, Esha), Nashik 1 (Bala). One collector. One Map of lists. No loop written.',
  },
  {
    kind: 'para',
    text: 'The ninth edge is the absence. findFirst hands back a box. Asha for the guides. Divya for Delhi. Chetan for tier M. Or an honest empty for a tier-Z search. Never null. Never an exception. The tenth edge is the honesty. Never unwrap the box blind. The get() without a check throws NoSuchElementException the moment the search finds nothing. Never make it a field. Never make it a parameter. Effective Java item 55 said the sentence once: return optionals judiciously. The return type where absence is a normal outcome. Never for fields. Never for parameters. Never as map keys.',
  },
  {
    kind: 'table',
    caption: 'The map redrawn as a table: the law each seat taught, with its pinned witness.',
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
    text: 'Every lesson of unit 6 asks one question three times: what does it cost, and who pays? In five-year-old words: every toy in this unit has a price tag. Before you grab a toy, look at its tag. The container answers in the O-table. The pipeline answers in the laziness — the recipe costs nothing until the terminal spends it. The Optional answers in the honesty — the absence costs one honest box instead of a forgotten check. When an exam question looks unfamiliar, ask which of the three is being priced. The question then becomes a census you already own.',
  },
  {
    kind: 'heading',
    text: 'The Exam Craft — the Unit’s Question Shapes',
  },
  {
    kind: 'para',
    text: 'This unit’s exams ask in three shapes. The recognition question: which collection for which job? Five jobs, each with a container and a price. The predict-the-output question: a pipeline is printed. The demand is what runs, in what order, and how many times. The laziness is the standing trap — a filter without a terminal does nothing at all. The find-the-bug question: one broken law is planted. The for-each remove. The blind Optional unwrap. The mutable key. The demand is the name and the repair. The OCA and OCP registers ask exactly these shapes. The three worked chains below drill one of each, cold.',
  },
  {
    kind: 'para',
    text: 'Walk the recognition shape first, on the club’s five standing jobs. The method is not memory. It is pricing. Read the job. Ask which family it belongs to. Ask which order it needs. Only then check the O-table before answering. A job that needs order and indexed access is a List job. A job that needs membership is a Set job. A job that needs a key is a Map job. A job that needs a computation is a pipeline job. A job that may find nothing is an Optional job. The bench below prices all five. Read each job like a little riddle. The worked chain walks them one at a time.',
  },
  {
    kind: 'list',
    items: [
      'Take job one. The roster, kept in order and read by position. That is the ArrayList: get at O(1), a middle insert at O(n), insertion order Asha, Bala, Chetan, Divya, Esha kept forever.',
      'So, job two is the membership question. Is this trail already filed? That is the HashSet: contains at O(1), riding the equals and hashCode contract — the two Kalsubai copies collapsing to 1 entry with the override.',
      'Now, job three needs the sorted key walk — the trails lowest-altitude-first. That is the TreeMap keyed on altitude: O(log n), firstKey Rajgad 1,318, lastKey Kalsubai 1,646, the 4,386-metre census maintained by the container itself.',
      'Now, job four is a computation over the roster — counting by home city in one pass. That is the pipeline with a groupingBy collector, and the Map arrives as Pune 2, Delhi 2, Nashik 1.',
      'Check job five: the search that may find nothing. The first guide, or an honest report that there is none. That is findFirst on the filtered stream, handing back an Optional — Asha for the guides, the honest empty for a tier-Z search.',
      'Hence the bench: five jobs, five containers, five prices. The recognition shape is the O-table and the pipeline board read together — answered before it is asked.',
    ],
  },
  {
    kind: 'table',
    caption: 'The which-collection bench: five club jobs, priced for the recognition question.',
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
      { code: 'List<Member> roster = theRoster();', note: 'The source: an ArrayList of 5, insertion order Asha through Esha.' },
      { code: 'Stream<Member> recipe = roster.stream()', note: 'The pipeline is BUILT here. Nothing has run yet.' },
      { code: "    .filter(m -> m.tier() == 'G');", note: 'The tier-G filter. An intermediate step — lazy, a recipe, not a computation.' },
      { code: 'System.out.println("recipe built");', note: 'The first printed line. The roster is untouched. Not one tier test has run.' },
      { code: 'System.out.println(recipe.count());', note: 'The terminal fires NOW. The filter tests 5 members. 2 pass — Asha and Esha. The print is 2.' },
      { code: '// the variant: a recipe with NO terminal', note: 'The standing laziness trap of the predict-the-output register.' },
      { code: "roster.stream().filter(m -> m.tier() == 'Z');", note: 'A tier-Z filter — built, never fired.' },
      { code: 'System.out.println("done");', note: 'Printed alone. Zero tier tests ran. The laziness verdict is total.' },
    ],
    note: 'Two questions, one snippet. With a terminal, the count of predicate tests equals the source’s size — 5. The survivors number 2, Asha and Esha, their fees summing 4,800. Without a terminal, nothing runs at all. The variant prints only done. The recipe is not the computation.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk a pipeline predict-the-output cold',
    steps: [
      'Take the snippet cold, exam style. Read the terminal first — count(). The terminal alone decides what runs. Only then read the intermediates back toward the source.',
      'So, the build line creates a recipe and nothing more. No one has consulted the filter. The roster is untouched. The first printed line is recipe built.',
      'Now, the terminal fires. count() pulls the source — five members — through the filter. The tier test runs exactly 5 times, once per member. 2 pass — Asha and Esha. The second printed line is 2.',
      'Check the variant. The tier-Z filter has no terminal. So the laziness verdict is total: zero tests, zero work, and only done prints. Had a terminal fired on that same tier-Z walk, the count would be 0 and findFirst would hand back an honest empty.',
      'Hence the cold walk: recipe built, 2, done. The recipe was never the computation. And every number is pinned: 5 members asked, 2 guides kept, 4,800 in their fees.',
    ],
    answer: 'recipe built · 2 · done — five tier tests, two passes, and the terminal-less variant runs nothing at all. The recipe was never the meal.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Why the OCA loves the lazy pipeline',
    text: 'The predict-the-output register’s favourite plant is a print inside a filter — a lambda that writes a line each time an element is tested. In five-year-old words: the exam hides a little spy inside the filter. Every test, the spy writes one line. Count the lines, and you know the tests. If the snippet has a terminal, the printed lines count the elements pulled. A count() on the roster’s guide filter prints five lines, one per test. If the snippet has no terminal, nothing prints at all — the laziness verdict is total. And the short-circuit terminals price the same law. findFirst stops pulling at the first pass. So the guide search tests exactly one member — Asha passes — while the Delhi search runs four tests before Divya answers.',
  },
  {
    kind: 'para',
    text: 'The find-the-bug shape is won by naming laws, not by staring at characters. This unit planted three bugs worth knowing cold. The remove inside a for-each. The Optional unwrapped blind. The key mutated after its filing. Each is a broken law with a one-line repair. And the exam asks for both halves. The name of the law. And the fix. Name first, fix second — that is the whole game. Illustration 3 audits all three in one chain, on the roster’s own numbers.',
  },
  {
    kind: 'algorithm',
    title: 'The exam snippet — three planted bugs',
    lines: [
      { code: '// bug 1 — the remove inside the for-each', note: 'The standing fail-fast plant.' },
      { code: 'for (Member m : roster) {', note: 'The for-each of ch. 2 — the Iterator in disguise. Under the hood: hasNext and next.' },
      { code: "  if (m.tier() == 'T') roster.remove(m);", note: 'A structural remove through the collection. That is the door the Iterator never authorised: ConcurrentModificationException.' },
      { code: '}', note: 'The walk dies at the unauthorised change. Fail-fast.' },
      { code: '// bug 2 — the Optional unwrapped blind', note: 'The honesty plant.' },
      { code: 'Optional<Member> z = roster.stream()', note: 'The tier-Z search — honest, and it finds nothing.' },
      { code: "    .filter(m -> m.tier() == 'Z').findFirst();", note: 'findFirst hands back the empty box. Not null. Not an exception.' },
      { code: 'System.out.println(z.get().name());', note: 'The blind unwrap. get() on the empty box throws NoSuchElementException — the anti-pattern census names the door never opened.' },
      { code: '// bug 3 — the key mutated after its filing', note: 'The 3.2 cash plant.' },
      { code: 'walks.add(kalsubai);', note: 'The set files the trail by the hash it HAS. The bucket is chosen.' },
      { code: 'kalsubai.setAltitude(1422);', note: 'A hand-built mutable Trail — the record of ch. 3 cannot even express this bug. The mutation strands the key: present in the set, yet unreachable by contains().' },
    ],
    note: 'Three plants, three broken laws. The fail-fast discipline. The honest consumption census. The key-stability law of the 3.2 contract. Three repairs, each one line. Remove through the Iterator’s own remove(). Consume through ifPresent or orElse. Carry the key as an immutable record.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Find the bug — three audits, one chain',
    steps: [
      'Take the three plants one at a time. Name the law each breaks before touching the repair. The order is the method.',
      'So, audit one. The for-each remove breaks the fail-fast discipline. The loop is the Iterator in disguise. The structural remove arrives through a door the Iterator never opened. ConcurrentModificationException is the refusal. The legal door is the Iterator’s own remove().',
      'Now, audit two. The blind unwrap breaks the honesty census. The tier-Z search honestly found nothing. The box is empty. And get() without a check throws NoSuchElementException. The repair is ifPresent, orElse or orElseThrow — the doors the consumption census named.',
      'Now, audit three. The mutated key breaks the 3.2 contract the sets ride. The set filed the trail by the hash it had. The mutation points the hash somewhere else. And the trail sits present and unreachable. The repair is the immutable key — which is exactly what a record is.',
      'Check the pattern across all three. Each bug is a broken LAW named at a glance — fail-fast, honest consumption, key stability. Find-the-bug questions are won by naming the law first and writing the one-line repair second.',
      'Hence the repairs. Remove through the Iterator. Consume through the honest doors. Carry the key immutably. Three laws, three one-line repairs.',
    ],
    answer: 'The Iterator’s remove() · the honest consumption doors · the immutable record key — the three repairs, one per broken law.',
  },
  {
    kind: 'para',
    text: 'The three shapes share one strategy: price before you answer. Recognition is the O-table and the two families read together. Prediction is the terminal read first and the laziness priced second. The bug hunt is the law named first and the repair written second. The OCA and OCP registers also ask the trivia cold. The legacy doors — Vector, Stack, Hashtable: kept, never chosen new. The OptionalInt family for the primitive streams. The collect census — toList, joining, groupingBy, counting. And the anti-pattern census — Optional as a field, Optional as a parameter, the blind get(). Drill the trivia until it is boring. Boring is exactly what the exam pays for.',
  },
  {
    kind: 'list',
    items: [
      'The recognition: which family, which order, which cost? Five jobs priced at the O-table.',
      'The prediction: read the terminal first. What runs? In what order? How many times?',
      'The laziness: a filter without a terminal does nothing. Not one test. Not one print.',
      'The bug hunt: name the law — fail-fast, honest consumption, key stability — then write the one-line repair.',
      'The trivia: the legacy doors, the primitive Optional family, the collect census, the anti-pattern census. All asked cold.',
    ],
  },
  {
    kind: 'heading',
    text: 'The Week Plan and the Doorstep',
  },
  {
    kind: 'para',
    text: 'The unit closes better than it opens — if the closing is scheduled. Day 1 rewalks the collections spine. The two-family split. The three sets and three maps with their four orders. The sorted walk Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646 with its 4,386-metre census. And the O-table recited cold. Day 2 declares the pipelines again. The lazy census. The guides filter at 2 of 5 with fees 4,800. The terminals 5, 10,400 and 2,080. The grouping Pune 2 / Delhi 2 / Nashik 1. And the ratings 21 and 4.2. Day 3 opens the honesty box. The three factories. The findFirst walks — Asha, Divya, Chetan. The empty verdict on the tier-Z search. And the anti-pattern census. Day 4 is the review’s one real examination. Redraw the concept map from memory, ten edges with their witnesses, and check it against the figure. The edge that will not come back names the lesson to reopen. Day 5 stands on the doorstep and reads chapter 7’s census before crossing. Five days, one trail, no shortcuts.',
  },
  {
    kind: 'figure',
    caption: 'The week plan, drawn as a board. One content seat per day, for three days — the collections census, the streams, the Optional honesty. Then day 4 redraws the concept map from memory. Day 5 stands at the doorstep. The banner marks chapter 7 “Concurrency: the JVM Craft” and its census: atomicity and visibility, happens-before, immutability and safe publication, the executors, the concurrent collections — this chapter’s census made thread-safe.',
    svg: jav6RWeekSvg(),
  },
  {
    kind: 'para',
    text: 'The redraw is not decoration. It is the review’s one real examination. A census recited from the page feels like knowledge — and tests like a slogan. A map redrawn from memory shows exactly which edge is weak. And the weak edge, not the strong one, is what the exam will find. Retrieval practice — pulling the knowledge out rather than pushing it in again — is what turns a unit from visited to owned. The redraw is its cheapest honest form. Can all ten edges come back with their witnesses? 4,386 metres. 4,800 in guide fees. Count 5, sum 10,400, mean 2,080. Asha, Divya and Chetan in their boxes. When every edge comes back, the unit is done — and the doorstep is the next trailhead. Do not skip the redraw. It is the day the unit becomes yours.',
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
    text: 'The doorstep of day 5 opens onto chapter 7 — “Concurrency: the JVM Craft”. The census at its door is five clauses deep. Clauses one and two: atomicity and visibility, priced on a broken counter. An increment reads, adds and writes back. Run by many hands at once, it loses counts. And a change one thread makes is not guaranteed to be seen by another. Clause three: the memory model’s **happens-before** — the rule that says which writes a read is guaranteed to see. That is the answer’s name. Clause four: immutability and safe publication. An object that cannot change cannot be seen half-built. Clause five: the machinery. The executors that manage the threads. And the concurrent collections — this chapter’s census made thread-safe, the roster’s containers safe under many hands. Five clauses, one trailhead. Every clause grows from a station you already own.',
  },
  {
    kind: 'algorithm',
    title: 'The doorstep snippet — the broken counter',
    lines: [
      { code: 'class TripCounter {', note: 'Chapter 7 opens with a shared field — many hands, one counter.' },
      { code: '  private int trips = 0;', note: 'The field every thread can touch — or can it?' },
      { code: '  void logTrip() { trips++; }', note: 'The increment is THREE steps. Read trips. Add one. Write back. Two hands interleaving can both read the same value and both write the same answer home — a trip lost. That is the atomicity half. The visibility half asks whether another thread even sees the write.' },
      { code: '}', note: 'Priced in ch. 7: the memory model’s happens-before, the immutable answer, the executors, the concurrent collections.' },
    ],
    note: 'The doorstep census in one snippet. One shared counter. One compound operation. One question about what a thread is guaranteed to see. Chapter 7 prices all of it — and then makes this chapter’s census thread-safe.',
  },
  {
    kind: 'para',
    text: 'The census this chapter built is exactly what chapter 7 makes thread-safe. The concurrent collections are the roster’s containers, safe under many hands. The parallelStream that 6.2 named with item 48’s caution is priced properly there, where the laziness meets the scheduling. And the honesty of 6.3 returns as visibility. What a thread cannot yet see is a kind of absence. And happens-before is the discipline that carries it. The doorstep is not a wall. It is a trailhead. One unit ends exactly where the next one begins. Everything chapter 7 prices was built in this unit’s census.',
  },
  {
    kind: 'para',
    text: 'The unit is now one census, one map, one craft and one plan. The quiz below checks the spine. The exercises walk every seat one more time. And the doorstep stands open. Take the quiz cold. Grade yourself honestly. Let the misses name the station of the map to revisit, before the trail continues.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'concept map', def: 'The unit drawn as stations and edges. Here: three stations and ten edges, from the container to the honesty — redrawn from memory on day 4.' },
      { term: 'recognition', def: 'The exam shape that asks which collection for which job. Five club jobs, each matched to its container and priced at the O-table.' },
      { term: 'predict-the-output', def: 'The exam shape that prints a program and demands its exact output. This unit’s signature is the lazy pipeline: what runs, in what order, how many times?' },
      { term: 'find-the-bug', def: 'The exam shape that plants one broken law. The for-each remove, the blind unwrap, the mutable key. It asks for the name and the repair.' },
      { term: 'happens-before', def: 'The memory model’s rule naming which writes a read is guaranteed to see. Chapter 7’s answer to the broken counter.' },
      { term: 'doorstep', def: 'The first threshold of the next chapter. Chapter 7 “Concurrency: the JVM Craft”: atomicity and visibility, happens-before, immutability and safe publication, the executors, the concurrent collections.' },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The club files its three trails in a TreeMap keyed on altitude — Rajgad 1,318, Harishchandragad 1,422 and Kalsubai 1,646. What does the sorted walk report? And what are firstKey and lastKey?',
        options: [
          'Kalsubai 1,646 → Harishchandragad 1,422 → Rajgad 1,318 — highest first, firstKey Kalsubai, lastKey Rajgad.',
          'Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646, but only because the club inserted the trails in that order — a TreeMap keeps insertion order like any List.',
          'Harishchandragad 1,422 → Rajgad 1,318 → Kalsubai 1,646 — the hash order of the trail names, firstKey Harishchandragad.',
          'Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646 — firstKey Rajgad, lastKey Kalsubai, the three trails totalling 4,386 metres together.',
          'The walk is refused — a Map is not a Collection, so its keys cannot be walked in order without copying them into a List first.',
        ],
        answer: 3,
        explain: 'A TreeMap maintains its keys in sorted order. So the altitude keys walk lowest-first. Rajgad 1,318, then Harishchandragad 1,422, then Kalsubai 1,646. firstKey is Rajgad. lastKey is Kalsubai. And 1,318 + 1,422 + 1,646 = 4,386 metres together. That is option 3. Option 0 reverses the walk. TreeMap sorts ascending by key, and nothing in the container reverses that. Option 1 credits insertion order. That is the LinkedHashMap’s law. The TreeMap maintains sorted key order no matter the order of arrival. Option 2 invokes hash order. That is the HashSet’s honest indifference, and a sorted map never walks by hash. Option 4 misapplies the two-family split. A Map is indeed not a Collection. But its keys are walked through its views, and the sorted walk needs no copy.',
      },
      {
        q: 'The whole roster — fees 2,400, 1,800, 2,000, 1,800 and 2,400 — walks three terminals. One counts the members. One sums the fees. One takes the honest mean. What are the three reports?',
        options: [
          'count 5, sum 10,400, mean 2,600 — the mean divides the total among the four members outside the maintenance tier.',
          'count 5, sum 4,800, mean 960 — the pipeline prices only the tier-G guides, because the guide filter rides every terminal by default.',
          'count 4, sum 10,400, mean 2,080 — the count skips the maintenance tier, which the stream leaves out of every walk.',
          'count 5, sum 10,400, mean 5,200 — the mean is half the sum, the two-guide shortcut the exam plants.',
          'count 5, sum 10,400, mean 2,080 — the count walks all five members, the fees total 10,400, and the mean divides by 5.',
        ],
        answer: 4,
        explain: 'Three terminals, and no filter in the way. count reports 5 — five members. The fee sum maps in 2,400 + 1,800 + 2,000 + 1,800 + 2,400 and totals 10,400 — the ch. 2 census reborn. And the honest mean divides 10,400 by 5 for 2,080. That is option 4. Option 0 divides by four. Nothing excludes anyone here, and the mean’s denominator is the count — all five members. Option 1 prices only the guides 4,800. No filter is in this pipeline, and the guides census is its own separate question. Option 2 skips a member in the count. count() walks every element, and the maintenance tier is filtered out of nothing here. Option 3 halves the sum. The mean divides by the count 5, never by 2 — and 5,200 is the trap for anyone who forgets the denominator.',
      },
      {
        q: 'A trainee builds the roster’s stream with a tier-Z filter — and never calls a terminal. The next line prints “done”. What has the filter done by then? Think of the recipe, not the meal.',
        options: [
          'Nothing at all — not one tier test has run; the intermediates are a recipe, and nothing runs until a terminal fires.',
          'Five tier tests — one per member — all of them refusing, so the pipeline quietly holds an empty stream ready for later.',
          'One tier test — the pipeline asks the first member only, then stops at the first refusal.',
          'An IllegalStateException — building a stream without a terminal is illegal, and the program refuses to continue.',
          'The source eagerly copies the roster into a new list, so five copies happen even without a terminal.',
        ],
        answer: 0,
        explain: 'The laziness verdict is total. Intermediate operations do nothing until the terminal runs. So the filter has tested zero elements — option 0. Option 1 describes the world where a terminal DID fire. Then the tests would number 5, all refusing, and count() would report 0. But here no terminal exists, so not even one test runs. Option 2 invents a short-circuit filter. A plain filter with a terminal still tests every element when the terminal needs them all — and findFirst is the short-circuiting one. Option 3 invents an exception. Building the pipeline is perfectly legal. It is reusing an already-spent stream that throws IllegalStateException — and nothing here has even run once. Option 4 invents eager copying. The source is a view over the roster, and no copy happens until a collector builds one.',
      },
      {
        q: 'Two searches walk the roster through findFirst: the first tier-G guide, and the first member from Delhi. Which members do the two boxes carry? Walk the roster in order and see.',
        options: [
          'Asha the first guide, and Esha the first Delhi member — findFirst scans from the end of the roster.',
          'Asha the first guide, and Divya the first Delhi member — the roster’s insertion order is the stream’s encounter order.',
          'Esha the first guide, and Divya the first Delhi member — the pipeline re-orders the members by tier before searching.',
          'Asha the first guide, and an empty box for Delhi — the Delhi members are not guides, so the second search finds nothing.',
          'Chetan the first guide, and Divya the first Delhi member — findFirst prefers the oldest member it meets.',
        ],
        answer: 1,
        explain: 'A stream over the roster keeps **encounter order** — the roster’s own walking order: Asha, Bala, Chetan, Divya, Esha. So the tier-G walk meets Asha first. The box carries Asha. The Delhi walk meets Asha (Pune), Bala (Nashik), Chetan (Pune), and then Divya. The fourth is first. The box carries Divya. That is option 1. Option 0 walks backwards. Esha is the LAST Delhi member, and findFirst pulls from the source in order. Option 2 invents a re-ordering. A plain stream over an ArrayList keeps encounter order, and Esha is the second guide, not the first. Option 3 confuses the filters. The Delhi search filters on city, not tier, and Divya answers it. Option 4 invents a preference. findFirst takes the first match in encounter order — and Chetan is tier M, not a guide at all.',
      },
      {
        q: 'A trainee removes the trekkers from the roster inside a for-each loop. What happens? And which door is legal?',
        options: [
          'The removal succeeds — the for-each loop is the Iterator in disguise, so the loop body is authorised to remove through the collection.',
          'The loop throws ConcurrentModificationException, and the exam’s preferred repair is a backwards index loop over the roster.',
          'The loop throws ConcurrentModificationException — the fail-fast refusal — and the legal door is the Iterator’s own remove().',
          'Nothing throws, but the loop silently skips the member after each removal, leaving trekkers behind in the roster.',
          'The loop throws ConcurrentModificationException only when a second thread touches the roster — a single-threaded remove inside for-each is always safe.',
        ],
        answer: 2,
        explain: 'The for-each compiles to hasNext and next — the Iterator in disguise. A structural remove through the collection is a door the Iterator never authorised. It is detected fail-fast: ConcurrentModificationException. And the Iterator’s own remove() is the one legal door. That is option 2. Option 0 grants an authorisation that does not exist. The disguise runs the walk. It does not delegate removal rights. Option 1 names the exception correctly but the repair wrongly. The pinned legal door is the Iterator’s remove(), and the backwards index loop is a different (and hazier) world. Option 3 describes the index-loop hazard. The for-each throws rather than skipping silently. Option 4 is misled by the name. “Concurrent” there does not mean threads. The fail-fast check fires on any structural modification during the walk, single- or multi-threaded.',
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
            q: 'The club keeps its five members in an ArrayList and its three trails in a TreeMap keyed on altitude. Name the family each container belongs to. Name the order each maintains. And name the roster’s order after every walk.',
            solution: [
              'Take the two-family split first. The ArrayList is a List — the Collection family. The TreeMap is a Map — the separate family, not a Collection at all.',
              'So, the ArrayList’s order is insertion order, and a List keeps it forever. Asha, Bala, Chetan, Divya, Esha survives every walk.',
              'Now, the TreeMap’s order is the sorted key order. The keys are the altitudes. So the walk is Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646.',
              'Check the container’s own report. firstKey is Rajgad at 1,318. lastKey is Kalsubai at 1,646. The sorted walk is maintained without a sort ever being called.',
              'Hence the census. The Collection side keeps the roster’s insertion order. The Map side keeps the trails’ altitude order. Two families, two orders — both kept by the containers themselves.',
            ],
            answer: 'The roster: insertion order Asha, Bala, Chetan, Divya, Esha, kept forever; the trails: sorted key order Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646 — firstKey Rajgad, lastKey Kalsubai.',
          },
          {
            q: 'Price the O-table cold. An indexed get on the roster’s ArrayList. An insert in its middle. The ends of a LinkedList. contains on a HashSet. And name the price the TreeSet and TreeMap pay for staying sorted.',
            solution: [
              'Take the O-table row by row, the way the exam asks it.',
              'So, the ArrayList. An indexed get answers at O(1) — the array computes the position. An insert in the middle shifts everything after it: O(n).',
              'Now, the LinkedList. Inserting or removing at the ends is O(1) — only the links change. But an indexed get walks node by node: O(n).',
              'Now, the HashSet. contains answers at O(1). The hash picks the bucket directly, riding the equals and hashCode contract underneath.',
              'Check the sorted pair. The TreeSet and the TreeMap pay O(log n) on every insert — the standing price of staying sorted.',
              'Hence the six prices the exam recites: O(1), O(n), O(1), O(n), O(1), O(log n). Say them out loud, twice.',
            ],
            answer: 'ArrayList get O(1) · middle insert O(n) · LinkedList ends O(1) · indexed get O(n) · HashSet contains O(1) · TreeSet and TreeMap O(log n).',
          },
          {
            q: 'The guides filter runs over the roster — tier G — and the terminal counts. Report how many members the filter tests. How many pass? Who are they? And what is the sum of their fees?',
            solution: [
              'Take the source first. The roster is an ArrayList of 5, so the filter is asked once per member — 5 tests.',
              'So, the tier-G test passes for the guides only. Asha (Pune, fee 2,400) and Esha (Delhi, fee 2,400) — 2 of 5 pass.',
              'Now, the terminal. count() reports 2 — the guides census.',
              'Check the fee pipeline. The same filter, with the fees mapped in and summed, reports 2,400 + 2,400 = 4,800.',
              'Hence the reports. 5 tested. 2 passed — Asha and Esha. Count 2, fees 4,800.',
            ],
            answer: '5 tests · 2 passes (Asha and Esha) · count 2 · fees 4,800.',
          },
          {
            q: 'Name the three Optional factories. Tell what each does at the door. Then say which one the club uses to wrap a search that may honestly find nothing.',
            solution: [
              'Take the three factories as three doors. Each has its own honesty.',
              'So, Optional.of refuses null at the door. A null argument throws NullPointerException immediately — the loudest possible refusal.',
              'Now, Optional.ofNullable is the honest one. A real value lands in a present box. A null lands in the empty box. Neither case lies.',
              'Now, Optional.empty builds the explicit absence — the box that holds nothing, on purpose.',
              'Check the club’s search. A find that may honestly find nothing rides ofNullable. Or it returns findFirst’s own empty verdict, as the tier-Z walk does.',
              'Hence the census. of refuses. ofNullable adapts. empty declares. Three factories, one honesty.',
            ],
            answer: 'of — refuses null at the door; ofNullable — the honest wrap; empty — the explicit absence; the club’s searches ride ofNullable or findFirst’s own empty.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The club walks the trails in a TreeMap keyed on altitude. Report the whole census: the walk, firstKey, lastKey and the metres together. Then explain why removing a trail inside a for-each walk is refused — and which door is legal.',
            solution: [
              'Take the TreeMap as keyed on altitude. The sorted key order is the walk, maintained by the container itself.',
              'So, the walk reports Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646. Lowest altitude first, no sort called.',
              'Now, the keys at the edges. firstKey is Rajgad at 1,318. lastKey is Kalsubai at 1,646.',
              'Check the census together. 1,318 + 1,422 + 1,646 = 4,386 metres — the sorted walk’s own total.',
              'Now, the removal. A for-each remove is a structural change the Iterator never authorised. ConcurrentModificationException is the fail-fast refusal.',
              'Hence the legal door. The Iterator’s own remove() — the one door that keeps the walk and the structure in agreement.',
            ],
            answer: 'Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646 · firstKey Rajgad · lastKey Kalsubai · 4,386 metres together · the Iterator’s remove() the legal door.',
          },
          {
            q: 'The whole roster walks three terminals — a count, the fee sum, the honest mean. Then one groupingBy collector. Report all four answers, with their numbers.',
            solution: [
              'Take the terminals one at a time. Each walks the pipeline once.',
              'So, count reports 5 — five members, no filter in the way.',
              'Now, the fee sum maps the five fees in — 2,400, 1,800, 2,000, 1,800 and 2,400 — and totals 10,400. The 5.2 file census, reborn as a pipeline.',
              'Check the honest mean. 10,400 divided among 5 members is 2,080. No rounding, no drama.',
              'Now, the groupingBy collector builds the Map by city in one pass. Pune 2 (Asha, Chetan). Delhi 2 (Divya, Esha). Nashik 1 (Bala).',
              'Hence the four reports: 5, 10,400, 2,080, and Pune 2 / Delhi 2 / Nashik 1.',
            ],
            answer: 'count 5 · sum 10,400 · mean 2,080 · Pune 2 (Asha, Chetan) / Delhi 2 (Divya, Esha) / Nashik 1 (Bala).',
          },
          {
            q: 'The roster walks three searches through findFirst. The first guide. The first member from Delhi. The first tier-M member. And one search for a tier-Z member, through orElse. Report each box, and the fallback’s answer.',
            solution: [
              'Take the first search: tier G. The roster order holds. Asha is the first guide the walk meets, and the box carries Asha.',
              'So, the second search: Delhi. Asha is Pune. Bala is Nashik. Chetan is Pune. And Divya is Delhi. The fourth is first, and the box carries Divya.',
              'Now, the third search: tier M. Only Chetan carries the M, and the box carries Chetan.',
              'Check the fourth search. Tier Z matches nobody. So findFirst hands back the honest empty — not null, not an exception.',
              'Now, the fallback. orElse hands back its argument in place of the empty box. The tier-Z search returns the fallback instead of null.',
              'Hence the four walks: Asha, Divya, Chetan — and the empty box, answered by orElse’s fallback.',
            ],
            answer: 'Asha the first guide · Divya the first Delhi member · Chetan the tier-M member · tier Z: Optional.empty, answered by the orElse fallback.',
          },
          {
            q: 'Price the recognition question. Match each of the club’s five standing jobs to its container. Name the price. The bench is drawn below.',
            solution: [
              'Take the five jobs as the bench lists them. Price each before choosing.',
              'So, job one. The roster, kept in order and read by position. That is the ArrayList: get O(1), a middle insert O(n), insertion order kept forever.',
              'Now, job two. The membership question. That is the HashSet: contains O(1), riding the equals and hashCode contract — the two Kalsubai copies collapsing to 1 entry with the override.',
              'Now, job three. The trails, walked lowest-altitude-first. That is the TreeMap keyed on altitude: O(log n), firstKey Rajgad 1,318, lastKey Kalsubai 1,646 — the 4,386-metre census maintained by the container.',
              'Check job four. The roster, counted by city. That is the groupingBy collector: one pass, and the Map arrives as Pune 2, Delhi 2, Nashik 1.',
              'Check job five. The first guide, or an honest nothing. That is findFirst: an Optional carrying Asha, or the honest empty on a tier-Z search.',
              'Hence the bench: five jobs, five containers, five prices. The recognition shape, answered before it is asked.',
            ],
            answer: 'ArrayList · HashSet · TreeMap · groupingBy · findFirst — priced get O(1) / middle insert O(n), contains O(1), O(log n), one collector pass, one honest box.',
            figures: [
              {
                caption: 'The which-collection bench: five club jobs matched to their containers. The ArrayList’s O(1) get. The HashSet’s O(1) contains, riding equals and hashCode. The TreeMap’s O(log n) sorted walk, firstKey Rajgad and lastKey Kalsubai. The groupingBy collector’s Pune 2 / Delhi 2 / Nashik 1. And findFirst’s Optional carrying Asha. Every job was priced before it was chosen.',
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
            q: 'Walk the predict-the-output cold. The roster’s stream is built with a tier-G filter, and a line prints “recipe built”. Then the count terminal fires. Then a tier-Z filter is built with NO terminal, and a line prints “done”. Predict every printed line. Count every predicate test.',
            solution: [
              'Take the snippet the exam way. Read the terminal first — count(). Only the terminal decides what runs.',
              'So, the build line creates a recipe and prints recipe built. The filter has tested nothing. The roster is untouched.',
              'Now, the terminal fires. count() pulls all five members through the filter — 5 predicate tests. 2 pass, Asha and Esha. The second printed line is 2.',
              'Check the variant. The tier-Z filter has no terminal. So the laziness verdict is total: zero tests, zero work. Only done prints.',
              'Hence the trace: recipe built, 2, done. Five tests on the fired pipeline. None on the recipe left unspent. The walk is drawn below.',
            ],
            answer: 'recipe built · 2 · done — the fired pipeline tests 5 and passes 2; the terminal-less recipe tests nothing at all.',
            figures: [
              {
                caption: 'The pipeline trace, in two lanes. The fired lane: the source (the roster of 5), the tier-G filter asked 5 times, 2 passes (Asha and Esha), the count terminal, the verdict 2. Below it, the recipe lane: a filter with no terminal ends unexecuted. Nothing runs — not even the tier test.',
                svg: jav6RTraceSvg(),
              },
            ],
          },
          {
            q: 'The find-the-bug triple audit. A trainee removes trekkers from the roster inside a for-each loop. Then unwraps a findFirst box with get() after a tier-Z search. Then mutates a trail’s altitude after filing it in a HashSet. Name each bug, the symptom, and the repair.',
            solution: [
              'Take the first plant: the remove inside the for-each. The loop is the Iterator in disguise, and the structural remove arrives through a door it never opened.',
              'So, the symptom is the fail-fast refusal. ConcurrentModificationException, thrown the moment the unauthorised structural change is detected.',
              'Now, the repair is the legal door. The Iterator’s own remove(). Or, on the pipeline side, a filter that collects the survivors into a new list.',
              'Check the second plant. The tier-Z search honestly finds nothing. findFirst hands back the empty box. And the blind get() throws NoSuchElementException. The repair is ifPresent or orElse — the honest consumption doors.',
              'Now, the third plant. The set filed the trail by the hash it had. The mutation changes the hash it computes. And the trail sits present and unreachable. The repair is the immutable key — exactly what a record is.',
              'Hence the audit: fail-fast, honest consumption, key stability. Three laws named. Three one-line repairs written.',
            ],
            answer: 'The for-each remove → ConcurrentModificationException → the Iterator’s remove(); the blind get() → NoSuchElementException → ifPresent or orElse; the mutated key → stranded in the wrong bucket → the immutable record key.',
          },
          {
            q: 'Stand on the doorstep and audit the handover. Name chapter 7’s census. Then match each item to the unit-6 root it grows from.',
            solution: [
              'Take the census as pinned at the door. Chapter 7 “Concurrency: the JVM Craft” — atomicity and visibility priced on a broken counter, the memory model’s happens-before, immutability and safe publication, the executors, and the concurrent collections.',
              'So, the broken counter grows from the shared field. A counter many hands increment is a read-modify-write, and the interleaving loses counts. Atomicity is one half of the question. Visibility is the other.',
              'Now, happens-before grows from the contract discipline. The 3.2 equals and hashCode contract made collections trustworthy. Happens-before makes reads trustworthy. Both are rules about what may be assumed.',
              'Check the middle item. Immutability and safe publication grow from the record. The immutable carrier that cannot be seen half-built is the mutable-key repair arriving in a new costume.',
              'Now, the executors and the concurrent collections grow from this chapter’s own census. The roster’s containers, made thread-safe. And the parallelStream that 6.2 named with item 48’s caution, priced properly at last.',
              'Hence the handover. The container, the recipe and the box were priced for one careful thread in unit 6. In chapter 7 they are repriced for many hands.',
            ],
            answer: 'Atomicity and visibility · happens-before · immutability and safe publication · the executors · the concurrent collections — grown from the shared field, the contract discipline, the record’s immutability, and this chapter’s own census.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson 6.1 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson61: Lesson = {
  id: 'jav-collections-census-costs',
  number: '6.1',
  title: 'The Collections Census with Costs',
  concepts: [
    'the roster outgrows the array: the library’s answer to which container for which job; the TWO-FAMILY SPLIT — the Collection family (List / Set / Queue) and the separate Map family (a Map is NOT a Collection; its keys arrive only through views)',
    'the List census: ArrayList (O(1) indexed get, O(n) middle insert, the grown-at-the-end array) versus LinkedList (O(1) at the ends, O(n) indexed access); the insertion order law (Asha, Bala, Chetan, Divya, Esha survives every ArrayList walk); the autoboxing warning (a List of Integer, never a List of int — the 4.3 two-worlds echo)',
    'the Set census: HashSet (O(1) contains, hash order) versus LinkedHashSet (insertion order) versus TreeSet (O(log n), the NavigableSet sorted walk); the 3.2 HashSet proof CASHED — equals/hashCode is the contract the sets ride, the two Kalsubai copies collapse to 1 entry with the override',
    'the Map census: HashMap (O(1) with the bucket story) versus TreeMap (O(log n), sorted keys) versus LinkedHashMap (insertion order); THE SORTED TRAIL WALK — a TreeMap keyed on altitude walks Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646 (the 4,386-meter census; firstKey Rajgad, lastKey Kalsubai)',
    'the discipline close: the O-TABLE census (ArrayList get O(1) / middle-insert O(n); LinkedList ends O(1) / get O(n); HashSet contains O(1); TreeSet/TreeMap O(log n)); THE FAIL-FAST TRAP — a for-each remove throws ConcurrentModificationException, the Iterator’s own remove() the legal door; Iterable + for-each (the ch.2 loop was the iterator in disguise); the legacy doors (Vector, Stack, Hashtable — kept, never chosen new)',
  ],
  objectives: [
    'place each club job on the right family (which Collection, and when a Map)',
    'price ArrayList against LinkedList for a given access pattern',
    'recite the three sets’ orders and the three maps’ orders',
    'walk the sorted trail census cold (firstKey, lastKey, the 4,386-meter total)',
    'explain the fail-fast refusal and use the Iterator’s legal door',
  ],
  prerequisites: [],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-ej3e',
  ],
  blocks: [...blocks61a, ...blocks61b, ...blocks61c],
}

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

// ---------------------------------------------------------------------------
// Lesson 6.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson63: Lesson = {
  id: 'jav-optional-named-honestly',
  number: '6.3',
  title: 'Optional, Named Honestly',
  concepts: [
    'the null problem priced: the old find-returns force every caller to remember the check; the forgotten check is the 3.3 NPE; the search that returns null is a contract the type system cannot see',
    'THE OPTIONAL VERDICT: a container that either holds a value or is empty — the type system carries the absence so the caller CANNOT forget; THE THREE FACTORIES: Optional.of (never null — the NPE at the factory door), Optional.ofNullable (the honest one), Optional.empty (the explicit absence)',
    'THE FINDFIRST WALKS: the first tier-G guide is Asha (the roster order holds); the first member from Delhi is Divya (the fourth is first); the first tier-M member is Chetan; a tier-Z search finds nothing — Optional.empty (NOT null, NOT an exception)',
    'the consumption census: isPresent / isEmpty (Java 11), ifPresent (the consumer rides the presence), orElse / orElseGet (the fallback priced on the tier-Z walk), orElseThrow (the exception door — the 5.1 classes reborn); the chaining: map (the transform rides the presence) and flatMap (the nested Optional collapses one level)',
    'the honesty close: the anti-pattern census — never .get() without the check, never a field, never a parameter; the EJ item 55 verdict: return optionals judiciously — never for fields, never for parameters, never as map keys; the primitives honesty: OptionalInt / OptionalDouble / OptionalLong (an Optional of Integer is a box)',
  ],
  objectives: [
    'price the old null-return world honestly against the Optional box',
    'choose the right factory for a given value, and predict the refusal',
    'send three searches through findFirst and predict the box each returns',
    'tell orElse from orElseGet, and price both on the tier-Z walk',
    'recite the anti-pattern census and the EJ 55 verdict',
  ],
  prerequisites: [
    'jav-collections-census-costs',
    'jav-streams-declarative-pipelines',
  ],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-ej3e',
  ],
  blocks: [...blocks63a, ...blocks63b, ...blocks63c],
}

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
    'recite the unit census seat by seat, with every pinned number ready (4,386; 4,800; 10,400; 2,080; 21 / 4.2)',
    'walk the concept map and name the law on each of its ten edges',
    'solve the three exam question shapes cold (recognition, predict-the-output, find-the-bug)',
    'state the laziness verdict — the recipe is not the meal — and prove it on the roster',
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

// ---------------------------------------------------------------------------
// Chapter 5 export
// ---------------------------------------------------------------------------

export const chapter6: Chapter = {
  number: 6,
  slug: 'the-collections-and-streams',
  title: 'The Collections and Streams',
  summary: 'Where does the club keep all its lists? This chapter met Java\'s library spine. First the collections census with costs: the two-family split, the List/Set/Map censuses with their orders, the sorted trail walk, the O-table, the fail-fast trap, and the equals/hashCode contract cashed. Then the streams as declarative pipelines — the lazy census, the roster priced with its terminals and groupings, the collectors, and the EJ judgement. Last came the Optional honesty: the three factories, the findFirst walks, the consumption census, and the anti-pattern census. The right shelf, the right walk, the right box — chosen on purpose.',
  status: 'complete',
  lessons: [
  lesson61,
  lesson62,
  lesson63,
  lesson6R
  ],
  plannedLessons: [],
}

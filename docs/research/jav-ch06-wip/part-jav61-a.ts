import type { Block } from '../../../src/data/library/types'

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
    text: 'The 2026 season closes with the Sahyadri Trek Club’s paperwork scattered. The roster — Asha, Bala, Chetan, Divya and Esha — still lives in the array of ch. 2, and the array is honest but frozen: its length was fixed at birth, so a sixth member joining in 2027 means copying the whole thing by hand into a bigger one. The trail ledger pairs each trail with its permit fee — Kalsubai 500, Harishchandragad 450, Rajgad 400 — and pairing is a shape no plain array ever had. The day-log keeps recording the same Kalsubai twice, and deduplication was never an array’s job. And the cancellation desk keeps a waiting list that must serve first-come-first-served, which an array can only fake. Four problems, one shelf of answers: this chapter opens the library that Java ships for exactly these jobs — the collections.',
  },
  {
    kind: 'para',
    text: 'A collections framework is a library of ready-made containers together with the interfaces they implement. Java’s framework opens with a split so fundamental that this lesson takes it as its first law: there are TWO families. The Collection family gathers the containers that hold individual elements under one root interface — List for ordered sequences, Set for collections that reject duplicates, Queue for first-in-first-out service. The Map family stands beside it, separate: a Map stores key-to-value pairs, filed under a key and fetched back by that key — and a Map is NOT a Collection. The split is not snobbery — the operations differ: a Collection receives elements one at a time through add and gives them back through iteration, while a Map receives pairs through put and answers lookups through get. The bridge between the families is deliberately narrow: a map’s keys are not iterable until you ask for a view of them.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Collections framework',
        def: 'The library of ready-made container classes in java.util, together with the interfaces they implement. This chapter owns the Java of them; the Data Structures volume on this shelf owns the theory of the structures underneath.',
      },
      {
        term: 'Collection',
        def: 'The root interface of the first family: a container of individual elements, received through add and visited through iteration. List, Set and Queue are its three great subinterfaces.',
      },
      {
        term: 'List',
        def: 'An ordered collection: positions matter, elements are reachable by an integer index, and duplicates are welcome. The roster — a sequence of members in joining order — is the club’s List job.',
      },
      {
        term: 'Set',
        def: 'A collection that rejects duplicates: adding an element already present leaves the set unchanged and the add returns false. The trail catalog — one entry per real trail — is the club’s Set job.',
      },
      {
        term: 'Queue',
        def: 'A collection typically serving elements first-in-first-out: additions at the tail, removals at the head. The cancellation waiting list is the club’s Queue job.',
      },
      {
        term: 'Map',
        def: 'A container of key-to-value pairs in the separate family: put files a value under a key, get fetches it back. A Map is not a Collection; its keys reach the for-each world only through views.',
      },
      {
        term: 'View',
        def: 'A live window over a map that behaves like a collection: keySet hands back the keys as a Set, values the values as a Collection, entrySet the pairs as a Set of entries. Removing through a view removes from the map.',
      },
    ],
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The two-family split — the lesson’s first law',
    text: 'Ask of any container question: which family answers it? If the question is about elements in sequence, membership, or service order, the Collection family answers — List, Set or Queue under one root. If the question is about looking a value up by a key, the Map family answers, and it answers from OUTSIDE the Collection family. The one-word exam version: a Map is not a Collection. The bridge is the views — the keys of a map become a Set only when you ask for the keySet view, and the exam asks exactly that, in exactly those words, with the wrong answers sounding very plausible.',
  },
  {
    kind: 'para',
    text: 'This lesson is a census with costs. Each family gets its census: the doors named, the order law each door keeps, and the price tag each door carries. The prices use the big-O notation the exam quotes: O(1) means the cost does not grow with the size of the container — five members or five thousand, the same constant work; O(log n) means the cost grows only with the logarithm of the size, a few extra steps each time the container doubles; O(n) means the cost grows in step with the size, every element potentially touched. Data Structures owns the mathematics of these prices; this chapter owns the Java of them, which means knowing which door charges which price and choosing accordingly. The recognition — which container for which job, at which cost — is a standing interview question, a standing OCA and OCP question, and the working skill this whole lesson builds.',
  },
  {
    kind: 'para',
    text: 'Two earlier chapters ride forward into the census. Ch. 2’s arrays are the honest ancestor: same-type elements, fixed length, an index that answers in one step — the collections generalize that shelf. Ch. 4.3’s parameterized world supplies the spelling: every container is a generic type, so a List of Member refuses a Trail at the door and returns each member with no cast. The declaration craft is the framework’s own first teaching: hold the variable at the interface type, and commit to a concrete door only in the constructor call. That way the door can be swapped later in exactly one line, and everything the rest of the code knows about the container is a promise the interface makes anyway.',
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
    caption: 'The two families of the container library. Left: the Collection family under its one root — List with the ArrayList and LinkedList doors, Set with the HashSet, LinkedHashSet and TreeSet doors, Queue with the ArrayDeque door and LinkedList’s Queue face. Right: the separate Map family — a Map is not a Collection, and its keys reach the for-each world only through the keySet, values and entrySet views. The four cards place the club’s own containers on their doors, and the strip states the census discipline: family first, door second, price third.',
    svg: jav61FamiliesSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. Choose the container for three club jobs and price the choice',
    steps: [
      'Take the three jobs exactly as the committee wrote them. Job one: the roster must keep joining order and answer "who joined third?". Job two: the trail catalog must reject the second copy of Kalsubai when the day-log records the same trail twice. Job three: the fee desk must answer "what does Rajgad cost?" from the trail’s name.',
      'So, job one is a sequence question — order plus indexed read — and that is the List family, ArrayList door: the joining order Asha, Bala, Chetan, Divya, Esha survives every walk, and the indexed read answers Chetan for position 2 at price O(1), because the position is arithmetic on the underlying array.',
      'Now, job two is a uniqueness question — is this trail already catalogued? — and that is the Set family, HashSet door: the add consults the hash of the trail first, and because ch. 3’s equals and hashCode contract is in place on the Trail record, the two Kalsubai copies collapse to 1 entry, with contains answering at price O(1).',
      'Check, job three is a pairing question — a value fetched by a key — and that is the Map family, which is not a Collection at all: keyed on the trail name, the fee desk answers Rajgad with 400; a HashMap charges O(1) for the lookup, and a TreeMap, keyed on altitude instead, keeps the keys sorted at O(log n) per put.',
      'Hence the census discipline the whole lesson repeats: family first — what shape of question is being asked; door second — which concrete container inside that family; price third — which O tag the door charges for the operation the job actually performs.',
    ],
    answer: 'The roster is a List job — ArrayList, order kept, indexed get O(1). The catalog is a Set job — HashSet, duplicates collapse to 1 entry with the 3.2 contract, contains O(1). The fee desk is a Map job — a family of its own: get by key O(1) on a HashMap, or keys kept sorted at O(log n) on a TreeMap.',
  },
  {
    kind: 'heading',
    text: 'The List census: the roster finds its shelf',
  },
  {
    kind: 'para',
    text: 'The List family has two doors every Java programmer must be able to price blind. The first is the ArrayList — the door the roster actually uses. An ArrayList encapsulates a dynamically reallocated array: it is ch. 2’s array with a growth habit, and the growth happens at the end, where appending costs nothing but a write into the next spare slot. The array answers an indexed get by arithmetic — the start address plus the index — so position 0 holds Asha and position 4 holds Esha, each read at O(1), five members or five thousand. The price appears in the middle: inserting at a chosen index forces every later element to slide one slot right, and removing one forces the slide back left, so a middle insert or remove costs O(n) — the slide touches everything after the gap.',
  },
  {
    kind: 'para',
    text: 'The second door is the LinkedList — a chain of links, each holding one element plus references to its neighbours on both sides. At the ends the chain is unbeatable: adding or removing at the head or the tail only re-points a couple of links, O(1) with no slide at all. But the chain has no arithmetic inside: an index is not an address, so an indexed get must walk the chain link by link from an end, and on a long chain that walk costs O(n). The club’s waiting list belongs to this door — cancellations join at the tail, the next member is served at the head, both ends at O(1) — and LinkedList indeed implements the Queue interface, so the same class wears a List face and a Queue face. The Data Structures volume owns the node-and-pointer theory underneath; this chapter only rents the door and reads the price tag.',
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
    text: 'That order is a law, not a coincidence. A List keeps insertion order forever: elements stay in the order they were added, and every walk — indexed or for-each — visits them in exactly that order. The roster’s sequence Asha, Bala, Chetan, Divya, Esha survives every ArrayList walk the club will ever write, which is why the List is the container for anything with a line in it: a queue of arrivals, a season’s worth of trip plans, a receipt. The companion law matters just as much: a plain Set makes no such promise, and a plain Map makes none for its keys — the order promises come only from the linked and tree doors of those families, as the next two censuses will price.',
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
    text: 'Read the two price tags together and the choosing rule writes itself. When the job reads by position — the third joiner, the last plan entry, any jump to a chosen index — the ArrayList answers at O(1) and the LinkedList at O(n). When the job works at the ends — a queue, a stack, a conveyor — the LinkedList answers at O(1) while the ArrayList pays the slide for anything away from the end. The exam’s favourite trap lives between these rows: a middle insert is NOT the LinkedList’s advertised bargain, because reaching the middle of a chain costs the same O(n) walk the ArrayList’s slide would have cost — the chain’s O(1) is for work at a position you already hold, which in practice means the ends.',
  },
  {
    kind: 'para',
    text: 'One warning belongs in the List census because every Java program meets it the first week: the elements of a List are objects, always. A type parameter is a reference type — that is 4.3’s parameterized world — so a List of int does not exist and never compiles; a List of Integer does. The compiler quietly boxes each int into an Integer on the way in and unboxes on the way out, so the fee ladder of the five members — 2,400, 1,800, 2,000, 1,800, 2,400 — sits on the shelf as five boxes, not five raw values. The boxes are usually invisible and always real: they cost memory, and a box can be null, where a raw int can never be — unboxing a null throws the NullPointerException of ch. 3’s census.',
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
    text: 'The collections hold objects. A List of Integer carries boxes; the raw int world of ch. 2 never touches the shelf directly. Write the capital-I Integer in the type, let the compiler box and unbox, and remember the two consequences: boxes cost memory, and a null box unboxed at read time throws the NullPointerException — the failure ch. 3 priced and ch. 6.3 will carry as an Optional instead. The exam question is standing: which of these declarations compiles — the List of int or the List of Integer? Only the second, always.',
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
    text: 'The List census is closed: order kept, positions priced, the two doors named and the choosing rule written. But the committee’s second question is still open — the day-log keeps recording the same Kalsubai twice, and the roster’s answer to "is this trail already catalogued?" is a walk, element by element, at O(n). Membership, answered honestly and fast, is the Set family’s whole job — and the Set census is next, carrying with it the most important contract the club ever proved.',
  },
]

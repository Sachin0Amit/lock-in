import type { Block, Lesson } from '../../src/data/library/types'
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

/* __ELI5_JAV_LESSON_CONST_SPLIT__ */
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


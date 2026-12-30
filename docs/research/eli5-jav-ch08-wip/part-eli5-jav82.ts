import type { Block, Lesson } from '../../src/data/library/types'
export const blocks82a: Block[] = [
  {
    kind: 'heading',
    text: 'The recipe: four rules for one state forever',
  },
  {
    kind: 'para',
    text: 'Chapter 7 closed on a verdict, and this lesson opens by promoting it. Here is the verdict, in small words. An object whose state can never change needs no lock. It needs no **synchronization** — no lock-step ritual that threads must dance before they touch shared data. And it needs no publication ritual at all. Whatever a reader fetches, on any thread, is exactly what the constructor built. Chapter 7 proved that as a concurrency fact, about ledgers racing between threads. Now it becomes something larger: a design default, the normal way to build. Ask the grown-up designer’s question about a new class. Not "how will this object change?" but "does it need to change at all?" For the Sahyadri Trek Club’s trails, ledgers and 2026 season plans, the honest answer is usually no.',
  },
  {
    kind: 'para',
    text: 'Lesson 8.1 built the Kalsubai itinerary the builder way. One call: new TripItinerary.Builder, with the trail Kalsubai, 12 seats and the guide Asha, every parameter named at its call site. The object that came back was **immutable** — its state frozen for life — before we ever used the word. The invalid states were unrepresentable. And the ledger totalled the trail fee 500 × 12 = 6,000 plus the guide fee 2,400, the honest 8,400. So the builder produced immutability as a happy result. What it never did was write down the RULES. Nobody said: here is the recipe that makes an object unchangeable on purpose, whatever door creates it. This lesson cashes that recipe. It is the ground book’s item 17, promoted out of the concurrency chapter where 7.3 proved it. And we will price every rule on the club’s own classes.',
  },
  {
    kind: 'para',
    text: 'The recipe has four rules, and every rule closes a door. Rule 1: no setters. The class offers **accessors** — read-only methods that hand a value out — but no **mutators**, the write methods. So no method exists that changes its state. Rule 2: all fields **final** — final is glue for a field. Once construction ends, no field can ever be reassigned. The compiler itself refuses. Rule 3: the class is final. Or, the alternative spelling: every constructor is private, and the class hands out instances through static factories — the door lesson 8.1 priced on Trail.of. Rule 4: **defensive copies** — fresh copies made at each door — for any mutable interior. If a field names something that can change, a List or an array, the class must guard both doors. The one the value enters, and the one it leaves by. Four rules, four doors. The figure below draws them as four seals on one object.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'THE RECIPE — the four-rule immutability playbook (item 17, promoted from 7.3)',
    text: 'Rule 1 — no setters. The class provides reads, never writes: no mutator method exists, so the state cannot change because nothing can change it. Rule 2 — all fields final. Assignment happens exactly once, in the constructor; every later assignment is a compile-time error, not a runtime discipline. Rule 3 — the class final, or private constructors plus static factories. No extends clause can exist, so no subclass can add state or behaviour that pretends the object changed. Rule 4 — defensive copies for any mutable interior. Mutable values are copied on the way in and never handed out raw on the way out — both doors guarded. What remains after the four seals is a value: one state, held forever. In five-year-old words: picture the club’s laminated trek card. No pencil can write on it — no setters. The words are glued down — final fields. Nobody can stick a new page on top — no subclass. And anything loose that came with the card was photocopied first, so the original stays safe — defensive copies. One card, one truth, held forever.',
  },
  {
    kind: 'figure',
    caption: 'The immutability playbook, drawn. Four rules, four seals, one object. No setters removes the write door. All fields final removes field drift. The final class — or private constructors plus factories — removes the subclass door. Defensive copies remove the leak through a mutable interior. Below the seals stands the object that survives all four: one state, forever.',
    svg: jav82PlaybookSvg(),
  },
  {
    kind: 'para',
    text: 'Read the seals the way the compiler does, because each one is enforced, not requested. A final field may be assigned exactly once — in the constructor — and never again. Can you write a setter against one? You can try. It does not merely misbehave. It does not compile. A final class admits no extends clause anywhere in the program. The subclass door is bricked up at compile time. And the factory spelling of rule 3 is the flexible alternative: private constructors plus the Trail.of door, which keeps every public creation flowing through one named place. So rules 1 through 3 are mechanics the language enforces for you. Rule 4 is different. No keyword guards an interior, because the danger is not in the class but in the objects its fields name. That rule deserves a section of its own — two sections from now.',
  },
  {
    kind: 'para',
    text: 'So where does the recipe fit best? On **value classes** — classes whose objects are values, not identities. Think of the number 12. Nobody needs THIS 12 rather than THAT 12. You just need a 12. A Trail is like that. It IS its name and altitude. And the club’s world is full of such facts. The peak Kalsubai at 1,646 metres. The trail fee 500. The guide fee 2,400. A ledger total. For **entity classes** — classes where each object is one particular thing, like the live roster or a queue of trekkers waiting on a bus — identity is the point, and mutability may earn its place. The professional habit, and the ground book’s own advice, is simple to say. Make every value class immutable unless there is a specific, priced reason not to. And shrink the mutable surface of everything else.',
  },
  {
    kind: 'algorithm',
    title: 'The four seals applied to Trail — the sealed class',
    lines: [
      { code: 'public final class Trail {', note: 'Rule 3 — the class final: no extends clause can exist' },
      { code: '  private final String name;', note: 'Rule 2 — a reference to an immutable String, frozen' },
      { code: '  private final int altitude;', note: 'Rule 2 — the value world, frozen in place' },
      { code: '  public Trail(String name, int altitude) {', note: 'the one door — every field is set here, once' },
      { code: '    this.name = name;', note: 'the last assignment this field will ever receive' },
      { code: '    this.altitude = altitude;', note: 'and the last for the altitude' },
      { code: '  }', note: 'construction ends — the state is complete and closed' },
      { code: '  public String name() { return name; }', note: 'Rule 1 — an accessor, not a mutator' },
      { code: '  public int altitude() { return altitude; }', note: 'reads only — there is no setter anywhere' },
      { code: '}', note: 'rules 1-3 sealed; rule 4 needs no line here' },
    ],
    note: 'Rule 1 is visible as an absence. There is no setName and no setAltitude to write. Why not? Because there is nothing they could do — rule 2 already froze the fields. The factory door still stands beside the constructor: Trail.of("Kalsubai", 1646), the call lessons 3.1 and 8.1 priced, builds the same sealed object. And if the club ever wants **instance control** — one shared Kalsubai, cached — it turns the constructor private and lets the factory be the only door. That is the alternative spelling of rule 3. Rule 4 has no line here, and here is why: Trail has no mutable interior. A String and an int cannot change. The seal earns its own section the moment a field names something that can.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'final is a promise about the variable, not the object',
    text: 'The oldest trap in the craft — the exposure bug in miniature. Picture a name tag glued to a bag. A final field whose type is a mutable reference type — a List of Trail, an array — is frozen as a POINTER: the tag will name that one object forever. But the bag itself is not frozen at all. Anyone who holds that object can add, remove or replace elements. And the final field will faithfully name the changed thing afterwards. Glue on the tag, yes. Safety for the bag, no. Immutability of the object needs either an immutable interior type — String, the primitives, the **unmodifiable List** family, whose writes throw — or rule 4’s defensive copies at the doors. When an exam shows a final field naming a mutable interior, the bug is already found. Only the pricing is left.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Seal a mutable Trip with the four rules — and say what each rule removes',
    steps: [
      'Take the mutable Trip exactly as the club first drafted it. It has fields for the trail, the seats and the guide. It has a setSeats method for the committee’s changes. It has a public constructor. And — the detail that will cost us a whole section — an ArrayList of trails, handed in at the constructor and handed back out by the getter. Now count the doors: four stand open. Writes. Reassignment. Subclassing. And the leak.',
      'So, apply Rule 1 — delete the setters. What does it remove? The write door. No method exists that changes a Trip after construction. So no caller, however careless, can change one through the class’s own interface. The committee’s "just change the seats to 14" has no method to call any more. It will need a different spelling — and the last section of this lesson provides it.',
      'Now, Rule 2 — mark every field final. What does it remove? Field drift. Even a future maintainer who reinstates a setter by mistake cannot compile it. The assignment inside it is refused at compile time. The state set at birth is the state at reading. The language enforces it — not anyone’s discipline.',
      'Check Rule 3 — mark the class final. What does it remove? The subclass door. No extends Trip can exist anywhere in the program. So no subclass can add mutable state, or override a method to behave as if the object had changed. The alternative spelling — private constructors plus the Trail.of factory — reaches the same end. And it leaves the class room for its own implementations behind the factory door.',
      'Hence Rule 4 is the one rule left, and the ArrayList is why. The first three rules froze the reference. But the List behind it still changes. The fourth seal — defensive copies at both doors — is the next section’s whole story. A caller’s add. A silent fourth row. And a census that reads 4 where the construction pinned 3.',
    ],
    answer: 'Rule 1 removes the write door. Rule 2 removes reassignment. Rule 3 removes the subclass door. And Rule 4 — walked in the next section — removes the leak through the mutable interior. The Trip that survives all four seals has one state, forever.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Immutable object',
        def: 'An object whose state is fixed for its whole life. It is built once, through one door. Then it is read forever after, and never written. The four-rule playbook is how a class guarantees it.',
      },
      {
        term: 'Mutator (setter)',
        def: 'A method whose whole job is to change the object’s state — a setter. Rule 1 removes them. With no mutator around, the state cannot change, because no method on the class can change it.',
      },
      {
        term: 'Defensive copy',
        def: 'A fresh copy of a mutable value, made at the class boundary. On the way in, at the constructor. On the way out, at the getter. That way no outside reference ever reaches the interior.',
      },
      {
        term: 'Unmodifiable list',
        def: 'A List from the List.of family. Build it with List.of, element by element, or with List.copyOf from a whole collection. Its mutator methods throw instead of writing — the List says no, loudly.',
      },
      {
        term: 'With-method',
        def: 'The immutable spelling of a change. It is named for what it returns — withSeats — and it builds a fresh object with one component different. The receiver, the object it was called on, stays untouched.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'The benefits census: simple, thread-safe, freely shared',
  },
  {
    kind: 'para',
    text: 'Why seal four doors? Because of what the seals buy, and the census has rows. The first row is SIMPLE — a census word, not a compliment. A mutable object’s **state space** — everything it could ever become — is a big, tangled garden of possibilities. Every setter multiplies the possibilities. To reason about the object, you must reason about its whole possible history. An immutable object has exactly one state. The one it was constructed in. And it holds that state for life. The club’s witness is the 8,400 ledger. The moment the builder returned, the total was fixed. There is no branch of any program, however tangled, in which that object reads anything else. The **invariant** — the thing that stays true forever — was set once, at the door. Nothing after the door can touch it.',
  },
  {
    kind: 'para',
    text: 'The second row cashes lesson 7.3 directly: immutable objects are THREAD-SAFE, with no synchronization at all. Chapter 7 priced the mutable ledger shared between threads. The lock. The visibility rituals. The publication doors. Then it proved the escape. A state that cannot change cannot be corrupted by concurrent access. Why? There is nothing to write, so there is nothing to race over. Every publication door from that proof works for an immutable object. Hand it to another thread unsynchronized. Stash it in a field. Publish it beside a static constant. Every reader still sees the constructed state — the same 8,400 on every thread. That is the easiest thread-safety in Java. And it is not an idiom to memorize. It is a consequence of the four seals.',
  },
  {
    kind: 'table',
    caption: 'The immutability benefits census — three rows bought, one row priced honestly.',
    head: ['The census row', 'What immutability buys', 'The club’s witness'],
    rows: [
      ['SIMPLE', 'one state, forever — the invariant set once at construction', 'the 8,400 ledger: born 8,400, reads 8,400 forever'],
      ['THREAD-SAFE', 'no locks, no synchronization, no publication ritual — the 7.3 verdict', 'the ledger read from any thread, always 8,400'],
      ['FREELY SHARED', 'no defensive copies needed on read; safe as building blocks — map keys, set elements', 'a Trip handed to every caller without a guard'],
      ['THE COST', 'a new object per change — the change is a fresh sibling, not an edit', 'withSeats(14) builds a 9,400 sibling; the old stands'],
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 82 part part-jav82-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE EXPOSURE BUG: the mutable interior leaking      */
/* through the getter, the caller's 4th trail corrupting the census    */
/* (3 pinned at construction, 4 after the add) — and the               */
/* defensive-copy wall that turns the silent corruption into a loud    */
/* refusal: copy in, copy out, both doors guarded.                     */
/* ------------------------------------------------------------------ */

function jav82ExposureSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 492" role="img" aria-label="The exposure bug and its fix. Before: a final class Trip carries one final field naming a mutable List of three trails — Kalsubai 1,646, Harishchandragad 1,422, Rajgad 1,318. The getter returns the interior itself. Caller code receives the List and calls add with a fourth trail; the add is legal and succeeds, and the census reads 4 where the construction pinned 3. After: the defensive-copy fix guards both doors — the constructor copies the caller's List in with List.copyOf and freezes the interior; the caller's add is refused with an exception, the loud refusal preferred over the silent corruption. The strip reads: copy in, copy out — both doors guarded, one state forever.">`)
  parts.push(`<defs><marker id="jav82bArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#dc2626"/></marker></defs>`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the exposure bug — the leak, and the wall that closes it</text>`)
  parts.push(`<text x="400" y="54" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">BEFORE — the interior handed out through a legal door</text>`)
  // the broken Trip card, with the caller's 4th row inside
  parts.push(`<rect x="24" y="66" width="308" height="190" rx="10" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="178" y="90" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#dc2626">class Trip — three seals, one leak</text>`)
  parts.push(`<text x="178" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">one final field: a mutable List of Trail</text>`)
  parts.push(`<text x="178" y="136" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">1 · Kalsubai 1,646</text>`)
  parts.push(`<text x="178" y="156" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">2 · Harishchandragad 1,422</text>`)
  parts.push(`<text x="178" y="176" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">3 · Rajgad 1,318</text>`)
  parts.push(`<text x="178" y="200" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">4 · the caller’s add — the silent 4th row</text>`)
  parts.push(`<text x="178" y="226" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">construction pinned 3 · census reads 4</text>`)
  // the getter door box
  parts.push(`<rect x="360" y="88" width="156" height="64" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="438" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the getter returns</text>`)
  parts.push(`<text x="438" y="132" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the interior itself —</text>`)
  parts.push(`<text x="438" y="152" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the door left open</text>`)
  // the caller card
  parts.push(`<rect x="556" y="88" width="220" height="104" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`)
  parts.push(`<text x="666" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#334155">caller code</text>`)
  parts.push(`<text x="666" y="134" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">List&lt;Trail&gt; t = trip.trails();</text>`)
  parts.push(`<text x="666" y="156" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">t.add(aFourthTrail);</text>`)
  parts.push(`<text x="666" y="178" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">compiles clean — a legal door</text>`)
  // the arrows through the open door
  parts.push(`<line x1="556" y1="120" x2="522" y2="120" stroke="#dc2626" stroke-width="1.5" marker-end="url(#jav82bArrow)"/>`)
  parts.push(`<line x1="360" y1="120" x2="336" y2="120" stroke="#dc2626" stroke-width="1.5" marker-end="url(#jav82bArrow)"/>`)
  // the verdict card
  parts.push(`<rect x="556" y="204" width="220" height="52" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="666" y="226" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">the census reads 4</text>`)
  parts.push(`<text x="666" y="244" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">where 3 was pinned</text>`)
  // divider and the fix panel
  parts.push(`<line x1="24" y1="272" x2="776" y2="272" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="400" y="298" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">AFTER — copy in, copy out, both doors guarded</text>`)
  parts.push(`<rect x="24" y="310" width="460" height="122" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="254" y="334" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">the defensive-copy fix — both doors guarded</text>`)
  parts.push(`<text x="254" y="358" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">copy IN — the constructor copies the caller’s List</text>`)
  parts.push(`<text x="254" y="380" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">freeze — the interior becomes an unmodifiable List</text>`)
  parts.push(`<text x="254" y="402" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">copy OUT — the getter hands out the frozen value</text>`)
  parts.push(`<text x="254" y="424" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the add now meets a refusal, not an opening</text>`)
  parts.push(`<rect x="516" y="310" width="260" height="122" rx="10" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`)
  parts.push(`<text x="646" y="334" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#d97706">the loud refusal</text>`)
  parts.push(`<text x="646" y="358" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the caller’s add is refused</text>`)
  parts.push(`<text x="646" y="380" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">with an exception —</text>`)
  parts.push(`<text x="646" y="402" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">at the call, in the caller’s stack</text>`)
  parts.push(`<text x="646" y="424" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the loud failure beats the silent row</text>`)
  parts.push(`<line x1="488" y1="371" x2="512" y2="371" stroke="#d97706" stroke-width="1.5"/>`)
  parts.push(`<rect x="24" y="444" width="752" height="40" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="469" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">copy in · copy out — both doors guarded, one state forever</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks82b: Block[] = [
  {
    kind: 'para',
    text: 'The third census row deserves its own walk: immutable objects are FREELY SHARED. Think of the club’s library of trek books. If anyone may scribble in a book, the librarian must guard every copy. But a laminated book? Nobody can scribble. Hand it to anyone, freely. A mutable interior read through a getter needs a defensive copy on every read — or a lock, or crossed fingers. Why? Because handing out the interior hands out the ability to change it. An immutable interior needs none of that. Since nobody can change it, nobody needs protecting from anybody. That is why the fourth seal, once applied, retires. After the constructor freezes the List of trails, the getter can hand the interior itself to every caller, forever. No guard. No copy. The same freedom makes immutable objects the honest building blocks of larger structures. A set or a map can hold them without worrying that a key will change underneath the hash table. A value that cannot change cannot fall out of its bucket.',
  },
  {
    kind: 'para',
    text: 'And the census prices its own cost. Why say the price out loud? Because a design lesson that hides its bill is a sales pitch. The immutable change is a NEW OBJECT. Every withSeats, every fresh total, every "just one field different" is a fresh **allocation** — a new piece of memory handed out. And the old object is not edited. It is succeeded. For the club’s ledger — a handful of fields — the price is invisible. For a structure of a million parts changed one part at a time, it is the design’s real constraint. The honest answers are the ones the platform itself uses. Keep the small value objects immutable. Hand the big changing jobs to a mutable companion built for them. Lesson 8.3 will meet exactly such a pair again, when the concatenation verdict prices the String against its StringBuilder. The cost row is not a secret. It is a budget line.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The census, priced on the ledger',
    text: 'Hold the builder’s arithmetic from 8.1 up against the census. The trail fee 500 × 12 seats = 6,000, plus the guide fee 2,400, the total 8,400. Set once at build time. Read forever after. SIMPLE: one state, the state it was born in. THREAD-SAFE: the 7.3 verdict, no lock in sight. FREELY SHARED: any reader, any thread, no defensive copy on the read. And the cost? The moment the club wants 14 seats, the arithmetic runs on a fresh object — 500 × 14 + 2,400 = 9,400 — and the 8,400 original is not edited but succeeded. The rest of this lesson is that one sentence, taken slowly. First the bug that punishes a half-sealed class. Then the change pattern that spends the cost honestly.',
  },
  {
    kind: 'equation',
    latex: '500 \\times 12 + 2400 = 8{,}400',
    note: 'The builder’s ledger from lesson 8.1, now read as an immutability fact. The total was fixed by construction. No code path in the program can make this object read anything else. One state, forever — the census’s first three rows resting on a single line of arithmetic.',
  },
  {
    kind: 'heading',
    text: 'The exposure bug and the defensive-copy fix',
  },
  {
    kind: 'para',
    text: 'Rule 4 exists because of a story, and the story is the club’s. A Trip carries its season roster as a List of Trail. Three peaks, pinned by the committee for 2026: Kalsubai at 1,646 metres, Harishchandragad at 1,422, Rajgad at 1,318 — the 4,386-metre season. Now look closely at the class. It LOOKS sealed. It is final. Its field is final. There is not a setter in sight. The constructor takes the List. The getter returns it. Both lines are perfectly legal Java. So where is the bug? Not in any line. It lives between them. The constructor stored the caller’s List itself. The getter hands that same List out again. The object’s state is reachable from outside, through a door the class opened with the best intentions.',
  },
  {
    kind: 'algorithm',
    title: 'The broken Trip — three seals, one leak',
    lines: [
      { code: 'public final class Trip {', note: 'Rule 3 sealed — the class cannot be extended' },
      { code: '  private final List<Trail> trails;', note: 'Rule 2 sealed — the reference is frozen for life' },
      { code: '  public Trip(List<Trail> source) {', note: 'the caller’s List arrives at the door' },
      { code: '    this.trails = source;', note: 'stored AS-IS — the caller keeps the handle' },
      { code: '  }', note: 'legal Java — the compiler is satisfied' },
      { code: '  public List<Trail> trails() {', note: 'the read door' },
      { code: '    return trails;', note: 'the interior itself — every caller now holds it' },
      { code: '  }', note: 'no setter exists — Rule 1 sealed too' },
      { code: '}', note: 'three seals closed, one leak left open' },
    ],
    note: 'Every seal but the fourth holds. The class is final. The field is final. There is no setter. And yet the object’s state is fully reachable from outside, through two legal lines. Here is the trap again. The final on the field froze the REFERENCE, not the List. trails will name that one List forever. But whoever else names it can change it. This is the gap rule 4 exists to close. The walk below prices it to the rupee.',
  },
  {
    kind: 'para',
    text: 'Now the corruption — in three legal moves. Move one: the committee constructs the Trip with the three-trail List, and the construction pins 3. That is the honest census. Move two: a caller — well-intentioned, a weekend plan in hand — asks for the trails. The caller receives the interior List itself, and calls add to append a fourth trail for a one-day extension. Move three: check the count. Nothing throws. The add is an ordinary method on an ordinary ArrayList, and the loud world of exceptions never noticed. But the List the caller just mutated is the Trip’s own interior. So the next census reads 4 where the construction pinned 3. Notice what did NOT happen. The invalid state did not break in. It walked in through the front door, using the class’s own getter as the invitation. That is what makes it worse than a crash. Silent. Legal. Untraceable after the fact.',
  },
  {
    kind: 'figure',
    caption: 'The exposure bug and the defensive-copy fix, drawn. Above: the sealed Trip whose final field names a mutable List. The getter hands out the interior itself. The caller’s legal add plants a silent 4th row. The census reads 4 where the construction pinned 3. Below: both doors guarded. The constructor copies the caller’s List in. The interior is frozen unmodifiable. The caller’s add is refused with an exception — the loud refusal.',
    svg: jav82ExposureSvg(),
  },
  {
    kind: 'table',
    caption: 'The exposure bug, priced — the census reads 4 where the construction pinned 3, and every single move was legal.',
    head: ['The moment', 'What the code did', 'The trails counted'],
    rows: [
      ['the construction', 'the Trip stores the caller’s three-trail List — Kalsubai 1,646, Harishchandragad 1,422, Rajgad 1,318', '3, pinned'],
      ['the getter call', 'a caller asks for the trails — and receives the interior List itself, not a copy', 'still 3'],
      ['the caller’s add', 'an ordinary add on the List the caller now holds — the Trip’s own interior, mutated in place', '4, silently'],
      ['the census', 'the count is taken again, and the reading disagrees with the construction', '4, where 3 was pinned'],
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk the exposure bug, then close both doors',
    steps: [
      'Take the broken Trip exactly as written. A final class. A final field naming a mutable List. A constructor that stores the caller’s List as-is. A getter that returns the interior. Now construct it with the committee’s three peaks — Kalsubai 1,646, Harishchandragad 1,422, Rajgad 1,318 — and the construction pins 3.',
      'So, walk the leak. The caller receives the interior List itself through the getter. Then the caller calls add with a fourth trail. The call compiles. It runs. It returns normally. Nothing illegal happened anywhere — and that is precisely the problem.',
      'Now, check the damage. The census reads 4. The Trip object still believes it carries three trails — its construction pinned 3. But the List it counts was edited underneath it. Why so quiet? The corruption is silent precisely because the door it used was a legal one.',
      'Now apply the fourth seal at the getter. It returns a frozen unmodifiable List — the List.of family’s product, List.copyOf when a whole collection arrives. The caller’s add is refused with an exception, right at the call site. Price the loud refusal against the silent corruption. That is the bargain the club takes every time.',
      'Then close the second door. The constructor copies the argument IN before freezing it. Now the caller’s original List and the Trip’s interior are two different objects. The caller may mutate their own List all season. The interior never learns about it.',
      'Hence both doors are guarded — copy in, copy out. The Trip’s state is finally unreachable from outside. The three seals that looked sufficient in the listing are now actually true. And the census reads 3 forever.',
    ],
    answer: 'The bug: the census read 4 where the construction pinned 3. A legal getter. A legal add. A silent corruption. The fix: copy in at the constructor, freeze the interior, and hand out the frozen value at the getter — both doors guarded.',
  },
  {
    kind: 'para',
    text: 'Notice which failure the fix chooses, because the choice is the lesson. The broken Trip failed silently. That is the worst kind of wrong. Chapter 7 priced it: a program that stops loudly can be debugged, while a program that continues wrongly cannot. The fixed Trip refuses loudly. The add meets an exception the moment it is attempted. At the call site. In the caller’s own **stack trace** — the list of lines the program was running when it stopped. Naming the exact line that tried to write. Between a silent 4 and a loud exception, the professional takes the exception every time. The loud failure is information. The silent one is a season of corrupt ledgers discovered in December.',
  },
  {
    kind: 'algorithm',
    title: 'The fix — both doors guarded',
    lines: [
      { code: 'public final class Trip {', note: 'the same sealed shell as before' },
      { code: '  private final List<Trail> trails;', note: 'the same frozen reference — now to a frozen List' },
      { code: '  public Trip(List<Trail> source) {', note: 'the caller’s List arrives — and stops at the door' },
      { code: '    this.trails = List.copyOf(source);', note: 'copy IN — a fresh unmodifiable List of the elements' },
      { code: '  }', note: 'the caller’s original and the interior are now two objects' },
      { code: '  public List<Trail> trails() {', note: 'the read door — reopened honestly' },
      { code: '    return trails;', note: 'the frozen interior, shared freely — no copy needed on read' },
      { code: '  }', note: 'an add attempted on it is refused with an exception' },
      { code: '}', note: 'both doors guarded: copy in, freeze, share' },
    ],
    note: 'The pinned fix names List.of — the family name on the door. List.of builds an unmodifiable List from elements spelled out one by one. Its collection sibling List.copyOf takes a whole List at once and returns the same unmodifiable result. That is the spelling that fits a collection arriving at a constructor. Either way, the caller’s add now meets an exception instead of an opening. And because the interior was frozen at the door, the getter needs no copy on the way out. Handing out an unmodifiable List IS handing out a value — the census’s free-sharing row, cashed in code. Before the constructor door was fixed, the honest transitional spelling guarded the getter alone — return List.copyOf(trails), the copy out. That stops the caller’s add, but not the caller’s own handle on the original. Both doors — or the seal is not held.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'A read-only view is not a copy',
    text: 'The platform offers a subtler door, and the exam registers know it. An **unmodifiable view** — a read-only window over a list that still exists, mutably, behind it. Reading through the view is safe. The view refuses writes. But the list behind the window can still be changed by whoever holds it. And every reader of the view watches the change arrive. A defensive COPY is different: it is detached. A fresh object, its own state, backed by nothing the caller can reach. Freeze the interior once — List.copyOf at the constructor — and the interior itself becomes an unmodifiable copy. Then sharing it is the same as sharing a value. One sentence of distinction now saves a season of "who changed my list?" later. And remember: the exposure find-the-bug — a final field naming a mutable interior, handed out through both doors — is a standing OCA and OCP trap on both registers.',
  },
  {
    kind: 'para',
    text: 'With the fourth seal in place, the Trip is what its first three seals always claimed: one state, forever. But an object that never changes raises a question. The roster has been carrying it since chapter 3. When are two of them the SAME? Two separately constructed Kalsubai trails are plainly two objects on the heap. And just as plainly, they are one mountain in the season plan. Answering that takes a pair of methods. **equals** — the method that asks are we the same value. **hashCode** — the method that gives every value its locker number. Lesson 3.2 proved their contract, and the next section turns the proof into the working recipe. The same fields on both sides. The hash law riding beside it. And the **HashSet** census — the set that files values by their hash code — depending on both.',
  },
]

// ---------------------------------------------------------------------------
// seat 82 part part-jav82-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE WITH-PATTERN: the 8,400 itinerary beside its   */
/* fresh 9,400 sibling (withSeats(14)), the old object untouched.      */
/* ------------------------------------------------------------------ */

function jav82WithSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 330" role="img" aria-label="The with-pattern. The original itinerary, built in lesson 8.1: Kalsubai, 12 seats, guide Asha — trail fee 500 × 12 = 6,000 plus the guide fee 2,400, total 8,400, one state forever, still reading 8,400. Beside it, the fresh sibling built by withSeats(14): Kalsubai, 14 seats, guide Asha — trail fee 500 × 14 = 7,000 plus the guide fee 2,400, total 9,400, a new object, never an edit. The bottom strip: withSeats(14) returns a NEW itinerary, 500 × 14 + 2,400 = 9,400, and the old itinerary is untouched — every reader still sees 8,400.">`)
  parts.push(`<defs><marker id="jav82cArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#059669"/></marker></defs>`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the with-pattern — the change is a fresh sibling</text>`)
  // the original itinerary
  parts.push(`<rect x="24" y="48" width="330" height="180" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`)
  parts.push(`<text x="189" y="74" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the original — built in 8.1</text>`)
  parts.push(`<text x="189" y="98" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">Kalsubai · 12 seats · guide Asha</text>`)
  parts.push(`<text x="189" y="120" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">trail fee 500 × 12 = 6,000</text>`)
  parts.push(`<text x="189" y="142" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">guide fee 2,400</text>`)
  parts.push(`<rect x="40" y="158" width="298" height="52" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="189" y="180" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">total 8,400</text>`)
  parts.push(`<text x="189" y="200" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">one state, forever — still reads 8,400</text>`)
  // the fresh sibling
  parts.push(`<rect x="446" y="48" width="330" height="180" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="611" y="74" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the fresh sibling — withSeats(14)</text>`)
  parts.push(`<text x="611" y="98" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">Kalsubai · 14 seats · guide Asha</text>`)
  parts.push(`<text x="611" y="120" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">trail fee 500 × 14 = 7,000</text>`)
  parts.push(`<text x="611" y="142" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">guide fee 2,400</text>`)
  parts.push(`<rect x="462" y="158" width="298" height="52" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="611" y="180" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">total 9,400</text>`)
  parts.push(`<text x="611" y="200" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">a new object — never an edit</text>`)
  // the with-arrow between the cards
  parts.push(`<line x1="358" y1="150" x2="440" y2="150" stroke="#059669" stroke-width="1.5" marker-end="url(#jav82cArrow)"/>`)
  parts.push(`<text x="400" y="130" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">withSeats(14)</text>`)
  parts.push(`<text x="400" y="172" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">a fresh object</text>`)
  // the verdict strip
  parts.push(`<rect x="24" y="248" width="752" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="272" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">itinerary.withSeats(14) returns a NEW itinerary — 500 × 14 + 2,400 = 9,400</text>`)
  parts.push(`<text x="400" y="294" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the old itinerary is untouched — every reader still sees 8,400</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE EQUALS-CRAFT PLATE: the 5 laws and the hash   */
/* law on the Trail walk — two Kalsubai 1,646 trails, one value.       */
/* ------------------------------------------------------------------ */

function jav82EqualsSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 760 316" role="img" aria-label="The equals craft on the Trail walk. Trail a, built by the constructor, carries name Kalsubai and altitude 1,646. Trail b, built by the factory Trail.of, carries the same name and altitude. a equals b is true — one logical value in two objects. The recipe: the SAME significant fields on both sides, name and altitude; hashCode returns Objects.hash of name and altitude, the 31-based composite; getClass for the strict door — on a final class no subclass exists to exclude. The strip: the hash law — equal objects must have equal hash codes; the two Kalsubai trails hash alike, so the HashSet census finds the value it holds.">`)
  parts.push(`<text x="380" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the equals craft — two Kalsubai 1,646 trails</text>`)
  parts.push(`<rect x="24" y="44" width="340" height="76" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`)
  parts.push(`<text x="194" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">Trail a — the constructor’s build</text>`)
  parts.push(`<text x="194" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">name Kalsubai · altitude 1,646</text>`)
  parts.push(`<rect x="396" y="44" width="340" height="76" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`)
  parts.push(`<text x="566" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">Trail b — the factory’s build (Trail.of)</text>`)
  parts.push(`<text x="566" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">name Kalsubai · altitude 1,646</text>`)
  parts.push(`<text x="380" y="140" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">a.equals(b) → true — one logical value in two objects</text>`)
  parts.push(`<rect x="24" y="156" width="712" height="88" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="380" y="180" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the SAME significant fields both sides — (name, altitude)</text>`)
  parts.push(`<text x="380" y="202" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">hashCode: Objects.hash(name, altitude) — the 31-based composite</text>`)
  parts.push(`<text x="380" y="224" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the strict door: getClass — on a final class, no subclass to exclude</text>`)
  parts.push(`<rect x="24" y="256" width="712" height="44" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="380" y="272" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">the hash law — equal objects must have equal hash codes</text>`)
  parts.push(`<text x="380" y="290" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">the two trails hash alike — the HashSet census finds the value it holds</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE COPY-IN, COPY-OUT BENCH: both doors           */
/* guarded — the caller's List stops at the constructor wall; the     */
/* frozen interior is all any reader ever receives.                    */
/* ------------------------------------------------------------------ */

function jav82CopySvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 760 300" role="img" aria-label="Copy in, copy out — both doors guarded. The caller’s List, three trails, mutable — the caller keeps this handle. Door one, the constructor: copy in, List.copyOf of source; the caller’s handle ends at the wall. The Trip interior: an unmodifiable List, frozen at construction. Door two, the getter: the frozen interior shared — or a copy out; never the raw interior. Every reader receives a value, with no handle to the interior.">`)
  parts.push(`<defs><marker id="jav82dArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<text x="380" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">copy in, copy out — both doors guarded</text>`)
  parts.push(`<rect x="24" y="48" width="200" height="96" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`)
  parts.push(`<text x="124" y="72" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">the caller’s List</text>`)
  parts.push(`<text x="124" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">3 trails — mutable</text>`)
  parts.push(`<text x="124" y="116" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the caller keeps this handle</text>`)
  parts.push(`<rect x="252" y="48" width="256" height="96" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="380" y="72" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">DOOR 1 — the constructor</text>`)
  parts.push(`<text x="380" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">copy IN: List.copyOf(source)</text>`)
  parts.push(`<text x="380" y="116" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the caller’s handle ends at the wall</text>`)
  parts.push(`<rect x="536" y="48" width="200" height="96" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="636" y="72" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">the Trip interior</text>`)
  parts.push(`<text x="636" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">an unmodifiable List</text>`)
  parts.push(`<text x="636" y="116" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">frozen at construction</text>`)
  parts.push(`<line x1="228" y1="96" x2="248" y2="96" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav82dArrow)"/>`)
  parts.push(`<line x1="512" y1="96" x2="532" y2="96" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav82dArrow)"/>`)
  parts.push(`<rect x="24" y="180" width="200" height="96" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`)
  parts.push(`<text x="124" y="204" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">every reader</text>`)
  parts.push(`<text x="124" y="226" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">receives a value</text>`)
  parts.push(`<text x="124" y="248" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">no handle to the interior</text>`)
  parts.push(`<rect x="252" y="180" width="256" height="96" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="380" y="204" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">DOOR 2 — the getter</text>`)
  parts.push(`<text x="380" y="226" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the frozen interior shared —</text>`)
  parts.push(`<text x="380" y="248" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">or a copy out; never the raw one</text>`)
  parts.push(`<line x1="620" y1="148" x2="504" y2="176" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav82dArrow)"/>`)
  parts.push(`<line x1="248" y1="228" x2="228" y2="228" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav82dArrow)"/>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks82c: Block[] = [
  {
    kind: 'heading',
    text: 'The equals and hashCode craft, deepened',
  },
  {
    kind: 'para',
    text: 'A value class — a class whose objects represent values, like Trail or the ledger — has a notion of sameness that reference comparison cannot express. Two Kalsubai 1,646 trails built by two separate constructor calls are two objects on the heap; to the == operator they are as different as Kalsubai and Rajgad. But the club does not care which heap object a trail is — it cares which mountain the trail names. Logical equality is that caring, encoded: equals answers "is this the same value?" where == answers "is this the same object?" Lesson 3.2 proved the contract that keeps the collections honest; this section turns the proof into the working recipe, because an immutable value class is exactly the place the craft pays full wage.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE FIVE LAWS, AND THE HASH LAW (the 3.2 contract, cashed)',
    text: 'Reflexive: x.equals(x) is true — every object equals itself. Symmetric: if x.equals(y) is true then y.equals(x) is true — the two sides must agree, always, in both directions. Transitive: if x.equals(y) and y.equals(z) are true, then x.equals(z) is true. Consistent: repeated calls of x.equals(y) return the same answer, provided nothing the comparison reads ever changes. Non-nullity: x.equals(null) is false — never true, never an exception. And beside the five, the hash law: EQUAL OBJECTS MUST HAVE EQUAL HASH CODES — the law every hash-based collection rides, and the law broken most often by accident.',
  },
  {
    kind: 'table',
    caption: 'The equals contract on the club’s own witness — two separately constructed Kalsubai 1,646 trails are one logical value, and every law holds.',
    head: ['The law', 'What it says', 'The Trail check — Kalsubai 1,646 twice'],
    rows: [
      ['reflexive', 'x.equals(x) is true', 'the trail equals itself — held by construction'],
      ['symmetric', 'x.equals(y) and y.equals(x) agree', 'two Kalsubai trails: true from either side'],
      ['transitive', 'x = y and y = z give x = z', 'any third Kalsubai 1,646: all three equal'],
      ['consistent', 'the answer never changes between calls', 'immutable fields — the answer cannot change'],
      ['non-nullity', 'x.equals(null) is false, never a crash', 'no trail equals the absent trail'],
      ['the hash law', 'equal objects have equal hash codes', 'the two Kalsubai trails hash alike'],
    ],
  },
  {
    kind: 'para',
    text: 'The recipe itself is short enough to pin in one breath: the SAME significant fields on both sides — equals compares exactly the fields hashCode hashes; Objects.hash for the composite — the one-line hash that folds the fields through the platform’s 31-based mix; and getClass for the strict door — the comparison proceeds only when both objects are of the same runtime class. On a final class the strict door costs nothing, because no subclass exists to be excluded: that is rule 3 of the playbook paying a second wage. For Trail the significant fields are its whole value — the name and the altitude, the pair (name, altitude), nothing more.',
  },
  {
    kind: 'algorithm',
    title: 'Trail — the equals and hashCode craft',
    lines: [
      { code: '@Override', note: 'the override marker — the compiler checks the signature' },
      { code: 'public boolean equals(Object o) {', note: 'the parameter is Object — the craft’s first rule' },
      { code: '  if (o == this) {', note: 'identity — fast, and reflexive by construction' },
      { code: '    return true;', note: 'the same object: no fields need reading' },
      { code: '  }', note: 'the identity door closes' },
      { code: '  if (o == null || o.getClass() != getClass()) {', note: 'the strict door — null and foreign classes refused' },
      { code: '    return false;', note: 'non-nullity holds: never an exception, just false' },
      { code: '  }', note: 'the type door closes' },
      { code: '  Trail other = (Trail) o;', note: 'the cast is safe — the door above proved the class' },
      { code: '  return name.equals(other.name)', note: 'the first significant field — (name, altitude)' },
      { code: '      && altitude == other.altitude;', note: 'the second — the same pair the hash uses' },
      { code: '}', note: 'equals: the significant fields, compared' },
      { code: '@Override', note: 'the other half of the craft' },
      { code: 'public int hashCode() {', note: 'ride it beside equals, always' },
      { code: '  return Objects.hash(name, altitude);', note: 'Objects.hash — the composite over the SAME fields' },
      { code: '}', note: 'the 31-based composite, one line' },
    ],
    note: 'Read the two methods as one rule in two spellings: the fields equals compares — (name, altitude) — are exactly the fields hashCode hashes. Break that symmetry, compare the altitude but forget it in the hash, and equal trails land in different buckets: the HashSet census answers false for a value that is standing right there in the set — lesson 3.2’s proof, priced on the club. The strict door — getClass — costs nothing on a final class: no subclass can exist, so the strict spelling and the lenient one agree on every possible pair.',
  },
  {
    kind: 'para',
    text: 'Walk two trails through the craft. One: new Trail("Kalsubai", 1646), built for the season roster by the constructor. Another: Trail.of("Kalsubai", 1646), built by the factory for a different feature — a separate object at a separate address. The census calls a.equals(b): the identity door misses, the strict-class door passes — both are Trail — and the significant fields agree: the name Kalsubai equals the name Kalsubai, the altitude 1,646 equals 1,646. True — one logical value in two objects. Then the hash law keeps the HashSet honest, riding the 3.2 proof: the set hashes the second trail with the same Objects.hash composite, lands in the same bucket as the first, confirms with equals, and reports "already present" instead of quietly storing a duplicate peak. And immutability holds the consistent law for free — the fields cannot change, so the answer cannot change: the census’s SIMPLE row, cashed a second time.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The three classic breaks — and how the seals prevent them',
    text: 'Symmetry breaks when equals knows about another class: a trail that compares equal to a string spelling its name, while the string’s own equals knows nothing about trails — the two sides disagree, and a collection holding one starts answering contains unpredictably. Transitivity breaks when a subclass adds a value component: the parent calls two objects equal, the child calls them unequal, and the chain collapses — but rule 3 sealed the subclass door, so the break cannot be written. Consistency breaks when equals reads mutable state: two trails equal today and unequal after a setter runs — but rule 1 removed the setter and rule 2 froze the fields. The playbook does not merely coexist with the equals contract; it enforces the hard rows of it.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Equivalence relation',
        def: 'A comparison that partitions objects into groups whose members are interchangeable — the five laws (reflexive, symmetric, transitive, consistent, non-nullity) are exactly what makes equals one.',
      },
      {
        term: 'Significant field',
        def: 'A field that participates in the equality of the value. The craft’s rule: the significant fields are compared in equals and hashed in hashCode — the same fields, both sides.',
      },
      {
        term: 'Logical equality',
        def: 'Sameness of value, as distinct from sameness of object. Two Kalsubai 1,646 trails are logically equal — one mountain, two heap objects.',
      },
      {
        term: 'Value class',
        def: 'A class whose objects represent values rather than identities — Trail, the ledger, a fee. The classes the immutability recipe fits best, and the classes that owe the world an equals.',
      },
      {
        term: 'Record',
        def: 'The platform’s one-line spelling of the playbook: final components, no setters, and equals and hashCode generated over all the components — the recipe automated, the interior discipline still the author’s.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'The record verdict and the with-pattern',
  },
  {
    kind: 'para',
    text: 'Now count what the four rules cost to write by hand: a final class, private final fields, a constructor, accessors, no setters — and then equals and hashCode done right, the same fields both sides, the hash law riding beside. Lesson 3.3 introduced the platform’s answer, and this is where it cashes: a RECORD is the playbook in one line. The components are final; the class is final; there are no setters; and equals and hashCode are generated over all the components — the same fields both sides, for free. One line of declaration does what this lesson spent three sections doing by hand. The recipe is not being discarded; it is being automated — and knowing the recipe is what lets you read what the record actually gives you.',
  },
  {
    kind: 'algorithm',
    title: 'The TripLedger record — the playbook in one line',
    lines: [
      { code: 'public record TripLedger(String trail, int fee,', note: 'the components ARE the state — one line' },
      { code: '                         int seats, int guideFee) {', note: 'final components: the record freezes them' },
      { code: '  public int total() {', note: 'a derived read — no field is written' },
      { code: '    return fee * seats + guideFee;', note: 'the 8.1 arithmetic: 500 × 12 + 2,400 = 8,400' },
      { code: '  }', note: 'the census reads; it never writes' },
      { code: '  public TripLedger withSeats(int newSeats) {', note: 'the with-method — the immutable change' },
      { code: '    return new TripLedger(trail, fee, newSeats, guideFee);', note: 'a fresh ledger, one component different' },
      { code: '  }', note: 'the receiver untouched — change without mutation' },
      { code: '}', note: 'equals and hashCode: generated, all components, free' },
    ],
    note: 'Count what the header replaces from this lesson: a final class (records are final), private final fields (the components), no setters (none are generated), accessors (one per component, free), and the equals and hashCode craft — generated over ALL the components, the same fields both sides, exactly the recipe this lesson wrote by hand. What the record does not replace is rule 4: a record whose component is a mutable List still leaks, because the compiler freezes the reference, not the interior. The playbook is automated; the interior discipline is still the author’s.',
  },
  {
    kind: 'para',
    text: 'The with-method is the immutable change, spelled honestly. A mutable design would edit: a setSeats(14) call, the object’s total quietly becoming something else under every reader holding it. The immutable design returns: withSeats(14) builds a NEW itinerary — same trail, same guide, 14 seats — and hands that back. The arithmetic happens on the fresh object: the trail fee 500 × 14 = 7,000 plus the guide fee 2,400, a total of 9,400. And the original? Untouched — uneditable, in fact — still reading 8,400, so every reader holding it keeps the total it was promised. The change is priced where it happens: one new object, one clear owner of the new state, zero readers surprised. Even the naming keeps the semantics audible — with, a preposition, a new thing with one field different; never set, a verb that would lie about what happens.',
  },
  {
    kind: 'figure',
    caption: 'The with-pattern. The original 8,400 itinerary beside its fresh sibling built by withSeats(14): the same trail and guide, 14 seats, the arithmetic 500 × 14 = 7,000 plus the guide fee 2,400 — a total of 9,400 on a NEW object. The original is never edited; every reader of the old object still sees 8,400.',
    svg: jav82WithSvg(),
  },
  {
    kind: 'algorithm',
    title: 'withSeats on the 8.1 itinerary — the class spelling',
    lines: [
      { code: 'public TripItinerary withSeats(int newSeats) {', note: 'a preposition, not a verb — the functional style' },
      { code: '  return new TripItinerary.Builder(trail)', note: 'the 8.1 builder, cashed: every parameter named' },
      { code: '      .seats(newSeats)', note: 'the one component that changes' },
      { code: '      .guide(guide)', note: 'the rest carried over, unchanged' },
      { code: '      .build();', note: 'a NEW immutable itinerary, returned' },
      { code: '}', note: 'the receiver never ran a line — with is not set' },
    ],
    note: 'On the builder-built itinerary, the with-method is a one-line builder call: the same named-parameter discipline from lesson 8.1, spent on a change instead of a creation. The fresh object carries the arithmetic — the trail fee 500 × 14 = 7,000 plus the guide fee 2,400, the total 9,400 — and the original keeps its 8,400 forever. On the record, the same move is the three-line withSeats above: a new TripLedger with one component different, everything else carried across.',
  },
  {
    kind: 'derivation',
    title: 'The with-pattern arithmetic, read three times',
    statement: 'The original itinerary and its fresh sibling, priced side by side: the change lands on a new object, and the original never runs a line.',
    steps: [
      {
        label: 'The original, built in 8.1',
        formula: '500 \\times 12 + 2400 = 8{,}400',
        explanation: 'Twelve seats on Kalsubai at the trail fee 500, plus the guide fee 2,400 — the builder’s ledger, fixed at construction.',
      },
      {
        label: 'The fresh sibling — withSeats(14)',
        formula: '500 \\times 14 + 2400 = 9{,}400',
        explanation: 'Fourteen seats on the same trail with the same guide: a new object, its own total, computed on frozen fields at its own construction.',
      },
      {
        label: 'The original, re-read',
        formula: '8{,}400',
        explanation: 'No arithmetic runs at all — the object was never written to, so the total it was born with is the total it still reads.',
      },
    ],
    result: 'The with-pattern in one ledger: withSeats(14) returns a fresh 9,400 itinerary, and the original keeps reading 8,400 — the census’s cost row, spent exactly where the change happens.',
  },
  {
    kind: 'formula',
    name: 'The itinerary total (s seats, guide fee 2,400)',
    latex: 'T = 500 \\times s + 2{,}400',
    note: 'The trail fee 500 a seat, plus the guide fee 2,400: s = 12 gives the builder’s 8,400 ledger; s = 14 gives the 9,400 fresh sibling of the with-pattern.',
  },
  {
    kind: 'table',
    caption: 'The with-pattern ledger — the change is a fresh object, and the old total stands.',
    head: ['The itinerary', 'The arithmetic', 'The total reads'],
    rows: [
      ['the original — built in 8.1', 'trail fee 500 × 12 = 6,000, plus the guide fee 2,400', '8,400, forever'],
      ['the fresh sibling — withSeats(14)', 'trail fee 500 × 14 = 7,000, plus the guide fee 2,400', '9,400, a new object'],
      ['the original, re-read after the change', 'no arithmetic — the object never ran a line', 'still 8,400, untouched'],
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The OCA and OCP lens',
    text: 'Three recognitions from this lesson are standing exam material. The equals-law questions: given a broken equals, name the law it breaks — a one-way comparison to another class is symmetry; a subclass adding a component is transitivity; a hash that skips a compared field is the hash law. The exposure find-the-bug: a final field naming a mutable interior, handed out through the getter — the answer is the defensive copy, both doors, copy in and copy out. And the with-pattern trap: a method named with that "changes" one field — the correct reading is a returned fresh object with the original untouched, and the wrong options always include the in-place edit. The recipe, the census, the craft and the pattern — four question families, one lesson.',
  },
  {
    kind: 'para',
    text: 'The chapter’s arc now stands half-built. Lesson 8.1 took the census of the creation doors — the factory’s five wins, the telescoping problem the builder answered, the 8,400 ledger those idioms produced. This lesson promoted the 7.3 verdict into that craft: the recipe that makes objects one-state, the census that prices what that buys, the defensive copies that keep the promise honest when interiors are mutable, the equals and hashCode craft that gives values their sameness, and the record — the whole playbook folded into a line, spending its cost honestly through the with-pattern. What remains is the working professional’s field guide to failure: the pitfalls census, from the null return to the boxed comparison, and the ecosystem around it — the build tools and the test discipline that turn these crafts into shipped software. Lesson 8.3 prices every one of those traps, and the chapter review assembles the whole; chapter 9 receives the synthesis.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The club seals a mutable Trip with the four-rule playbook. Which rule closes the SUBCLASS door — the extension that could behave as if the object’s state had changed?',
        options: [
          'Rule 1 — no setters: with no mutator methods on the class, a subclass has nothing to call.',
          'Rule 2 — all fields final: a subclass cannot reassign a final field, so the door is closed.',
          'Rule 4 — defensive copies: once the interior is copied, any subclass is harmless.',
          'Make every field private — the access-level seal that stops subclassing.',
          'Rule 3 — the class final, or private constructors plus static factories: no subclass can exist.',
        ],
        answer: 4,
        explain: 'Rule 3 is the extension seal: a final class admits no extends clause anywhere in the program, and the alternative spelling — every constructor private, with static factories as the only public door — reaches the same end while leaving the class room to swap implementations behind the factory. The distractors fail on the door itself: Rule 1 removes the write door, but a subclass can still ADD its own mutators and fields; Rule 2 freezes this class’s fields, but a subclass can declare new mutable ones; Rule 4 guards a mutable interior, not the class hierarchy; and private fields hide state from other classes without preventing extension at all — access and inheritance are different doors.',
      },
      {
        q: 'Which row of the benefits census is the honest pair — what immutability buys on the read side, and the cost it prices?',
        options: [
          'Buys thread-safety — provided every reader synchronizes on the object first.',
          'Buys simplicity — until the first setter runs and the state space reopens.',
          'Buys free sharing — because every read returns a fresh defensive copy to the caller.',
          'Buys free sharing — no defensive copies needed on read; the cost: a new object per change.',
          'The cost is zero — the compiler optimizes the fresh object away entirely.',
        ],
        answer: 3,
        explain: 'The census: immutable objects are simple (one state, forever), thread-safe (the 7.3 verdict — no lock anywhere), and freely shared — because no read can change the object, no read needs a guard or a copy; the honest cost is that every change is a fresh object. Option 0 fails because the whole point of the 7.3 verdict is that NO synchronization is owed. Option 1 fails because an immutable class has no setter — the one state cannot reopen. Option 2 fails inside out: free sharing comes precisely from NOT copying on read; a fresh copy per read is the mutable world’s tax. Option 4 fails because the cost is real — the allocation happens, and honest designs price it rather than deny it.',
      },
      {
        q: 'The broken Trip is constructed carrying a mutable List of 3 trails, and a caller who received the List through the getter adds a 4th. What does the census read, and through which door did the change arrive?',
        options: [
          '3 — the add is refused, because the field holding the List is final.',
          '4 — through a legal door: the getter handed out the interior List itself.',
          '4 — through an illegal door: the caller had to use reflection to reach the interior.',
          'An exception — the getter refuses the add at the call site.',
          '4, but only in the caller’s own copy — the Trip still counts 3.',
        ],
        answer: 1,
        explain: 'The getter returned the interior List itself, so the caller’s add mutated the Trip’s own state in place — a perfectly legal call on a perfectly legal reference — and the census now reads 4 where the construction pinned 3. Option 0 fails on the oldest trap: final freezes the REFERENCE — the field will name that one List forever — but the List it names is still mutable, so the add succeeds. Option 2 fails because no break-in happened: the class opened the door itself, which is exactly what makes the exposure bug silent. Option 3 describes the FIXED trip — the frozen interior whose add throws — not the broken one. Option 4 fails because no copy was ever made: the caller held the interior itself, not a snapshot.',
      },
      {
        q: 'Trail overrides equals on the significant fields (name, altitude) — the same fields hashCode hashes. Two separately constructed trails, both Kalsubai at 1,646 metres. What does a.equals(b) return, and why?',
        options: [
          'true — the same significant fields, the same values: one logical value in two objects.',
          'false — equals compares references by default, and these are two heap objects.',
          'false — two separate objects can never agree on their hash codes, so equals must refuse.',
          'true only if both trails were produced by the same factory call.',
          'false — Objects.hash was used for the composite, so the fields cannot match.',
        ],
        answer: 0,
        explain: 'The craft is the rule: equals compares exactly the significant fields, and both trails carry the name Kalsubai and the altitude 1,646 — so a.equals(b) is true: one logical value in two separate objects. Option 1 confuses equals with == — reference comparison is the OPERATOR’s job, and the whole point of overriding equals is to answer logical equality instead. Option 2 inverts the hash law: equal objects MUST have equal hash codes — Objects.hash folds the same fields on both, so the codes agree by construction. Option 3 invents an instance-control condition the craft never states: the fields decide, not the origins — two constructions of the same value are equal. Option 4 fails on pure inversion: Objects.hash is the composite that KEEPS the pair consistent with equals, not a refusal mechanism.',
      },
      {
        q: 'The 8,400 itinerary — the trail fee 500 a seat, the guide fee 2,400 — receives the call withSeats(14). What comes back, and what does the original object read afterwards?',
        options: [
          'The same itinerary, edited in place to a 9,400 total.',
          'A fresh 9,400 itinerary — and the original now reads 9,400 as well.',
          'A fresh itinerary totalling 500 × 14 + 2,400 = 9,400 — the original still reads 8,400.',
          'The same itinerary with 14 seats, its total still 8,400 until a rebuild runs.',
          'A builder object — the itinerary must be built again before any total exists.',
        ],
        answer: 2,
        explain: 'The with-pattern is the immutable change: withSeats(14) returns a NEW itinerary — the arithmetic 500 × 14 = 7,000 plus the guide fee 2,400, a total of 9,400 — and the receiver is never touched, so the original still reads 8,400. Option 0 fails because an immutable object has no write door: no edit, no setter, no in-place anything. Option 1 fails on the second half: the original object keeps its constructed total, and every reader holding it keeps the 8,400 they were promised. Option 3 fails twice over — the seats change only on the fresh object, and that object’s total is 9,400 the moment it is built, with no rebuild debt. Option 4 confuses the doors: the builder was 8.1’s creation door; withSeats is the change door, and it returns a finished itinerary directly.',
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
            q: 'The four seals, recited. The club’s first Trip draft had: a setSeats method, reassignable fields, an open extends clause, and a mutable ArrayList of trails stored as-is at construction. State the four rules of the immutability playbook in the pinned order, and for each rule name the one thing it removes.',
            solution: [
              'Take the draft door by door, in the playbook’s pinned order: the write door, the reassignment door, the subclass door, and the leak.',
              'So, Rule 1 — no setters: it removes the write door. setSeats has no replacement in the sealed design; a change becomes a with-method that returns a fresh object, never an edit of this one.',
              'Now, Rule 2 — all fields final: it removes reassignment. Once the constructor ends, no field of the Trip can be assigned again; the refusal is the compiler’s, at compile time, not a runtime discipline.',
              'Check Rule 3 — the class final, or private constructors plus factories: it removes the subclass door. No extends Trip can exist, so no subclass can add state or override behaviour to pretend the object changed.',
              'Hence Rule 4 — defensive copies for any mutable interior: it removes the leak. The ArrayList is copied in at the constructor and never handed out raw; the caller holds a value, never the interior.',
            ],
            answer: 'Rule 1 removes the write door, Rule 2 removes reassignment, Rule 3 removes the subclass door, Rule 4 removes the leak — four doors closed, one state forever.',
          },
          {
            q: 'The exposure census. A Trip is constructed carrying the committee’s three-trail List — Kalsubai 1,646, Harishchandragad 1,422, Rajgad 1,318, the 4,386-metre season — and the broken getter hands out the interior List itself. A caller adds a fourth trail. What does the census read now, through which door did the change arrive, and what changes once the getter returns a frozen unmodifiable List instead?',
            figures: [
              {
                caption: 'The copy-in, copy-out bench: the caller’s mutable List meets a wall at the constructor, the interior is frozen unmodifiable, and the frozen value is all any reader ever receives.',
                svg: jav82CopySvg(),
              },
            ],
            solution: [
              'Take the construction first: the Trip is built with the three-trail List — 1,646 + 1,422 + 1,318 = 4,386 metres — and the construction pins 3 trails.',
              'So, the caller receives the interior List itself through the getter — no copy, no view, the actual object — and calls add with a fourth trail.',
              'Now, the census reads 4: the add mutated the Trip’s own interior, and the count disagrees with the construction. The change arrived through a legal door — the class’s own getter — which is what makes it a corruption rather than a break-in.',
              'Check the fix at the getter: it returns an unmodifiable List — the List.of family’s freeze, List.copyOf in the collection spelling. The caller’s add is refused with an exception, at the call site, in the caller’s own stack.',
              'Hence both doors guarded: the constructor also copies IN, so the caller’s original List and the Trip’s interior are separate objects. The census reads 3 forever — and the loud exception is the price of honesty, preferred over the silent 4 every time.',
            ],
            answer: 'The broken Trip counts 4 where the construction pinned 3, the change arriving through the legal getter; the frozen getter turns the silent corruption into a loud refusal, and copying in at the constructor makes the interior unreachable — both doors guarded.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The census priced on the ledger. The Kalsubai itinerary from 8.1 — the trail fee 500 a seat, the guide fee 2,400 — was built with 12 seats and totalled 8,400. Asha, Bala and Chetan each hold the same immutable itinerary object and read its total from three different threads. What does each reader see, what synchronization does the design owe them, and what does the census price when the seats change to 14?',
            solution: [
              'Take the arithmetic first: the trail fee 500 × 12 seats = 6,000, plus the guide fee 2,400 — the total 8,400, fixed at construction.',
              'So, all three readers see 8,400: the object has one state, the state it was born in, and no thread can change it — there is no setter, no mutable field, no door.',
              'Now, the synchronization owed: none at all. This is the 7.3 verdict cashed — an object that cannot change cannot be corrupted by concurrent access, and every publication door works without a lock.',
              'Check the cost row: changing to 14 seats cannot edit the object — the immutable change is a fresh sibling, built by withSeats(14): 500 × 14 = 7,000, plus 2,400, a total of 9,400 on a new object.',
              'Hence the census closes: SIMPLE — one state, forever, all three readers reading 8,400; THREAD-SAFE — no lock, the 7.3 proof; FREELY SHARED — each read hands out a value, no defensive copy; and the cost priced honestly — a new object per change.',
            ],
            answer: 'Each reader sees 8,400 with no synchronization owed; the 14-seat change is a fresh 9,400 sibling, the original untouched.',
          },
          {
            q: 'The equals walk. Trail carries (name, altitude) as its significant fields. Two trails are built separately — one by the constructor, one by Trail.of — both Kalsubai at 1,646 metres. Write the equals and hashCode pair by the recipe, then check the five laws and the hash law on the pair, and say what the HashSet census reports when both are added.',
            figures: [
              {
                caption: 'The equals-craft plate: two separately built Kalsubai 1,646 trails, one logical value — the same significant fields on both sides, Objects.hash for the composite, and the hash law that keeps the HashSet honest.',
                svg: jav82EqualsSvg(),
              },
            ],
            solution: [
              'Take the recipe in one breath: the SAME fields both sides, Objects.hash for the composite, getClass for the strict door.',
              'So, the pair: equals returns false unless the other object is non-null and of the same runtime class, then compares name with equals and altitude with ==; hashCode returns Objects.hash(name, altitude) — the same two fields, the 31-based composite.',
              'Now, the two Kalsubai 1,646 trails: reflexive — each equals itself; symmetric — a.equals(b) and b.equals(a) both true; transitive — any third Kalsubai 1,646 joins the chain; non-null — neither equals the absent trail; and the answer is consistent because the fields are final, so the answer cannot change.',
              'Check the hash law: the two trails are equal, so their hash codes are equal — Objects.hash folds the same fields on both, so the codes agree by construction.',
              'Hence the HashSet census: the second trail hashes to the same bucket, equals confirms it, and the set reports "already present" — one Kalsubai in the census, not two. The ride is the 3.2 proof: the hash law finds the bucket, equals confirms the value.',
            ],
            answer: 'a.equals(b) is true — one logical value in two objects; all five laws hold, the hash law holds, and the HashSet census holds one Kalsubai, not two.',
          },
          {
            q: 'The record verdict. Rewrite the itinerary ledger as a record — TripLedger, with components trail, fee, seats and guideFee, a derived total, and a withSeats method. Which rules of the playbook does the record give free, and which rule is still yours to enforce? Build TripLedger with Kalsubai, fee 500, 12 seats, guide fee 2,400 — and state the total.',
            solution: [
              'Take the record declaration: the components trail, fee, seats and guideFee are declared once, and the record does the rest mechanically.',
              'So, the free rules: the components are final fields — Rule 2 free; there are no setters — Rule 1 free; the record is final — Rule 3 free; and equals and hashCode are generated over all the components, the same fields both sides — the 3.2 craft free.',
              'Now, the rule that is still yours: Rule 4. A record whose component is a mutable List still leaks — the compiler freezes the reference, not the interior. The interior discipline stays with the author.',
              'Check the arithmetic: total is the derived read — fee × seats + guideFee = 500 × 12 + 2,400 = 8,400 on frozen fields.',
              'Hence the verdict: the record is the playbook in one line — Rules 1 through 3 and the equals craft automated, the total reading 8,400, and the fourth seal still the author’s own.',
            ],
            answer: 'Rules 1-3 and the equals/hashCode craft come free; Rule 4 — the interior discipline — remains the author’s; the total reads 8,400.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Find the bug — the exam walk. A colleague submits a final class TripPlan with a final field carrying a mutable List of the three pinned trails, a constructor that stores the argument List as-is, and a getter that returns the field directly. The construction pinned 3; a season later the census reads 4. Name both doors the corruption used, write the one-line fix for each, and say what the caller now meets instead of silence.',
            solution: [
              'Take the symptoms first: the class is final and the field is final — three seals look closed — yet the census reads 4 where the construction pinned 3. The bug must live in the one rule not visible in the class header.',
              'So, door one — the constructor: the argument List was stored as-is, so the caller kept a live reference to the interior and could add a fourth trail after construction, from outside the class, legally.',
              'Now, door two — the getter: it returns the field directly, so every caller receives the interior itself, and any add anywhere mutates the plan’s own state. Both doors are the exposure bug; the corruption arrived through legal doors, which is why it was silent.',
              'Check the fixes: at the constructor, copy IN — List.copyOf(source) — so the interior is a fresh frozen object the caller cannot reach; at the getter, hand out the frozen interior — or a copy out — never the raw field.',
              'Hence what the caller meets instead of silence: the add on the unmodifiable List is refused with an exception, at the call site — the loud refusal. The census reads 3 forever, and the bug family is named for the exam: a final field naming a mutable interior, exposed through both doors.',
            ],
            answer: 'The constructor stored the caller’s List and the getter returned the interior — both doors; the fixes are copy in (List.copyOf at the constructor) and the frozen interior at the getter, and the caller now meets a loud exception instead of a silent 4.',
          },
          {
            q: 'The with-chain. The original itinerary — the 8,400 ledger — receives two calls in sequence: first withSeats(14), and then, on the fresh result, withSeats(12). State the total of each object after both calls, what the original reads, and what a generated equals — over trail, seats and guide — would say about the original and the final object.',
            solution: [
              'Take the original: the trail fee 500 × 12 seats = 6,000, plus the guide fee 2,400 — the total 8,400, one state, forever.',
              'So, the first call: withSeats(14) returns a NEW itinerary — 500 × 14 = 7,000, plus 2,400, a total of 9,400. The original is not edited; it still reads 8,400.',
              'Now, the second call, on the fresh object: withSeats(12) returns another new itinerary — 500 × 12 = 6,000, plus 2,400, back to 8,400 — a sibling of the original in every component: the same trail, the same seats, the same guide.',
              'Check the census after both calls: three objects exist — the original at 8,400, the 14-seat sibling at 9,400, and the final 12-seat sibling at 8,400 — and no call changed any object that already existed.',
              'Hence the equals question: a generated equals over the components compares the original and the final sibling — the same trail Kalsubai, the same 12 seats, the same guide Asha — and returns true: one logical value in two objects, different heap addresses, one itinerary. That is the with-pattern’s whole honesty: change without mutation, history without corruption.',
            ],
            answer: 'After both calls the objects read 8,400, 9,400 and 8,400; the original never changed; and a generated equals says the original and the final sibling are one logical value — true.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 83 part part-jav83-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE PITFALLS TABLE: six traps on the left rail,     */
/* six fixes on the right — the bench this lesson returns to, every    */
/* row a door left open and the same door named and closed.            */
/* ------------------------------------------------------------------ */

function jav83PitfallsSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 472" role="img" aria-label="The pitfalls table, drawn as a bench — six traps on the left rail, six fixes on the right. Row 1: find hands back null, check it or crash; the fix is the Optional door, absence visible in the type. Row 2: the 0-row roster returned as null, the empty answer dressed as an error; the fix is the empty list, 0 rows, the for-each rides clean. Row 3: == on two boxes, references compared, not values; the fix is equals for boxes, == stays with the primitives. Row 4: String += in a loop, the growing buffer re-copied each append; the fix is the StringBuilder, one buffer, appends, linear. Row 5: double for the rupee ledger, 0.1 + 0.2 = 0.30000000000000004; the fix is the integer ledger, paise or whole rupees. Row 6: varargs on the hot path, a hidden array on every call; the fix is plain overloadings, the array only past the fixed arities. Bottom law: every trap is a door left open — every fix is the door named and closed.">`)
  parts.push(`<defs><marker id="jav83aArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the pitfalls bench — six traps, six fixes</text>`)
  parts.push(`<text x="199" y="54" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#dc2626">THE TRAP</text>`)
  parts.push(`<text x="601" y="54" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#059669">THE FIX</text>`)
  const rows = [
    { trap: 'the null return', tsub: 'find hands back null — check it or crash', fix: 'the Optional door', fsub: 'absence visible in the type' },
    { trap: 'null for the 0-row roster', tsub: 'the empty answer dressed as an error', fix: 'the empty list', fsub: '0 rows — the for-each rides clean' },
    { trap: '== on two boxes', tsub: 'references compared, not values', fix: 'equals for boxes', fsub: '== stays with the primitives' },
    { trap: 'String += in a loop', tsub: 'the growing buffer re-copied each append', fix: 'the StringBuilder', fsub: 'one buffer — appends, linear' },
    { trap: 'double for the rupee ledger', tsub: '0.1 + 0.2 = 0.30000000000000004', fix: 'the integer ledger', fsub: 'paise or whole rupees' },
    { trap: 'varargs on the hot path', tsub: 'a hidden array on every call', fix: 'plain overloadings', fsub: 'the array only past the fixed arities' },
  ]
  for (let i = 0; i < rows.length; i++) {
    const y = 66 + i * 54
    parts.push(`<rect x="24" y="${y}" width="350" height="48" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>`)
    parts.push(`<text x="199" y="${y + 21}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">${rows[i].trap}</text>`)
    parts.push(`<text x="199" y="${y + 38}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${rows[i].tsub}</text>`)
    parts.push(`<line x1="378" y1="${y + 24}" x2="420" y2="${y + 24}" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav83aArrow)"/>`)
    parts.push(`<rect x="426" y="${y}" width="350" height="48" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
    parts.push(`<text x="601" y="${y + 21}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">${rows[i].fix}</text>`)
    parts.push(`<text x="601" y="${y + 38}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${rows[i].fsub}</text>`)
  }
  parts.push(`<rect x="24" y="400" width="752" height="58" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="424" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">every trap is a door left open — every fix is the door named and closed</text>`)
  parts.push(`<text x="400" y="446" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">recognise the trap · name the fix · the census this lesson keeps</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* __ELI5_JAV_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 8.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson82: Lesson = {
  id: 'jav-immutability-playbook',
  number: '8.2',
  title: 'The Immutability Playbook',
  concepts: [
    'THE RECIPE CASHED (EJ item 17 promoted from 7.3 into the creation craft): (1) no setters; (2) all fields final; (3) the class final OR private constructors + factories; (4) defensive copies for any mutable interior',
    'THE BENEFITS CENSUS: immutable objects are SIMPLE (one state, forever), THREAD-SAFE (the 7.3 verdict), FREELY SHARED (no defensive copies needed on read) — and the design cost priced honestly (a new object per change)',
    'THE EXPOSURE BUG: a Trip carrying a mutable List of 3 trails exposed through its getter; a caller adds a 4th — the census reads 4 where the construction pinned 3; the silent corruption priced; THE DEFENSIVE-COPY FIX (EJ item 50): the getter returns List.of(trails) — the caller’s add refused with an exception (the loud refusal preferred); the constructor-side copy too (copy in, copy out — both doors guarded)',
    'THE EQUALS/HASHCODE CRAFT DEEPENED (EJ items 10-11, the 3.2 proof cashed): the 5 laws + the hashCode law; the recipe — the SAME fields both sides, Objects.hash for the composite, getClass for the strict; equals on (name, altitude) for Trail — two Kalsubai 1,646 trails equal',
    'THE RECORD VERDICT (3.3 cashed): a record IS the playbook in one line (final components, no setters, equals/hashCode generated free); THE WITH-PATTERN: itinerary.withSeats(14) returns a NEW itinerary 500 × 14 + 2,400 = 9,400, the old 8,400 untouched',
  ],
  objectives: [
    'apply the four seals to a mutable Trip and say what each removes',
    'recite the benefits census and the cost honestly',
    'walk the exposure bug and close both doors (copy in, copy out)',
    'recite the 5 equals laws + the hash law and build a compliant equals',
    'price the with-pattern: the fresh 9,400 sibling beside the untouched 8,400',
  ],
  prerequisites: [
    'jav-creation-idioms',
  ],
  sources: [
    'cs-jav-ej3e',
    'cs-jav-tij4e',
  ],
  blocks: [...blocks82a, ...blocks82b, ...blocks82c],
}


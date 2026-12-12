import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE PLAYBOOK: the four rules drawn as four seals   */
/* on one object — the write door, the field drift, the subclass      */
/* door and the leak, each closed by its own rule.                    */
/* ------------------------------------------------------------------ */

function jav82PlaybookSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 446" role="img" aria-label="The immutability playbook. Four seal cards stand above one object card. Rule one, no setters, removes the write door. Rule two, all fields final, removes field drift. Rule three, the class final, or private constructors plus factories, removes the subclass door. Rule four, defensive copies for any mutable interior, removes the leak. The sealed object card reads: one state, forever — name, fee, seats and guide, every field final; no setter to call; no subclass to override; no mutable interior to reach. The verdict strip: four doors closed — writes, reassignment, subclassing, the leak; what remains is a value, one state, held forever, shared freely.">`)
  parts.push(`<defs><marker id="jav82aArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the immutability playbook — four seals on one object</text>`)
  const seals = [
    { x: 24, color: '#2563eb', tag: 'RULE 1', name: 'no setters', g1: 'no mutator method', g2: 'on the class', removes: 'removes the write door' },
    { x: 216, color: '#059669', tag: 'RULE 2', name: 'all fields final', g1: 'no field can be', g2: 'reassigned after birth', removes: 'removes field drift' },
    { x: 408, color: '#7c3aed', tag: 'RULE 3', name: 'class final', g1: 'or private constructors', g2: 'plus factories', removes: 'removes the subclass door' },
    { x: 600, color: '#d97706', tag: 'RULE 4', name: 'defensive copies', g1: 'for any mutable', g2: 'interior component', removes: 'removes the leak' },
  ]
  for (const s of seals) {
    const cx = s.x + 88
    parts.push(`<rect x="${s.x}" y="46" width="176" height="128" rx="10" fill="#e2e8f0" stroke="${s.color}" stroke-width="1.5"/>`)
    parts.push(`<text x="${cx}" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="${s.color}">${s.tag}</text>`)
    parts.push(`<text x="${cx}" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">${s.name}</text>`)
    parts.push(`<text x="${cx}" y="116" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${s.g1}</text>`)
    parts.push(`<text x="${cx}" y="136" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${s.g2}</text>`)
    parts.push(`<text x="${cx}" y="160" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${s.removes}</text>`)
  }
  const tips = [260, 353, 447, 540]
  for (let i = 0; i < 4; i++) {
    parts.push(`<line x1="${seals[i].x + 88}" y1="178" x2="${tips[i]}" y2="204" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav82aArrow)"/>`)
  }
  parts.push(`<rect x="200" y="210" width="400" height="140" rx="10" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="238" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the sealed object — one state, forever</text>`)
  parts.push(`<text x="400" y="264" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">name · fee · seats · guide — every field final</text>`)
  parts.push(`<text x="400" y="288" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">no setter to call · no subclass to override</text>`)
  parts.push(`<text x="400" y="312" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">no mutable interior to reach — or a copy at the door</text>`)
  parts.push(`<text x="400" y="336" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the state set at construction is the state at reading</text>`)
  parts.push(`<rect x="24" y="366" width="752" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="390" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">four doors closed — writes · reassignment · subclassing · the leak</text>`)
  parts.push(`<text x="400" y="412" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">what remains is a value — one state, held forever, shared freely</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks82a: Block[] = [
  {
    kind: 'heading',
    text: 'The recipe cashed: four rules for one state forever',
  },
  {
    kind: 'para',
    text: 'Chapter 7 closed on a verdict, and this lesson opens by promoting it. The verdict said: an object whose state can never change needs no lock, no synchronization, and no publication ritual — whatever a reader fetches, on any thread, is exactly what the constructor built. That was proved as a concurrency fact, about ledgers racing between threads. Here it becomes something larger — a design default. The professional’s first question about a new class is no longer "how will this object change?" but "does it need to change at all?" — and for the Sahyadri Trek Club’s trails, ledgers and 2026 season plans, the honest answer is usually no.',
  },
  {
    kind: 'para',
    text: 'Lesson 8.1 built the Kalsubai itinerary the builder way — new TripItinerary.Builder with the trail Kalsubai, 12 seats and the guide Asha, every parameter named at its call site — and the object that came back was immutable before we ever used the word: the invalid states were unrepresentable, and the ledger totalled the trail fee 500 × 12 = 6,000 plus the guide fee 2,400, the honest 8,400. The builder produced immutability as a result. What it never did was write down the RULES — the recipe that makes an object immutable on purpose, whatever door creates it. This lesson cashes that recipe — the ground book’s item 17, promoted out of the concurrency chapter where 7.3 proved it — and prices every rule on the club’s own classes.',
  },
  {
    kind: 'para',
    text: 'The recipe has four rules, and every rule closes a door. Rule 1: no setters — the class offers accessors but no mutators, so no method exists that changes its state. Rule 2: all fields final — once construction ends, no field can ever be reassigned; the compiler itself refuses. Rule 3: the class is final — or, the alternative spelling, every constructor is private and the class hands out instances through static factories, the door lesson 8.1 priced on Trail.of. Rule 4: defensive copies for any mutable interior — if a field names something that can change, a List or an array, the class must guard both doors, the one the value enters and the one it leaves by. Four rules, four doors — and the figure draws them as four seals on one object.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'THE RECIPE — the four-rule immutability playbook (item 17, promoted from 7.3)',
    text: 'Rule 1 — no setters. The class provides reads, never writes: no mutator method exists, so the state cannot change because nothing can change it. Rule 2 — all fields final. Assignment happens exactly once, in the constructor; every later assignment is a compile-time error, not a runtime discipline. Rule 3 — the class final, or private constructors plus static factories. No extends clause can exist, so no subclass can add state or behaviour that pretends the object changed. Rule 4 — defensive copies for any mutable interior. Mutable values are copied on the way in and never handed out raw on the way out — both doors guarded. What remains after the four seals is a value: one state, held forever.',
  },
  {
    kind: 'figure',
    caption: 'The immutability playbook. The four rules drawn as four seals on one object: no setters removes the write door, all fields final removes field drift, the final class — or private constructors plus factories — removes the subclass door, and defensive copies remove the leak through a mutable interior. Below the seals, the object that survives all four: one state, forever.',
    svg: jav82PlaybookSvg(),
  },
  {
    kind: 'para',
    text: 'Read the seals the way the compiler does, because each one is enforced, not requested. A final field may be assigned exactly once — in the constructor — and never again; a setter written against one does not merely misbehave, it does not compile. A final class admits no extends clause anywhere in the program: the subclass door is bricked up at compile time, and the factory spelling of rule 3 is the flexible alternative — private constructors plus the Trail.of door, which keeps every public creation flowing through one named place. Rules 1 through 3, in other words, are mechanics the language enforces. Rule 4 is different: no keyword guards an interior, because the danger is not in the class but in the objects its fields name — and that rule deserves a section of its own, two sections from now.',
  },
  {
    kind: 'para',
    text: 'Where does the recipe fit best? On value classes — classes whose objects represent values rather than identities. A Trail IS its name and altitude, the way the number 12 is just 12; nobody needs THIS 12 rather than THAT 12, only a 12. The club’s world is full of such facts: the peak Kalsubai at 1,646 metres, the trail fee 500, the guide fee 2,400, a ledger total. For entity classes — the live roster, a queue of trekkers waiting on a bus — identity is the point, and mutability may earn its place. The professional habit, and the ground book’s own advice, is to make every value class immutable unless there is a specific, priced reason not to, and to shrink the mutable surface of everything else.',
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
    note: 'Rule 1 is visible as an absence: there is no setName and no setAltitude to write, because there is nothing they could do — rule 2 already froze the fields. The factory door still stands beside the constructor: Trail.of("Kalsubai", 1646), the call lessons 3.1 and 8.1 priced, builds the same sealed object; and if the club ever wants instance control — one shared Kalsubai, cached — it turns the constructor private and lets the factory be the only door, the alternative spelling of rule 3. Rule 4 has no line here because Trail has no mutable interior: a String and an int cannot change. The seal earns its section the moment a field names something that can.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'final is a promise about the variable, not the object',
    text: 'The oldest trap in the craft, and the exposure bug in miniature. A final field whose type is a mutable reference type — a List of Trail, an array — is frozen as a POINTER: it will name that one object forever. The object it names is not frozen at all: anyone who holds that object can add, remove or replace elements, and the final field will faithfully name the changed thing afterwards. Immutability of the object needs either an immutable interior type — String, the primitives, the unmodifiable List family — or rule 4’s defensive copies at the doors. When an exam shows a final field naming a mutable interior, the bug is already found; only the pricing is left.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Seal a mutable Trip with the four rules and say what each removes',
    steps: [
      'Take the mutable Trip as the club first drafted it: fields for the trail, the seats and the guide; a setSeats method for the committee’s changes; a public constructor; and — the detail that will cost a section — an ArrayList of trails handed in at the constructor and handed back out by the getter. Four doors stand open: writes, reassignment, subclassing, and the leak.',
      'So, apply Rule 1 — delete the setters. What it removes: the write door. No method exists that changes a Trip after construction, so no caller, however careless, can change one through the class’s own interface. The committee’s "just change the seats to 14" has no method to call any more — it will need a different spelling, and the last section of this lesson provides it.',
      'Now, Rule 2 — mark every field final. What it removes: field drift. Even a future maintainer who reinstates a setter by mistake cannot compile it: the assignment inside it is refused at compile time. The state set at birth is the state at reading, enforced by the language rather than by anyone’s discipline.',
      'Check Rule 3 — mark the class final. What it removes: the subclass door. No extends Trip can exist anywhere in the program, so no subclass can add mutable state or override a method to behave as if the object had changed. The alternative spelling — private constructors plus the Trail.of factory — reaches the same end while leaving the class room for its own implementations behind the factory door.',
      'Hence Rule 4 is the one that remains, and the ArrayList is why: the first three rules froze the reference, but the List behind it still changes. The fourth seal — defensive copies at both doors — is the next section’s whole story: a caller’s add, a silent fourth row, and a census that reads 4 where the construction pinned 3.',
    ],
    answer: 'Rule 1 removes the write door, Rule 2 removes reassignment, Rule 3 removes the subclass door — and Rule 4, walked in the next section, removes the leak through the mutable interior. The Trip that survives all four seals has one state, forever.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Immutable object',
        def: 'An object whose state is fixed for its whole life — constructed once through one door, read forever after, never written. The four-rule playbook is how a class guarantees it.',
      },
      {
        term: 'Mutator (setter)',
        def: 'A method whose job is to change the object’s state. Rule 1 removes them: with no mutator, the state cannot change because no method can change it.',
      },
      {
        term: 'Defensive copy',
        def: 'A fresh copy of a mutable value made at the class boundary — on the way in at the constructor, on the way out at the getter — so no outside reference ever reaches the interior.',
      },
      {
        term: 'Unmodifiable list',
        def: 'A List from the List.of family — built by List.of element by element, or List.copyOf from a whole collection — whose mutator methods throw instead of writing.',
      },
      {
        term: 'With-method',
        def: 'The immutable spelling of a change: a method named for what it returns — withSeats — that builds a fresh object with one component different and leaves the receiver untouched.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'The benefits census: simple, thread-safe, freely shared',
  },
  {
    kind: 'para',
    text: 'Why seal four doors? Because of what the seals buy, and the census has rows. The first row is SIMPLE — a census word, not a compliment. A mutable object’s state space is everything it could ever become: every setter multiplies the possibilities, and reasoning about the object means reasoning about its whole possible history. An immutable object has exactly one state — the one it was constructed in — and holds it for life. The club’s witness is the 8,400 ledger: the moment the builder returned, the total was fixed, and there is no branch of any program, however tangled, in which that object reads anything else. The invariant was established once, at the door, and nothing after the door can touch it.',
  },
  {
    kind: 'para',
    text: 'The second row cashes lesson 7.3 directly: immutable objects are THREAD-SAFE, with no synchronization whatsoever. Chapter 7 priced the mutable ledger shared between threads — the lock, the visibility rituals, the publication doors — and then proved the escape: a state that cannot change cannot be corrupted by concurrent access, because there is nothing to write and therefore nothing to race over. Every publication door from that proof works for an immutable object. Hand it to another thread unsynchronized, stash it in a field, publish it beside a static constant — every reader still sees the constructed state, the same 8,400 on every thread. It is the easiest thread-safety in Java, and it is not an idiom to memorize: it is a consequence of the four seals.',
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

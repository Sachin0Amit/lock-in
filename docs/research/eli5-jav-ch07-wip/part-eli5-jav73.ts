import type { Block, Lesson } from '../../src/data/library/types'
export const blocks73a: Block[] = [
  {
    kind: 'heading',
    text: 'The lock is a tax — and the sealed ledger pays none',
  },
  {
    kind: 'para',
    text: 'Remember lesson 7.1? The Sahyadri Trek Club had two registration desks fighting over one sign-up counter. Chaos. That lesson left two honest repairs. The synchronized door gave the desks the **intrinsic lock** — one lock per object, one desk in at a time — and the serialised total came out 2,000 exact, on every run. The CAS door gave them AtomicLong riding compare-and-swap, and the same 2,000 arrived with no lock at all. Both repairs work. But both share a quiet cost, and this lesson now prices it. The lock door taxes every reader, not just every writer. Imagine a desk that only wants to LOOK at the ledger. It must still acquire the lock. It must wait its turn behind the other desk. Then it releases the lock again. See the queue forming? That queue is the tax.',
  },
  {
    kind: 'para',
    text: 'Now look at every tool the chapter has used so far. They all share one quiet assumption. The state is mutable — it can change — and the craft must discipline the access to it. The synchronized door serialises the desks around a mutable counter. The CAS door makes the update atomic, but it is still an update. The volatile keyword buys visibility for a mutable flag’s reads and writes. None of them asks the designer’s question: does this state need to be mutable at all? A race needs two ingredients. Ingredient one: state that can change after construction. Ingredient two: a route from more than one thread to it. Take away the first ingredient, and no lock, no CAS and no volatile is ever needed again. This lesson owns that removal. The craft calls it **immutability** — state that cannot change after the object is built. And here is the happy part: the club has been carrying the answer since chapter 3 without noticing.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE IMMUTABLE VERDICT',
    text: 'An object whose state cannot change after construction is thread-safe by construction — no locks needed, no races possible, every desk reads the same truth forever. In five-year-old words: think of a laminated trail card. The club prints it once. After that, nobody can scribble on it, ever. Every desk can hold the same card at the same time. Nobody fights over it, because nobody can change it. The **invariants** — the promises the constructor makes about the state — are set once, by the constructor. And because no **mutation door** — no way for state to change after building — exists, those promises can never be broken afterwards. Thread-safety here is not something the object does. It is something the object is.',
  },
  {
    kind: 'para',
    text: 'Test the verdict against the last two lessons. It holds bolt by bolt. Lesson 7.2 defined a **data race** as two conflicting accesses — at least one a write — to the same variable, unordered by happens-before. Now ask: can a properly built immutable object ever supply that write? No. After construction it offers no write at all. So the definition’s crucial half can never be assembled. Reads cannot conflict with reads. Next, take lesson 7.1’s tiny lost-update walk. Both desks read 41. Both desks write 42. The honest 43 never arrives. That walk needs a write step to lose, and the sealed ledger simply has none. Even the visibility problem loses its teeth. A desk reads a stale copy of a value that can never change. Is that a problem? No — it is still reading the truth, because there is no newer truth to miss. The failure modes of the whole chapter have nowhere left to live.',
  },
  {
    kind: 'para',
    text: 'Honesty time. Immutability is the most mis-sold word in the concurrency craft, so the negative space needs a look too. Java has no immutable keyword. The compiler checks no box that says sealed. Immutability is not a type in the language. It is a discipline — a set of habits a class either follows or fails to follow. Is declaring every field final enough? No. A final field can hold a reference to a mutable object. The field never changes, but the object behind it changes constantly. That is the whole trap in one sentence. Is deleting every setter enough? No, not by itself. Some getter might hand out the class’s own mutable interior. Or a constructor might store the caller’s list directly, and the caller keeps holding an **alias** — a second reference to the same object. So the craft writes the recipe down as four auditable rules, and the club’s trip ledger will walk all four.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Immutable object',
        def: 'An object whose state cannot change after construction. The constructor sets its invariants once, and they hold forever. So it is thread-safe by construction — the design escape from the lock tax.',
      },
      {
        term: 'Mutation door',
        def: 'Any route by which state can change after construction. A setter counts. A mutator method counts. A leaking getter that hands out a mutable interior counts. So does a caller’s alias into that interior. The recipe exists to close every door.',
      },
      {
        term: 'Thread-safe by construction',
        def: 'Safety that comes from what the object IS — a state that cannot change. Not from what its methods DO. No lock is needed, because no conflicting write exists.',
      },
      {
        term: 'Publication',
        def: 'Making an object reachable from outside the scope that built it. Storing it in a shared field counts. Returning it counts. Passing it to another class counts. Publishing is either safe or unsafe, and 7.2 priced the unsafe half with the half-built object.',
      },
      {
        term: 'Defensive copy',
        def: 'A copy taken at the boundary, so no second reference can reach a mutable interior. In the constructor on the way in; in the accessor on the way out. Rule 4 of the recipe.',
      },
    ],
  },
  {
    kind: 'figure',
    caption: 'The lock tax versus the final seal. On the left sits 7.1’s lock door. A mutable ledger hides behind one intrinsic lock. Desk A holds the lock. Desk B and every other reader wait in the queue. Acquire, read, release — the tax is paid on every single read. On the right sits the final seal. An immutable trip ledger, its three trails fixed at construction. Both desks read at the same moment, and no queue at all. No lock, no race — every desk reads the same truth forever.',
    svg: jav73SealSvg(),
  },
  {
    kind: 'para',
    text: 'Read the two halves of the figure as one sentence about cost. On the left, the mutable ledger must be guarded. Who pays the guard? Every desk that touches the object — reader or writer alike. The queue is not an accident of the drawing. It is what synchronized MEANS. On the right, the sealed ledger has no door drawn at all. Why? Because none is needed. There is nothing to guard, so there is nothing to wait for. Both halves are correct engineering. The craft is knowing that the right half exists, and reaching for it before reaching for the lock. The rest of this lesson is about how to build the right half honestly.',
  },
  {
    kind: 'heading',
    text: 'The recipe: four rules that seal a class',
  },
  {
    kind: 'para',
    text: 'Where does the recipe come from? From the effective-craft ground — item 17, whose standing counsel says: minimize mutability. Here that counsel is cashed for the concurrency craft, exactly as the platform’s own value classes cash it. The recipe has four rules. Each rule closes one category of mutation door. Read them as an audit checklist, not as style advice. A class passes only when all four hold. A single open door re-opens the whole race. The club will run the audit on its own first draft in a moment. Fair warning: the draft fails all four rules at once. That is the honest way to learn what each rule is for.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'No setters — provide no method that modifies the object’s state after construction. This closes the front door: the explicit mutator.',
      'All fields final — every field is declared final and bound once, by the constructor. This closes reassignment, and it carries the JMM’s final-field guarantee of 7.2 into the object’s own bones.',
      'The class final, OR the constructors private with public static factories — this closes the subclass door, so nobody can add a mutation door back by extending the class.',
      'Defensive copies for any mutable interior — copy mutable components on the way in at construction and on the way out at the accessor. This closes the aliasing door: the caller’s second reference must never reach the interior.',
    ],
  },
  {
    kind: 'para',
    text: 'Now price the recipe on the club’s own first draft of the trip ledger. It is a small class, and it breaks all four rules in one breath. The draft looks harmless. Private field. Ordinary constructor. One mutator. One getter. That harmlessness is exactly why it is worth reading closely. Every one of its lines is a door, and the audit finds each one. Can you spot the doors before the audit points at them?',
  },
  {
    kind: 'algorithm',
    title: 'The mutable draft — four open doors in one small class',
    lines: [
      { code: 'public class TripLedger {', note: 'not final — rule 3 broken: the subclass door stands open' },
      { code: '  private List<String> trails;', note: 'not final — rule 2 broken: the field itself can be reassigned' },
      { code: '  public TripLedger(List<String> initial) {', note: 'the constructor — construction should be the only writer' },
      { code: '    trails = initial;', note: 'no defensive copy — rule 4 broken: the caller keeps an alias' },
      { code: '  }' },
      { code: '  public void addTrail(String trail) {', note: 'a mutator — rule 1 broken: the front door, wide open' },
      { code: '    trails.add(trail);' },
      { code: '  }' },
      { code: '  public List<String> getTrails() { return trails; }', note: 'leaks the interior — rule 4 broken a second time' },
      { code: '}', note: 'a desk holding the returned List can edit the ledger’s rows from outside the class' },
    ],
    note: 'Here is the scary part. You could lock every method on the ledger itself, and this class would still be broken. Why? The mutation does not pass through the class at all. The alias stored at construction and the alias returned by the getter both reach straight into the mutable interior. The race enters by the back door while the lock guards the front.',
  },
  {
    kind: 'para',
    text: 'Now run the audit forward, and watch the same class pass. Rule 1 deletes the mutator. Rule 2 marks the field final. Rule 3 seals the class itself. Rule 4 copies the caller’s elements into a list with no mutation doors, so both of the draft’s aliases die at the boundary. Four rules. Four doors closed. And the object that remains is the one the right half of the figure drew. You now hold the whole audit. Four questions, four closed doors. Really.',
  },
  {
    kind: 'algorithm',
    title: 'The sealed ledger — the recipe applied, rule by rule',
    lines: [
      { code: 'public final class TripLedger {', note: 'rule 3 — the class is final: no subclass can add a door back' },
      { code: '  private final List<String> trails;', note: 'rule 2 — the field is final: bound once, for the object’s life' },
      { code: '  public TripLedger(List<String> initial) {', note: 'the one room — construction is the only writer there is' },
      { code: '    trails = List.of(initial.toArray(new String[0]));', note: 'rule 4 — the defensive copy: the caller’s alias dies here' },
      { code: '  }' },
      { code: '  public List<String> trails() { return trails; }', note: 'rule 1 — a reader, not a setter; the interior is already sealed' },
      { code: '}', note: 'the audit passes: no setters, all fields final, a final class, a copy at the boundary' },
    ],
    note: 'List.of — Java 9 — returns a list with no mutation doors. Try add, set or remove, and each one throws UnsupportedOperationException. Try a null element, and it is refused outright with NullPointerException. Returning it from the accessor is safe precisely because it is already sealed. So rule 4 needs no second copy of a copy.',
  },
  {
    kind: 'para',
    text: 'Rule 4 deserves its own paragraph, because it is the rule readers skip. Picture the bug first. The draft’s constructor stored the caller’s list directly. So the caller and the ledger held two references to ONE mutable object. The seal would have been a sign hung on an open gate. The sealed constructor therefore copies the elements across with List.of. From that moment, the caller’s original list is disconnected. Mutate it all you like — nothing the ledger can see will change. The accessor needs no second copy only because the interior is already a List.of list, which refuses mutation itself. That copy has a name: the **defensive copy** — a fresh copy taken at the boundary, so no second reference can sneak in. The general law stands: copy at every boundary where a mutable reference crosses, in or out, unless the thing crossing is already sealed.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'THE IMMUTABLE TRIP LEDGER',
    text: 'The club’s year roster, pinned: a final List of String wrapped at construction with List.of (Java 9), no setters, no mutation doors — Kalsubai 1,646 m, Harishchandragad 1,422 m, Rajgad 1,318 m, the three trails sealed as an immutable roster. In five-year-old words: it is the club’s laminated year card. The three trails are printed on it — Kalsubai 1,646 m, Harishchandragad 1,422 m, Rajgad 1,318 m. No desk can add a trail. No desk can rub one out. Any desk may read it at any moment, both desks may read it at the same moment, and neither can change a character of it. The roster is thread-safe by construction, and the truth it carries never needs a lock.',
  },
  {
    kind: 'algorithm',
    title: 'The immutable roster — the three trails, sealed at construction',
    lines: [
      { code: 'TripLedger clubYear = new TripLedger(List.of(', note: 'one construction — the batch is born sealed' },
      { code: '    "Kalsubai 1,646 m",', note: 'the club’s tallest trail' },
      { code: '    "Harishchandragad 1,422 m",', note: 'the expedition walk' },
      { code: '    "Rajgad 1,318 m"));', note: 'the fortress trek — three trails, zero mutation doors' },
    ],
    note: 'The heights are the club’s own census. The roster holding them is the same object every desk reads for the whole of the 2026 club year. No desk acquires anything to read it. And no desk could change a character of it, even if it tried.',
  },
  {
    kind: 'equation',
    latex: '1646 + 1422 + 1318 = 4386',
    note: 'The sealed roster’s height census: 1,646 + 1,422 + 1,318 = 4,386 m of summit across the three trails. One arithmetic. One answer. No desk can ever read a different one — because the ledger that carries the trails cannot change after construction.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Apply the four-rule recipe to the mutable ledger and say what each rule removes',
    steps: [
      'Take the draft door by door, as the audit demands. The addTrail method is the front door. The plain trails field can be reassigned. The open class invites a subclass to add doors back. And the constructor that stores the caller’s list directly leaves an alias standing.',
      'So, rule 1 — no setters: delete addTrail. What it removes is the explicit mutation door. After construction, no method call on the ledger can change what it holds. And 7.1’s lost-update walk loses its very first step.',
      'Now, rule 2 — all fields final: mark the trails field final. What it removes is reassignment. The field is bound once, in the one room of the constructor. And the final keyword also carries 7.2’s guarantee into the object: a properly constructed object is seen with its final fields set, even through a data race on the publication.',
      'Check rule 3 — the class final, or private constructors plus public factories. What it removes is the subclass door. No future extension can reintroduce a mutator the class itself refused to write. Then rule 4 — defensive copies. What it removes is the aliasing door: the caller’s second reference into the interior.',
      'Hence the sealed ledger passes the audit. No setters. All fields final. A final class. A defensive copy at the boundary. Four doors of mutation closed — and with them, every race the draft admitted. The object is thread-safe by construction, and no lock was ever written.',
    ],
    answer: 'Rule 1 removes the front door (the mutator); rule 2 removes reassignment and carries the final-field guarantee; rule 3 removes the subclass door; rule 4 removes the aliasing door. With all four closed, the ledger is thread-safe by construction — no locks needed, no races possible.',
  },
  {
    kind: 'table',
    caption: 'The recipe census — each rule, the door it closes, and what the class gives up with the door gone.',
    head: ['Rule', 'The door it closes', 'What the class gives up'],
    rows: [
      ['1 · no setters', 'the front door — the explicit mutator method', 'in-place updates: every change now builds a NEW ledger instead of editing an old one'],
      ['2 · all fields final', 'reassignment — the field rebound to another object', 'flexibility the race needed: the binding is set once, in the constructor'],
      ['3 · class final, or private constructors + factories', 'the subclass door — override a method, add a mutator back', 'extension — a price the sealed class pays on purpose'],
      ['4 · defensive copies', 'the aliasing door — the caller’s second reference into the interior', 'a little time and memory at the boundary — the cheapest tax in the chapter'],
    ],
  },
  {
    kind: 'para',
    text: 'So the recipe seals the class. But hold on. Building a sealed object and sharing it across threads are two different acts. 7.2 priced the sharing half already: the improperly published, half-built object. Two questions remain before the craft closes. First, the club already owns a language feature that pays most of the recipe automatically. It is the record of lesson 3.3. The seal can be bought off the shelf, and it is worth knowing exactly how much of the bill the language pays. Second, publication itself has exactly four safe doors — and one spectacularly unsafe habit that leaks a half-built object from inside the constructor. The record cash and the desk’s own notepad come first. The four doors and the this-escape follow immediately.',
  },
]

// ---------------------------------------------------------------------------
// seat 73 part part-jav73-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE FOUR DOORS: the safe-publication census drawn   */
/* as four doors — the static initializer, a volatile field, a final   */
/* field, a lock-guarded field — each carrying its own happens-before  */
/* authority down to the desks that read the fully built object.       */
/* ------------------------------------------------------------------ */

function jav73DoorsSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 430" role="img" aria-label="Safe publication — the four doors. Door 1, the static initializer: set once at class load, read by every desk all year; authority, the JVM’s own class-initialisation synchronisation. Door 2, a volatile field: the reference replaced wholesale, every read sees the latest write; authority, the volatile write happens-before the read. Door 3, a final field: of a properly built object, finals seen set even through a data race; authority, the JMM guarantee of 7.2. Door 4, a lock-guarded field: every access inside the same lock, the unlock happens-before the next lock, carrying everything; authority, the monitor. All four doors hand the reference and the constructed state across together, so the other desks see the fully built object. A plain, non-volatile, non-final field is not a door — that is 7.2’s improperly published, half-built object.">`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">safe publication — the four doors</text>`)
  const doors = [
    {
      x: 24, color: '#2563eb', title: 'DOOR 1', sub: 'the static initializer',
      lines: ['set once at class load —', 'read by every desk,', 'all year long', 'authority: the JVM’s own', 'class-initialisation sync'],
    },
    {
      x: 208, color: '#7c3aed', title: 'DOOR 2', sub: 'a volatile field',
      lines: ['the reference replaced', 'wholesale — every read', 'sees the latest write', 'authority: the write', 'happens-before the read'],
    },
    {
      x: 392, color: '#059669', title: 'DOOR 3', sub: 'a final field',
      lines: ['of a properly built', 'object — finals seen set', 'even through a data race', 'authority: the JMM', 'guarantee of 7.2'],
    },
    {
      x: 576, color: '#d97706', title: 'DOOR 4', sub: 'a lock-guarded field',
      lines: ['every access inside', 'the same lock — unlock', 'happens-before the next', 'lock, carrying everything', 'authority: the monitor'],
    },
  ]
  for (const d of doors) {
    const cx = d.x + 88
    parts.push(`<rect x="${d.x}" y="48" width="176" height="180" rx="8" fill="#e2e8f0" stroke="${d.color}" stroke-width="1.5"/>`)
    parts.push(`<text x="${cx}" y="72" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="${d.color}">${d.title}</text>`)
    parts.push(`<text x="${cx}" y="92" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">${d.sub}</text>`)
    parts.push(`<line x1="${d.x + 14}" y1="102" x2="${d.x + 162}" y2="102" stroke="#94a3b8" stroke-width="1.0"/>`)
    let ty = 124
    for (const ln of d.lines) {
      parts.push(`<text x="${cx}" y="${ty}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${ln}</text>`)
      ty += 20
    }
  }
  parts.push(`<text x="400" y="252" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="4">each door hands the reference AND the constructed state across together</text>`)
  parts.push(`<defs><marker id="jav73bArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  const centers = [112, 296, 480, 664]
  for (const cx of centers) {
    parts.push(`<line x1="${cx}" y1="232" x2="${cx}" y2="274" stroke="#64748b" stroke-width="2" marker-end="url(#jav73bArrow)"/>`)
  }
  parts.push(`<rect x="24" y="280" width="752" height="88" rx="10" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="306" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">THE OTHER DESKS — every reader sees the FULLY BUILT object</text>`)
  parts.push(`<text x="400" y="330" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">the reference and the state behind it become visible together</text>`)
  parts.push(`<text x="400" y="352" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">each door carries its own happens-before edge — 7.2’s census, collected</text>`)
  parts.push(`<rect x="24" y="384" width="752" height="32" rx="8" fill="#dc2626"/>`)
  parts.push(`<text x="400" y="405" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" fill="#ffffff">a plain, non-volatile, non-final field is NOT a door — that is 7.2’s improperly published, half-built object</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks73b: Block[] = [
  {
    kind: 'heading',
    text: 'The record cash and the desk’s own notepad',
  },
  {
    kind: 'para',
    text: 'Chapter 3 spent a whole lesson building records. Concurrency is where that investment pays its best dividend. A record IS the **immutable carrier** — the ready-made box that cannot change after building. Every component is final by design. There are no setters by design. The record class cannot be extended by design. Rules 2 and 3 of the recipe arrive with the record, written by the language rather than by the club. And the trail roster the club has been pinning all chapter? A record in its natural habitat. The club year 2026 now carries it as one.',
  },
  {
    kind: 'algorithm',
    title: 'The record cash — 3.3’s carrier, rules 2 and 3 already paid',
    lines: [
      { code: 'public record Trail(String name, int metres) { }', note: 'name and metres are final components — no setters exist to write' },
      { code: 'public record Roster(List<Trail> trails) {', note: 'a record — but the COMPONENT is a List: the seal is not automatic' },
      { code: '  public Roster {', note: 'the compact constructor — the record’s shorthand for the canonical one' },
      { code: '    trails = List.of(trails.toArray(new Trail[0]));', note: 'rule 4 rides the record: seal the interior before the components bind' },
      { code: '  }' },
      { code: '}', note: 'final components, no setters, a final class — and now a sealed interior too' },
    ],
    note: 'The record pays rules 2 and 3 just by existing. Rule 4 the club still pays by hand. A final reference to a mutable List is not an immutable object. So the compact constructor reassigns the parameter to a sealed copy before the components bind. The caller’s original list is disconnected at birth.',
  },
  {
    kind: 'para',
    text: 'The compact constructor is the record’s one-line place for exactly this work. Watch it work. The parameter arrives. The body reassigns the parameter to a sealed copy. The record machinery then binds the components from the parameters as construction finishes. The lesson’s honesty stands. A record of primitives and strings is sealed the moment it is built. But a record carrying a mutable interior — a List, an array — needs rule 4 exactly like any hand-written class. So think of it as a bill. The record is the recipe half-paid by the language. The defensive copy is the half that never goes away.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The record cash from 3.3',
    text: 'A record is the immutable carrier: all components final, no setters by design, the class final by design — the recipe half-paid by the language itself. Publish a properly constructed record of sealed components anywhere, and every desk reads the same components forever. Why is the record this chapter’s favourite way to carry a value across a thread boundary? Because once it arrives, there is nothing left to protect.',
  },
  {
    kind: 'para',
    text: 'The second piece of good news is older than objects. It is about variables, and the club has been leaning on it all chapter without naming it. Local variables and parameters are NEVER shared. Picture each desk scribbling on its own small notepad, tucked in its own pocket. Each thread runs its methods on its own stack, and a local variable lives in that stack frame. No other thread can even name it, let alone race on it. So there is no visibility problem — no other thread holds a reference to the variable. And there is no race — there is no second accessor. The desk’s own notepad is safe by **thread confinement** — only one thread can ever reach it. And it always was.',
  },
  {
    kind: 'algorithm',
    title: 'The desk’s own notepad — safe by confinement',
    lines: [
      { code: 'void runOneDesk() {', note: 'one desk — one thread, one stack frame of its own' },
      { code: '  List<String> draft = new ArrayList<>();', note: 'a LOCAL — no other desk can even name this variable' },
      { code: '  for (int i = 1; i <= 1000; i++) {', note: 'the club year’s batch — 1,000 rows' },
      { code: '    draft.add("sign-up " + i);', note: 'a thousand writes, no lock, no fear — confinement' },
      { code: '  }' },
      { code: '  // the draft never leaves this method — confinement holds', note: 'the discipline clause: the object is confined only while the reference stays inside' },
      { code: '}', note: 'a plain, thread-UNSAFE ArrayList — and the code is still correct' },
    ],
    note: 'The notepad can be the most ordinary mutable ArrayList in the platform. Why is that fine? Because it is reachable from exactly one thread. 7.1’s lost update has no second desk to lose it with. 7.2’s stale read has no second reader to serve. But note the treatment’s edge. Confinement holds exactly as long as the reference never escapes the frame that built it.',
  },
  {
    kind: 'para',
    text: 'The verdict needs its edge stated with the same honesty. A local VARIABLE is confined by the language itself. But a local variable can still HOLD a reference to a shared OBJECT. Then the confinement is only as good as your discipline. The draft above is safe while it never escapes the method. Store it into a shared field, and everything changes. Hand it to another desk, same trouble. Register it with a listener, same trouble. The object is published, and every rule of the previous two lessons applies again. Primitive locals are confined absolutely — the language offers no way to obtain a reference to an int variable at all. Reference locals are confined structurally — safe exactly as long as you keep the referent inside.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE LOCAL-VARIABLE VERDICT',
    text: 'Variables local to a thread — locals and parameters — are never shared: no visibility problem, no race. The desk’s own notepad is safe by confinement. The variable is confined by the language. The object it names is confined by your discipline, and only while the reference never escapes.',
  },
  {
    kind: 'heading',
    text: 'Safe publication: four doors — and the this-escape',
  },
  {
    kind: 'para',
    text: '**Publication** — making an object reachable beyond the thread that built it — has a careless half, and 7.2 priced it. Push a freshly constructed object through a plain, non-volatile, non-final field, and the reading desk may see it HALF-BUILT. The reference arrives. The state behind it has not. Now the constructive question, the one this section answers. Through what doors CAN an object be published, so the reading desk is guaranteed the whole object? The census has exactly four doors, each carrying its own happens-before authority from 7.2’s rulebook. Together they cover every shape of sharing the club will ever need. In five-year-old words: the object is a wrapped gift. The four doors are four safe ways to hand over the WHOLE gift. A plain field is tossing it through a window — the paper may arrive before the present inside.',
  },
  {
    kind: 'figure',
    caption: 'The four doors of **safe publication** — publishing so the reader is guaranteed the whole object. Door 1 — the static initializer: set once at class load. Its safety rides the JVM’s own class-initialization synchronisation. Door 2 — a volatile field: the write happens-before every subsequent read of that field. Door 3 — a final field of a properly constructed object: the JMM guarantee 7.2 established, holding even through a data race on the publication itself. Door 4 — a lock-guarded field: the unlock happens-before the next lock of the same monitor, carrying everything the writer did. Every door hands the reference and the constructed state across together. So the other desks see the fully built object.',
    svg: jav73DoorsSvg(),
  },
  {
    kind: 'table',
    caption: 'The four-door census — the door, what it guarantees, and where the authority lives.',
    head: ['Door', 'What it guarantees', 'Where the authority lives'],
    rows: [
      ['1 · the static initializer', 'objects initialised at class initialisation are seen fully built by every thread', 'the JVM’s class-initialization machinery — the language itself'],
      ['2 · a volatile field', 'the writing desk’s store happens-before every subsequent read of that field', '7.2’s happens-before census, the volatile write-read edge'],
      ['3 · a final field', 'a properly constructed object is seen with its final fields set — even through a data race on the publication', 'the JMM’s final-field guarantee — 7.2’s ground, cashed here'],
      ['4 · a lock-guarded field', 'everything the writer did before releasing the lock is visible after the next acquire', 'the unlock-lock edge — the two-desk ledger of 7.2, priced'],
    ],
  },
  {
    kind: 'algorithm',
    title: 'The four doors in code — one roster, four safe ways out',
    lines: [
      { code: 'class Club {', note: 'one class may legitimately use all four doors' },
      { code: '  static final Roster YEAR = new Roster(List.of(', note: 'DOOR 1 — the static initializer: safe by the JVM itself' },
      { code: '      new Trail("Kalsubai", 1646),', note: 'the tallest trail' },
      { code: '      new Trail("Harishchandragad", 1422),', note: 'the expedition walk' },
      { code: '      new Trail("Rajgad", 1318)));', note: 'the fortress trek — sealed at class load' },
      { code: '  private static volatile Roster current;', note: 'DOOR 2 — a volatile field: the write happens-before every read' },
      { code: '  private final Roster builtAtConstruction;', note: 'DOOR 3 — a final field: the JMM guarantee of 7.2' },
      { code: '  private Roster guarded;', note: 'DOOR 4 — a lock-guarded field: touched only inside synchronized' },
      { code: '}', note: 'the same record flows through all four doors — what changes is the guarantee that carries it' },
    ],
    note: 'How does the club pick a door? By how the reference lives. Born once at class load. Replaced wholesale, snapshot by snapshot. Bound at construction. Or genuinely mutable behind a lock. A fifth line — a plain public field with no volatile and no lock — would be the improper publication of 7.2. Not a door at all.',
  },
  {
    kind: 'para',
    text: 'Choosing the door is easier than it looks. Each door fits one shape of sharing. Take the roster fixed once for the club year. It is born in the static initializer — door 1 — and never thinks about memory again. Take a reference the desks replace wholesale: the current sealed snapshot, swapped for a newer one. That is door 2. The volatile write-read edge guarantees that whichever snapshot a desk reads, it reads whole. And the immutable object behind the reference needs no internal synchronisation of its own. An object handed over through a lock-guarded field is door 4. The concurrent collections the next lesson censuses are door 4 bought off the shelf. Their internal synchronisation is the lock. Putting an element in is publishing through it. Door 3 is the quiet one. Bind the roster as a final field of a properly constructed carrier. The JMM guarantee follows the field, even if the carrier is published through a race.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The final-field guarantee, cashed',
    text: 'A properly constructed object with final fields is seen with those fields set — even when the reference to it is published through a data race. That is the JMM’s gift to the sealed class. It is why the recipe’s rule 2 matters beyond style. A record or a final-field class may cross threads through a careless field, and its final components still arrive. One honest edge: the guarantee covers the fields of the object itself, not any mutable objects those fields may name. A final field pointing at a mutable List protects the reference. Never the list.',
  },
  {
    kind: 'para',
    text: 'But one habit leaks a half-built object from a place no door can repair. The place is the constructor itself. Publishing this — or an inner instance that quietly carries this — from inside the constructor hands other threads a reference before construction has finished. The object is, by definition, half-built. Fields still hold their defaults. The invariants the constructor is supposed to establish do not exist yet. The club’s picture is exact: the registration desk stamping a ledger before the ink dries. The classic bug is listener registration in the constructor. It deserves to be seen once, whole, before it is cured.',
  },
  {
    kind: 'algorithm',
    title: 'The classic bug — the listener registered in the constructor',
    lines: [
      { code: 'public class SignUpDesk {', note: 'the draft — do not do this' },
      { code: '  private final String deskName;' },
      { code: '  public SignUpDesk(EventSource source) {' },
      { code: '    source.registerListener(e -> stamp(e));', note: 'the lambda captures this — published before construction ends' },
      { code: '    this.deskName = "desk A";', note: 'the ink dries AFTER the stamp — a callback can read the default' },
      { code: '  }' },
      { code: '  void stamp(Event e) { System.out.println(deskName + " stamps"); }' },
      { code: '}', note: 'the event source may fire the moment registration returns, on another thread entirely' },
    ],
    note: 'The callback can run between the two constructor statements. It reads deskName as null — the default, before the ink of the assignment dries. Careful now: making the registration the LAST line of the constructor does not fix it. this escapes the moment the listener is registered, not the moment the constructor returns. Like 7.1’s lost update, the failure is silent. It may not strike on every run.',
  },
  {
    kind: 'para',
    text: 'Walk the failure once, slowly, because the walk is the diagnosis. The constructor registers the listener. The listener object captures a hidden reference to the enclosing desk. The source fires an event on another thread. The callback runs stamp while the constructor is still between its own statements. It reads the field’s default instead of its assigned value. Nothing throws at the moment of the bug. The desk simply stamps paperwork that is not finished. The club discovers it later, in a ledger that does not add up. The cure is the recipe’s rule 3, turned inside out. Never publish from the constructor at all. Construct completely first. Then publish.',
  },
  {
    kind: 'algorithm',
    title: 'The fix — the private constructor plus the factory',
    lines: [
      { code: 'public final class SignUpDesk {', note: 'rule 3 — the class final, the constructor private' },
      { code: '  private final String deskName;' },
      { code: '  private SignUpDesk(String deskName) {' },
      { code: '    this.deskName = deskName;', note: 'the ink dries COMPLETELY before anything is published' },
      { code: '  }' },
      { code: '  public static SignUpDesk open(EventSource source) {' },
      { code: '    SignUpDesk desk = new SignUpDesk("desk A");', note: 'construction finishes inside the factory' },
      { code: '    source.registerListener(e -> desk.stamp(e));', note: 'published only AFTER — a fully built object' },
      { code: '    return desk;' },
      { code: '  }' },
      { code: '}', note: 'build first, register second — the desk exists completely before anyone can call it' },
    ],
    note: 'The factory door is the standard cure for every constructor-publication temptation. Listeners. Threads started from constructors. Overridable instance methods called from constructors. Starting a thread from a constructor is the same bug wearing a different coat — the new thread may see the owning object half-built — and the same factory cures it.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'THE THIS-ESCAPE',
    text: 'Publishing this — or any inner instance that carries a hidden reference to this — from inside the constructor leaks a HALF-BUILT object: the registration desk stamps the ledger before the ink dries. **This-escape** is the bug’s name. Listener registration in the constructor is the classic case. Starting a thread from a constructor is the same disease. The cure is the private constructor plus the public factory: construct completely, then publish.',
  },
  {
    kind: 'para',
    text: 'The four doors and the this-escape complete the publication half of the craft. Now step back and price the whole battlefield. When a piece of state must be shared, the craft has exactly three treatments. The sealed ledger this lesson built is only one of them. The closing section runs that census. It names the confining door the platform ships for it. It prices that door’s misuse honestly. And it walks the club’s year-end merge — 2,000 rows of paperwork crossing between the two desks without a single lock anywhere.',
  },
]

// ---------------------------------------------------------------------------
// seat 73 part part-jav73-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE THREE TREATMENTS: the mutable-state census as    */
/* three paths away from one problem node — confine, guard, remove —   */
/* and the third, immutability, is the best of them.                   */
/* ------------------------------------------------------------------ */

function jav73TreatmentsSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 430" role="img" aria-label="Shared mutable state — the three treatments. The problem node: shared mutable state, two desks and one writable ledger, the race of 7.1 — both desks read 41 and both write 42, so the honest 43 never arrives. Treatment 1, confine: thread-local or one thread — the desk’s own notepad, and ThreadLocal gives every thread its own copy; the state stops being shared. Treatment 2, guard: locks — 7.1’s synchronized door, one desk at a time, the serialised total 2,000 exact, taxed on every access. Treatment 3, remove: immutability — the recipe seals the state at construction, so no write exists to race with; the best is the third. Bottom law: the best is the third — a state that cannot change has no race to run and no visibility to lose.">`)
  parts.push(`<defs><marker id="jav73cArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">shared mutable state — the three treatments</text>`)
  // the problem node
  parts.push(`<rect x="24" y="150" width="224" height="140" rx="10" fill="#e2e8f0" stroke="#dc2626" stroke-width="2"/>`)
  parts.push(`<text x="136" y="176" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#dc2626">THE PROBLEM</text>`)
  parts.push(`<text x="136" y="198" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">shared MUTABLE state</text>`)
  parts.push(`<text x="136" y="218" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">two desks · one writable ledger</text>`)
  parts.push(`<text x="136" y="238" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the race of 7.1 — 41 → 42 / 42</text>`)
  parts.push(`<text x="136" y="262" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">the honest 43 never arrives</text>`)
  // the three treatment cards
  const cards = [
    {
      y: 48, color: '#2563eb', title: 'TREATMENT 1 · CONFINE',
      l1: 'one thread — the desk’s own notepad; ThreadLocal:', l2: 'every thread its own copy — the sharing is removed',
    },
    {
      y: 164, color: '#d97706', title: 'TREATMENT 2 · GUARD',
      l1: 'locks — 7.1’s synchronized door, one desk at a time;', l2: 'the serialised total 2,000 exact — taxed on every access',
    },
    {
      y: 280, color: '#059669', title: 'TREATMENT 3 · REMOVE — the best',
      l1: 'immutability — the recipe seals the state at construction;', l2: 'no write exists to race with: no locks, one truth forever',
    },
  ]
  for (const c of cards) {
    parts.push(`<rect x="316" y="${c.y}" width="460" height="96" rx="8" fill="#e2e8f0" stroke="${c.color}" stroke-width="1.5"/>`)
    parts.push(`<text x="336" y="${c.y + 28}" text-anchor="start" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="${c.color}">${c.title}</text>`)
    parts.push(`<text x="336" y="${c.y + 52}" text-anchor="start" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${c.l1}</text>`)
    parts.push(`<text x="336" y="${c.y + 74}" text-anchor="start" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${c.l2}</text>`)
  }
  // the arrows from the problem to each treatment
  parts.push(`<line x1="248" y1="176" x2="316" y2="96" stroke="#64748b" stroke-width="2" marker-end="url(#jav73cArrow)"/>`)
  parts.push(`<line x1="248" y1="212" x2="316" y2="212" stroke="#64748b" stroke-width="2" marker-end="url(#jav73cArrow)"/>`)
  parts.push(`<line x1="248" y1="248" x2="316" y2="328" stroke="#64748b" stroke-width="2" marker-end="url(#jav73cArrow)"/>`)
  parts.push(`<text x="280" y="126" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="4">not shared?</text>`)
  parts.push(`<text x="282" y="200" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="4">must share</text>`)
  parts.push(`<text x="272" y="304" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="4">can be sealed</text>`)
  // the law strip
  parts.push(`<rect x="24" y="388" width="752" height="32" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="409" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the best is the third — a state that cannot change has no race to run and no visibility to lose</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE THIS-ESCAPE TIMELINE: the constructor         */
/* publishing its listener, the event thread calling back before the   */
/* ink dries, and the read of the half-built default.                  */
/* ------------------------------------------------------------------ */

function jav73EscapeSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 360" role="img" aria-label="The this-escape timeline. The constructor thread, desk A opens: the constructor starts with deskName null at its default; registerListener is called and this escapes here; the constructor is still running; then deskName is assigned the value desk A — the ink dries, too late. The event thread, the source fires: the source holds the new listener; the event fires immediately, on the event thread; stamp runs and reads deskName as null — a half-built read, before the assignment lands. A dashed red arrow marks the leak: this is published half-built. The fix — a private constructor plus a factory: build completely, then register — the ink dries before the stamp.">`)
  parts.push(`<defs><marker id="jav73dRed" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#dc2626"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the this-escape — the stamp before the ink dries</text>`)
  // lane 1 — the constructor thread
  parts.push(`<text x="400" y="58" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">THE CONSTRUCTOR THREAD — desk A opens</text>`)
  parts.push(`<rect x="24" y="66" width="752" height="104" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  const ctor = [
    { x: 36, t: 'constructor starts', b: 'deskName = null (default)' },
    { x: 214, t: 'registerListener(...)', b: 'this escapes HERE', red: true },
    { x: 392, t: 'the constructor', b: 'is still running…' },
    { x: 570, t: 'deskName = "desk A"', b: 'the ink dries — late' },
  ]
  for (const c of ctor) {
    const stroke = c.red ? '#dc2626' : 'none'
    const sw = c.red ? 1.5 : 0
    parts.push(`<rect x="${c.x}" y="84" width="172" height="64" rx="6" fill="#334155" stroke="${stroke}" stroke-width="${sw}"/>`)
    parts.push(`<text x="${c.x + 86}" y="110" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">${c.t}</text>`)
    parts.push(`<text x="${c.x + 86}" y="132" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">${c.b}</text>`)
  }
  // lane 2 — the event thread
  parts.push(`<text x="400" y="192" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">THE EVENT THREAD — the source fires</text>`)
  parts.push(`<rect x="24" y="200" width="752" height="104" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  const fire = [
    { x: 125, t: 'the source holds', b: 'the new listener' },
    { x: 303, t: 'the event fires now', b: 'on the event thread' },
    { x: 481, t: 'stamp(e) runs — reads', b: 'null — HALF-BUILT', red: true },
  ]
  for (const f of fire) {
    const stroke = f.red ? '#dc2626' : 'none'
    const sw = f.red ? 1.5 : 0
    parts.push(`<rect x="${f.x}" y="218" width="172" height="64" rx="6" fill="#334155" stroke="${stroke}" stroke-width="${sw}"/>`)
    parts.push(`<text x="${f.x + 86}" y="244" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">${f.t}</text>`)
    parts.push(`<text x="${f.x + 86}" y="266" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">${f.b}</text>`)
  }
  // the leak arrow
  parts.push(`<line x1="300" y1="150" x2="389" y2="214" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4" marker-end="url(#jav73dRed)"/>`)
  parts.push(`<text x="345" y="170" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="4">the leak — this published half-built</text>`)
  // the law strip
  parts.push(`<rect x="24" y="316" width="752" height="32" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="337" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" fill="#ffffff">the fix — private constructor + factory: build completely, THEN register — the ink dries before the stamp</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE SNAPSHOT MERGE: two confined 1,000-row         */
/* notepads sealed with List.of, merged into one fresh immutable of    */
/* 2 entries and 2,000 rows — no lock anywhere.                         */
/* ------------------------------------------------------------------ */

function jav73MergeSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 330" role="img" aria-label="The snapshot merge. Desk A, its own thread: a local draft of 1,000 rows on the notepad, confined because locals are never shared, sealed with List.of into batch A — 1,000 rows, immutable. Desk B, its own thread: the same — batch B, 1,000 rows, sealed and immutable. The merge: List.of(batchA, batchB) — a fresh immutable, 2 entries, 2,000 rows total, locks used zero. Bottom law: 1,000 plus 1,000 equals 2,000 exact on every run — not enforced by a lock, guaranteed by having nothing to race with.">`)
  parts.push(`<defs><marker id="jav73eArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the snapshot merge — 2,000 rows, no lock anywhere</text>`)
  // desk A card
  parts.push(`<rect x="24" y="44" width="360" height="118" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="204" y="68" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">DESK A — its own thread</text>`)
  parts.push(`<text x="204" y="92" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">local draft: 1,000 rows on the notepad</text>`)
  parts.push(`<text x="204" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">confined — locals are never shared</text>`)
  parts.push(`<text x="204" y="136" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">sealed: List.of — batch A, 1,000 rows, immutable</text>`)
  // desk B card
  parts.push(`<rect x="416" y="44" width="360" height="118" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="596" y="68" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">DESK B — its own thread</text>`)
  parts.push(`<text x="596" y="92" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">local draft: 1,000 rows on the notepad</text>`)
  parts.push(`<text x="596" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">confined — no lock needed</text>`)
  parts.push(`<text x="596" y="136" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">sealed: List.of — batch B, 1,000 rows, immutable</text>`)
  // the merge arrows
  parts.push(`<line x1="204" y1="166" x2="348" y2="206" stroke="#64748b" stroke-width="2" marker-end="url(#jav73eArrow)"/>`)
  parts.push(`<line x1="596" y1="166" x2="452" y2="206" stroke="#64748b" stroke-width="2" marker-end="url(#jav73eArrow)"/>`)
  // the merge node
  parts.push(`<rect x="24" y="210" width="752" height="64" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="234" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">THE MERGE — List.of(batchA, batchB)</text>`)
  parts.push(`<text x="400" y="258" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">a fresh immutable · 2 entries · 2,000 rows total · locks used: 0</text>`)
  // the law strip
  parts.push(`<rect x="24" y="288" width="752" height="32" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="309" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" fill="#ffffff">1,000 + 1,000 = 2,000 exact on every run — not enforced by a lock, guaranteed by nothing to race with</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks73c: Block[] = [
  {
    kind: 'heading',
    text: 'The craft close: confine, guard, or remove',
  },
  {
    kind: 'para',
    text: 'Collect everything the chapter has built, and one census falls out. Picture the problem first: a piece of shared mutable state. That is the thing 7.1 broke the counter with. It is the thing 7.2 explained the reordering of. It has exactly three treatments. Confine it: keep it inside one thread, so the sharing is removed at the source. Guard it: put it behind a lock, so the desks take turns. Remove it: redesign so the state cannot change after construction at all. The three are not equals, and the craft is not shy about ranking them. The best is the third. Why? A state that cannot change has no race to run and no visibility to lose. The lock tax of 7.1 never even gets a chance to be owed. Keep that picture in your pocket — the exam asks for it exactly this way.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'CONFINE — thread-local or one thread: the desk’s own notepad. The state stops being shared, so it stops being a concurrency problem; the language confines locals for free, and ThreadLocal confines fields on demand.',
      'GUARD — locks: 7.1’s synchronized door. One desk at a time, the serialised total 2,000 exact — correct, and taxed on every access, read or write alike.',
      'REMOVE — immutability: the recipe of this lesson. State fixed at construction, no write door anywhere, thread-safe by construction — the best treatment, whenever the design allows it.',
    ],
  },
  {
    kind: 'figure',
    caption: 'The three treatments of shared mutable state. The problem node is the race of 7.1. Two desks. One writable ledger. The lost update where both read 41 and both write 42. Treatment 1 confines the state to one thread — the desk’s own notepad, or a ThreadLocal copy per thread. Treatment 2 guards it with locks — one desk at a time, the tax on every access, the serialised 2,000 exact. Treatment 3 removes the mutability — the recipe seals the state at construction, and no write is left to race with. The best is the third.',
    svg: jav73TreatmentsSvg(),
  },
  {
    kind: 'para',
    text: 'The confining treatment has a platform door worth naming, because the exam registers ask for it by name. **ThreadLocal** gives every thread its OWN copy of a variable. Watch what that means. Each desk that reads the thread-local gets the value its own thread last wrote there. Never another desk’s. The club could give each desk its own scratch notepad this way. One shared declaration. One private copy per thread. No sharing at all — and therefore no locking at all. The door is honest about what it is: a confining door, not a synchronising one. It removes the sharing. It does not discipline the sharing.',
  },
  {
    kind: 'algorithm',
    title: 'ThreadLocal — every thread its own copy',
    lines: [
      { code: 'class Notepads {', note: 'one declaration — one copy per thread' },
      { code: '  private static final ThreadLocal<List<String>> rows =', note: 'a ThreadLocal of a List of String' },
      { code: '      ThreadLocal.withInitial(() -> new ArrayList<>());', note: 'each desk’s first read builds its own notepad' },
      { code: '  static void note(String row) { rows.get().add(row); }', note: 'my notepad, only mine — no lock, no race' },
      { code: '}', note: 'withInitial builds the per-thread value on first use' },
    ],
    note: 'No desk ever touches another desk’s rows, because no desk ever can. The get in one thread returns that thread’s copy, and nothing else. One honesty clause: ThreadLocal does NOT make shared state safe. It makes it unshared — a different and stronger thing, and right only when unshared is what the design actually wanted.',
  },
  {
    kind: 'para',
    text: 'The misuse is common enough to price, because the door tempts the weary. Suppose two desks fight over a shared total. Make the total thread-local, and the fighting stops — by stopping the total. Two per-desk copies are not one shared number. The club’s honest 2,000 arrives only if some other mechanism merges the notepads. A genuinely shared thing is useless split into per-thread shadows. Or take an application-wide cache turned thread-local. It is no longer a cache, because no other desk can read it. The club’s own roster would be pointless as two private copies. The craft’s verdict: ThreadLocal is for state that is legitimately per-thread — a scratch buffer, a formatting notepad. Never a hiding place for state that is really shared but awkward to guard.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The ThreadLocal honesty',
    text: 'ThreadLocal gives every thread its own copy — the confining door, named. Priced honestly: a shared total turned thread-local is no longer a total. An application-wide cache turned thread-local is no longer a cache. Carrying genuinely shared mutable state inside a ThreadLocal does not make the sharing safe. It hides the coupling, and the hidden bug resurfaces at the merge. Confine what is legitimately per-thread. Never confine what is shared by design.',
  },
  {
    kind: 'para',
    text: 'Set the three treatments side by side, and the pricing is quick. Confinement costs a promise — the reference must never escape. Locals earn that promise from the language. Fields earn it only from discipline. Guarding costs the tax — every access pays, read or write. And the deadlock warning of the next lesson waits for the careless lock order. Removal costs a little copying at construction, plus a habit of building new values instead of editing old ones. Its payback is total freedom: no locks, no queues, no races, publication through any safe door. When the state can be designed immutable, the third treatment wins. The club’s year-end paperwork shows exactly how far that win stretches.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Choose the treatment — three club states, three justified choices',
    steps: [
      'Take the three states one at a time. Ask the census question first: must this state be shared, and must it change? The answers choose the treatment. The treatment never chooses itself.',
      'So, the running sign-up total — the number both desks must see and both desks must grow as sign-ups land. It must be shared. It must change. So removal is impossible: a total that cannot change is not a total. The honest treatment is GUARD — the synchronized door or the CAS door of 7.1, both of which pinned the honest 2,000.',
      'Now, the three-trail roster for the club year — Kalsubai, Harishchandragad, Rajgad, fixed the day the year opened. It must be shared. But it need never change. So REMOVE it: the recipe seals it at construction, List.of carries it, and every desk reads the same truth forever with no lock anywhere.',
      'Check the per-desk draft rows — the 1,000 sign-up lines each desk collects before publishing. They need not be shared at all until the moment of publication. So CONFINE them: local variables on the desk’s own notepad, safe by the local-variable verdict, sealed only when the desk chooses to publish.',
      'Hence the census earns its keep. Guard what must change and be shared. Remove what can be frozen. Confine what need never leave one thread. And the choice is made by the state’s needs, never by the programmer’s habits.',
    ],
    answer: 'The running total: guard — it must change and it must be shared. The year roster: remove — shared but never changing, so the recipe seals it. The draft rows: confine — not shared until publication, and locals are never shared at all.',
  },
  {
    kind: 'para',
    text: 'The year-end walk that closes the lesson uses all three treatments in one page of code. It is the chapter’s quiet masterpiece. Each desk builds its own 1,000-row batch on its own notepad — that is confinement. Each desk then seals the batch with List.of — that is removal — and publishes it exactly once, through any safe door. The club then merges the two sealed batches with List.of again. The merge is itself a fresh immutable. No desk ever locks anything. And more strikingly, no desk ever could need to. That is the whole lesson, walking.',
  },
  {
    kind: 'algorithm',
    title: 'The snapshot walk — 2,000 rows, no lock anywhere',
    lines: [
      { code: '// one desk thread — the notepad is local, confined by the language', note: 'confinement: locals are never shared' },
      { code: 'List<String> draftA = new ArrayList<>();' },
      { code: 'for (int i = 1; i <= 1000; i++) {' },
      { code: '  draftA.add("sign-up " + i + " — desk A");', note: '1,000 rows written with no lock at all' },
      { code: '}' },
      { code: 'List<String> batchA = List.of(draftA.toArray(new String[0]));', note: 'removal: sealed — no mutation doors from here on' },
      { code: '// the other desk thread does the same — batchB, 1,000 rows, sealed' },
      { code: 'List<List<String>> club = List.of(batchA, batchB);', note: 'the merge — a fresh immutable: 2 entries, 2,000 rows total' },
    ],
    note: 'Look at what is shared. Only the two published references and the merged list — and all three are immutable objects. Publication goes through any safe door: a volatile field, a concurrent collection, or the executor handoff the next lesson builds. The 2,000-row census arrives exact on every run, with zero locks. Why? No interleaving exists that could make it anything else.',
  },
  {
    kind: 'table',
    caption: 'The snapshot census — the year-end merge, priced against 7.1’s shared counter.',
    head: ['The walk', 'What it holds', 'The treatment', 'Locks used'],
    rows: [
      ['desk A’s batch', '1,000 rows, sealed with List.of', 'confine the local draft, then remove — sealed at publication', 'none — locals are never shared'],
      ['desk B’s batch', '1,000 rows, sealed with List.of', 'confine, then remove', 'none'],
      ['the merge', 'List.of(batchA, batchB) — 2 entries, 2,000 rows total', 'remove — a fresh immutable', 'none — nothing can change'],
      ['7.1’s shared counter', 'one mutable count, both desks writing', 'none in the draft — the bug', '2,000 exact only WITH the lock; fewer without, varying run to run'],
    ],
  },
  {
    kind: 'para',
    text: 'Ask why no lock is needed, and the answer is the whole lesson in one breath. A race requires two conflicting accesses — at least one a write — unordered by happens-before. The snapshot walk arranges that after publication there is nothing but reads. Reads of objects with no write door. The merge builds a NEW immutable instead of editing an old mutable one. That is the functional shape the record world made natural in chapter 3, where every operation returned a fresh value rather than editing an old one. The total $1{,}000 + 1{,}000 = 2{,}000$ is exact — not because a lock enforced it, but because no interleaving exists that could make it anything else. The desks cannot fight over a state that neither can change.',
  },
  {
    kind: 'equation',
    latex: '1000 + 1000 = 2000',
    note: 'The snapshot merge’s census: two sealed 1,000-row batches, one fresh immutable merge, 2,000 rows total. Exact on every run. With zero locks. Why? The only shared objects have no mutation doors at all.',
  },
  {
    kind: 'para',
    text: 'The next lesson turns this design freedom into an architecture. The executors own the craft of tasks, not threads. The club submits its registration work to a pool of 2. The values come back as Futures — the Kalsubai DayTrip cost 6,000 and the Harishchandragad Expedition cost 7,000, arriving as two receipts that merge to 13,000. Every handoff in that machinery is a safe publication. The executor’s internal synchronisation is the lock-guarded door bought off the shelf. And every value worth carrying across it is a record or a sealed list. This lesson’s recipe is what makes the handoff safe to stop thinking about. Beyond the chapter, the effective-craft book ahead returns to the recipe with the creation idioms and the immutability playbook. The foundations are all here.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The OCP lens',
    text: 'The exam registers price this lesson as recognition questions. The immutable recipe: which rule is broken in a given class — no setters, all fields final, the class final or private constructors plus factories, defensive copies for any mutable interior. The four doors: which publication idiom is safe — and what exactly a plain non-volatile, non-final field fails to guarantee. The this-escape: find-the-bug in a constructor that registers a listener or starts a thread. The fix is always the private constructor plus the factory. The three treatments: confine, guard, remove — and the best is the third.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Safe publication',
        def: 'Publishing an object so the reading thread is guaranteed the state as constructed. Four doors carry that guarantee: the static initializer, a volatile field, a final field of a properly constructed object, or a lock-guarded field.',
      },
      {
        term: 'This-escape',
        def: 'Publishing this — or an inner instance carrying a hidden reference to this — from inside the constructor, leaking a half-built object. The classic bug is listener registration in a constructor. The cure is the private constructor plus the factory.',
      },
      {
        term: 'Thread confinement',
        def: 'Keeping a piece of state reachable from exactly one thread, so no synchronisation is needed at all. Locals and parameters are confined by the language. Objects are confined by discipline.',
      },
      {
        term: 'ThreadLocal',
        def: 'The platform’s confining door: every thread its own copy of the variable. For state that is legitimately per-thread — never a hiding place for state that is shared by design.',
      },
      {
        term: 'Snapshot publication',
        def: 'Publishing state as immutable batches: build locally, seal with List.of, publish once. The merge of two sealed batches is a fresh immutable — 2,000 rows across two 1,000-row batches, no lock anywhere.',
      },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Why is a properly constructed immutable object thread-safe without a single lock anywhere in the program?',
        options: [
          'Because its state cannot change after construction, there is no conflicting write for any reader to interleave with — the race has nothing to race with, and every desk reads the same truth forever.',
          'Because the compiler silently wraps every accessor of an immutable class in a synchronized block — the lock is still there, only hidden from the source.',
          'Because immutable objects are allocated in a special read-only heap region that the JVM keeps consistent across all threads.',
          'Because every field read on an immutable object is compiled as a volatile read, which supplies visibility without the cost of locking.',
          'Because the JVM forbids two threads from holding references to the same immutable object at once, so no two accesses ever overlap.',
        ],
        answer: 0,
        explain: 'Option 0 is the immutable verdict. No write after construction means no conflicting access. So the data-race definition of 7.2 — two conflicting accesses, at least one a write — can never be assembled. And the invariants set by the constructor hold forever. Option 1 invents hidden locks. The compiler adds nothing to an immutable class. The whole point is that immutability removes the NEED for locks, rather than hiding them. Option 2 invents a special heap region. Immutable objects live on the ordinary heap beside every other object. Their safety comes from having no mutation doors, not from a privileged address. Option 3 misprices 7.2’s final-field guarantee. The JMM promise is that a properly constructed object is SEEN with its final fields set, even through a data race on the publication — a publication-time guarantee, not a volatile barrier attached to every later read. Option 4 invents an access rule that would defeat the purpose. Immutable objects are exactly the ones any number of threads may reference and read concurrently, freely and forever.',
      },
      {
        q: 'The club seals its trip ledger. Which option lists the four rules of the immutability recipe exactly — the recipe the effective-craft ground states and this lesson cashes for the concurrency craft?',
        options: [
          'Make every field private, make every method synchronized, expose no constructors at all, and document the class as thread-safe.',
          'No setters; all fields final; the class final, or the constructors private with public factories; defensive copies for any mutable interior.',
          'All fields static; the class abstract so it can be instantiated only once; one builder object for all mutations; no constructors at all.',
          'Annotate the class as immutable, annotate every field as final, annotate the package as thread-safe, and run the static analyzer until it is quiet.',
          'Mark every field volatile; confine the object to one thread with ThreadLocal; publish only through a static initializer; never call wait or notify.',
        ],
        answer: 1,
        explain: 'Option 1 is the recipe census, rule by rule. Rule 1 removes the mutator. Rule 2 binds every field once and carries the final-field guarantee. Rule 3 closes the subclass door, either by the final class or by private constructors plus factories. Rule 4 copies mutable components at the boundary, so no alias survives. Option 0 smuggles the lock tax of 7.1 into the recipe. synchronized is a treatment for mutable state, not a rule of the seal — and a class with no constructors at all cannot be constructed. Option 2 misprices static (one copy per CLASS has nothing to do with immutability) and abstract (an abstract class exists to be subclassed, the exact door rule 3 exists to close). Option 3 trusts annotations that do not enforce anything in the language. Documentation is worth having, but the compiler enforces the four rules only because each is written in real declarations. Option 4 confuses the recipe — how to BUILD the immutable — with the publication doors and the confinement treatment. Volatile fields and static initializers publish objects safely, and ThreadLocal confines state, but none of them seals a class.',
      },
      {
        q: 'Find the bug. The desk’s draft constructor calls source.registerListener, passing a listener whose callback reads the desk’s own fields; one field assignment sits on the line AFTER the registration. The source fires an event on another thread almost immediately. What is the classic bug, and what is the fix?',
        options: [
          'There is no bug — nothing can see the desk until the constructor returns, so the callback cannot possibly run before construction ends.',
          'A compile-time error — the language forbids creating a listener or calling any method from inside a constructor.',
          'A deadlock — the registration acquires the source’s lock while the constructor holds the desk’s lock, and each waits for the other forever.',
          'Only a memory leak — the source retains the listener forever, and nothing beyond that retention can go wrong.',
          'The listener carries a hidden reference to the enclosing half-built desk, so the event thread can call back before the constructor finishes — reading a default instead of the assigned value; the fix is a private constructor plus a factory that registers only after construction returns.',
        ],
        answer: 4,
        explain: 'Option 4 names the this-escape. Publishing this — or an inner instance that hides an enclosing reference — from inside the constructor leaks a half-built object: the desk stamping the ledger before the ink dries. The cure is the recipe’s rule 3 turned inside out — the private constructor plus the factory that registers only after construction is complete. Option 0 gets visibility backwards. Registering the listener PUBLISHES it, and with it the enclosing this, to whatever thread fires the events. Publication happens at the registration, not at the constructor’s return. Even making the registration the last line would not fix it. Option 1 invents a rule. Constructors may freely create objects and call methods; the bug is a design bug, not a compile error. Option 2 names the wrong disease entirely. Nothing here waits in a cycle. The failure is the silent half-built read — 7.2’s improper publication revisited from inside the constructor. And like the lost update, it may not strike on every run. Option 3 underprices a real but minor cost. Retention is true, yet the classic bug is the callback racing the constructor’s remaining lines.',
      },
      {
        q: 'Which one of the following, on its own, does NOT safely publish a freshly constructed object to another thread?',
        options: [
          'Storing the reference in a static initializer — the JVM’s class-initialization machinery carries the safety.',
          'Storing the reference in a volatile field, whose write happens-before every subsequent read of that field.',
          'Storing the reference in a plain, non-volatile, non-final instance field that one thread writes and the other reads whenever it likes.',
          'Storing the reference in a final field of a properly constructed object — the JMM guarantee that 7.2 established.',
          'Storing the reference in a field that every access guards with the same lock — the unlock happens-before the next lock.',
        ],
        answer: 2,
        explain: 'Option 2 is the improper publication of 7.2. A plain field carries no ordering edge at all. So the reading desk may see the reference while the state behind it is still half-built — the default of a field observed before the constructor’s write ever lands. Options 0, 1, 3 and 4 are the four doors, each with its own authority. The static initializer rides the JVM’s class-initialization synchronisation. The volatile write happens-before every subsequent read of the field. The final-field guarantee holds even through a data race on the publication itself. And the lock-guarded field carries everything the writer did before the release, across the unlock-lock edge. Four doors, four guarantees — and the plain field is the gap between them.',
      },
      {
        q: 'The craft census names three treatments for shared mutable state. Which statement prices the treatments honestly?',
        options: [
          'The three treatments are locking, volatile and the atomic classes — and volatile is the best, because it never blocks.',
          'The three treatments are confine, guard and remove — and removal is best, but only for objects whose fields are all primitives.',
          'The three treatments are confine it (thread-local or one thread), guard it (locks), or remove it (immutability) — and the best is the third, because a state that cannot change has no race to run and no visibility to lose.',
          'ThreadLocal is the universal treatment — every shared mutable field should become a thread-local copy, which makes sharing safe automatically.',
          'Guarding is the only honest treatment; confinement merely hides the sharing inside one thread, and immutability merely postpones it to the next replacement object.',
        ],
        answer: 2,
        explain: 'Option 2 is the mutable-state census: confine, guard, or remove — and removal is the best. Why? An immutable object has no write door for a race to interleave with, and no newer truth for a stale read to miss. Option 0 swaps in 7.1’s mechanisms. Locks, volatile and the atomic CAS classes are the doors you reach for WHEN you guard, and the volatile verdict already priced their limit: visibility yes, atomicity never, so a volatile counter++ still breaks. Option 1 gets the census right and then invents a primitive-only restriction. The sealed trip ledger is a List of String carried by List.of, and records carry components of any reference type. What rule 4 demands is defensive copies for mutable interiors, whatever the fields’ types. Option 3 prices the ThreadLocal misuse. A thread-local copy is not shared state at all but a different value per thread. So a shared total or an application-wide cache turned thread-local stops being a total or a cache — the sharing is not made safe, it is made invisible. Option 4 dismisses the two treatments the craft ranks above guarding. Confinement is real safety — locals and parameters are never shared, and the language itself confines them. And removal is not postponement but elimination, since the sealed object never needs a successor for the state it already froze.',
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
            q: 'The club’s first draft of the trip ledger is a mutable class: a plain field holding a List of String, an addTrail method, a getter returning the field itself, and a class open to subclassing. Apply the four rules of the immutability recipe rule by rule, and say what each rule removes.',
            solution: [
              'Take the draft’s doors in order, as the audit checklist demands. The addTrail method is a mutator — a setter in all but name. The getter returns the interior List itself, so every caller holds a second reference. The plain field can be reassigned. And the open class invites a subclass to add doors back.',
              'So, rule 1 — no setters: delete addTrail. What it removes is the explicit mutation door. After construction, no method call on the ledger can change what it holds — and 7.1’s lost-update walk loses its first step.',
              'Now, rule 2 — all fields final: mark the List field final. What it removes is reassignment — the field is bound once, in the one room of the constructor. And the final declaration also carries 7.2’s guarantee: a properly constructed object is seen with its final fields set, even through a data race.',
              'Check rule 3 — the class final, or the constructors private with public factories. What it removes is the subclass door: no future extension can reintroduce a mutator the class refused to write. And rule 4 — defensive copies: what it removes is the aliasing door, the caller’s second reference into the interior.',
              'Hence the sealed ledger passes the audit — no setters, all fields final, a final class, a defensive copy at the boundary. With the four doors closed, the ledger is thread-safe by construction: no locks needed, no races possible.',
            ],
            answer: 'Rule 1 removes the mutator (the front door); rule 2 removes reassignment and carries the final-field guarantee; rule 3 removes the subclass door; rule 4 removes the aliasing door. All four closed — the ledger is thread-safe by construction.',
          },
          {
            q: 'The club seals the year roster as a TripLedger built from List.of("Kalsubai 1,646 m", "Harishchandragad 1,422 m", "Rajgad 1,318 m"). (a) What happens if a desk later calls the add method on the list the ledger’s accessor returns? (b) What do the three trail heights total? (c) Why does no desk need a lock to read the roster?',
            solution: [
              'Take the accessor first: it returns the interior list. And the interior was built with List.of — Java 9 — which returns a list with no mutation doors.',
              'So, (a) the add call throws UnsupportedOperationException at run time. The List.of list refuses the mutation rather than applying it. And a null element would have been refused outright at construction with NullPointerException.',
              'Now, (b) the height census: 1,646 + 1,422 + 1,318 = 4,386 m of summit across the three trails. One arithmetic. One answer.',
              'Check (c) against the verdict: the roster’s state cannot change after construction. So there is no conflicting write for any reader to interleave with. The data race of 7.2 cannot be assembled, and the lost update of 7.1 has no write step to lose.',
              'Hence both desks may read the roster at the same moment, all year, with no lock, no queue and no race — every desk reads the same 4,386 m of truth forever.',
            ],
            answer: '(a) UnsupportedOperationException — the List.of list refuses every mutation attempt. (b) 4,386 m. (c) The roster is immutable, so no conflicting write exists: thread-safe by construction, no lock needed.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The local-variable verdict, priced. For each item, say whether it is safe by confinement alone, and why: (a) a local int count inside a method run by one desk; (b) a local ArrayList of String built inside the desk’s run method and never stored anywhere shared; (c) the same local ArrayList stored into a shared static field while the desk is still filling it; (d) a parameter String name.',
            solution: [
              'Take the verdict first: locals and parameters are never shared. Each thread runs its methods on its own stack, and no other thread can even name a local variable. The desk’s own notepad is safe by confinement.',
              'So, (a) the local int is safe absolutely: a primitive local lives on the one thread’s stack, and the language offers no way for another thread to reach it at all.',
              'Now, (b) the local ArrayList is safe while it stays local. The VARIABLE is confined by the language, and the OBJECT is confined by discipline. This draft never escapes the method, so no second reference exists and no race can start.',
              'Check (c): the moment the list is stored into a shared static field, confinement is broken. The object is reachable from both desks while still being filled — a shared mutable state with a race window between any two adds, exactly 7.1’s territory.',
              'Hence (d) the parameter: the variable is a confined copy of the reference, and the String it names is itself immutable — no mutation door. So both the variable and the object are safe. The verdict holds with its honesty clause: confining the variable is free, confining the object is discipline.',
            ],
            answer: '(a) Safe absolutely — a primitive local cannot be reached from another thread. (b) Safe — the variable is language-confined, the object discipline-confined while it never escapes. (c) Not safe — publication through the shared field breaks confinement and opens the race window. (d) Safe — a confined reference to an immutable object.',
          },
          {
            q: 'Choose the door. For each situation, name which of the four safe-publication doors the club should use, and what that door guarantees: (a) the three-trail roster, fixed once at class load and read by every desk all year; (b) the current sealed batch — a reference the desks replace wholesale with a newer immutable snapshot; (c) a genuinely mutable running total that must also be read; (d) handing the roster to another desk through a concurrent collection’s queue.',
            solution: [
              'Take the four doors down from the census: the static initializer, a volatile field, a final field of a properly constructed object, and a lock-guarded field — each carrying its own happens-before authority.',
              'So, (a) the year roster is door 1, the static initializer. It is set once at class initialisation, and the JVM’s class-initialization machinery guarantees every thread sees it fully built — the easiest door for anything statically constructible.',
              'Now, (b) the replaceable snapshot is door 2, the volatile field. The write of the new reference happens-before every subsequent read of that field, so whichever snapshot a desk reads, it reads whole — while the immutable object behind the reference needs no internal synchronisation of its own.',
              'Check (c) the mutable running total: door 4, the lock-guarded field. Every access inside the same lock, so the unlock happens-before the next lock and carries every prior write. The concurrent collections 7.4 will census are this door bought off the shelf, their internal synchronisation doing the guarding.',
              'Hence (d) the queue handoff is door 4 as well. Placing an element in a concurrent collection safely publishes it to every thread that retrieves it — the collection’s own lock is the authority, which is exactly why the executor machinery of the next lesson is safe to use without thinking.',
            ],
            answer: '(a) Door 1 — the static initializer; the JVM’s class-init machinery carries the safety. (b) Door 2 — a volatile field; the write happens-before every subsequent read. (c) Door 4 — the lock-guarded field; the unlock-lock edge carries every prior write. (d) Door 4 again — the collection’s internal synchronisation is the lock.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Find the bug and fix it. The desk’s draft ends its constructor with source.registerListener, passing a listener whose callback reads the desk’s own fields, and the desk’s fee field is assigned on the line AFTER the registration. The source fires an event from another thread almost immediately. (a) What can the callback read, and why? (b) Name the bug. (c) Rewrite the fix using the recipe’s rule 3.',
            solution: [
              'Take the order of events literally. The constructor registers the listener — publishing it — and only THEN assigns the fee field. The source is free to fire the moment the registration returns, on another thread entirely.',
              'So, the callback can run while the constructor is still between its own two lines. It reads the fee field’s DEFAULT — the value before the assignment. The desk stamped the ledger before the ink dried.',
              'Now, name the bug: the this-escape. The listener captures a hidden reference to the enclosing instance, so registering it from inside the constructor leaks a half-built object. Even making the registration the LAST line would not fix it, because this escapes at the registration, not at the constructor’s return.',
              'Check the fix by rule 3: make the constructor private, let a public static factory construct the desk completely, and register the listener only after construction has returned — the ink dries first, the stamp lands second.',
              'Hence the timeline runs clean: constructor completes → the factory publishes a fully built desk → the event thread’s callback reads assigned values — the half-built read is impossible, because no reference to the desk existed before it was finished.',
            ],
            answer: '(a) The default — the fee field’s pre-assignment value — because the callback can run between the constructor’s lines. (b) The this-escape: the listener’s hidden enclosing reference leaks a half-built object. (c) Private constructor plus factory: construct completely, then register.',
            figures: [
              {
                caption: 'The this-escape timeline: the constructor thread registers the listener — this escapes there — and the event thread fires immediately, running the callback while the constructor is still running. The stamp reads the default before the ink of the assignment dries. The fix runs along the bottom: build completely, then register.',
                svg: jav73EscapeSvg(),
              },
            ],
          },
          {
            q: 'The snapshot walk, priced against 7.1. Each of the two desks builds its own 1,000-row sign-up batch as a local list, seals it with List.of, and publishes it once; the club then merges with List.of(batchA, batchB). (a) Why does the merge need no lock anywhere? (b) What does the merged census read? (c) Contrast it with 7.1’s shared counter — why did that break while this cannot?',
            solution: [
              'Take the sharing census first. The only shared things in the walk are the two published references and the merged list, and every one of them is an immutable object. The drafts that were mutable never left the desks’ own notepads.',
              'So, (a) no lock is needed because there is no shared mutable state left: a race needs two conflicting accesses with at least one a write, and after publication every access is a read of an object with no write door.',
              'Now, (b) the merged census: batch A holds 1,000 rows, batch B holds 1,000 rows, and the merge — List.of(batchA, batchB) — is a fresh immutable of 2 entries covering 2,000 rows total, the same 2,000 for every desk that ever reads it.',
              'Check (c) against 7.1. The shared counter++ was three operations — read, add, write — on one mutable field both desks raced to update. So the honest 2,000 could shrink to fewer, varying run to run. The snapshot walk has no such field, because each desk’s 1,000 rows were born confined on its own notepad and sealed before publication.',
              'Hence the lock-free total: 1,000 + 1,000 = 2,000 exact on every run — not because a lock enforced it, but because no interleaving exists that could make it anything else: confine the drafting, remove the mutability, and the race has nowhere to live.',
            ],
            answer: '(a) No shared mutable state survives publication — only reads of immutables remain, so no conflict, no race. (b) 2 entries, 2,000 rows total, identical for every reader. (c) The counter was one mutable field raced by both desks — the walk publishes only sealed batches, so there is no write left to lose an update with.',
            figures: [
              {
                caption: 'The snapshot merge: each desk confines its 1,000-row local draft, seals it with List.of into an immutable batch, and the merge List.of(batchA, batchB) builds a fresh immutable of 2 entries and 2,000 rows — locks used: 0.',
                svg: jav73MergeSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 74 part part-jav74-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE POOL: one submission queue, the two workers of  */
/* newFixedThreadPool(2), and the order-of-completion honesty — the    */
/* 2,000 tasks (1,000 from each desk) drain two at a time.              */
/* ------------------------------------------------------------------ */

function jav74PoolSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 452" role="img" aria-label="The pool. One submission queue holds the 2,000 tasks — 1,000 submitted by each desk. Two workers, the pool built with newFixedThreadPool of 2, take a task from the queue, run it to completion, and return for the next. The completed column records finishes in order of completion, not submission: a fast task submitted late finishes first, a slow task submitted early finishes later, and the pool promises no arrival order. The strip: two desks, two workers; the Executor owns the thread lifecycle; the 2,000 tasks drain in order of completion, not submission.">`)
  parts.push(`<defs><marker id="jav74pArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the pool of 2 — one submission queue, two workers, one honest drain</text>`)
  // the submission queue panel
  parts.push(`<rect x="36" y="52" width="192" height="304" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="132" y="76" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">THE SUBMISSION QUEUE</text>`)
  parts.push(`<text x="132" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">first in, first out</text>`)
  const queued = ['task 1 · desk A', 'task 2 · desk B', 'task 3 · desk A']
  for (let i = 0; i < queued.length; i++) {
    const y = 106 + i * 32
    parts.push(`<rect x="52" y="${y}" width="160" height="24" rx="5" fill="#334155"/>`)
    parts.push(`<text x="132" y="${y + 17}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">${queued[i]}</text>`)
  }
  parts.push(`<text x="132" y="214" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">… down to task 2,000 …</text>`)
  parts.push(`<line x1="56" y1="234" x2="208" y2="234" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="132" y="260" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">1,000 tasks per desk</text>`)
  parts.push(`<text x="132" y="280" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">2,000 tasks total</text>`)
  parts.push(`<text x="132" y="300" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">submitted while open</text>`)
  // the two workers
  const worker = (x: number, y: number, name: string) => {
    parts.push(`<rect x="${x}" y="${y}" width="196" height="104" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
    parts.push(`<text x="${x + 98}" y="${y + 22}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">${name}</text>`)
    parts.push(`<text x="${x + 98}" y="${y + 42}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">a pool thread — one desk</text>`)
    parts.push(`<text x="${x + 98}" y="${y + 64}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">take the next task,</text>`)
    parts.push(`<text x="${x + 98}" y="${y + 82}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">run it to completion,</text>`)
    parts.push(`<text x="${x + 98}" y="${y + 98}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">return for the next</text>`)
  }
  worker(300, 76, 'WORKER 1')
  worker(300, 240, 'WORKER 2')
  parts.push(`<text x="398" y="208" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">newFixedThreadPool(2)</text>`)
  parts.push(`<text x="398" y="226" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">two desks, two workers</text>`)
  // the completed column
  parts.push(`<rect x="572" y="52" width="192" height="304" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="668" y="76" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">COMPLETED</text>`)
  parts.push(`<text x="668" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">in order of completion</text>`)
  parts.push(`<text x="668" y="118" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">a fast task, in late —</text>`)
  parts.push(`<text x="668" y="136" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">finishes FIRST</text>`)
  parts.push(`<text x="668" y="164" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">a slow task, in early —</text>`)
  parts.push(`<text x="668" y="182" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">finishes LATER</text>`)
  parts.push(`<text x="668" y="212" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">… the drain continues …</text>`)
  parts.push(`<line x1="588" y1="230" x2="748" y2="230" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="668" y="254" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the order is completion,</text>`)
  parts.push(`<text x="668" y="274" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">never submission — no</text>`)
  parts.push(`<text x="668" y="294" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">arrival order is promised</text>`)
  parts.push(`<text x="668" y="326" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">2,000 tasks, then terminated</text>`)
  // the flow arrows
  parts.push(`<line x1="232" y1="160" x2="296" y2="128" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav74pArrow)"/>`)
  parts.push(`<line x1="232" y1="240" x2="296" y2="292" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav74pArrow)"/>`)
  parts.push(`<line x1="496" y1="128" x2="568" y2="160" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav74pArrow)"/>`)
  parts.push(`<line x1="496" y1="292" x2="568" y2="260" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav74pArrow)"/>`)
  // the law strip
  parts.push(`<rect x="36" y="376" width="728" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="398" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">newFixedThreadPool(2) — two desks, two workers; the Executor owns the thread lifecycle</text>`)
  parts.push(`<text x="400" y="420" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the 2,000 tasks drain through the 2 workers in order of completion, not submission</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* __ELI5_JAV_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 7.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson73: Lesson = {
  id: 'jav-immutability-safe-publication',
  number: '7.3',
  title: 'Immutability and Safe Publication',
  concepts: [
    'the lock is a tax every reader pays; the design escape: THE IMMUTABLE VERDICT — an object whose state cannot change after construction is thread-safe by CONSTRUCTION (no locks needed, no races possible, every desk reads the same truth forever)',
    'THE RECIPE CENSUS (EJ item 17 cashed for the concurrency craft): (1) no setters; (2) all fields final; (3) the class final OR the constructors private + factories; (4) defensive copies for any mutable interior; THE IMMUTABLE TRIP LEDGER — a final List wrapped at construction (List.of, Java 9), no mutation doors; the record cash from 3.3 (a record IS the immutable carrier)',
    'THE SAFE-PUBLICATION VERDICT — the four doors: (1) the static initializer; (2) a volatile field; (3) a final field correctly constructed (the JMM guarantee of 7.2); (4) a lock-guarded field; THE THIS-ESCAPE: publishing this (or an inner instance) from inside the constructor leaks a HALF-BUILT object — the listener-registration-in-constructor the classic bug',
    'the local-variable verdict (locals and parameters are NEVER shared — the desk’s own notepad is safe by confinement); THE MUTABLE-STATE CENSUS: confine it (thread-local / one thread — the ThreadLocal door named with its misuse priced), guard it (locks), or remove it (immutability) — the best is the third',
    'THE SNAPSHOT WALK: each desk builds its own 1,000-row immutable batch list, publishes it once; the merge (List.of(a, b)) is a fresh immutable — 2,000 rows total, no lock anywhere',
  ],
  objectives: [
    'you can apply the four-rule recipe to a mutable ledger and say what each rule removes',
    'you can choose the treatment — confine, guard or remove — for a given shared state, and justify the choice',
    'you can recite the four safe-publication doors and pick the right one for a given hand-off',
    'you can spot the this-escape in a constructor and name the half-built leak',
    'you can walk the snapshot merge and say where the locks went — nowhere',
  ],
  prerequisites: [
    'jav-atomicity-visibility',
    'jav-happens-before',
  ],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-jcip',
    'cs-jav-ej3e',
  ],
  blocks: [...blocks73a, ...blocks73b, ...blocks73c],
}


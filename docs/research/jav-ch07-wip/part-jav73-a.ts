import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE LOCK TAX VERSUS THE FINAL SEAL: on the left,    */
/* 7.1's lock door taxing every reader of a mutable ledger; on the     */
/* right, the immutable roster sealed at construction — no door, no    */
/* queue, no race, every desk reads the same truth forever.            */
/* ------------------------------------------------------------------ */

function jav73SealSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 440" role="img" aria-label="The lock tax versus the final seal. Left — the lock door of lesson 7.1: a mutable ledger behind one intrinsic lock, marked LOCKED; desk A holds the lock and reads while desk B and any other reader wait in the queue; every reader pays acquire, read, release. Right — the final seal: an immutable ledger carrying Kalsubai 1,646 m, Harishchandragad 1,422 m and Rajgad 1,318 m, with no setters and no mutation doors; desk A and desk B read at the same moment and no reader ever waits — no lock, no queue, no race. Bottom law: the lock taxes every reader of mutable state; the sealed ledger needs no door at all — a state that cannot change after construction is thread-safe by construction.">`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the lock tax versus the final seal</text>`)
  // left panel — the lock door
  parts.push(`<rect x="24" y="48" width="360" height="296" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="204" y="74" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">THE LOCK DOOR — 7.1’s tax</text>`)
  parts.push(`<text x="204" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">a mutable ledger behind one lock</text>`)
  parts.push(`<rect x="150" y="106" width="108" height="104" rx="6" fill="#1e293b"/>`)
  parts.push(`<circle cx="204" cy="148" r="6" fill="#e2e8f0"/>`)
  parts.push(`<rect x="201" y="152" width="6" height="14" fill="#e2e8f0"/>`)
  parts.push(`<text x="204" y="198" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">LOCKED</text>`)
  const queue = [
    { y: 222, label: 'desk A — holds the lock, reading', border: '#059669' },
    { y: 252, label: 'desk B — waits in the queue', border: '#d97706' },
    { y: 282, label: 'any other reader — waits too', border: '#64748b' },
  ]
  for (const q of queue) {
    parts.push(`<rect x="54" y="${q.y}" width="300" height="26" rx="6" fill="#334155" stroke="${q.border}" stroke-width="1.5"/>`)
    parts.push(`<text x="204" y="${q.y + 18}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">${q.label}</text>`)
  }
  parts.push(`<text x="204" y="330" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">acquire → read → release — the tax on every read</text>`)
  // right panel — the final seal
  parts.push(`<rect x="416" y="48" width="360" height="296" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="596" y="74" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">THE FINAL SEAL — no door at all</text>`)
  parts.push(`<text x="596" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">an immutable ledger — state fixed at construction</text>`)
  parts.push(`<rect x="442" y="106" width="308" height="104" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="596" y="130" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">THE SEALED LEDGER</text>`)
  parts.push(`<text x="596" y="152" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">Kalsubai 1,646 m</text>`)
  parts.push(`<text x="596" y="172" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">Harishchandragad 1,422 m · Rajgad 1,318 m</text>`)
  parts.push(`<text x="596" y="196" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">no setters · no mutation doors</text>`)
  const free = [
    { y: 222, label: 'desk A — reads now', border: '#059669' },
    { y: 252, label: 'desk B — reads at the same moment', border: '#059669' },
    { y: 282, label: 'any reader — never waits', border: '#059669' },
  ]
  for (const r of free) {
    parts.push(`<rect x="446" y="${r.y}" width="300" height="26" rx="6" fill="#334155" stroke="${r.border}" stroke-width="1.5"/>`)
    parts.push(`<text x="596" y="${r.y + 18}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">${r.label}</text>`)
  }
  parts.push(`<text x="596" y="330" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">no lock · no queue · no race — the same truth forever</text>`)
  // the law strip
  parts.push(`<rect x="24" y="368" width="752" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="392" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the lock taxes every reader of mutable state — the sealed ledger needs no door at all</text>`)
  parts.push(`<text x="400" y="412" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">a state that cannot change after construction is thread-safe by construction</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks73a: Block[] = [
  {
    kind: 'heading',
    text: 'The lock is a tax — and the sealed ledger pays none',
  },
  {
    kind: 'para',
    text: 'Lesson 7.1 left the two registration desks of the Sahyadri Trek Club sharing one sign-up counter, and it left two honest repairs for the chaos. The synchronized door gave the desks the intrinsic lock — one lock per object, one desk in at a time — and the serialised total came out 2,000 exact, on every run. The CAS door gave them AtomicLong riding compare-and-swap, and the same 2,000 arrived without a lock at all. Both repairs work, and both share a quiet cost that this lesson now prices: the lock door taxes every reader, not just every writer. A desk that only wants to LOOK at the ledger must still acquire the lock, wait its turn behind the other desk, and release the lock again — the queue itself is the tax.',
  },
  {
    kind: 'para',
    text: 'Every mechanism the chapter has deployed so far, then, shares one assumption: the state is mutable, and the craft must discipline the access to it. The synchronized door serialises the desks around a mutable counter. The CAS door makes the update atomic but still leaves it an update. The volatile keyword buys visibility for a mutable flag’s reads and writes. The question none of them asks is the designer’s question: does this state need to be mutable at all? A race needs two ingredients — state that can change after construction, and a route from more than one thread to it. Remove the first ingredient and no lock, no CAS and no volatile is ever needed again. This lesson owns that removal, which the craft calls immutability, and the club has been carrying the answer since chapter 3 without noticing.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE IMMUTABLE VERDICT',
    text: 'An object whose state cannot change after construction is thread-safe by construction — no locks needed, no races possible, every desk reads the same truth forever. The invariants are established once, by the constructor, and because no mutation door exists, they can never be broken afterwards. Thread-safety here is not something the object does; it is something the object is.',
  },
  {
    kind: 'para',
    text: 'Test the verdict against the machinery of the last two lessons and it holds bolt by bolt. Lesson 7.2 defined a data race as two conflicting accesses — at least one a write — to the same variable, unordered by happens-before. A properly built immutable object offers no write after construction, so the definition’s crucial half can never be assembled: reads cannot conflict with reads. Lesson 7.1’s tiny lost-update walk — both desks read 41, both write 42, and the honest 43 never arrives — needs a write step to lose, and the sealed ledger simply has none. Even the visibility problem loses its teeth: a desk that reads a stale copy of a value that can never change is still reading the truth, because there is no newer truth to miss. The failure modes of the whole chapter have nowhere left to live.',
  },
  {
    kind: 'para',
    text: 'Honesty demands the negative space too, because immutability is the most mis-sold word in the concurrency craft. Java has no immutable keyword; the compiler checks no box that says sealed, and immutability is not a type in the language but a discipline a class either follows or fails to follow. Declaring every field final is not, by itself, the discipline — a final field can hold a reference to a mutable object, and then the field never changes while the object behind it changes constantly, which is the whole trap in one sentence. Deleting every setter is not the discipline either, if some getter hands out the class’s own mutable interior, or a constructor stores the caller’s list directly and leaves the caller holding an alias. The craft therefore writes the recipe down as four auditable rules, and the club’s trip ledger will walk all four.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Immutable object',
        def: 'An object whose state cannot change after construction. Its invariants are set by the constructor and hold forever, which makes it thread-safe by construction — the design escape from the lock tax.',
      },
      {
        term: 'Mutation door',
        def: 'Any route by which state can change after construction: a setter, a mutator method, a leaking getter that hands out a mutable interior, or a caller’s alias into that interior. The recipe exists to close every door.',
      },
      {
        term: 'Thread-safe by construction',
        def: 'Safety that comes from what the object IS — a state that cannot change — rather than from what its methods DO. No lock is needed because no conflicting write exists.',
      },
      {
        term: 'Publication',
        def: 'Making an object reachable from outside the scope that built it — storing it in a shared field, returning it, passing it to another class. Publishing is either safe or unsafe, and 7.2 priced the unsafe half with the half-built object.',
      },
      {
        term: 'Defensive copy',
        def: 'A copy taken at the boundary — in the constructor on the way in, in the accessor on the way out — so no second reference can reach a mutable interior. Rule 4 of the recipe.',
      },
    ],
  },
  {
    kind: 'figure',
    caption: 'The lock tax versus the final seal. On the left, 7.1’s lock door: a mutable ledger behind one intrinsic lock, with desk A holding the lock while desk B and every other reader wait in the queue — acquire, read, release, the tax paid on every single read. On the right, the final seal: an immutable trip ledger whose three trails are fixed at construction, with both desks reading at the same moment and no queue at all — no lock, no race, every desk reads the same truth forever.',
    svg: jav73SealSvg(),
  },
  {
    kind: 'para',
    text: 'Read the two halves of the figure as one sentence about cost. On the left, the mutable ledger must be guarded, and the guard is paid by every desk that touches the object, reader or writer alike — the queue is not an accident of the drawing, it is what synchronized MEANS. On the right, the sealed ledger has no door drawn at all, because none is needed: there is nothing to guard, so there is nothing to wait for. Both halves are correct engineering. The craft is knowing that the right half is available, and reaching for it before reaching for the lock — and the rest of this lesson is about how to build the right half honestly.',
  },
  {
    kind: 'heading',
    text: 'The recipe: four rules that seal a class',
  },
  {
    kind: 'para',
    text: 'The recipe comes from the effective-craft ground — the item whose standing counsel is to minimize mutability, cashed here for the concurrency craft exactly as the platform’s own value classes cash it. The recipe has four rules, and each rule closes one category of mutation door. Read them as an audit checklist rather than as style advice: a class passes only when all four hold, because a single open door re-opens the whole race. The club will run the audit on its own first draft in a moment, and the draft will fail all four rules at once — which is the honest way to learn what each rule is for.',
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
    text: 'Price the recipe on the club’s own first draft of the trip ledger, a small class that breaks all four rules in one breath. The draft looks harmless — private field, ordinary constructor, one mutator, one getter — and that harmlessness is exactly why it is worth reading closely. Every one of its lines is a door, and the audit finds each one.',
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
    note: 'Every method on the ledger itself could be locked, and this class would still be broken: the mutation does not pass through the class at all. The alias stored at construction and the alias returned by the getter both reach straight into the mutable interior — the race enters by the back door while the lock guards the front.',
  },
  {
    kind: 'para',
    text: 'Now run the audit forward and watch the same class pass. Rule 1 deletes the mutator; rule 2 marks the field final; rule 3 seals the class itself; rule 4 copies the caller’s elements into a list with no mutation doors, so both of the draft’s aliases die at the boundary. Four rules, four doors closed, and the object that remains is the one the right half of the figure drew.',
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
    note: 'List.of — Java 9 — returns a list with no mutation doors: add, set and remove all throw UnsupportedOperationException, and a null element is refused outright with NullPointerException. Returning it from the accessor is safe precisely because it is already sealed, so rule 4 needs no second copy of a copy.',
  },
  {
    kind: 'para',
    text: 'Rule 4 deserves its own paragraph, because it is the rule readers skip. The draft’s constructor stored the caller’s list directly, so the caller and the ledger held two references to ONE mutable object — the seal would have been a sign hung on an open gate. The sealed constructor therefore copies the elements across with List.of, and from that moment the caller’s original list is disconnected: mutating it changes nothing the ledger can see. The accessor needs no second copy only because the interior is already a List.of list, which refuses mutation itself. The general law stands: copy at every boundary where a mutable reference crosses, in or out, unless the thing crossing is already sealed.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'THE IMMUTABLE TRIP LEDGER',
    text: 'The club’s year roster, pinned: a final List of String wrapped at construction with List.of (Java 9), no setters, no mutation doors — Kalsubai 1,646 m, Harishchandragad 1,422 m, Rajgad 1,318 m, the three trails sealed as an immutable roster. Any desk may read it at any moment, both desks may read it at the same moment, and neither can change a character of it. The roster is thread-safe by construction, and the truth it carries never needs a lock.',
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
    note: 'The heights are the club’s own census, and the roster holding them is the same object every desk reads for the whole of the 2026 club year. No desk acquires anything to read it, and no desk could change a character of it if it tried.',
  },
  {
    kind: 'equation',
    latex: '1646 + 1422 + 1318 = 4386',
    note: 'The sealed roster’s height census: 1,646 + 1,422 + 1,318 = 4,386 m of summit across the three trails. One arithmetic, one answer, and no desk can ever read a different one — because the ledger that carries the trails cannot change after construction.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Apply the four-rule recipe to the mutable ledger and say what each rule removes',
    steps: [
      'Take the draft door by door as the audit demands: the addTrail method is the front door, the plain trails field can be reassigned, the open class invites a subclass to add doors back, and the constructor that stores the caller’s list directly leaves an alias standing.',
      'So, rule 1 — no setters: delete addTrail. What it removes is the explicit mutation door — after construction, no method call on the ledger can change what it holds, and 7.1’s lost-update walk loses its very first step.',
      'Now, rule 2 — all fields final: mark the trails field final. What it removes is reassignment — the field is bound once, in the one room of the constructor — and the final keyword also carries 7.2’s guarantee into the object: a properly constructed object is seen with its final fields set, even through a data race on the publication.',
      'Check rule 3 — the class final (or private constructors plus public factories): what it removes is the subclass door, so no future extension can reintroduce a mutator the class itself refused to write; and rule 4 — defensive copies: what it removes is the aliasing door, the caller’s second reference into the interior.',
      'Hence the sealed ledger passes the audit: no setters, all fields final, a final class, a defensive copy at the boundary — four doors of mutation closed, and with them every race the draft admitted. The object is thread-safe by construction, and no lock was ever written.',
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
    text: 'The recipe seals the class — but building a sealed object and sharing it across threads are two different acts, and 7.2 priced the sharing half with the improperly published, half-built object. Two questions remain before the craft closes. First, the club already owns a language feature that pays most of the recipe automatically — the record of lesson 3.3 — so the seal can be bought off the shelf, and it is worth knowing exactly how much of the bill the language pays. Second, publication itself has exactly four safe doors and one spectacularly unsafe habit that leaks a half-built object from inside the constructor. The record cash and the desk’s own notepad come first; the four doors and the this-escape follow immediately.',
  },
]

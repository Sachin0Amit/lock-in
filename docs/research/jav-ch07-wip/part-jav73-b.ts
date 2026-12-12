import type { Block } from '../../../src/data/library/types'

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
    text: 'Chapter 3 spent a whole lesson building records, and concurrency is where that investment pays its best dividend. A record IS the immutable carrier: every component is final by design, there are no setters by design, and the record class cannot be extended by design — rules 2 and 3 of the recipe arrive with the record, written by the language rather than by the club. The trail roster the club has been pinning all chapter is a record in its natural habitat, and the club year 2026 now carries it as one.',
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
    note: 'The record pays rules 2 and 3 by existing; rule 4 the club still pays by hand. A final reference to a mutable List is not an immutable object, so the compact constructor reassigns the parameter to a sealed copy before the components bind — the caller’s original list is disconnected at birth.',
  },
  {
    kind: 'para',
    text: 'The compact constructor is the record’s one-line place for exactly this work. The parameter arrives, the body reassigns the parameter to a sealed copy, and the record machinery then binds the components from the parameters as construction finishes. The lesson’s honesty stands: a record of primitives and strings is sealed the moment it is built, but a record carrying a mutable interior — a List, an array — needs rule 4 exactly like any hand-written class. The record is the recipe half-paid by the language; the defensive copy is the half that never goes away.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The record cash from 3.3',
    text: 'A record is the immutable carrier: all components final, no setters by design, the class final by design — the recipe half-paid by the language itself. Publish a properly constructed record of sealed components anywhere, and every desk reads the same components forever. The record is this chapter’s favourite way to carry a value across a thread boundary, precisely because once it arrives there is nothing left to protect.',
  },
  {
    kind: 'para',
    text: 'The second piece of good news is older than objects: it is about variables, and the club has been leaning on it all chapter without naming it. Local variables and parameters are NEVER shared. Each thread runs its methods on its own stack, and a local variable lives in that stack frame — no other thread can even name it, let alone race on it. There is no visibility problem, because no other thread holds a reference to the variable; there is no race, because there is no second accessor. The desk’s own notepad is safe by confinement, and it always was.',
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
    note: 'The notepad can be the most ordinary mutable ArrayList in the platform, because it is reachable from exactly one thread: 7.1’s lost update has no second desk to lose it with, and 7.2’s stale read has no second reader to serve. Confinement is a treatment — it holds exactly as long as the reference never escapes the frame that built it.',
  },
  {
    kind: 'para',
    text: 'The verdict needs its edge stated with the same honesty. A local VARIABLE is confined by the language itself; a local variable can still HOLD a reference to a shared OBJECT, and then the confinement is only as good as your discipline. The draft above is safe while it never escapes the method; the moment it is stored into a shared field, handed to another desk, or registered with a listener, the object is published and every rule of the previous two lessons applies again. Primitive locals are confined absolutely — the language offers no way to obtain a reference to an int variable at all. Reference locals are confined structurally — safe exactly as long as you keep the referent inside.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE LOCAL-VARIABLE VERDICT',
    text: 'Variables local to a thread — locals and parameters — are never shared: no visibility problem, no race. The desk’s own notepad is safe by confinement. The variable is confined by the language; the object it names is confined by your discipline, and only while the reference never escapes.',
  },
  {
    kind: 'heading',
    text: 'Safe publication: four doors — and the this-escape',
  },
  {
    kind: 'para',
    text: 'Publication is the act of making an object reachable beyond the thread that built it, and 7.2 priced what goes wrong when it is done carelessly: a freshly constructed object pushed through a plain, non-volatile, non-final field may be seen HALF-BUILT by the reading desk — the reference arrives while the state behind it has not. The constructive question is the one this section answers: through what doors CAN an object be published so the reading desk is guaranteed the whole object? The census has exactly four doors, each carrying its own happens-before authority from 7.2’s rulebook, and together they cover every shape of sharing the club will ever need.',
  },
  {
    kind: 'figure',
    caption: 'The four doors of safe publication. Door 1 — the static initializer: set once at class load, its safety rides the JVM’s own class-initialization synchronisation. Door 2 — a volatile field: the write happens-before every subsequent read of that field. Door 3 — a final field of a properly constructed object: the JMM guarantee 7.2 established, holding even through a data race on the publication itself. Door 4 — a lock-guarded field: the unlock happens-before the next lock of the same monitor, carrying everything the writer did. Every door hands the reference and the constructed state across together, so the other desks see the fully built object.',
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
    note: 'The club picks the door by how the reference lives: born once at class load, replaced wholesale snapshot by snapshot, bound at construction, or genuinely mutable behind a lock. A fifth line — a plain public field with no volatile and no lock — would be the improper publication of 7.2, not a door at all.',
  },
  {
    kind: 'para',
    text: 'Choosing the door is easier than it looks, because each door fits one shape of sharing. The roster fixed once for the club year is born in the static initializer — door 1 — and never thinks about memory again. A reference that desks replace wholesale — the current sealed snapshot, swapped for a newer one — is door 2: the volatile write-read edge guarantees that whichever snapshot a desk reads, it reads whole, while the immutable object behind the reference needs no internal synchronisation of its own. An object handed over through a lock-guarded field is door 4, and the concurrent collections the next lesson censuses are door 4 bought off the shelf — their internal synchronisation is the lock, and putting an element in is publishing through it. Door 3 is the quiet one: bind the roster as a final field of a properly constructed carrier, and the JMM guarantee follows the field even if the carrier is published through a race.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The final-field guarantee, cashed',
    text: 'A properly constructed object with final fields is seen with those fields set — even when the reference to it is published through a data race. That is the JMM’s gift to the sealed class, and it is why the recipe’s rule 2 matters beyond style: a record or a final-field class may cross threads through a careless field and its final components still arrive. The guarantee covers the fields of the object itself, not any mutable objects those fields may name: a final field pointing at a mutable List protects the reference, never the list.',
  },
  {
    kind: 'para',
    text: 'One habit, however, leaks a half-built object from a place no door can repair: the constructor itself. Publishing this — or an inner instance that quietly carries this — from inside the constructor hands other threads a reference before construction has finished, and the object is by definition half-built: fields still hold their defaults, and the invariants the constructor is supposed to establish do not exist yet. The club’s picture is exact: the registration desk stamping a ledger before the ink dries. The classic bug is listener registration in the constructor, and it deserves to be seen once, whole, before it is cured.',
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
    note: 'The callback can run between the two constructor statements and read deskName as null — the default, before the ink of the assignment dries. Making the registration the LAST line of the constructor does not fix it: this escapes the moment the listener is registered, not the moment the constructor returns. Like 7.1’s lost update, the failure is silent, and it may not strike on every run.',
  },
  {
    kind: 'para',
    text: 'Walk the failure once, slowly, because the walk is the diagnosis. The constructor registers the listener; the listener object captures a hidden reference to the enclosing desk; the source fires an event on another thread; the callback runs stamp while the constructor is still between its own statements, and reads the field’s default instead of its assigned value. Nothing throws at the moment of the bug — the desk simply stamps paperwork that is not finished, and the club discovers it later in a ledger that does not add up. The cure is the recipe’s rule 3, turned inside out: never publish from the constructor at all — construct completely first, then publish.',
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
    note: 'The factory door is the standard cure for every constructor-publication temptation: listeners, threads started from constructors, overridable instance methods called from constructors. Starting a thread from a constructor is the same bug wearing a different coat — the new thread may see the owning object half-built — and the same factory cures it.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'THE THIS-ESCAPE',
    text: 'Publishing this — or any inner instance that carries a hidden reference to this — from inside the constructor leaks a HALF-BUILT object: the registration desk stamps the ledger before the ink dries. Listener registration in the constructor is the classic bug; starting a thread from a constructor is the same disease. The cure is the private constructor plus the public factory: construct completely, then publish.',
  },
  {
    kind: 'para',
    text: 'The four doors and the this-escape complete the publication half of the craft. What remains is to step back and price the whole battlefield: when a piece of state must be shared, the craft has exactly three treatments, and the sealed ledger this lesson built is only one of them. The closing section runs that census, names the confining door the platform ships for it, prices that door’s misuse honestly, and walks the club’s year-end merge — 2,000 rows of paperwork crossing between the two desks without a single lock anywhere.',
  },
]

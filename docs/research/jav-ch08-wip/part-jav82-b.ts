import type { Block } from '../../../src/data/library/types'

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
    text: 'The third census row deserves its own walk: immutable objects are FREELY SHARED. A mutable interior read through a getter needs a defensive copy on every read — or a lock, or a prayer — because handing out the interior hands out the ability to change it. An immutable interior needs none of that: since nobody can change it, nobody needs to be protected from anybody. This is why the fourth seal, once applied, retires: after the constructor freezes the List of trails, the getter can hand the interior itself to every caller, forever, with no guard and no copy. The same freedom makes immutable objects the honest building blocks of larger structures — a set or a map can hold them without worrying that a key will change underneath the hash table, because a value that cannot change cannot fall out of its bucket.',
  },
  {
    kind: 'para',
    text: 'And the census prices its own cost, because a design lesson that hides its bill is a sales pitch. The immutable change is a NEW OBJECT: every withSeats, every fresh total, every "just one field different" is a fresh allocation, and the old object is not edited but succeeded. For the club’s ledger — a handful of fields — the price is invisible. For a structure of a million parts changed one part at a time, it is the design’s real constraint, and the honest answers are the ones the platform itself uses: keep the small value objects immutable, and hand the big changing jobs to a mutable companion built for them. Lesson 8.3 will meet exactly such a pair again when the concatenation verdict prices the String against its StringBuilder; the cost row is not a secret, it is a budget line.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The census, priced on the ledger',
    text: 'Hold the builder’s arithmetic from 8.1 up against the census. The trail fee 500 × 12 seats = 6,000, plus the guide fee 2,400, the total 8,400 — set once at build time, read forever after. SIMPLE: one state, the state it was born in. THREAD-SAFE: the 7.3 verdict, no lock in sight. FREELY SHARED: any reader, any thread, no defensive copy on the read. The cost: the moment the club wants 14 seats, the arithmetic runs on a fresh object — 500 × 14 + 2,400 = 9,400 — and the 8,400 original is not edited but succeeded. The rest of this lesson is that sentence taken slowly: first the bug that punishes a half-sealed class, then the change pattern that spends the cost honestly.',
  },
  {
    kind: 'equation',
    latex: '500 \\times 12 + 2400 = 8{,}400',
    note: 'The builder’s ledger from lesson 8.1, now read as an immutability fact: the total was fixed by construction, and no code path in the program can make this object read anything else. One state, forever — the census’s first three rows resting on a single line of arithmetic.',
  },
  {
    kind: 'heading',
    text: 'The exposure bug and the defensive-copy fix',
  },
  {
    kind: 'para',
    text: 'Rule 4 exists because of a story, and the story is the club’s. A Trip carries its season roster as a List of Trail — the three peaks the committee pinned for 2026: Kalsubai at 1,646 metres, Harishchandragad at 1,422, Rajgad at 1,318, the 4,386-metre season. The class LOOKS sealed: it is final, its field is final, there is not a setter in sight. The constructor takes the List, the getter returns it, and both lines are perfectly legal Java. The bug is not in any line — it lives between them. The constructor stored the caller’s List itself, and the getter hands that same List out again; the object’s state is reachable from outside, through a door the class opened with the best intentions.',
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
    note: 'Every seal but the fourth holds. The class is final, the field is final, there is no setter — and yet the object’s state is fully reachable from outside, through two legal lines. The final on the field froze the REFERENCE, not the List: trails will name that one List forever, but whoever else names it can change it. This is the gap rule 4 exists to close, and the walk below prices it to the rupee.',
  },
  {
    kind: 'para',
    text: 'Now the corruption, in three legal moves. The committee constructs the Trip with the three-trail List, and the construction pins 3 — the honest census. A caller — well-intentioned, a weekend plan in hand — asks for the trails, receives the interior List itself, and calls add to append a fourth trail for a one-day extension. Nothing throws: the add is an ordinary method on an ordinary ArrayList, and the loud world of exceptions never notices. But the List the caller just mutated is the Trip’s own interior, so the next census reads 4 where the construction pinned 3. The invalid state did not break in; it walked in through the front door, using the class’s own getter as the invitation — which is exactly what makes it worse than a crash: silent, legal, and untraceable after the fact.',
  },
  {
    kind: 'figure',
    caption: 'The exposure bug and the defensive-copy fix. Above: the sealed Trip whose final field names a mutable List — the getter hands out the interior itself, the caller’s legal add plants a silent 4th row, and the census reads 4 where the construction pinned 3. Below: both doors guarded — the constructor copies the caller’s List in, the interior is frozen unmodifiable, and the caller’s add is refused with an exception, the loud refusal.',
    svg: jav82ExposureSvg(),
  },
  {
    kind: 'table',
    caption: 'The exposure bug priced — the census reads 4 where the construction pinned 3, and every move was legal.',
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
      'Take the broken Trip exactly as written: a final class, a final field naming a mutable List, a constructor that stores the caller’s List as-is, a getter that returns the interior. Construct it with the committee’s three peaks — Kalsubai 1,646, Harishchandragad 1,422, Rajgad 1,318 — and the construction pins 3.',
      'So, walk the leak: the caller receives the interior List itself through the getter, and calls add with a fourth trail. The call compiles, runs, and returns normally — nothing illegal happened anywhere, which is precisely the problem.',
      'Now, check the damage: the census reads 4. The Trip object still believes it carries three trails — its construction pinned 3 — but the List it counts was edited underneath it. The corruption is silent precisely because the door it used was a legal one.',
      'Now apply the fourth seal at the getter: it returns a frozen unmodifiable List — the List.of family’s product, List.copyOf when a whole collection arrives — and the caller’s add is refused with an exception at the call site. The loud refusal, priced against the silent corruption, is the bargain the club takes every time.',
      'Then close the second door: the constructor copies the argument IN before freezing it, so the caller’s original List and the Trip’s interior are two different objects. The caller may mutate their own List all season — the interior never learns about it.',
      'Hence both doors are guarded — copy in, copy out — and the Trip’s state is finally unreachable from outside. The three seals that looked sufficient in the listing are now actually true, and the census reads 3 forever.',
    ],
    answer: 'The bug: the census read 4 where the construction pinned 3 — a legal getter, a legal add, a silent corruption. The fix: copy in at the constructor, freeze the interior, and hand out the frozen value at the getter — both doors guarded.',
  },
  {
    kind: 'para',
    text: 'Notice which failure the fix chooses, because the choice is the lesson. The broken Trip failed silently — the worst kind of wrong, the kind chapter 7 priced when it showed that a program which stops loudly can be debugged while a program that continues wrongly cannot. The fixed Trip refuses loudly: the add meets an exception the moment it is attempted, at the call site, in the caller’s own stack trace, naming the exact line that tried to write. Between a silent 4 and a loud exception, the professional takes the exception every time — the loud failure is information, and the silent one is a season of corrupt ledgers discovered in December.',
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
    note: 'The pinned fix names List.of — the family name on the door. List.of builds an unmodifiable List from elements spelled out one by one; its collection sibling List.copyOf takes a whole List at once and returns the same unmodifiable result — the spelling that fits a collection arriving at a constructor. Either way, the caller’s add now meets an exception instead of an opening. And because the interior was frozen at the door, the getter needs no copy on the way out: handing out an unmodifiable List IS handing out a value — the census’s free-sharing row, cashed in code. Before the constructor door was fixed, the honest transitional spelling guarded the getter alone — return List.copyOf(trails), the copy out — which stops the caller’s add but not the caller’s own handle on the original. Both doors, or the seal is not held.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'A read-only view is not a copy',
    text: 'The platform offers a subtler door, and the exam registers know it: an unmodifiable VIEW — a read-only window over a list that still exists, mutably, behind it. Reading through the view is safe, and the view refuses writes; but the list behind the window can still be changed by whoever holds it, and every reader of the view watches the change arrive. A defensive COPY is detached: a fresh object, its own state, backed by nothing the caller can reach. Freezing the interior once — List.copyOf at the constructor — turns the interior itself into an unmodifiable copy, and then sharing it is the same as sharing a value. One sentence of distinction now saves a season of "who changed my list?" later; and the exposure find-the-bug — a final field naming a mutable interior, handed out through both doors — is a standing OCA and OCP trap on both registers.',
  },
  {
    kind: 'para',
    text: 'With the fourth seal in place, the Trip is what its first three seals always claimed: one state, forever. But an object that never changes raises the question the roster has been carrying since chapter 3 — when are two of them the SAME? Two separately constructed Kalsubai trails are plainly two objects on the heap, and just as plainly one mountain in the season plan. That question is the equals and hashCode craft: lesson 3.2 proved its contract, and the next section deepens the proof into the working recipe — the same fields on both sides, the hash law riding beside it, and the HashSet census depending on both.',
  },
]

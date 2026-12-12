import type { Block } from '../../../src/data/library/types'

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

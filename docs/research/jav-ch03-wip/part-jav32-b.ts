import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE BUCKET BOARD: the HashSet census both ways.     */
/* Left: WITH hashCode both Kalsubai trails land in bucket 7 and the  */
/* set collapses to 1 entry. Right: WITHOUT it the identity hashes     */
/* separate them into buckets 3 and 9 — 2 entries, the silent bug.    */
/* ------------------------------------------------------------------ */

function jav32BucketsSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 460" role="img" aria-label="The bucket board — the HashSet census both ways. Left panel, with hashCode overridden: two trails t1 and t2, both Kalsubai at 1,646 metres, hash to the same code and land in bucket 7; equals is asked inside the bucket and confirms the duplicate, so the set holds one entry and size reports 1 — the honest set. Right panel, without hashCode: the default identity hash codes differ, so t1 lands in bucket 3 and t2 in bucket 9; equals is never consulted and the set holds both — size reports 2, the silent bug, and contains will lie later. The bottom law strip states: the hash picks the bucket — equals confirms inside it; both questions must agree: override equals and hashCode together, or neither.">`)
  parts.push(`<defs>`)
  parts.push(`<marker id="jav32bBlue" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker>`)
  parts.push(`<marker id="jav32bRed" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#dc2626"/></marker>`)
  parts.push(`</defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the HashSet census — the same two adds, both ways</text>`)
  // left panel — WITH hashCode
  parts.push(`<rect x="24" y="48" width="364" height="300" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<text x="206" y="74" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">WITH hashCode — Objects.hash(name, altitude)</text>`)
  parts.push(`<rect x="44" y="90" width="150" height="40" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="119" y="114" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">t1 · Kalsubai 1,646</text>`)
  parts.push(`<rect x="204" y="90" width="150" height="40" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="279" y="114" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">t2 · Kalsubai 1,646</text>`)
  parts.push(`<line x1="119" y1="130" x2="119" y2="214" stroke="#2563eb" stroke-width="2" marker-end="url(#jav32bBlue)"/>`)
  parts.push(`<line x1="279" y1="130" x2="279" y2="214" stroke="#2563eb" stroke-width="2" marker-end="url(#jav32bBlue)"/>`)
  parts.push(`<text x="206" y="158" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">same hash → same room</text>`)
  parts.push(`<text x="206" y="180" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">equals: duplicate</text>`)
  parts.push(`<rect x="48" y="220" width="316" height="48" rx="6" fill="#2563eb"/>`)
  parts.push(`<text x="206" y="240" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">bucket 7 — ONE entry</text>`)
  parts.push(`<text x="206" y="260" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">Kalsubai · 1,646</text>`)
  parts.push(`<text x="206" y="296" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">size() → 1 — the honest set</text>`)
  parts.push(`<text x="206" y="320" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">and contains() stays truthful</text>`)
  // right panel — WITHOUT hashCode (the bug)
  parts.push(`<rect x="412" y="48" width="364" height="300" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<text x="594" y="74" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#dc2626">WITHOUT hashCode — the bug</text>`)
  parts.push(`<rect x="432" y="90" width="150" height="40" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="507" y="114" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">t1 · Kalsubai 1,646</text>`)
  parts.push(`<rect x="592" y="90" width="150" height="40" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="667" y="114" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">t2 · Kalsubai 1,646</text>`)
  parts.push(`<line x1="507" y1="130" x2="507" y2="214" stroke="#dc2626" stroke-width="2" marker-end="url(#jav32bRed)"/>`)
  parts.push(`<line x1="667" y1="130" x2="667" y2="214" stroke="#dc2626" stroke-width="2" marker-end="url(#jav32bRed)"/>`)
  parts.push(`<text x="594" y="158" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">identity codes differ</text>`)
  parts.push(`<text x="594" y="180" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">equals never asked</text>`)
  parts.push(`<rect x="436" y="220" width="150" height="48" rx="6" fill="#dc2626"/>`)
  parts.push(`<text x="511" y="240" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">bucket 3</text>`)
  parts.push(`<text x="511" y="260" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">t1 sits here</text>`)
  parts.push(`<rect x="602" y="220" width="150" height="48" rx="6" fill="#dc2626"/>`)
  parts.push(`<text x="677" y="240" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">bucket 9</text>`)
  parts.push(`<text x="677" y="260" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">t2 sits here</text>`)
  parts.push(`<text x="594" y="296" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#dc2626">size() → 2 — the silent bug</text>`)
  parts.push(`<text x="594" y="320" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">and contains() will lie</text>`)
  // the law strip
  parts.push(`<rect x="24" y="372" width="752" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="394" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the hash picks the bucket — equals confirms inside it</text>`)
  parts.push(`<text x="400" y="414" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">both questions must agree: override equals AND hashCode together, or neither</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks32b: Block[] = [
  {
    kind: 'heading',
    text: 'The hashCode contract — and the proof',
  },
  {
    kind: 'para',
    text: 'A hash code is an integer derived from an object — one number standing for the whole object, computed by the hashCode method every class inherits from Object. When a class derives the number from its content, equal content yields the equal number: the characters of a String decide its code, so two strings spelling Kalsubai share one. But Object’s own default derives the code from the object’s storage — from where it sits, not from what it holds — which is why the two content-identical trails of the first section differ: they are two objects, and the default hands two objects two different numbers. The hex tail of Trail@1b6d3586 is exactly such a storage code. Content-derived codes are the useful ones, and they are the ones the club must now learn to write — because the hash-based collections trust them absolutely.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The hashCode contract',
    text: 'Three provisions, from the specification of Object. First, within one execution of the program, hashCode must keep returning the same number for an unchanged object. Second — the load-bearing one — if x.equals(y) is true, then x.hashCode() and y.hashCode() must be the same number: equal objects, equal codes. Third, unequal objects do not need unequal codes; the contract permits sharing, but the better unequal objects spread their codes, the faster the hash-based collections run.',
  },
  {
    kind: 'equation',
    latex: 'x \\text{ equals } y \\;\\Longrightarrow\\; x.hashCode() = y.hashCode()',
    note: 'The one-way law: equality forces equal codes; equal codes do not force equality — unequal trails may legally share a number, and only performance suffers.',
  },
  {
    kind: 'para',
    text: 'Provision 2 is the one that carries the lesson, and it is a one-way street. Equality forces equal codes; equal codes force nothing, because forcing distinct codes for distinct objects is impossible — there are only so many integers and far more possible trails, so unequal objects must be allowed to share. What provision 2 forbids is narrower and sharper: two objects the club calls equal carrying different numbers. Why that single direction matters so much requires knowing how a HashSet actually stores — and a HashSet is a two-question machine.',
  },
  {
    kind: 'para',
    text: 'A HashSet is a board of buckets. To store an object, the set asks its first question — hashCode — and the answer picks the bucket: one number, one room on the board. Only inside that room does it ask the second question — equals — comparing the newcomer against whoever already sits there, and refusing the add if someone equal is present. Two questions, in that order, always: hash picks the bucket, equals confirms inside it. The design buys speed — the set never walks the whole board — and it sells one assumption: that equals and hashCode tell the same story. The moment they do not, the machine files objects where it will never look for them again.',
  },
  {
    kind: 'figure',
    caption: 'The bucket board, both ways. Left: with equals and hashCode overridden together, both Kalsubai entries hash to the same code, land in bucket 7, and equals confirms the duplicate — the set holds exactly 1 entry. Right: with hashCode forgotten, the two identity codes differ, t1 files into bucket 3 and t2 into bucket 9, equals is never consulted, and the set holds both — 2 entries, the silent bug.',
    svg: jav32BucketsSvg(),
  },
  {
    kind: 'para',
    text: 'Now the proof, both ways, on the two Kalsubai entries. With the pair correctly overridden — equals comparing name and altitude, hashCode computed from the same two fields — adding t1 files it under its code. Adding t2 computes the very same code, because the fields are the same, so the set walks to the very same bucket (bucket 7 on our board); there it asks equals, equals answers true, and the add is refused as a duplicate. The set holds exactly 1 entry. The census is honest: one trail, one entry, one truthful set.',
  },
  {
    kind: 'algorithm',
    title: 'The fixed Trail — equals and hashCode, one field list',
    lines: [
      { code: 'import java.util.Objects;', note: 'the utility class with the null-safe helpers' },
      { code: '' },
      { code: '@Override', note: 'the annotation that verifies: this really overrides Object’s method' },
      { code: 'public boolean equals(Object otherObject) {', note: 'the parameter type is Object — non-negotiable' },
      { code: '    if (this == otherObject) return true;', note: 'the identity shortcut — cheap and reflexive' },
      { code: '    if (otherObject == null) return false;', note: 'non-nullity: quiet false, never an exception' },
      { code: '    if (getClass() != otherObject.getClass()) return false;', note: 'the exact-class rule — the GuidedTrap defused' },
      { code: '    Trail other = (Trail) otherObject;', note: 'now safe to cast — the checks above have earned it' },
      { code: '    return altitude == other.altitude', note: 'a primitive field: == compares the value' },
      { code: '        && name.equals(other.name);', note: 'an object field: equals compares the content' },
      { code: '}' },
      { code: '' },
      { code: '@Override', note: 'the inseparable companion' },
      { code: 'public int hashCode() {', note: 'the SAME field list equals reads — the whole discipline' },
      { code: '    return Objects.hash(name, altitude);', note: 'null-safe per field, order-sensitive in the mix' },
      { code: '}' },
    ],
  },
  {
    kind: 'para',
    text: 'Walk the recipe, because each line earns its place. The identity shortcut answers true before any field is read when both sides are the same object — cheap, and reflexivity for free. The null check returns false quietly. The getClass comparison refuses any object of a different class — the exact-class rule that prices the GuidedTrail story correctly. Then the fields: == for primitives like altitude, equals for objects like name — and the utility Objects.equals(a, b) for any field that might be null, since it treats two nulls as equal and one null as unequal without throwing. Every line of the recipe is one of the five laws wearing working clothes.',
  },
  {
    kind: 'algorithm',
    title: 'The census program — the same two adds, printed',
    lines: [
      { code: 'import java.util.HashSet;' },
      { code: '' },
      { code: 'Trail t1 = new Trail("Kalsubai", 1646, 500);' },
      { code: 'Trail t2 = new Trail("Kalsubai", 1646, 500);' },
      { code: 'HashSet<Trail> catalog = new HashSet<>();', note: 'the board of buckets, empty' },
      { code: 'System.out.println(catalog.add(t1));', note: 'true — bucket 7 was empty, the entry is stored' },
      { code: 'System.out.println(catalog.add(t2));', note: 'false — the second Kalsubai is a refused duplicate' },
      { code: 'System.out.println(catalog.size());', note: '1 — the census WITH hashCode' },
    ],
  },
  {
    kind: 'para',
    text: 'Now delete the hashCode override — the bug this whole lesson exists to prove. equals is still correct: still reflexive, symmetric, transitive, consistent, still false for null. But the two trails now carry Object’s storage codes, and two objects mean two different codes, so the board files t1 in one bucket (bucket 3 on our board) and t2 in another (bucket 9). The second add computes t2’s code, walks to bucket 9, finds the room empty, and stores — equals is never consulted at all, because nobody equal sits in that room. The set holds both: 2 entries. Nothing throws, nothing warns; the set is simply, silently wrong. Overriding equals without hashCode breaks every hash-based collection it touches — HashMap keys misfile exactly the same way — and that is the inseparability verdict.',
  },
  {
    kind: 'table',
    caption: 'The HashSet census, both ways — the two numbers to memorise.',
    head: ['Version', 'equals overridden', 'hashCode', 'add(t2) returns', 'size()', 'contains(probe)'],
    rows: [
      ['WITH the pair', 'yes — name and altitude', 'Objects.hash(name, altitude)', 'false', '1', 'true'],
      ['WITHOUT — the bug', 'yes — name and altitude', 'not overridden — identity codes', 'true', '2', 'false'],
    ],
  },
  {
    kind: 'para',
    text: 'The lie surfaces the day the club asks the membership question. Divya builds a third entry — t3, Kalsubai at 1,646 metres with fee 500, typed from the email yet again — and asks catalog.contains(t3). The set consults the hash first, always: t3’s storage code names a third room, and neither stored trail sits there, so equals is never asked, and the answer is false. Yet t1.equals(t3) is true by the club’s own correct equals — the trail is present, and the set says it is not. Present but not found: that is the shape of the silent bug, and the standing exam pair with it — predict the cardinality, then predict contains.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Walk the HashSet census both ways and count the entries',
    steps: [
      'Take two content-identical trails — t1 and t2, both ("Kalsubai", 1646, 500) — an empty HashSet of Trail, and the fixed class whose equals reads name and altitude.',
      'So, the WITH version first: add(t1) computes Objects.hash(name, altitude) and files the entry in that code’s bucket; add(t2) computes the identical code — identical fields, identical mix — and walks to the identical bucket, bucket 7 on our board.',
      'Now, the set asks its second question inside that one bucket: t1.equals(t2) — name matches name, altitude matches altitude — so the answer is true, and t2 is refused as a duplicate.',
      'Check the count: the set holds exactly 1 entry, and a later probe, hashed to the same bucket and confirmed by equals, is found — contains answers true.',
      'Hence the WITHOUT version, with hashCode deleted: the two storage codes differ, t1 files into bucket 3 and t2 into bucket 9, no room ever holds both, equals is never asked — and the same two adds leave 2 entries, with contains about to lie: the inseparability verdict in two numbers, 1 and 2.',
    ],
    answer: 'WITH hashCode overridden the set holds 1 entry; WITHOUT it the set holds 2 — and the membership test consults the hash first, so it lies.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The overload trap — equals(Trail other) overrides nothing',
    text: 'A parameter of type Trail does not override Object’s equals — it overloads it: a second, unrelated method that the collections never call, while the identity version keeps running underneath. The program compiles, the set keeps both trails, and the bug hunts its author for hours. The guard is the @Override annotation: tag the method and the compiler refuses the mistake — @Override public boolean equals(Trail other) does not compile, and the error says exactly why. Keep the parameter Object, and let @Override prove it.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Item 11 — the inseparability verdict',
    text: 'Effective Java item 11 states the whole section in one line: always override hashCode when you override equals. The DBMS book made the same point in its key craft — an index that files rows by a rule different from the key’s rule answers queries with silence. equals is the rule; hashCode is the index. An index that disagrees with its rule returns silence for present rows — the contains() lie, wearing a database hat. The pair is not two decisions; it is one decision with two spellings.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Hash code',
        def: 'An integer standing for an object, computed by hashCode. Derived from content in a well-designed class — equal content, equal code — and from storage identity in Object’s default.',
      },
      {
        term: 'Bucket',
        def: 'One room of a hash-based collection’s board. The hash code picks the bucket; only inside it does equals compare the newcomer with the residents.',
      },
      {
        term: 'Hash-based collection',
        def: 'A collection that files by hash code — HashSet and HashMap are the standing pair. Their speed and their honesty both assume equals and hashCode agree.',
      },
      {
        term: 'Collision',
        def: 'Two unequal objects landing in the same bucket. The contract permits it; equals sorts it out; only performance pays — which is why a good hash spreads.',
      },
      {
        term: 'Objects.hash',
        def: 'The utility that hashes each argument null-safely and combines the per-field codes with an order-sensitive mix — the one-line hashCode for ordinary classes.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'The craft — same fields, no cleverness',
  },
  {
    kind: 'para',
    text: 'So what should the good hashCode look like? One discipline, no cleverness: use the same fields equals uses — no more, no fewer. The club’s equals reads name and altitude, so the club’s hashCode is Objects.hash(name, altitude) — one line. The utility handles each argument null-safely, so a null field contributes a fixed number rather than an exception, and it combines the per-field codes with a mixing that is sensitive to field order and that spreads unequal objects across the board. It is not the fastest hash in the world — it builds a varargs array and boxes its primitives — and for the club’s three trails that cost is invisible; a genuinely hot path could hand-mix the same fields with the primitive helpers the wrapper classes provide. Correct first, fast enough always.',
  },
  {
    kind: 'para',
    text: 'The exclusion is just as binding as the inclusion. Fee is not in equals, so fee must not be in hashCode. Include it — Objects.hash(name, altitude, fee) — and consider two catalog entries describing the one Kalsubai, one carrying this season’s fee of 500 and one carrying last season’s 450: the club’s equals calls them equal, but the fee-drinking hash hands them different codes. Equal objects, unequal codes — provision 2 broken — and the census bug returns by the back door: the set files the two Kalsubais in different rooms and holds 2 entries again. Whatever equals ignores, hashCode must ignore; the two methods read from one field list, or the proof collapses.',
  },
]

import type { Block, Lesson } from '../../src/data/library/types'
export const blocks32a: Block[] = [
  {
    kind: 'heading',
    text: 'Two trails, one question',
  },
  {
    kind: 'para',
    text: 'Lesson 3.1 gave the club its classes: Member with six fields, Trail with three, constructors chained through this(...), the fields private behind their accessors. One question lesson 3.1 never asked is the one the season catalog now forces: what does it mean for two trails to be the same trail? Divya keeps the ledger, and the same peak reaches her twice in one week — once from the morning batch, once from the confirmation email. If the catalog cannot recognise the second entry as the first, the club will book Kalsubai twice, pay the permit twice, and walk one ridge twice in a single season. So the club writes the trail down twice, exactly as the two sources describe it, and asks the machine what it sees.',
  },
  {
    kind: 'para',
    text: 'Here is the class exactly as lesson 3.1 left it, and here are the two entries. The fields are private, the accessors are public, and the constructor sets every field — but nothing in the class yet has an opinion about equality. That silence is the point of this lesson: the opinion must be written, priced and proved.'
  },
  {
    kind: 'algorithm',
    title: 'The catalog’s Trail — three fields, one constructor, no opinions yet',
    lines: [
      { code: 'public class Trail {', note: 'lesson 3.1’s carrier — encapsulated, constructed, silent on equality' },
      { code: '    private String name;', note: 'the peak — a String, compared field by field one day' },
      { code: '    private int altitude;' },
      { code: '    private int fee;', note: 'this season’s price — NOT part of the trail’s identity, as the committee is about to decide' },
      { code: '' },
      { code: '    public Trail(String name, int altitude, int fee) {', note: 'the canonical constructor of the 3-constructor census' },
      { code: '        this.name = name;' },
      { code: '        this.altitude = altitude;' },
      { code: '        this.fee = fee;' },
      { code: '    }' },
      { code: '' },
      { code: '    public String getName()  { return name; }' },
      { code: '    public int getAltitude() { return altitude; }' },
      { code: '    public int getFee()      { return fee; }' },
      { code: '}' },
    ],
  },
  {
    kind: 'algorithm',
    title: 'Two constructions — the morning batch and the confirmation email',
    lines: [
      { code: '// typed Monday, from the morning batch' },
      { code: 'Trail t1 = new Trail("Kalsubai", 1646, 500);', note: 'a new expression: the constructor runs, the heap gains one object' },
      { code: '// typed Friday, from the confirmation email' },
      { code: 'Trail t2 = new Trail("Kalsubai", 1646, 500);', note: 'a second new expression: the constructor runs again — a second object' },
      { code: '' },
      { code: 'System.out.println(t1 == t2);       // the identity question' },
      { code: 'System.out.println(t1.equals(t2));  // the inherited question' },
    ],
  },
  {
    kind: 'para',
    text: 'Ask the machine whether these two are the same trail, and its first answer disappoints everyone. Chapter 2’s two worlds decide the question before it is asked: t1 and t2 are reference variables, and a reference variable holds the address of an object — never the object itself. Each new expression ran the constructor once more, so the heap now holds two Trail objects: two full copies of the same three facts, sitting at two different addresses. The == operator, applied to references, compares those addresses and nothing else. Two addresses means false — t1 == t2 is false, however identical the fields look.',
  },
  {
    kind: 'table',
    caption: 'What the machine actually answers — the identity verdicts on two content-identical trails.',
    head: ['The club asks', 'The machine answers', 'Why'],
    rows: [
      ['t1 == t2', 'false', 'two new expressions built two objects at two addresses'],
      ['t1.equals(t2)', 'false', 'the default equals inherited from Object compares references too'],
      ['t1.equals(t1)', 'true', 'one reference, one address — identity holds'],
      ['t1.equals(null)', 'false', 'null names no object, so the identity comparison fails quietly'],
      ['t1.toString()', 'Trail@1b6d3586', 'the class name at the identity hash in hex — a storage code, not content'],
    ],
  },
  {
    kind: 'para',
    text: 'The second answer is the one that surprises the club: t1.equals(t2) is false as well. Every class in Java — Trail included — extends the class Object whether or not the extension is written down, and the equals method Trail inherits from Object compares references, exactly as == does. The printed identity t1.toString() makes the same point in another alphabet: it reads Trail@1b6d3586 — the class name, an at-sign, and the object’s identity hash code in hexadecimal, a code derived from where the object sits, not from what it holds.',
  },
  {
    kind: 'para',
    text: 'So the inherited trio — ==, the default equals, the default toString — all speak one sentence, and the sentence is identity. Identity asks am I the same object as you? The club needs a different question, content equality: do I describe the same trail as you? That question does not arrive by inheritance. It must be written.',
  },
  {
    kind: 'figure',
    caption: 'The two trails. Each new expression built its own object: t1 names object #1, t2 names object #2, and the two objects hold identical fields — Kalsubai, 1,646 metres, fee 500. The crossed red arrow is the == verdict: the references hold two different addresses, so t1 == t2 is false — and the default equals, which compares references too, answers false as well.',
    svg: jav32TrailsSvg(),
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Identity',
        def: 'Two references name the very same object. The == operator tests it, Object’s default equals tests it, and two new expressions can never produce it — each builds its own object at its own address.',
      },
      {
        term: 'Content equality',
        def: 'Two objects describe the same value — the same trail, in the club’s sense. Content equality is what an overridden equals tests, field by field, and it is the question hash-based collections need answered.',
      },
      {
        term: 'Override',
        def: 'A subclass providing its own implementation of a method the superclass already declares — Trail overriding Object’s equals. The @Override annotation asks the compiler to verify that an override is really happening.',
      },
      {
        term: 'Contract',
        def: 'The obligations a method carries for every implementation of it — the five equals laws and the hashCode law below. Collections assume the contract holds; breaking it surfaces far from the cause.',
      },
      {
        term: 'Equivalence relation',
        def: 'A comparison that partitions objects into groups whose members are interchangeable — reflexive, symmetric and transitive. Java’s equals must be one, plus consistent and non-null.',
      },
      {
        term: 'Equivalence class',
        def: 'One group of that partition: all the objects equals calls mutually equal — every catalog entry describing Kalsubai at 1,646 metres, however many were typed.',
      },
    ],
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Object — the cosmic superclass',
    text: 'Object is the ultimate ancestor of every Java class: extend it explicitly or not, it sits at the top of the chain, and arrays ride along too. That is why t1.equals, t1.hashCode and t1.toString all ran in this lesson’s very first program without a single import: they arrived with the object. The defaults are honest identity tools — equals compares references, hashCode derives a code from storage, toString prints the storage code in hex. The craft of this chapter is deciding, class by class, which of those defaults to replace.',
  },
  {
    kind: 'para',
    text: 'Before writing the override, the club must decide what content equality should mean for a trail, because equals is where the decision gets encoded. The committee settles it in one meeting: a trail is a peak on the map, so the name and the altitude identify it — Kalsubai at 1,646 metres is one trail, and a second entry describing Kalsubai at 1,646 metres is that same trail again. The fee is not the trail: it is this season’s price for walking it, and the committee may revise a fee without changing which ridge the trail climbs. So equals will compare name and altitude, and it will ignore fee — a decision with consequences that run through the entire lesson, because whatever equals reads, hashCode must read too.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The DBMS echo — choosing equality fields is choosing a key',
    text: 'The DBMS book’s key craft (its chapter 2.4) faces the identical decision with different vocabulary: which columns identify a row, and which merely describe it. A candidate key uniquely identifies; everything else is a descriptive fact. The club has just chosen the key of Trail — (name, altitude) — and demoted fee to description. And the DBMS lesson about indexes returns in the next section: an index that files rows by a rule different from the key’s rule answers queries with silence. equals is the key; hashCode is about to be the index.',
  },
  {
    kind: 'para',
    text: 'Writing content equality means overriding equals — providing, in a subclass, a new implementation of a method the superclass already declares. The override has one non-negotiable formality: the parameter type is Object, exactly as Object declares it. An equals that takes a Trail parameter overrides nothing — it overloads, defining a second, unrelated method the collections never call; that trap is priced two sections down, and the @Override annotation is the guard that defuses it. But an override written blind is worse than none, because the collections assume the method obeys a contract — five laws, each priced on a trail below. Break one, and HashSet, HashMap and every cousin misbehave in ways the compiler cannot see. The contract comes first.',
  },
  {
    kind: 'heading',
    text: 'The equals contract — five laws',
  },
  {
    kind: 'list',
    items: [
      'Reflexive — x.equals(x) must return true, for any non-null reference x.',
      'Symmetric — x.equals(y) returns true exactly when y.equals(x) returns true.',
      'Transitive — if x.equals(y) and y.equals(z) both return true, then x.equals(z) must return true.',
      'Consistent — repeated calls of x.equals(y) keep returning the same answer while no field involved in the comparison changes.',
      'Non-nullity — x.equals(null) must return false: never true, and never an exception.',
    ],
  },
  {
    kind: 'para',
    text: 'Reflexivity says every object is equal to itself, and it is hard to break by accident — unless the override tries to be clever. Suppose the club guards against placeholder entries by refusing any trail whose fee is 500 — a well-meant check that now refuses t1 to itself, since Kalsubai’s fee is exactly 500. The immediate casualty is any set that has just stored the trail: asked whether it contains the very object it holds, the set consults equals, and equals has just perjured itself — the set may honestly answer no. Reflexivity broken, the collection’s own bookkeeping lies about its own shelves.',
  },
  {
    kind: 'para',
    text: 'Symmetry is the law that bites the careless subclass. The club experiments: GuidedTrail extends Trail and adds a guide — Asha, tier G, who walks the group up. A careless GuidedTrail.equals accepts any Trail by instanceof and compares name and altitude, while the club’s Trail.equals compares classes with getClass and refuses anything that is not exactly a Trail. Now g.equals(t) is true — the guided entry describes the same peak — while t.equals(g) is false, because Trail sees a different class. The two directions disagree, and that is the entire violation: the contract demands x.equals(y) exactly when y.equals(x). A collection may ask its question in either order, so contains becomes weather — true, false or worse, depending on which side happens to speak first.',
  },
  {
    kind: 'para',
    text: 'The obvious repair breaks a worse law. Let GuidedTrail.equals ignore the guide whenever the other object is a plain Trail — a colour-blind comparison, generous in both directions. Symmetry returns; transitivity leaves. Take g1 guided by Asha, the plain entry t, and g2 guided by Esha, all three describing Kalsubai at 1,646 metres: g1.equals(t) is true and t.equals(g2) is true, but g1.equals(g2) is false the moment the guides are compared — two trues forcing a false, which is precisely what the third law forbids. Worse, two sibling subclasses each deferring to the other can chase each other forever and exhaust the call stack. The honest theorem underneath: you cannot extend an instantiable class, add a value component that equality can see, and keep the contract. The cure is not a smarter comparison — it is composition (a guided walk has a Trail) or a class that cannot be subclassed at all.',
  },
  {
    kind: 'para',
    text: 'Consistency demands that repeated calls of x.equals(y) keep answering the same thing while no field involved in the comparison changes. The law sounds idle until an override reaches outside the object: an equals that reads the fee from a live permit portal, or consults the clock, or asks the network, can answer true on Monday and false on Tuesday while both objects stand perfectly still. A set that stored the pair on Monday now holds a contradiction it cannot see, and no error message will say so. The discipline the law forces is simple to state: equals must be a deterministic function of the object’s own fields, computed in memory, identical on every call.',
  },
  {
    kind: 'para',
    text: 'Non-nullity is the smallest law with the largest trap: x.equals(null) must return false — never true, and never an exception. The override that casts its parameter to Trail before checking what it is dies on the very first null, throwing NullPointerException where the contract demands a quiet false. The free guard is the instanceof operator: applied to null it returns false for every type, so a type check written with instanceof has already handled null without a separate test. The recipe the next section writes leans on exactly that.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The OCA lens — name the broken law',
    text: 'The certification exams love this lesson: given a printed override, name the violated provision. The standing three — the instanceof pair whose two directions answer differently, which breaks symmetry; the colour-blind subclass that mixes two trues into a false, which breaks transitivity; the cast-before-check override that throws on null, which breaks non-nullity. Reflexivity appears as the guard that refuses the object to itself, and consistency as the comparison that reads a changing ledger. The AP CS A reader meets the same ground as the equals-versus-== distinction on references. Learn the five laws as a ledger, and the exam questions read themselves.',
  },
  {
    kind: 'para',
    text: 'Why the absolute tone? Because no class is an island. Trail objects will be handed to HashSet, to HashMap, to library methods the club will never read, and every one of them calls equals on the club’s behalf, in an order the club does not choose. The contract is the admission price of that world: keep all five laws and every collection behaves; break one, and the failure surfaces far from its cause, months later, in a contains call nobody suspected. Which raises the question the next section answers: what does any of this have to do with hashCode, a method nobody has mentioned yet? The answer is that the collections consult hashCode first — and a broken hashCode can silence a perfectly correct equals.',
  },
]

// ---------------------------------------------------------------------------
// seat 32 part part-jav32-b.ts
// ---------------------------------------------------------------------------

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

// ---------------------------------------------------------------------------
// seat 32 part part-jav32-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE CONTRACT PLATE: the five equals laws plus the  */
/* hashCode law as a six-line ledger, each with its Trail witness.    */
/* ------------------------------------------------------------------ */

function jav32ContractSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 470" role="img" aria-label="The contract plate — six laws, one Trail witness each. Row one, reflexive: x.equals(x) is true; witness: t.equals(t) returns true, and a set finds its own entry. Row two, symmetric: x.equals(y) exactly when y.equals(x); witness: two Kalsubai copies agree both ways. Row three, transitive: x equal to u and u equal to v force x equal to v; witness: three copies, every pair true. Row four, consistent: equal stays equal while the fields stand still; witness: contains answers the same on every call. Row five, non-nullity: x.equals(null) is false, never a throw; witness: t.equals(null) answers false, quietly. Row six, highlighted in emerald, the hash code law: equal objects have equal hash codes; witness: the same fields hashed, the codes agree. The bottom strip states: the five equals laws hold the door — the hash code law decides which door; the pair is inseparable — always override hashCode when you override equals.">`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the contract plate — six laws, one Trail witness each</text>`)
  parts.push(`<rect x="24" y="44" width="752" height="26" fill="#334155"/>`)
  parts.push(`<text x="107" y="61" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">LAW</text>`)
  parts.push(`<text x="365" y="61" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">THE DEMAND</text>`)
  parts.push(`<text x="658" y="61" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">TRAIL WITNESS</text>`)
  // row 1 — reflexive
  parts.push(`<rect x="24" y="72" width="752" height="48" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>`)
  parts.push(`<text x="107" y="102" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">REFLEXIVE</text>`)
  parts.push(`<text x="365" y="102" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">x.equals(x) is true</text>`)
  parts.push(`<text x="658" y="96" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">t.equals(t) → true</text>`)
  parts.push(`<text x="658" y="114" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">a set finds its own entry</text>`)
  // row 2 — symmetric
  parts.push(`<rect x="24" y="124" width="752" height="48" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>`)
  parts.push(`<text x="107" y="154" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">SYMMETRIC</text>`)
  parts.push(`<text x="365" y="154" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">x.equals(y) exactly when y.equals(x)</text>`)
  parts.push(`<text x="658" y="148" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">two Kalsubai copies</text>`)
  parts.push(`<text x="658" y="166" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">agree both ways</text>`)
  // row 3 — transitive
  parts.push(`<rect x="24" y="176" width="752" height="48" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>`)
  parts.push(`<text x="107" y="206" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">TRANSITIVE</text>`)
  parts.push(`<text x="365" y="206" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">x~u and u~v force x~v</text>`)
  parts.push(`<text x="658" y="200" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">three copies:</text>`)
  parts.push(`<text x="658" y="218" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">every pair true</text>`)
  // row 4 — consistent
  parts.push(`<rect x="24" y="228" width="752" height="48" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>`)
  parts.push(`<text x="107" y="258" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">CONSISTENT</text>`)
  parts.push(`<text x="365" y="258" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">equal stays equal while fields stand still</text>`)
  parts.push(`<text x="658" y="252" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">contains answers the same</text>`)
  parts.push(`<text x="658" y="270" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">on every call</text>`)
  // row 5 — non-nullity
  parts.push(`<rect x="24" y="280" width="752" height="48" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>`)
  parts.push(`<text x="107" y="310" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">NON-NULLITY</text>`)
  parts.push(`<text x="365" y="310" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">x.equals(null) is false — never a throw</text>`)
  parts.push(`<text x="658" y="304" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">t.equals(null) → false,</text>`)
  parts.push(`<text x="658" y="322" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">quietly</text>`)
  // row 6 — the hash code law (the inseparable star)
  parts.push(`<rect x="24" y="332" width="752" height="48" fill="#059669"/>`)
  parts.push(`<text x="107" y="362" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">THE HASH CODE LAW</text>`)
  parts.push(`<text x="365" y="362" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">equal objects have equal hash codes</text>`)
  parts.push(`<text x="658" y="356" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">same fields hashed —</text>`)
  parts.push(`<text x="658" y="374" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">the codes agree</text>`)
  // the law strip
  parts.push(`<rect x="24" y="396" width="752" height="52" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="418" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the five equals laws hold the door — the hash code law decides which door</text>`)
  parts.push(`<text x="400" y="438" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the pair is inseparable — always override hashCode when you override equals</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure A — THE CONTAINS() LIE: the broken set answers     */
/* false to a present member because the hash is consulted first.    */
/* ------------------------------------------------------------------ */

function jav32ContainsLieSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 400" role="img" aria-label="The contains lie. A broken HashSet — equals overridden, hashCode not — holds t1 in bucket 3 and t2 in bucket 9. A third content-identical probe, t3, carries its own identity hash, which names bucket 6; the set walks there, finds the room empty, never asks equals, and answers contains false — even though t1.equals(t3) is true. The bottom strip states: t1.equals(t3) is true, yet the set answers contains false — the hash is consulted first, and equals never is.">`)
  parts.push(`<defs><marker id="jav32cArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#7c3aed"/></marker></defs>`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the contains() lie — present but not found</text>`)
  parts.push(`<rect x="80" y="48" width="200" height="44" rx="6" fill="#7c3aed"/>`)
  parts.push(`<text x="180" y="74" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">t3 · Kalsubai 1,646 — the probe</text>`)
  parts.push(`<rect x="560" y="48" width="200" height="44" rx="6" fill="#059669"/>`)
  parts.push(`<text x="660" y="68" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">t1.equals(t3) → true</text>`)
  parts.push(`<text x="660" y="86" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">same fields, says equals</text>`)
  parts.push(`<text x="388" y="58" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#7c3aed">t3’s identity hash names bucket 6</text>`)
  parts.push(`<path d="M 280 70 L 496 70 L 496 252" fill="none" stroke="#7c3aed" stroke-width="2" marker-end="url(#jav32cArrow)"/>`)
  parts.push(`<text x="304" y="270" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">t1 — equal to t3</text>`)
  parts.push(`<text x="496" y="270" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#7c3aed">the probe looks here</text>`)
  parts.push(`<text x="688" y="270" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">t2 — equal to t3</text>`)
  for (let i = 0; i < 10; i++) {
    const x = 80 + 64 * i
    const cx = x + 32
    if (i === 3 || i === 9) {
      parts.push(`<rect x="${x}" y="280" width="64" height="50" fill="#334155" stroke="#334155" stroke-width="1"/>`)
      parts.push(`<text x="${cx}" y="296" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">${i}</text>`)
      parts.push(`<text x="${cx}" y="318" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">${i === 3 ? 't1' : 't2'}</text>`)
    } else if (i === 6) {
      parts.push(`<rect x="${x}" y="280" width="64" height="50" fill="#e2e8f0" stroke="#7c3aed" stroke-width="2"/>`)
      parts.push(`<text x="${cx}" y="296" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#7c3aed">6</text>`)
      parts.push(`<text x="${cx}" y="318" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#7c3aed">empty</text>`)
    } else {
      parts.push(`<rect x="${x}" y="280" width="64" height="50" fill="#e2e8f0" stroke="#64748b" stroke-width="1"/>`)
      parts.push(`<text x="${cx}" y="296" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${i}</text>`)
    }
  }
  parts.push(`<rect x="24" y="350" width="752" height="36" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="372" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">t1.equals(t3) is true — yet contains(t3) answers false: the hash is consulted first, and equals never is</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure B — THE MUTABLE-KEY STRANDING: the stored trail    */
/* sits in the room its OLD hash named; its NEW hash points at the   */
/* wrong room; no probe can reach it.                                 */
/* ------------------------------------------------------------------ */

function jav32StrandSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 400" role="img" aria-label="The mutable-key stranding. Top panel, insertion day with fee 450: the trail Harishchandragad at 1,422 metres with fee 450 is hashed from name, altitude and fee, and filed in bucket B; size reports 1 and contains finds it. Bottom panel, after setFee to 400: the stored trail still sits in bucket B, but its hash is now computed from fee 400 and names a different bucket, B prime. A probe with fee 400 hashes to B prime and finds it empty; a probe with fee 450 reaches B but equals compares 450 with 400 and answers false. The bottom strip states: stranded — size still counts it and iteration still lists it, but no probe can reach it.">`)
  parts.push(`<defs>`)
  parts.push(`<marker id="jav32sB" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker>`)
  parts.push(`<marker id="jav32sR" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#dc2626"/></marker>`)
  parts.push(`</defs>`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the mutable-key hazard — the trail outgrows its room</text>`)
  // top panel — insertion day
  parts.push(`<rect x="24" y="44" width="752" height="140" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<text x="70" y="68" text-anchor="start" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">INSERTION DAY — fee 450</text>`)
  parts.push(`<rect x="60" y="86" width="200" height="40" rx="6" fill="#334155"/>`)
  parts.push(`<text x="160" y="110" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">Harishchandragad · 1,422 · 450</text>`)
  parts.push(`<line x1="260" y1="106" x2="396" y2="106" stroke="#2563eb" stroke-width="2" marker-end="url(#jav32sB)"/>`)
  parts.push(`<rect x="400" y="86" width="170" height="48" rx="6" fill="#2563eb"/>`)
  parts.push(`<text x="485" y="106" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">bucket B</text>`)
  parts.push(`<text x="485" y="124" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">filed and stored</text>`)
  parts.push(`<text x="640" y="98" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">size() → 1</text>`)
  parts.push(`<text x="640" y="118" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">contains finds it</text>`)
  parts.push(`<text x="400" y="162" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the code was computed from (name, altitude, fee 450) — and the trail filed accordingly</text>`)
  // bottom panel — after the revision
  parts.push(`<rect x="24" y="196" width="752" height="140" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<text x="70" y="220" text-anchor="start" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#d97706">AFTER setFee(400) — the mid-season revision</text>`)
  parts.push(`<rect x="60" y="236" width="200" height="40" rx="6" fill="#334155"/>`)
  parts.push(`<text x="160" y="260" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">same object — fee now 400</text>`)
  parts.push(`<rect x="400" y="236" width="170" height="48" rx="6" fill="#2563eb"/>`)
  parts.push(`<text x="485" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">bucket B</text>`)
  parts.push(`<text x="485" y="274" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">the trail still sits here</text>`)
  parts.push(`<text x="633" y="228" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">its hash now names B′</text>`)
  parts.push(`<line x1="570" y1="260" x2="696" y2="260" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="6 4" marker-end="url(#jav32sR)"/>`)
  parts.push(`<rect x="700" y="236" width="64" height="48" rx="6" fill="#dc2626"/>`)
  parts.push(`<text x="732" y="260" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">B′</text>`)
  parts.push(`<text x="400" y="298" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">probe with fee 400 hashes to B′ — that room is empty — not found</text>`)
  parts.push(`<text x="400" y="320" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">probe with fee 450 reaches B — equals compares 450 with 400 — still not found</text>`)
  // the verdict strip
  parts.push(`<rect x="24" y="352" width="752" height="36" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="374" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">stranded: size() still counts it and iteration still lists it — no probe can reach it</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks32c: Block[] = [
  {
    kind: 'para',
    text: 'The cheapest legal hashCode is a constant. return 2026 — the season year — satisfies every provision of the contract: it is consistent within the run, and equal objects trivially share it, because every object shares it. It is also a small disaster. With one code for everything, the board has one occupied bucket and the set degenerates into a line: every add files into the same room, every contains walks the whole room asking equals of each resident, and a set built to answer in one step answers in n — the O(n) set, priced. The club’s three trails would never notice the difference; a national registry of thousands would crawl. The contract permits the constant; performance prices it; the craft refuses it.',
  },
  {
    kind: 'algorithm',
    title: 'The constant hashCode — legal, and legally awful',
    lines: [
      { code: '@Override' },
      { code: 'public int hashCode() {', note: 'provisions 1 and 2 hold trivially…' },
      { code: '    return 2026;', note: '…because every object shares the code — one bucket, one line, every lookup walks it' },
      { code: '}' },
    ],
  },
  {
    kind: 'table',
    caption: 'Four candidate hashCode methods for a Trail whose equals reads name and altitude — one correct, one broken, one legal but slow, one legal but weak.',
    head: ['Candidate', 'The contract', 'The price'],
    rows: [
      ['Objects.hash(name, altitude)', 'holds — equal trails hash alike', 'the discipline: the same field list equals reads, well spread'],
      ['Objects.hash(name, altitude, fee)', 'broken — fee is not in equals', 'equal trails with fees 500 and 450 hash differently; the set keeps both — the census bug returns'],
      ['return 2026;', 'holds, trivially', 'every object in one bucket; contains walks the line — the O(n) set'],
      ['Objects.hash(name)', 'holds — a subset can never disagree', 'weak spread: same-named trails collide in one bucket; equals sorts them out, but every lookup pays'],
    ],
  },
  {
    kind: 'para',
    text: 'The recipe’s third line hides a debate the ground books argue in full: getClass or instanceof? The getClass rule compares classes exactly — a Trail is equal only to a Trail, never to a subclass — which keeps transitivity safe when subclasses add fields equality can see, at the price of refusing a subclass entry the right to be equal to anything at all. The instanceof rule is more generous — a GuidedTrail can equal a plain Trail — and it is the right choice only when equality is fixed once in the superclass and equals is declared final there, so no subclass can contradict it. The standard library carries the cautionary tale: java.sql.Timestamp extends java.util.Date and adds a nanoseconds value, and the two equals implementations cannot both be honest — a museum exhibit of symmetry broken by a value component. Effective Java item 10 prices both sides and lands where the club lands: for a value class, make the subclassing question disappear.',
  },
  {
    kind: 'para',
    text: 'For Trail, the committee writes the verdict into the class itself: the equality of a trail is fixed at the peak — name and altitude — and no subclass may add a value component to it. The honest enforcements are three. Declare the class final, so no subclass exists to disagree. Compose instead of inherit, so a guided walk has a Trail rather than is one. Or make the carrier a record, where the question cannot arise — which is where this lesson is heading. Any of the three dissolves the debate; none of them is optional, because the colour-blind GuidedTrail of the first section is what an unresolved debate looks like at run time.',
  },
  {
    kind: 'para',
    text: 'One hazard remains, and it is the club’s own first draft that teaches it. The draft Trail put fee inside both methods — equals compared name, altitude and fee; hashCode drank from the same three fields — and offered setFee, because the committee revises permit fees mid-season. In March the committee inserts Harishchandragad with its fee of 450; the set computes the code from the name, the altitude 1,422 and the fee 450, and files the trail in the room that code names. In June the permit is renegotiated and the fee becomes 400. The stored object is still in the set — but it now sits in a room its current code no longer names.',
  },
  {
    kind: 'para',
    text: 'Ask the set anything. A probe built with the new fee 400 hashes to the new code, walks to the new room, and finds it empty — the stored trail is elsewhere. A probe built with the old fee 450 hashes to the old room, finds the stored trail, and asks equals — which now compares the probe’s 450 against the stored trail’s current 400 and answers false. Both probes miss; size() still counts the trail; iteration still lists it; remove() fails exactly as contains() did, so the entry cannot even be cleaned out. The trail is stranded — present, counted, and unreachable. The cure is structural: whatever equals and hashCode read must never change while the object lives in a hash-based collection. Keep the key fields immutable, and let mutable facts like fees live outside the pair — which is exactly what the club’s final decision, fee out of both methods, already did.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The mutable-key hazard',
    text: 'Never mutate a field that equals or hashCode reads while the object sits in a hash-based collection. The set filed the entry under the code it had at insertion; change the code and the entry becomes a ghost — counted by size(), visible to iteration, unreachable by contains() and remove(). The safe sets key on immutable data; the club’s final Trail keys on name and altitude, which a mountain does not change, and lets the fee be a mutable, non-key fact.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Break each equals law on a Trail and name what breaks',
    steps: [
      'Take the five laws one at a time and write, for each, the smallest override that breaks it on a Trail.',
      'So, reflexivity: an equals that refuses any trail whose fee is 500 — a placeholder guard — makes t.equals(t) false for Kalsubai, and a set that just added the trail can deny containing it: the collection’s bookkeeping lies about its own shelves.',
      'Now, symmetry: GuidedTrail.equals accepting any Trail by instanceof while Trail.equals demands the exact class — g.equals(t) is true, t.equals(g) is false, and contains answers differently depending on which side speaks first.',
      'Check transitivity: the colour-blind repair — GuidedTrail ignoring its guide against plain trails — gives g1.equals(t) true and t.equals(g2) true but g1.equals(g2) false when the guides differ: two trues forcing a false.',
      'Then consistency: an equals reading the fee from a live permit portal answers true on Monday and false on Tuesday while the object stands still — the set holds a contradiction no error message names; and non-nullity: an equals that casts before it checks throws NullPointerException on t.equals(null) where the contract demands a quiet false.',
      'Hence the ledger: five laws, five breaks, five names — and every hash-based collection assumes all five at once; one break, and contains, remove and size all become weather reports.',
    ],
    answer: 'Reflexivity breaks on the self-refusing guard; symmetry on the instanceof pair; transitivity on the colour-blind subclass; consistency on the outside-reading comparison; non-nullity on the cast-before-check override.',
  },
  {
    kind: 'heading',
    text: 'The record verdict — equality for free',
  },
  {
    kind: 'para',
    text: 'And now the cure that needs no discipline at all. Java’s record declares a data carrier in one line — the components in parentheses, nothing else. From that one line the compiler generates six artifacts: the private final fields, the canonical constructor, the accessors name(), altitude() and fee() — accessors, not getters, note the spelling — equals, hashCode and toString. The pair this lesson proved inseparable arrives generated from one component list, always in agreement. The bug class of the whole lesson — equals without hashCode, hash fields that equals ignores, a key that drifts after insertion — cannot be written on a record, because none of those lines is yours to write wrong.',
  },
  {
    kind: 'algorithm',
    title: 'The record Trail — one line, the whole data carrier',
    lines: [
      { code: 'public record Trail(String name, int altitude, int fee) { }', note: 'the components in parentheses — six artifacts generated from this one line' },
    ],
  },
  {
    kind: 'algorithm',
    title: 'The census on records — the pair, generated',
    lines: [
      { code: 'Trail r1 = new Trail("Kalsubai", 1646, 500);' },
      { code: 'Trail r2 = new Trail("Kalsubai", 1646, 500);' },
      { code: '' },
      { code: 'System.out.println(r1.equals(r2));                  // true', note: 'the generated equals compared all three components' },
      { code: 'System.out.println(r1.hashCode() == r2.hashCode()); // true', note: 'the generated hashCode derives from the same components' },
      { code: '' },
      { code: 'HashSet<Trail> catalog = new HashSet<>();' },
      { code: 'catalog.add(r1);', note: 'filed under the component code' },
      { code: 'catalog.add(r2);', note: 'same code, same room, equals confirms — refused' },
      { code: 'System.out.println(catalog.size());               // 1', note: 'the census, free and correct' },
    ],
  },
  {
    kind: 'table',
    caption: 'The record census — the two numbers of the proof, returned by the generated pair.',
    head: ['The question', 'The answer', 'Why'],
    rows: [
      ['r1.equals(r2)', 'true', 'the generated equals compared all three components'],
      ['r1.hashCode() == r2.hashCode()', 'true', 'the generated hashCode derives from the same components'],
      ['catalog.size() after both adds', '1', 'same code, same room, equals confirms — one entry'],
    ],
  },
  {
    kind: 'para',
    text: 'Run the census on the record and the two numbers of the proof appear in their honest order. Two records built with ("Kalsubai", 1646, 500) are equals-true — the generated equals compared every component. Their hash codes match — the generated hashCode derives from the same components. A HashSet holding both reports exactly 1 entry: same code, same room, equals confirms, the second add refused. Free and correct is not an accident: the compiler writes both methods from one list, so the one-way law holds by construction, and the components are implicitly final, so no setFee can ever exist and the mutable-key hazard is structurally extinct. A record cannot even express the bugs this lesson priced.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Record',
        def: 'A data carrier declared in one line — record Trail(String name, int altitude, int fee) — for which the compiler generates the fields, the canonical constructor, the accessors, equals, hashCode and toString.',
      },
      {
        term: 'Component',
        def: 'One named value in a record’s header — name, altitude, fee. The components are implicitly final, and they are the one field list both generated equals and generated hashCode read.',
      },
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The record verdict',
    text: 'Every bug this lesson priced — the forgotten hashCode, the extra field in the hash, the drifting key — is a handwriting bug. Records remove the handwriting. When the carrier is a plain, immutable bundle of values, the honest default is a record, and the equality question answers itself. The next lesson declares them properly: the component list, the compact constructor that validates it, and the packages that ship it.',
  },
  {
    kind: 'para',
    text: 'Close the ledger. Two content-identical constructions build two objects, and identity — == and the default equals — answers false; the club defined content equality on name and altitude, obeyed the five laws, and paid the one inseparable companion: hashCode from the same fields, or every hash-based collection lies. The contract plate below gathers the six laws one last time. The exam questions write themselves from here: which law a given override breaks, the cardinality of a set built with and without hashCode — the two numbers to memorise, 1 and 2 — and the contains() lie. And the trail itself is now ready to become what it always wanted to be: a one-line record, declared properly in lesson 3.3 alongside the packages and the jar the club ships.',
  },
  {
    kind: 'figure',
    caption: 'The contract plate. Five equals laws and the hashCode law as a six-line ledger, each with its Trail witness: reflexive, symmetric, transitive, consistent, non-null — and beneath them, highlighted, the one-way law that unlocks the hash-based collections: equal objects must have equal hash codes.',
    svg: jav32ContractSvg(),
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The club builds t1 = new Trail("Kalsubai", 1646, 500) and t2 = new Trail("Kalsubai", 1646, 500). What does t1 == t2 evaluate to, and why?',
        options: [
          'false — == on references compares addresses, and two new expressions built two objects at two different addresses.',
          'true — the fields match in all three components, so == approves the comparison.',
          'The comparison does not compile — == is not defined for reference types.',
          'true — the compiler recognises identical constructor arguments and reuses one object.',
          'It throws — comparing two distinct objects with == must be guarded by an equals call.',
        ],
        answer: 0,
        explain: 'Option 0 is the pinned verdict: each new expression built its own object on the heap, the two references hold two different addresses, and == compares exactly those addresses — so the answer is false. Option 1 confuses content with identity: == never reads the fields; reading them is equals’ business. Option 2 fails because == is defined on every reference type — it is the one comparison that cannot fail to compile. Option 3 invents a caching the language does not do for ordinary constructors — only string literals are pooled, and even there it is the pool, not the compiler’s argument-checking. Option 4 fails because == is the safest operation on references — it never throws, not even on null.',
      },
      {
        q: 'GuidedTrail extends Trail with a guide field. Trail’s equals uses getClass and rejects GuidedTrail; GuidedTrail’s equals uses instanceof Trail and compares name and altitude. For t = new Trail("Kalsubai", 1646, 500) and g = new GuidedTrail("Kalsubai", 1646, 500, "Asha"), t.equals(g) is false and g.equals(t) is true. Which law is broken?',
        options: [
          'Reflexive — g.equals(g) might now return false.',
          'Transitive — a third trail would complete a broken chain.',
          'Consistent — the two calls answer differently on repeated runs.',
          'Non-nullity — one of the two calls must have received null.',
          'Symmetric — x.equals(y) and y.equals(x) must agree, and these two calls disagree.',
        ],
        answer: 4,
        explain: 'Option 4 is the verdict: symmetry demands x.equals(y) exactly when y.equals(x), and here GuidedTrail’s instanceof accepts the plain trail while Trail’s getClass rejects the guided one — the two directions disagree because each side asks a different question. Option 0 fails because both classes still return true when compared with themselves — reflexivity is untouched. Option 1 names the law the colour-blind repair would break next, but this pair of calls shows no third object. Option 2 fails because both calls are perfectly stable — repeat them a hundred times and the answers stay false and true; the problem is contradiction, not drift. Option 3 fails because neither call involved null — non-nullity is about x.equals(null) returning false, and both overrides handle that.',
      },
      {
        q: 'The club overrides equals on Trail to compare name and altitude, forgets hashCode, and adds two content-identical Kalsubai entries to a HashSet of Trail. What does size() report, and why?',
        options: [
          '1 — the set consults equals before storing, and the two trails are equal.',
          '0 — a HashSet refuses objects whose equals is overridden but whose hashCode is not.',
          '2 — a HashSet can never store two objects that a custom equals calls equal.',
          '2 — the default hash codes differ, the two trails file into different buckets, and equals is never asked: the set keeps both.',
          '1 — the set re-examines its buckets after every insert and merges entries that equals now calls equal.',
        ],
        answer: 3,
        explain: 'Option 3 is the pinned proof: with hashCode left inherited, the two objects carry two different identity codes, so the set files them in different buckets, never consults equals, and stores both — 2 entries, the silent bug. Option 0 fails because the hash is consulted first: equals is only asked inside one bucket, and different buckets mean it is never asked at all. Option 1 fails because the set stores such objects gladly — it just counts them separately, which is worse than refusing. Option 2 inverts the truth: a HashSet can store whatever it is handed; it is the set’s own bookkeeping that goes wrong, not the store. Option 4 invents a re-merge pass that no hash-based collection performs — entries are filed once, at insertion, by the code they carry that day.',
      },
      {
        q: 'The committee’s final Trail equals compares name and altitude only — the fee is a season’s price and may change without changing the trail. Which hashCode is correct?',
        options: [
          'Objects.hash(name, altitude, fee) — hash every field, so the code can never disagree with equals.',
          'Objects.hash(name, altitude) — exactly the fields equals reads, so equal trails always hash alike.',
          'return 2026; — a constant code is trivially consistent, and buckets never matter.',
          'Objects.hash(name) — one field is enough for any code the club needs.',
          'Leave hashCode unoverridden — Object’s default is always safe because it is the default.',
        ],
        answer: 1,
        explain: 'Option 1 is the pinned discipline: the good hashCode uses the same fields equals uses — here Objects.hash(name, altitude) — so any two trails equals calls equal hash alike, and the one-way law holds. Option 0 does disagree with equals, in the dangerous direction: two equal trails carrying fees 500 and 450 would hash differently — equal objects, unequal codes — and the census bug returns by the back door. Option 2 is legal but collapses every object into one bucket, degrading contains to a linear walk — the O(n) set. Option 3 is legal — a subset of the equals fields can never produce disagreeing codes — but it wastes the altitude’s spread, piling same-named trails into one bucket where every lookup pays a comparison. Option 4 is the very bug this lesson proved: the identity default hands two equal-but-distinct trails two different codes, and the set holds both.',
      },
      {
        q: 'The club rewrites the carrier as a record: record Trail(String name, int altitude, int fee) { }. Two instances are built with ("Kalsubai", 1646, 500) and added to a HashSet. Which statement is true?',
        options: [
          'equals returns true and the two hash codes match — both generated from the components — so the set holds exactly 1 entry.',
          'equals returns true but the generated hash codes differ, so the set holds 2 entries.',
          'equals returns false — a record compares references, exactly like Object’s default.',
          'The record cannot join a HashSet, because the compiler generates no hashCode for records.',
          'equals returns true only after the club hand-writes a matching hashCode.',
        ],
        answer: 0,
        explain: 'Option 0 is the pinned record census: the generated equals compares all three components — true; the generated hashCode derives from the same components — the codes match; and the set, asked the same two questions in the same order, refuses the second add and holds exactly 1 entry. Option 1 describes the handwritten bug: the generated pair reads one component list, so it cannot disagree with itself. Option 2 fails because records compare component values, not references — reference equality is what records exist to move beyond. Option 3 fails because hashCode is one of the six artifacts the compiler generates from the record’s one line. Option 4 fails because nothing needs handwriting — that is the whole verdict: the bug class cannot be written on a record.',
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
            q: 'On a Trail with no overrides at all, the club builds t1 = new Trail("Kalsubai", 1646, 500) and t2 = new Trail("Kalsubai", 1646, 500). Predict t1 == t2, t1.equals(t2), t1.equals(t1), t1.equals(null), and say how many objects exist.',
            solution: [
              'Take the two declarations first: two new expressions, so the constructor runs twice and the heap gains two Trail objects — identical fields, two addresses.',
              'So, t1 == t2 compares the two references, address against address: two different addresses, so the answer is false.',
              'Now, the inherited equals: Object’s default compares references exactly as == does, so t1.equals(t2) is false as well — while t1.equals(t1) is true (one reference, one address) and t1.equals(null) is false, quietly, with no exception.',
              'Check the count: exactly 2 objects exist, each new expression having built one, and they are named by exactly 2 references.',
              'Hence the four answers — false, false, true, false — on 2 objects: identity is not content, and the inherited pair never asks about content.',
            ],
            answer: 't1 == t2 false; t1.equals(t2) false; t1.equals(t1) true; t1.equals(null) false — 2 objects on the heap.',
          },
          {
            q: 'With equals overridden to compare name and altitude and hashCode written as Objects.hash(name, altitude), the club adds t1 and t2 — both ("Kalsubai", 1646, 500) — to a HashSet, then asks contains(t3) for a third content-identical trail. Give size() and contains(t3) for this version, then the same two answers for the version with hashCode forgotten.',
            solution: [
              'Take the WITH version first: add(t1) computes the code from name and altitude and files the entry; add(t2) computes the identical code — identical fields, identical mix — and walks to the identical bucket.',
              'So, inside that one bucket the set asks its second question, t1.equals(t2): name matches name and altitude matches altitude, so the answer is true and the duplicate is refused — size() is 1.',
              'Now, contains(t3): the probe hashes to the same bucket and equals confirms it — the answer is true, and the set is honest both ways.',
              'Check the WITHOUT version: the two identity codes differ, so t1 files into one bucket and t2 into another; neither room holds anyone equal, equals is never asked, and both adds succeed — size() is 2.',
              'Hence contains(t3) in the broken set: the probe’s identity code names yet another room, neither stored trail sits there, and the answer is false — present but not found, the silent lie.',
            ],
            answer: 'WITH hashCode: size() 1, contains(t3) true. WITHOUT hashCode: size() 2, contains(t3) false — the two numbers of the proof.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'State precisely why the broken set — equals overridden, hashCode not — answers false to contains(t3) even though t1.equals(t3) is true. Walk the two questions the set asks, in the order it asks them.',
            solution: [
              'Take the set’s discipline as the ruler: the hash is consulted first and picks the bucket; equals is consulted second, and only inside that bucket.',
              'So, t3 is a third new expression: its identity hash code differs from t1’s and from t2’s — three objects, three storage codes.',
              'Now, the set walks to the room t3’s code names; it is empty — t1 sits in the room its own code named and t2 in another, and neither shares a room with the probe.',
              'Check the consequence: the confirmation question is only ever asked of the residents of the chosen room, so equals never runs at all.',
              'Hence the answer is false while the trail is plainly present: t1 and t2, both equal to t3 by the club’s correct equals, sit in the set — size() stays 2 — and contains(t3) says no: present but not found.',
            ],
            answer: 'The hash is consulted first: t3’s identity code names an empty bucket, so equals is never asked — contains(t3) is false although t1.equals(t3) is true.',
            figures: [
              {
                caption: 'The contains() lie on the broken board: t1 sits in bucket 3, t2 in bucket 9, and the probe t3 — equal to both by equals — hashes to bucket 6, an empty room; the set never asks its second question.',
                svg: jav32ContainsLieSvg(),
              },
            ],
          },
          {
            q: 'The committee drafts four candidate hashCode methods for a Trail whose equals compares name and altitude only: (a) Objects.hash(name, altitude); (b) Objects.hash(name, altitude, fee); (c) return 2026; (d) Objects.hash(name). Price each against the contract and name the correct one.',
            solution: [
              'Take the contract as the ruler: equal objects must have equal hash codes — and equals calls two trails equal when name and altitude agree, whatever the fee says.',
              'So, (a) hashes exactly the fields equals reads: any two equal trails produce identical codes — the contract holds, and the spread is good.',
              'Now, (b) drinks from a field equals ignores: two equal trails — same name, same altitude — carrying fees 500 and 450 hash differently; equal objects, unequal codes, the one-way law broken, and a HashSet would file them apart and hold both.',
              'Check (c): the constant returns the same code for every object, so equal objects trivially agree — legal — but every trail lands in one bucket and contains walks the whole line: the O(n) set.',
              'Hence (d) is legal but weak: hashing a subset of the equals fields can never disagree with equals, but it throws away the altitude’s spread — any two same-named trails collide in one bucket, and every lookup pays the comparison; the discipline is (a), the same field list, no more, no fewer.',
            ],
            answer: '(a) is correct. (b) breaks the contract — equal trails with fees 500 and 450 hash differently. (c) is legal but collapses all objects into one bucket — the O(n) set. (d) is legal but weak — same-named trails collide.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The club’s first draft puts fee inside equals and hashCode — Objects.hash(name, altitude, fee) — and offers setFee. In March, Harishchandragad is inserted with fee 450; in June the fee is revised to 400. Predict size(), what iteration shows, and what contains() answers for a probe built with fee 400 and for a probe built with fee 450. Name the hazard.',
            solution: [
              'Take insertion day: the set computes the code from (Harishchandragad, 1,422, 450) and files the trail in the room that code names — size() is 1, contains finds it, all honest.',
              'So, the June revision to 400 changes what the stored object’s hashCode computes: the object still sits in the old room, but its current code now names a different one.',
              'Now, the probe built with fee 400: it hashes with the new code, walks to the new room, and finds it empty — the stored trail is not there — not found.',
              'Check the probe built with fee 450: it hashes to the old room, finds the stored trail, and asks equals — which compares the probe’s 450 against the stored trail’s current 400 and answers false — not found either way.',
              'Hence the full stranding: size() still counts the trail, iteration still lists it, remove() fails exactly as contains() did, and no probe can reach it — the mutable-key hazard; the cure is immutable key fields, with fee kept out of the pair entirely.',
            ],
            answer: 'size() stays 1 and iteration still shows the trail, but contains() answers false for both probes — present, counted, unreachable: the mutable-key hazard.',
            figures: [
              {
                caption: 'The stranding: filed under the code its fee 450 produced, the stored trail still sits in bucket B after setFee(400) — but its current hash names B′; the 400-probe finds an empty room, and the 450-probe fails equals’ 450-with-400 comparison.',
                svg: jav32StrandSvg(),
              },
            ],
          },
          {
            q: 'The club rewrites the carrier as a record: record Trail(String name, int altitude, int fee) { }. (a) Name the artifacts the compiler generates. (b) Predict equals, the agreement of the two hash codes, and the HashSet size for two instances built with ("Kalsubai", 1646, 500). (c) Explain why the stranding hazard met above cannot happen on this record.',
            solution: [
              'Take the one line and read what the compiler writes from it: the private final fields, the canonical constructor, the accessors name(), altitude() and fee(), equals, hashCode and toString — six artifacts, none of them the club’s to write wrong.',
              'So, for (b): the generated equals compares all three components of the two instances — true; the generated hashCode derives from the same components, so the two codes match; and the HashSet files both under one code, asks equals inside one room, refuses the second add — size() is 1.',
              'Now, for (a)’s consequence: the generated pair reads one component list, so the one-way law — equal objects, equal codes — holds by construction, not by diligence.',
              'Check (c): the components are implicitly final — no setFee exists, no field a hashCode reads can ever change after construction, so an entry’s code can never drift from the room it was filed in.',
              'Hence the record’s verdict on the whole lesson: the forgotten hashCode, the mismatched field list and the drifting key are all handwriting bugs, and a record has no handwriting — the bug class is extinct by construction.',
            ],
            answer: '(a) The final fields, the canonical constructor, the accessors, equals, hashCode and toString. (b) equals true, hash codes match, size 1. (c) The final components cannot change, so the code can never drift from its bucket — no stranding.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 33 part part-jav33-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE ONE-LINE EXPANSION: record Trail(...) {} on    */
/* the left, unfolding into the six artifacts the compiler writes on   */
/* the right (constructor, accessors, equals, hashCode, toString,     */
/* deconstruction).                                                   */
/* ------------------------------------------------------------------ */

function jav33ExpandSvg(): string {
  const parts: string[] = []
  parts.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 860 460" role="img" aria-label="The one-line expansion. On the left, the record declaration — record Trail with components String name, int altitude, int fee, in an empty-bodied one line. An arrow labelled compiler writes leads to six artifact boxes on the right: one, the canonical constructor Trail of String name, int altitude, int fee; two, the component accessors name, altitude and fee — component-style, with no get prefix; three, equals — every component compared, all five laws held; four, hashCode — the same components hashed, the 3.2 law by construction; five, toString printing Trail[name=Kalsubai, altitude=1646, fee=500]; six, the deconstruction — the header as a recipe pattern matching consumes. The bottom strip states: one line in, six artifacts out — the 3.2 bug class, equals written without hashCode, cannot happen on a record.">`)
  parts.push(`<defs><marker id="jav33exViolet" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#7c3aed"/></marker></defs>`)
  parts.push(`<text x="430" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the one-line expansion — one line of record, six artifacts written by the compiler</text>`)
  // left card — the one line
  parts.push(`<rect x="24" y="56" width="220" height="308" rx="10" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="134" y="82" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">THE ONE LINE</text>`)
  parts.push(`<text x="134" y="102" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the whole declaration</text>`)
  parts.push(`<rect x="44" y="118" width="180" height="132" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="134" y="148" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">record Trail(</text>`)
  parts.push(`<text x="134" y="172" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">String name,</text>`)
  parts.push(`<text x="134" y="196" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">int altitude,</text>`)
  parts.push(`<text x="134" y="220" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">int fee) { }</text>`)
  parts.push(`<text x="134" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the header names every</text>`)
  parts.push(`<text x="134" y="276" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">component — the compiler</text>`)
  parts.push(`<text x="134" y="296" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">writes the rest</text>`)
  parts.push(`<text x="134" y="340" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">JDK 14 preview · JDK 16 final</text>`)
  // the arrow
  parts.push(`<line x1="250" y1="210" x2="320" y2="210" stroke="#7c3aed" stroke-width="2" marker-end="url(#jav33exViolet)"/>`)
  parts.push(`<text x="285" y="192" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">compiler</text>`)
  parts.push(`<text x="285" y="232" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">writes</text>`)
  // the six artifact boxes
  const boxes: { x: number; y: number; n: string; name: string; color: string; d1: string; d2: string }[] = [
    { x: 330, y: 56, n: '1', name: 'the canonical constructor', color: '#2563eb', d1: 'Trail(String name,', d2: 'int altitude, int fee)' },
    { x: 590, y: 56, n: '2', name: 'the component accessors', color: '#059669', d1: 'name() · altitude() · fee()', d2: 'component-style — no get prefix' },
    { x: 330, y: 162, n: '3', name: 'equals', color: '#7c3aed', d1: 'every component compared —', d2: 'all five laws held' },
    { x: 590, y: 162, n: '4', name: 'hashCode', color: '#7c3aed', d1: 'the same components hashed —', d2: 'the 3.2 law by construction' },
    { x: 330, y: 268, n: '5', name: 'toString', color: '#7c3aed', d1: 'Trail[name=Kalsubai,', d2: 'altitude=1646, fee=500]' },
    { x: 590, y: 268, n: '6', name: 'the deconstruction', color: '#d97706', d1: 'the header as a recipe —', d2: 'pattern matching consumes it' },
  ]
  for (const b of boxes) {
    parts.push(`<rect x="${b.x}" y="${b.y}" width="246" height="92" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
    parts.push(`<rect x="${b.x + 12}" y="${b.y + 12}" width="24" height="24" rx="5" fill="#1e293b"/>`)
    parts.push(`<text x="${b.x + 24}" y="${b.y + 29}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">${b.n}</text>`)
    parts.push(`<text x="${b.x + 123}" y="${b.y + 32}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="${b.color}">${b.name}</text>`)
    parts.push(`<text x="${b.x + 123}" y="${b.y + 58}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${b.d1}</text>`)
    parts.push(`<text x="${b.x + 123}" y="${b.y + 78}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${b.d2}</text>`)
  }
  // the bottom law strip
  parts.push(`<rect x="24" y="384" width="812" height="62" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="430" y="409" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">one line in — six artifacts out: constructor · accessors · equals · hashCode · toString · deconstruction</text>`)
  parts.push(`<text x="430" y="431" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the 3.2 bug class — equals written without hashCode — cannot happen on a record</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* __ELI5_JAV_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 3.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson32: Lesson = {
  id: 'jav-equals-hashcode-inseparable',
  number: '3.2',
  title: 'equals and hashCode, Proved Inseparable',
  concepts: [
    'the meeting: t1 = new Trail("Kalsubai", 1646, 500) and t2 = new Trail("Kalsubai", 1646, 500) — identical content, two objects; t1 == t2 is false (references compared); Object’s default equals IS identity',
    'the equals contract: 5 laws — reflexive, symmetric, transitive, consistent, x.equals(null) false — each priced on a Trail walk (the symmetry break shown honestly)',
    'the hashCode contract: equal objects MUST have equal hash codes — the law that unlocks HashSet and HashMap; hash picks the bucket, equals confirms: two questions, both must agree',
    'THE PROOF: the HashSet census both ways — WITH hashCode overridden, two "Kalsubai 1,646" Trails collapse to 1 entry; WITHOUT it the identity hash separates them into different buckets → 2 entries, the silent bug until contains() lies (EJ item 11)',
    'the craft: the good hashCode uses the SAME fields equals uses (Objects.hash(name, altitude)); the cheap constant hashCode priced at O(n); the instanceof vs getClass debate (EJ item 10); the mutable-key stranding hazard',
    'the record verdict: records get equals/hashCode generated free and correct — the whole bug class cannot happen on a record',
  ],
  objectives: [
    'predict == versus equals on two content-identical Trails',
    'recite the 5 equals laws and the hashCode law and say which collection each unlocks',
    'walk the HashSet census both ways and count the entries',
    'break each equals law on a Trail and name what downstream behavior breaks',
    'say why a mutable key strands in a set and what the record fixes',
  ],
  prerequisites: [
    'jav-constructor-census',
  ],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-ej3e',
  ],
  blocks: [...blocks32a, ...blocks32b, ...blocks32c],
}

